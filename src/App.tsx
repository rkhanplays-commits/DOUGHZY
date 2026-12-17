import { useEffect, useState } from 'react';
import { CookieItem } from './data/cookies';
import { BlogArticle } from './data/blogArticles';
import {
  applySeoMetadata,
  DEFAULT_SEO,
  getArticleSeo,
  getCookieSeo,
  SECTION_SEO,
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
import { BakehouseInquiryModal, CookieTastingModal } from './components/Modals';
import { BlogReaderModal } from './components/BlogReaderModal';

export default function App() {
  const [selectedCookie, setSelectedCookie] = useState<CookieItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>(
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  useEffect(() => {
    const onHashChange = () => setActiveHash(window.location.hash);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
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
      });
      return;
    }
    applySeoMetadata(SECTION_SEO[activeHash] || DEFAULT_SEO);
  }, [selectedArticle, selectedCookie, inquiryOpen, activeHash]);

  return (
    <div className="min-h-screen bg-[#EEDAB5] text-[#362323] flex flex-col">
      <Navbar onOpenInquiry={() => setInquiryOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <BrandStorySection />
        <CookieMenuSection onSelectCookie={setSelectedCookie} />
        <BestsellersSection onSelectCookie={setSelectedCookie} />
        <ExperienceSection />
        <BlogSection onSelectArticle={setSelectedArticle} />
        <AboutUsSection />
        <ClosingCtaSection onOpenInquiry={() => setInquiryOpen(true)} />
      </main>

      <Footer onOpenInquiry={() => setInquiryOpen(true)} />

      <CookieTastingModal
        cookie={selectedCookie}
        onClose={() => setSelectedCookie(null)}
      />

      <BlogReaderModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onSelectArticle={setSelectedArticle}
      />

      <BakehouseInquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
