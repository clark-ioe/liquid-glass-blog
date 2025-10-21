import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ScrollProgress from '@/components/ScrollProgress';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { type Locale } from '@/lib/i18n/config';
import { getPostsMeta } from '@/lib/posts';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: { locale: Locale };
}

export default function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = params;
  const posts = getPostsMeta();

  return (
    <LanguageProvider locale={locale}>
      <div className="flex min-h-screen flex-col">
        <ScrollProgress />
        <Header posts={posts} />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
