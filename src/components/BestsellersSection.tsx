import React from 'react';
import { BESTSELLER_IDS, COOKIE_COLLECTION, CookieItem } from '../data/cookies';
import { SafeCookieImage } from './SafeCookieImage';
import { DoodleHeart, DoodleStar } from './HandDrawnAccents';

interface BestsellersSectionProps {
  onSelectCookie: (cookie: CookieItem) => void;
}

export const BestsellersSection: React.FC<BestsellersSectionProps> = ({ onSelectCookie }) => {
  const bestsellers = BESTSELLER_IDS.map((id) =>
    COOKIE_COLLECTION.find((c) => c.id === id)
  ).filter((c): c is CookieItem => Boolean(c));

  const handwrittenLabels = [
    'Most loved classic!',
    'Molten hazelnut dream',
    'Pure fudgy bliss',
  ];

  return (
    <section
      id="bestsellers"
      className="py-16 sm:py-24 bg-[#E4CB9E]/55 border-b border-[#B4ADAD]/55"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#855B5B]">
              House Favourites · Bakehouse Trio
            </p>
            <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.1] text-[#362323] text-balance-headline">
              The ones everyone&apos;s{' '}
              <span className="italic font-semibold text-[#855B5B]">talking about.</span>
            </h1>
          </div>

          <div className="inline-flex items-center gap-2 text-[#855B5B]">
            <DoodleHeart className="w-4 h-4 shrink-0" />
            <p className="font-handwritten text-2xl sm:text-[26px] text-[#362323]">
              Your cravings called. They want these.
            </p>
          </div>
        </div>

        {/* 3 Standout Bestsellers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bestsellers.map((cookie, idx) => (
            <article
              key={cookie.id}
              className="group flex flex-col bg-[#F5E6CA] border border-[#B4ADAD] rounded-2xl p-5"
            >
              {/* Handwritten Bestseller Label Above Photo */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="inline-flex items-center gap-1.5 text-[#855B5B]">
                  <DoodleStar className="w-4 h-4 shrink-0" />
                  <span className="font-handwritten text-xl">
                    {handwrittenLabels[idx] || cookie.bestsellerNote}
                  </span>
                </div>
                <span className="text-xs font-medium text-[#6D6666] tabular-nums">
                  0{idx + 1}
                </span>
              </div>

              {/* Large Product Photography */}
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4CB9E] mb-5">
                <SafeCookieImage
                  src={cookie.image}
                  alt={cookie.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  fallbackTitle={cookie.name}
                />
              </div>

              {/* Oversized Editorial Title + Price */}
              <div className="flex items-baseline justify-between gap-3 mb-2">
                <h3 className="font-serif-editorial text-2xl sm:text-[26px] font-semibold leading-tight text-[#362323]">
                  {cookie.name}
                </h3>
                <span className="text-base font-semibold text-[#855B5B] tabular-nums shrink-0">
                  {cookie.price}
                </span>
              </div>

              <p className="text-xs uppercase tracking-[0.14em] text-[#6D6666] mb-3">
                {cookie.category}
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-[#362323]/80 flex-1 mb-4">
                {cookie.description}
              </p>

              <a
                href={`/our-cookies/${cookie.id}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onSelectCookie(cookie);
                }}
                className="self-start text-sm font-semibold text-[#855B5B] hover:text-[#362323] underline underline-offset-4 decoration-[#855B5B]/50 hover:decoration-[#362323] transition-colors cursor-pointer py-1"
              >
                Explore {cookie.name} →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
