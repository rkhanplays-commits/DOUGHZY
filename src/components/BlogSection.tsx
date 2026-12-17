import React, { useState } from 'react';
import { BLOG_ARTICLES, BlogArticle } from '../data/blogArticles';
import { SafeCookieImage } from './SafeCookieImage';
import { DoodleHeart, DoodleStar, MiniCookieIcon } from './HandDrawnAccents';

interface BlogSectionProps {
  onSelectArticle: (article: BlogArticle) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onSelectArticle }) => {
  const [activeInlineIndex, setActiveInlineIndex] = useState(0);
  const activeArticle = BLOG_ARTICLES[activeInlineIndex];

  return (
    <section
      id="journal"
      className="py-16 sm:py-24 border-b border-[#B4ADAD]/55"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-[#855B5B]">
              <DoodleStar className="w-4 h-4 shrink-0" />
              <span className="text-xs font-medium tracking-[0.16em] uppercase">
                The DOUGHZY Journal · Bakery Stories &amp; Notes
              </span>
            </div>
            <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] text-[#362323] text-balance-headline">
              Notes from the{' '}
              <span className="italic font-semibold text-[#855B5B]">cookie boutique.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#362323]/80">
              Long-form stories on browned butter, molten cocoa centres, and how classic desserts
              become your favourite handmade cookies.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-[#855B5B]">
            <MiniCookieIcon className="w-5 h-5 shrink-0" />
            <p className="font-handwritten text-2xl text-[#362323]">
              Grab a warm cookie &amp; read along ♡
            </p>
          </div>
        </div>

        {/* 3 Long-Form Editorial Article Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-14">
          {BLOG_ARTICLES.map((article, idx) => (
            <article
              key={article.id}
              className="group flex flex-col bg-[#F5E6CA] border border-[#B4ADAD]/80 rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#855B5B]/75"
            >
              {/* Cover Image */}
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4CB9E] mb-4">
                <SafeCookieImage
                  src={article.coverImage}
                  alt={article.coverAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  fallbackTitle={article.title}
                />
              </div>

              {/* Clean Unboxed Metadata (Zero Pill Boxes) */}
              <div className="flex items-center justify-between gap-2 text-xs text-[#6D6666] mb-2">
                <div className="flex items-center gap-2 truncate">
                  <span className="font-semibold uppercase tracking-[0.12em] text-[#855B5B]">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{article.readTime}</span>
                </div>
                <span className="tabular-nums shrink-0">0{idx + 1}</span>
              </div>

              {/* Article Headline as H1 inside semantic <article> */}
              <h1 className="font-serif-editorial text-xl sm:text-[22px] font-semibold leading-snug text-[#362323] mb-3">
                {article.title}
              </h1>

              {/* Excerpt */}
              <p className="text-sm leading-relaxed text-[#362323]/80 flex-1 mb-4">
                {article.excerpt}
              </p>

              {/* Unboxed Featured Cookies Line */}
              <p className="text-xs text-[#6D6666] leading-relaxed mb-4">
                <span className="font-semibold text-[#362323]">Inside: </span>
                {article.featuredCookies.join(' · ')}
              </p>

              {/* Read Action */}
              <div className="pt-3.5 border-t border-[#B4ADAD]/55 flex items-center justify-between gap-3">
                <span className="font-handwritten text-lg text-[#855B5B] truncate">
                  {article.handwrittenNote}
                </span>
                <a
                  href={`/journal/${article.slug}`}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onSelectArticle(article);
                  }}
                  className="text-xs font-semibold text-[#855B5B] hover:text-[#362323] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#855B5B]"
                >
                  {article.ctaLabel} →
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Inline Full-Article Editorial Reader (exposes Q&A H2 headings directly in page DOM for SEO & reading) */}
        <div className="bg-[#F5E6CA] border border-[#B4ADAD] rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#B4ADAD]/60">
            <div
              role="tablist"
              aria-label="Choose a journal article to read"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E4CB9E] border border-[#B4ADAD]/70 rounded-xl"
            >
              {BLOG_ARTICLES.map((item, idx) => {
                const isActive = idx === activeInlineIndex;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveInlineIndex(idx)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#855B5B] text-[#EEDAB5]'
                        : 'text-[#362323]/80 hover:text-[#362323] hover:bg-[#EEDAB5]/60'
                    }`}
                  >
                    Article 0{idx + 1} · {item.category}
                  </button>
                );
              })}
            </div>

            <a
              href={`/journal/${activeArticle.slug}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onSelectArticle(activeArticle);
              }}
              className="text-xs font-semibold text-[#855B5B] hover:text-[#362323] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              {activeArticle.ctaLabel} in reader →
            </a>
          </div>

          <article className="max-w-3xl mx-auto space-y-6">
            <header className="space-y-3">
              <p className="text-xs text-[#6D6666]">
                {activeArticle.date} · {activeArticle.author} · {activeArticle.readTime}
              </p>
              <h1 className="font-serif-editorial text-2xl sm:text-4xl font-semibold leading-[1.15] text-[#362323] text-balance-headline">
                {activeArticle.title}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#362323]/80">
                {activeArticle.subtitle}
              </p>
            </header>

            <div className="space-y-4 text-base leading-[1.75] text-[#362323]/90">
              {activeArticle.intro.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="space-y-7 pt-2">
              {activeArticle.sections.map((section, idx) => (
                <section key={idx} className="space-y-3">
                  <h2 className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#362323]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className="text-base leading-[1.75] text-[#362323]/90">
                      {para}
                    </p>
                  ))}
                  {section.pullQuote && (
                    <blockquote className="my-5 p-5 rounded-xl bg-[#EEDAB5] border border-[#B4ADAD]/80 text-center">
                      <p className="font-serif-editorial italic text-lg sm:text-xl text-[#855B5B]">
                        &ldquo;{section.pullQuote}&rdquo;
                      </p>
                    </blockquote>
                  )}
                </section>
              ))}
            </div>

            <div className="p-5 rounded-xl bg-[#E4CB9E]/65 border border-[#B4ADAD]/70 space-y-1.5">
              <div className="flex items-center gap-2 text-[#855B5B]">
                <DoodleHeart className="w-4 h-4 shrink-0" />
                <span className="font-handwritten text-xl">Baker&apos;s Closing Note</span>
              </div>
              <p className="text-sm leading-relaxed text-[#362323]/85">
                {activeArticle.closingNote}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
