import fs from 'fs';
import path from 'path';

import matter from 'gray-matter';

import { generateSlug } from '@/lib/utils';
import { PostMeta, Post, Category, Tag } from '@/types/post';

import { siteConfig, categoryUtils } from './config';

import type { CategoryName } from './site-config';

const postsDirectory = path.join(process.cwd(), 'content/posts');

// Simple in-memory cache
const postsCache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// Get the language-specific posts directory
function getLanguagePostsDirectory(language: string): string {
  return path.join(postsDirectory, language);
}

// Type guard: full post
function validatePost(post: unknown): post is Post {
  if (post == null || typeof post !== 'object') return false;
  const obj = post as Record<string, unknown>;
  return (
    typeof obj.slug === 'string' &&
    typeof obj.title === 'string' &&
    typeof obj.excerpt === 'string' &&
    typeof obj.content === 'string' &&
    typeof obj.date === 'string'
  );
}

// Type guard: post meta
function validatePostMeta(post: unknown): post is PostMeta {
  if (post == null || typeof post !== 'object') return false;
  const obj = post as Record<string, unknown>;
  return (
    typeof obj.slug === 'string' &&
    typeof obj.title === 'string' &&
    typeof obj.excerpt === 'string' &&
    typeof obj.date === 'string'
  );
}

// Simple reading time estimation
function calculateReadingTime(content: string): number {
  const wordsPerMinute = siteConfig.content.readingTime.wordsPerMinute;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

function getCachedData<T>(key: string): T | null {
  const cached = postsCache.get(key);
  if (!cached) return null;

  if (Date.now() - cached.timestamp > CACHE_TTL) {
    postsCache.delete(key);
    return null;
  }

  return cached.data as T;
}

function setCachedData<T>(key: string, data: T): void {
  postsCache.set(key, { data, timestamp: Date.now() });
}

export function clearCache(): void {
  postsCache.clear();
}

function processPostMetadata(matterResult: matter.GrayMatterFile<string>, slug: string): PostMeta {
  // Simple validation
  const category =
    matterResult.data.category && categoryUtils.isValidCategory(matterResult.data.category)
      ? matterResult.data.category
      : undefined;

  const tags = Array.isArray(matterResult.data.tags)
    ? matterResult.data.tags.filter((tag) => typeof tag === 'string' && tag.trim().length > 0)
    : [];

  return {
    slug,
    title: matterResult.data.title || 'Untitled',
    excerpt: matterResult.data.excerpt || '',
    date: matterResult.data.date || new Date().toISOString(),
    coverImage:
      typeof matterResult.data.coverImage === 'string' ? matterResult.data.coverImage : undefined,
    category,
    tags,
    readingTime: calculateReadingTime(matterResult.content),
    featured: matterResult.data.featured || false,
    author: matterResult.data.author,
    lastModified: matterResult.data.lastModified || matterResult.data.date,
    status: (matterResult.data.status as 'draft' | 'published' | 'archived') || 'published',
    language: 'en', // Will be set based on directory
  };
}

export function getPostsMeta(language: string = 'en'): PostMeta[] {
  const cacheKey = `posts-meta-${language}`;
  const cached = getCachedData<PostMeta[]>(cacheKey);
  if (cached) return cached;

  try {
    const languageDir = getLanguagePostsDirectory(language);

    // If language directory doesn't exist, return empty array
    if (!fs.existsSync(languageDir)) {
      return [];
    }

    const fileNames = fs.readdirSync(languageDir);
    const allPostsData = fileNames
      .filter((fileName) => fileName.endsWith('.md'))
      .map((fileName) => {
        try {
          const slug = fileName.replace(/\.md$/, '');
          const fullPath = path.join(languageDir, fileName);
          const fileContents = fs.readFileSync(fullPath, 'utf8');
          const matterResult = matter(fileContents);

          const post = processPostMetadata(matterResult, slug);
          // Set language based on directory
          post.language = language;
          return validatePostMeta(post) ? post : null;
        } catch (error) {
          console.error(`Error processing post ${fileName}:`, error);
          return null;
        }
      })
      .filter((post): post is PostMeta => post !== null);

    const sortedPosts = allPostsData.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );

    setCachedData(cacheKey, sortedPosts);
    return sortedPosts;
  } catch (error) {
    console.error('Error reading posts directory:', error);
    return [];
  }
}

export function getPostBySlug(slug: string, language: string = 'en'): Post | null {
  const cacheKey = `post-${language}-${slug}`;
  const cached = getCachedData<Post>(cacheKey);
  if (cached) return cached;

  try {
    const languageDir = getLanguagePostsDirectory(language);
    const fullPath = path.join(languageDir, `${slug}.md`);

    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    const postMeta = processPostMetadata(matterResult, slug);
    // Set language based on directory
    postMeta.language = language;

    const post: Post = {
      ...postMeta,
      content: matterResult.content,
    };

    if (validatePost(post)) {
      setCachedData(cacheKey, post);
      return post;
    }
    return null;
  } catch (error) {
    console.error(`Error reading post ${slug}:`, error);
    return null;
  }
}

export function getCategories(language: string = 'en'): Category[] {
  const cacheKey = `categories-${language}`;
  const cached = getCachedData<Category[]>(cacheKey);
  if (cached) return cached;

  const posts = getPostsMeta(language);
  const categoryMap = new Map<string, number>();

  posts.forEach((post) => {
    if (post.category) {
      categoryMap.set(post.category, (categoryMap.get(post.category) || 0) + 1);
    }
  });

  // Generate categories from site config
  const categories: Category[] = Object.entries(siteConfig.categories.definitions).map(
    ([name, def]) => ({
      name: name as CategoryName,
      slug: name.toLowerCase().replace(/\s+/g, '-'),
      description: def.description,
      icon: def.icon,
      iconColor: def.iconColor,
      priority: siteConfig.categories.displayOrder.indexOf(name as CategoryName) + 1,
      postCount: categoryMap.get(name) || 0,
    }),
  );

  categories.sort((a, b) => {
    if (a.priority !== b.priority) {
      return a.priority - b.priority;
    }
    return b.postCount - a.priority;
  });

  setCachedData(cacheKey, categories);
  return categories;
}

export function getTags(language: string = 'en'): Tag[] {
  const cacheKey = `tags-${language}`;
  const cached = getCachedData<Tag[]>(cacheKey);
  if (cached) return cached;

  const posts = getPostsMeta(language);
  const tagMap = new Map<string, number>();
  const tagCategoryMap = new Map<string, Set<string>>();

  posts.forEach((post) => {
    post.tags?.forEach((tag) => {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);

      if (post.category) {
        if (!tagCategoryMap.has(tag)) {
          tagCategoryMap.set(tag, new Set());
        }
        tagCategoryMap.get(tag)!.add(post.category);
      }
    });
  });

  const tags: Tag[] = Array.from(tagMap.entries()).map(([name, postCount]) => ({
    name,
    slug: generateSlug(name),
    postCount,
    relatedCategories: Array.from(tagCategoryMap.get(name) || []) as CategoryName[],
  }));

  tags.sort((a, b) => b.postCount - a.postCount);

  setCachedData(cacheKey, tags);
  return tags;
}

export function getPostsByCategory(category: string, language: string = 'en'): PostMeta[] {
  if (!categoryUtils.isValidCategory(category)) {
    return [];
  }

  const posts = getPostsMeta(language);
  return posts.filter((post) => post.category === category);
}

export function getPostsByTag(tag: string, language: string = 'en'): PostMeta[] {
  const posts = getPostsMeta(language);
  return posts.filter((post) => post.tags?.includes(tag));
}
