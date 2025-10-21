import type { Locale } from './config';

export const translations = {
  en: {
    // Navigation
    nav: {
      home: 'Home',
      categories: 'Categories',
      tags: 'Tags',
      about: 'About',
    },
    // Header
    header: {
      switchTheme: 'Switch theme',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      toggleMenu: 'Toggle menu',
      selectLanguage: 'Select language',
    },
    // Footer
    footer: {
      quickLinks: 'Quick Links',
      categories: 'Categories',
      legal: 'Legal',
      rights: 'All rights reserved.',
      poweredBy: 'Powered by',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
    },
    // Search
    search: {
      placeholder: 'Search posts...',
      noResults: 'No posts found',
      searchBy: 'Search by title, description, or tags',
    },
    // Post
    post: {
      readMore: 'Read More',
      readingTime: 'min read',
      publishedOn: 'Published on',
      lastUpdated: 'Last updated',
      category: 'Category',
      tags: 'Tags',
      shareOn: 'Share on',
      backToHome: 'Back to Home',
      relatedPosts: 'Related Posts',
    },
    // Categories
    categories: {
      title: 'All Categories',
      description: 'Browse posts by category',
      allPosts: 'All Posts',
      postsInCategory: 'posts',
      viewAll: 'View All',
      noPosts: 'No posts in this category yet.',
    },
    // Tags
    tags: {
      title: 'All Tags',
      description: 'Browse posts by tag',
      allTags: 'All Tags',
      postsWithTag: 'posts with this tag',
      popular: 'Popular Tags',
      noPosts: 'No posts with this tag yet.',
    },
    // Pagination
    pagination: {
      previous: 'Previous',
      next: 'Next',
      page: 'Page',
      of: 'of',
    },
    // About
    about: {
      title: 'About',
      subtitle: 'Learn more about this blog',
    },
    // Home
    home: {
      latestPosts: 'Latest Posts',
      featured: 'Featured',
      viewAllPosts: 'View All Posts',
      welcomeTitle: 'Welcome to',
      welcomeDescription: 'A minimal and elegant blog template built with Next.js',
    },
    // Common
    common: {
      loading: 'Loading...',
      error: 'Error',
      notFound: 'Not Found',
      backToHome: 'Back to Home',
    },
  },
  zh: {
    // Navigation
    nav: {
      home: '首页',
      categories: '分类',
      tags: '标签',
      about: '关于',
    },
    // Header
    header: {
      switchTheme: '切换主题',
      switchToLight: '切换到浅色模式',
      switchToDark: '切换到深色模式',
      toggleMenu: '切换菜单',
      selectLanguage: '选择语言',
    },
    // Footer
    footer: {
      quickLinks: '快速链接',
      categories: '分类',
      legal: '法律信息',
      rights: '版权所有。',
      poweredBy: '技术支持',
      privacyPolicy: '隐私政策',
      termsOfService: '服务条款',
    },
    // Search
    search: {
      placeholder: '搜索文章...',
      noResults: '未找到文章',
      searchBy: '按标题、描述或标签搜索',
    },
    // Post
    post: {
      readMore: '阅读更多',
      readingTime: '分钟阅读',
      publishedOn: '发布于',
      lastUpdated: '最后更新',
      category: '分类',
      tags: '标签',
      shareOn: '分享到',
      backToHome: '返回首页',
      relatedPosts: '相关文章',
    },
    // Categories
    categories: {
      title: '所有分类',
      description: '按分类浏览文章',
      allPosts: '所有文章',
      postsInCategory: '篇文章',
      viewAll: '查看全部',
      noPosts: '此分类暂无文章。',
    },
    // Tags
    tags: {
      title: '所有标签',
      description: '按标签浏览文章',
      allTags: '所有标签',
      postsWithTag: '篇相关文章',
      popular: '热门标签',
      noPosts: '此标签暂无文章。',
    },
    // Pagination
    pagination: {
      previous: '上一页',
      next: '下一页',
      page: '第',
      of: '页，共',
    },
    // About
    about: {
      title: '关于',
      subtitle: '了解更多关于本博客的信息',
    },
    // Home
    home: {
      latestPosts: '最新文章',
      featured: '精选',
      viewAllPosts: '查看所有文章',
      welcomeTitle: '欢迎来到',
      welcomeDescription: '使用 Next.js 构建的简约优雅的博客模板',
    },
    // Common
    common: {
      loading: '加载中...',
      error: '错误',
      notFound: '未找到',
      backToHome: '返回首页',
    },
  },
  ja: {
    // Navigation
    nav: {
      home: 'ホーム',
      categories: 'カテゴリ',
      tags: 'タグ',
      about: '概要',
    },
    // Header
    header: {
      switchTheme: 'テーマ切り替え',
      switchToLight: 'ライトモードに切り替え',
      switchToDark: 'ダークモードに切り替え',
      toggleMenu: 'メニュー切り替え',
      selectLanguage: '言語を選択',
    },
    // Footer
    footer: {
      quickLinks: 'クイックリンク',
      categories: 'カテゴリ',
      legal: '法的情報',
      rights: '全著作権所有。',
      poweredBy: '技術提供',
      privacyPolicy: 'プライバシーポリシー',
      termsOfService: '利用規約',
    },
    // Search
    search: {
      placeholder: '記事を検索...',
      noResults: '記事が見つかりません',
      searchBy: 'タイトル、説明、またはタグで検索',
    },
    // Post
    post: {
      readMore: '続きを読む',
      readingTime: '分で読めます',
      publishedOn: '公開日',
      lastUpdated: '最終更新',
      category: 'カテゴリ',
      tags: 'タグ',
      shareOn: '共有',
      backToHome: 'ホームに戻る',
      relatedPosts: '関連記事',
    },
    // Categories
    categories: {
      title: '全カテゴリ',
      description: 'カテゴリ別に記事を閲覧',
      allPosts: '全記事',
      postsInCategory: '件の記事',
      viewAll: 'すべて表示',
      noPosts: 'このカテゴリにはまだ記事がありません。',
    },
    // Tags
    tags: {
      title: '全タグ',
      description: 'タグ別に記事を閲覧',
      allTags: '全タグ',
      postsWithTag: '件の関連記事',
      popular: '人気のタグ',
      noPosts: 'このタグの記事はまだありません。',
    },
    // Pagination
    pagination: {
      previous: '前へ',
      next: '次へ',
      page: 'ページ',
      of: '/',
    },
    // About
    about: {
      title: '概要',
      subtitle: 'このブログについて詳しく知る',
    },
    // Home
    home: {
      latestPosts: '最新記事',
      featured: '注目',
      viewAllPosts: 'すべての記事を見る',
      welcomeTitle: 'ようこそ',
      welcomeDescription: 'Next.jsで構築されたミニマルでエレガントなブログテンプレート',
    },
    // Common
    common: {
      loading: '読み込み中...',
      error: 'エラー',
      notFound: '見つかりません',
      backToHome: 'ホームに戻る',
    },
  },
  es: {
    // Navigation
    nav: {
      home: 'Inicio',
      categories: 'Categorías',
      tags: 'Etiquetas',
      about: 'Acerca de',
    },
    // Header
    header: {
      switchTheme: 'Cambiar tema',
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro',
      toggleMenu: 'Alternar menú',
      selectLanguage: 'Seleccionar idioma',
    },
    // Footer
    footer: {
      quickLinks: 'Enlaces Rápidos',
      categories: 'Categorías',
      legal: 'Legal',
      rights: 'Todos los derechos reservados.',
      poweredBy: 'Desarrollado con',
      privacyPolicy: 'Política de Privacidad',
      termsOfService: 'Términos de Servicio',
    },
    // Search
    search: {
      placeholder: 'Buscar publicaciones...',
      noResults: 'No se encontraron publicaciones',
      searchBy: 'Buscar por título, descripción o etiquetas',
    },
    // Post
    post: {
      readMore: 'Leer Más',
      readingTime: 'min de lectura',
      publishedOn: 'Publicado el',
      lastUpdated: 'Última actualización',
      category: 'Categoría',
      tags: 'Etiquetas',
      shareOn: 'Compartir en',
      backToHome: 'Volver al Inicio',
      relatedPosts: 'Publicaciones Relacionadas',
    },
    // Categories
    categories: {
      title: 'Todas las Categorías',
      description: 'Explorar publicaciones por categoría',
      allPosts: 'Todas las Publicaciones',
      postsInCategory: 'publicaciones',
      viewAll: 'Ver Todo',
      noPosts: 'Aún no hay publicaciones en esta categoría.',
    },
    // Tags
    tags: {
      title: 'Todas las Etiquetas',
      description: 'Explorar publicaciones por etiqueta',
      allTags: 'Todas las Etiquetas',
      postsWithTag: 'publicaciones con esta etiqueta',
      popular: 'Etiquetas Populares',
      noPosts: 'Aún no hay publicaciones con esta etiqueta.',
    },
    // Pagination
    pagination: {
      previous: 'Anterior',
      next: 'Siguiente',
      page: 'Página',
      of: 'de',
    },
    // About
    about: {
      title: 'Acerca de',
      subtitle: 'Conoce más sobre este blog',
    },
    // Home
    home: {
      latestPosts: 'Últimas Publicaciones',
      featured: 'Destacado',
      viewAllPosts: 'Ver Todas las Publicaciones',
      welcomeTitle: 'Bienvenido a',
      welcomeDescription: 'Una plantilla de blog minimalista y elegante construida con Next.js',
    },
    // Common
    common: {
      loading: 'Cargando...',
      error: 'Error',
      notFound: 'No Encontrado',
      backToHome: 'Volver al Inicio',
    },
  },
  fr: {
    // Navigation
    nav: {
      home: 'Accueil',
      categories: 'Catégories',
      tags: 'Étiquettes',
      about: 'À propos',
    },
    // Header
    header: {
      switchTheme: 'Changer le thème',
      switchToLight: 'Passer en mode clair',
      switchToDark: 'Passer en mode sombre',
      toggleMenu: 'Basculer le menu',
      selectLanguage: 'Sélectionner la langue',
    },
    // Footer
    footer: {
      quickLinks: 'Liens Rapides',
      categories: 'Catégories',
      legal: 'Légal',
      rights: 'Tous droits réservés.',
      poweredBy: 'Propulsé par',
      privacyPolicy: 'Politique de Confidentialité',
      termsOfService: "Conditions d'Utilisation",
    },
    // Search
    search: {
      placeholder: 'Rechercher des articles...',
      noResults: 'Aucun article trouvé',
      searchBy: 'Rechercher par titre, description ou étiquettes',
    },
    // Post
    post: {
      readMore: 'Lire Plus',
      readingTime: 'min de lecture',
      publishedOn: 'Publié le',
      lastUpdated: 'Dernière mise à jour',
      category: 'Catégorie',
      tags: 'Étiquettes',
      shareOn: 'Partager sur',
      backToHome: "Retour à l'Accueil",
      relatedPosts: 'Articles Connexes',
    },
    // Categories
    categories: {
      title: 'Toutes les Catégories',
      description: 'Parcourir les articles par catégorie',
      allPosts: 'Tous les Articles',
      postsInCategory: 'articles',
      viewAll: 'Voir Tout',
      noPosts: "Il n'y a pas encore d'articles dans cette catégorie.",
    },
    // Tags
    tags: {
      title: 'Toutes les Étiquettes',
      description: 'Parcourir les articles par étiquette',
      allTags: 'Toutes les Étiquettes',
      postsWithTag: 'articles avec cette étiquette',
      popular: 'Étiquettes Populaires',
      noPosts: "Il n'y a pas encore d'articles avec cette étiquette.",
    },
    // Pagination
    pagination: {
      previous: 'Précédent',
      next: 'Suivant',
      page: 'Page',
      of: 'sur',
    },
    // About
    about: {
      title: 'À propos',
      subtitle: 'En savoir plus sur ce blog',
    },
    // Home
    home: {
      latestPosts: 'Derniers Articles',
      featured: 'En Vedette',
      viewAllPosts: 'Voir Tous les Articles',
      welcomeTitle: 'Bienvenue sur',
      welcomeDescription: 'Un modèle de blog minimaliste et élégant construit avec Next.js',
    },
    // Common
    common: {
      loading: 'Chargement...',
      error: 'Erreur',
      notFound: 'Non Trouvé',
      backToHome: "Retour à l'Accueil",
    },
  },
  de: {
    // Navigation
    nav: {
      home: 'Startseite',
      categories: 'Kategorien',
      tags: 'Schlagwörter',
      about: 'Über uns',
    },
    // Header
    header: {
      switchTheme: 'Design wechseln',
      switchToLight: 'Zum hellen Modus wechseln',
      switchToDark: 'Zum dunklen Modus wechseln',
      toggleMenu: 'Menü umschalten',
      selectLanguage: 'Sprache auswählen',
    },
    // Footer
    footer: {
      quickLinks: 'Schnellzugriff',
      categories: 'Kategorien',
      legal: 'Rechtliches',
      rights: 'Alle Rechte vorbehalten.',
      poweredBy: 'Unterstützt von',
      privacyPolicy: 'Datenschutzrichtlinie',
      termsOfService: 'Nutzungsbedingungen',
    },
    // Search
    search: {
      placeholder: 'Beiträge suchen...',
      noResults: 'Keine Beiträge gefunden',
      searchBy: 'Suche nach Titel, Beschreibung oder Schlagwörtern',
    },
    // Post
    post: {
      readMore: 'Weiterlesen',
      readingTime: 'Min. Lesezeit',
      publishedOn: 'Veröffentlicht am',
      lastUpdated: 'Zuletzt aktualisiert',
      category: 'Kategorie',
      tags: 'Schlagwörter',
      shareOn: 'Teilen auf',
      backToHome: 'Zurück zur Startseite',
      relatedPosts: 'Verwandte Beiträge',
    },
    // Categories
    categories: {
      title: 'Alle Kategorien',
      description: 'Beiträge nach Kategorie durchsuchen',
      allPosts: 'Alle Beiträge',
      postsInCategory: 'Beiträge',
      viewAll: 'Alle anzeigen',
      noPosts: 'In dieser Kategorie gibt es noch keine Beiträge.',
    },
    // Tags
    tags: {
      title: 'Alle Schlagwörter',
      description: 'Beiträge nach Schlagwort durchsuchen',
      allTags: 'Alle Schlagwörter',
      postsWithTag: 'Beiträge mit diesem Schlagwort',
      popular: 'Beliebte Schlagwörter',
      noPosts: 'Es gibt noch keine Beiträge mit diesem Schlagwort.',
    },
    // Pagination
    pagination: {
      previous: 'Zurück',
      next: 'Weiter',
      page: 'Seite',
      of: 'von',
    },
    // About
    about: {
      title: 'Über uns',
      subtitle: 'Erfahren Sie mehr über diesen Blog',
    },
    // Home
    home: {
      latestPosts: 'Neueste Beiträge',
      featured: 'Hervorgehoben',
      viewAllPosts: 'Alle Beiträge anzeigen',
      welcomeTitle: 'Willkommen bei',
      welcomeDescription: 'Eine minimalistische und elegante Blog-Vorlage mit Next.js',
    },
    // Common
    common: {
      loading: 'Lädt...',
      error: 'Fehler',
      notFound: 'Nicht gefunden',
      backToHome: 'Zurück zur Startseite',
    },
  },
};

export type TranslationKeys = typeof translations.en;

export function getTranslation(locale: Locale): TranslationKeys {
  return (translations[locale] || translations.en) as TranslationKeys;
}
