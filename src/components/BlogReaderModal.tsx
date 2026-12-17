import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { BLOG_ARTICLES, BlogArticle } from '../data/blogArticles';
import { SafeCookieImage } from './SafeCookieImage';
import { DoodleHeart, MiniCookieIcon } from './HandDrawnAccents';

interface BlogReaderModalProps {
  article: BlogArticle | null;
  onClose: () => void;
  onSelectArticle: (article: BlogArticle) => void;
}

export const BlogReaderModal: React.FC<BlogReaderModalProps> = ({
  article,
  onClose,
  onSelectArticle,
}) => {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  const currentIndex = BLOG_ARTICLES.findIndex((a) => a.id === article.id);
  const prevArticle =
    currentIndex > 0 ? BLOG_ARTICLES[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < BLOG_ARTICLES.length - 1 ? BLOG_ARTICLES[currentIndex + 1] : null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#362323]/70 backdrop-blur-xs p-3 sm:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-reader-title"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl mx-auto bg-[#EEDAB5] border border-[#B4ADAD] rounded-2xl shadow-2xl overflow-hidden my-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Reader Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#EEDAB5]/95 backdrop-blur-xs border-b border-[#B4ADAD]/70">
          <div className="flex items-center gap-2 text-xs text-[#6D6666] min-w-0">
            <MiniCookieIcon className="w-4 h-4 text-[#855B5B] shrink-0" />
            <span className="font-semibold uppercase tracking-[0.12em] text-[#855B5B] truncate">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums shrink-0">{article.readTime}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close article reader"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5E6CA] border border-[#B4ADAD] text-xs font-semibold text-[#362323] hover:text-[#855B5B] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>

        {/* Article Content */}
        <article className="px-5 sm:px-10 py-8 sm:py-10 space-y-8">
          {/* Header */}
          <header className="space-y-4">
            <p className="text-xs text-[#6D6666]">
              {article.date} · {article.author}
            </p>

            <h1
              id="blog-reader-title"
              className="font-serif-editorial text-2xl sm:text-4xl font-semibold leading-[1.15] text-[#362323] text-balance-headline"
            >
              {article.title}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#362323]/80">
              {article.subtitle}
            </p>

            <p className="text-xs text-[#855B5B] font-medium">
              Featured cookies: {article.featuredCookies.join(' · ')}
            </p>
          </header>

          {/* Editorial Cover Image */}
          <div className="p-3 bg-[#F5E6CA] border border-[#B4ADAD] rounded-2xl">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#E4CB9E]">
              <SafeCookieImage
                src={article.coverImage}
                alt={article.coverAlt}
                className="w-full h-full object-cover"
                fallbackTitle={article.title}
              />
            </div>
            <p className="mt-2.5 px-1 font-handwritten text-xl text-[#855B5B]">
              {article.handwrittenNote}
            </p>
          </div>

          {/* Intro Paragraphs */}
          <div className="space-y-4 text-base sm:text-[17px] leading-[1.75] text-[#362323]/90">
            {article.intro.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Long-form Sections */}
          <div className="space-y-8">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="font-serif-editorial text-2xl font-semibold text-[#362323] pt-2">
                  {section.heading}
                </h2>

                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-base sm:text-[17px] leading-[1.75] text-[#362323]/90"
                  >
                    {para}
                  </p>
                ))}

                {section.pullQuote && (
                  <blockquote className="my-6 p-5 sm:p-6 rounded-xl bg-[#F5E6CA] border border-[#B4ADAD]/80 text-center">
                    <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#855B5B] leading-snug">
                      &ldquo;{section.pullQuote}&rdquo;
                    </p>
                  </blockquote>
                )}
              </section>
            ))}
          </div>

          {/* Closing Baker's Sign-off */}
          <div className="p-5 sm:p-6 rounded-xl bg-[#E4CB9E]/75 border border-[#B4ADAD]/70 space-y-2">
            <div className="flex items-center gap-2 text-[#855B5B]">
              <DoodleHeart className="w-4 h-4 shrink-0" />
              <span className="font-handwritten text-2xl">From our cooling rack to yours</span>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#362323]/85">
              {article.closingNote}
            </p>
          </div>

          {/* Prev / Next Article Switcher */}
          <footer className="pt-6 border-t border-[#B4ADAD]/70 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            {prevArticle ? (
              <a
                href={`/journal/${prevArticle.slug}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onSelectArticle(prevArticle);
                }}
                className="inline-flex items-center gap-2 text-left text-xs font-semibold text-[#362323] hover:text-[#855B5B] transition-colors cursor-pointer py-2"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span className="line-clamp-1">Previous: {prevArticle.title}</span>
              </a>
            ) : (
              <span />
            )}

            {nextArticle && (
              <a
                href={`/journal/${nextArticle.slug}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onSelectArticle(nextArticle);
                }}
                className="inline-flex items-center justify-end gap-2 text-right text-xs font-semibold text-[#855B5B] hover:text-[#362323] transition-colors cursor-pointer py-2"
              >
                <span className="line-clamp-1">Next: {nextArticle.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            )}
          </footer>
        </article>
      </div>
    </div>
  );
};
