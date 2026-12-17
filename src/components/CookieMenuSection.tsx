import React, { useState } from 'react';
import { COOKIE_COLLECTION, CookieFilterGroup, CookieItem } from '../data/cookies';
import { SafeCookieImage } from './SafeCookieImage';
import { CookiePortraitIllustration } from './CookiePortraitIllustration';
import { DoodleStar } from './HandDrawnAccents';

interface CookieMenuSectionProps {
  onSelectCookie: (cookie: CookieItem) => void;
}

const FILTER_TABS: { id: CookieFilterGroup; label: string }[] = [
  { id: 'all', label: 'All 12 Cookies' },
  { id: 'chocolate', label: 'Chocolate Lovers' },
  { id: 'gooey', label: 'Stuffed & Gooey' },
  { id: 'sweet', label: 'Classic & Sweet' },
];

export const CookieMenuSection: React.FC<CookieMenuSectionProps> = ({ onSelectCookie }) => {
  const [activeFilter, setActiveFilter] = useState<CookieFilterGroup>('all');

  const filteredCookies = COOKIE_COLLECTION.filter((cookie) =>
    cookie.filterGroups.includes(activeFilter)
  );

  return (
    <section id="our-cookies" className="py-16 sm:py-24 border-b border-[#B4ADAD]/55">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading & Subheading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-[#855B5B]">
              <DoodleStar className="w-4 h-4 shrink-0" />
              <span className="text-xs font-medium tracking-[0.16em] uppercase">
                The Cookie Menu · 12 Daily Bakes
              </span>
            </div>
            <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-[#362323] text-balance-headline">
              Meet your new{' '}
              <span className="italic font-semibold text-[#855B5B]">favourites.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#362323]/80">
              Handcrafted happiness, one cookie at a time.
            </p>
          </div>

          {/* Interactive Flavour Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter cookies by mood"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#E4CB9E] border border-[#B4ADAD]/70 rounded-xl self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#855B5B] text-[#EEDAB5]'
                      : 'text-[#362323]/80 hover:text-[#362323] hover:bg-[#EEDAB5]/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Desktop / 2-Column Tablet & Mobile Curated Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredCookies.map((cookie) => (
            <article
              key={cookie.id}
              className="group flex flex-col bg-[#F5E6CA] border border-[#B4ADAD]/75 rounded-2xl p-4 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#855B5B]/70"
            >
              {/* Visual Frame: 4:3 uniform aspect */}
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4CB9E] mb-4">
                {cookie.image ? (
                  <SafeCookieImage
                    src={cookie.image}
                    alt={`${cookie.name} freshly baked cookie`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle={cookie.name}
                  />
                ) : (
                  <CookiePortraitIllustration
                    variant={cookie.illustrationVariant!}
                    title={cookie.name}
                  />
                )}
              </div>

              {/* Unboxed Metadata Line (Zero Pill Boxes) */}
              <div className="flex items-center justify-between gap-3 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#855B5B] mb-1.5">
                <span className="truncate">{cookie.category}</span>
                <span className="tabular-nums text-[#362323] text-sm font-semibold tracking-normal shrink-0">
                  {cookie.price}
                </span>
              </div>

              {/* Cookie Name */}
              <h3 className="text-lg font-bold text-[#362323] leading-snug mb-2">
                {cookie.name}
              </h3>

              {/* Tempting Description */}
              <p className="text-sm leading-relaxed text-[#362323]/80 flex-1 mb-4">
                {cookie.description}
              </p>

              {/* Editorial Tasting Note Action */}
              <div className="pt-3 border-t border-[#B4ADAD]/55 flex items-center justify-between">
                <span className="font-handwritten text-base text-[#6D6666]">
                  small-batch bake
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCookie(cookie)}
                  className="text-xs font-semibold text-[#855B5B] hover:text-[#362323] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#855B5B]"
                >
                  Tasting notes →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
