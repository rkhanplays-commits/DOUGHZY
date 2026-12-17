import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { type CookieItem } from './data/cookies';
import { type BlogArticle } from './data/blogArticles';
import { normalizePath, resolveRedirect, resolveRoute } from './utils/routes';
import {
  applySeoMetadata,
  DEFAULT_SEO,
  getArticleSeo,
  getCookieSeo,
  NOT_FOUND_SEO,
  PATH_SEO,
} from './utils/seo';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandStorySection } from './components/BrandStorySection';
import { CookieMenuSection } from './components/CookieMenuSection';
import { BestsellersSection } from './components/BestsellersSection';
import { ExperienceSection } from './components/ExperienceSection';
import { BlogSection } from './components/BlogSection';
import { AboutUsSection } from './components/AboutUsSection';
import { ClosingCtaSection } from './components/ClosingCtaSection';
import { Footer } from './components/Footer';

// Lazy-load secondary modals & 404 view to minimize initial JS payload
const CookieTastingModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.CookieTastingModal }))
);
const BakehouseInquiryModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.BakehouseInquiryModal }))
);
const BlogReaderModal = lazy(() =>
  import('./components/BlogReaderModal').then((m) => ({ default: m.BlogReaderModal }))
);
const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

export default function App() {
  const [selectedCookie, setSelectedCookie] = useState<CookieItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [isNotFound, setIsNotFound] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? resolveRoute(window.location.pathname).kind === 'not-found'
      : false
  );
  const [activePath, setActivePath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  const syncFromPath = useCallback((rawPath: string) => {
    const redirect = resolveRedirect(rawPath);
    if (redirect && typeof window !== 'undefined') {
      window.history.replaceState({}, '', redirect.destination);
      rawPath = redirect.destination;
    }

    const match = resolveRoute(rawPath);
    setActivePath(match.path);

    if (match.kind === 'not-found') {
      setIsNotFound(true);
      setSelectedCookie(null);
      setSelectedArticle(null);
      setInquiryOpen(false);
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
      return;
    }

    setIsNotFound(false);

    if (match.kind === 'cookie') {
      setSelectedCookie(match.cookie);
      setSelectedArticle(null);
      setInquiryOpen(false);
      return;
    }

    if (match.kind === 'article') {
      setSelectedArticle(match.article);
      setSelectedCookie(null);
      setInquiryOpen(false);
      return;
    }

    if (match.kind === 'contact') {
      setSelectedCookie(null);
      setSelectedArticle(null);
      setInquiryOpen(true);
      return;
    }

    setSelectedCookie(null);
    setSelectedArticle(null);
    setInquiryOpen(false);

    window.requestAnimationFrame(() => {
      if (match.sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(match.sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }, []);

  const navigateTo = useCallback(
    (path: string) => {
      const redirect = resolveRedirect(path);
      const destination = redirect ? redirect.destination : normalizePath(path);
      if (typeof window !== 'undefined' && window.location.pathname !== destination) {
        window.history.pushState({}, '', destination);
      }
      syncFromPath(destination);
    },
    [syncFromPath]
  );

  useEffect(() => {
    syncFromPath(window.location.pathname);
    const onPopState = () => syncFromPath(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [syncFromPath]);

  const handleSelectCookie = useCallback((cookie: CookieItem) => {
    setIsNotFound(false);
    setSelectedCookie(cookie);
    const path = `/our-cookies/${cookie.id}`;
    setActivePath(path);
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
  }, []);

  const handleCloseCookie = useCallback(() => {
    setSelectedCookie(null);
    setActivePath('/our-cookies');
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/our-cookies');
    }
  }, []);

  const handleSelectArticle = useCallback((article: BlogArticle) => {
    setIsNotFound(false);
    setSelectedArticle(article);
    const path = `/journal/${article.slug}`;
    setActivePath(path);
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
  }, []);

  const handleCloseArticle = useCallback(() => {
    setSelectedArticle(null);
    setActivePath('/journal');
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/journal');
    }
  }, []);

  const handleOpenInquiry = useCallback(() => {
    setIsNotFound(false);
    setInquiryOpen(true);
    setActivePath('/contact');
    if (typeof window !== 'undefined' && window.location.pathname !== '/contact') {
      window.history.pushState({}, '', '/contact');
    }
  }, []);

  const handleCloseInquiry = useCallback(() => {
    setInquiryOpen(false);
    setActivePath('/');
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', '/');
    }
  }, []);

  useEffect(() => {
    if (isNotFound) {
      applySeoMetadata({ ...NOT_FOUND_SEO, path: activePath });
      return;
    }
    if (selectedArticle) {
      applySeoMetadata(getArticleSeo(selectedArticle));
      return;
    }
    if (selectedCookie) {
      applySeoMetadata(getCookieSeo(selectedCookie));
      return;
    }
    if (inquiryOpen) {
      applySeoMetadata({
        title: "Let's Talk Cookies — Visit & Contact DOUGHZY Boutique",
        description:
          'Get bakehouse hours, Buttercup Lane directions, and contact details for DOUGHZY cookie boutique. Visit our cookie corner for warm small-batch bakes today!',
        path: '/contact',
      });
      return;
    }
    applySeoMetadata(PATH_SEO[activePath] || DEFAULT_SEO);
  }, [isNotFound, selectedArticle, selectedCookie, inquiryOpen, activePath]);

  return (
    <div className="min-h-screen bg-[#EEDAB5] text-[#362323] flex flex-col">
      <Navbar onOpenInquiry={handleOpenInquiry} onNavigate={navigateTo} />

      <main className="flex-1">
        {isNotFound ? (
          <Suspense fallback={<div className="min-h-[60vh] bg-[#EEDAB5]" />}>
            <NotFoundPage requestedPath={activePath} onNavigate={navigateTo} />
          </Suspense>
        ) : (
          <>
            <HeroSection onNavigate={navigateTo} />
            <BrandStorySection />
            <CookieMenuSection onSelectCookie={handleSelectCookie} />
            <BestsellersSection onSelectCookie={handleSelectCookie} />
            <ExperienceSection />
            <BlogSection onSelectArticle={handleSelectArticle} />
            <AboutUsSection />
            <ClosingCtaSection onOpenInquiry={handleOpenInquiry} />
          </>
        )}
      </main>

      <Footer onOpenInquiry={handleOpenInquiry} onNavigate={navigateTo} />

      <Suspense fallback={null}>
        {selectedCookie && (
          <CookieTastingModal cookie={selectedCookie} onClose={handleCloseCookie} />
        )}

        {selectedArticle && (
          <BlogReaderModal
            article={selectedArticle}
            onClose={handleCloseArticle}
            onSelectArticle={handleSelectArticle}
          />
        )}

        {inquiryOpen && (
          <BakehouseInquiryModal isOpen={inquiryOpen} onClose={handleCloseInquiry} />
        )}
      </Suspense>
    </div>
  );
}
