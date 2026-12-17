import React from 'react';
import { HERO_IMAGE } from '../data/cookies';
import { SafeCookieImage } from './SafeCookieImage';
import { DoodleHeart, DoodleStar, DoodleUnderline, MiniCookieIcon } from './HandDrawnAccents';

interface HeroSectionProps {
  onNavigate: (path: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      id="home"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 border-b border-[#B4ADAD]/55 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-6 lg:pr-4">
            <div className="inline-flex items-center gap-2 text-[#855B5B]">
              <DoodleHeart className="w-4 h-4 shrink-0" />
              <p className="font-handwritten text-xl sm:text-2xl tracking-wide">
                Made with love &amp; a whole lot of chocolate.
              </p>
            </div>

            <h1 className="font-serif-editorial text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.08] tracking-tight text-[#362323] text-balance-headline">
              Life is better with a{' '}
              <span className="relative inline-block italic font-semibold text-[#855B5B]">
                little dough.
                <DoodleUnderline className="absolute -bottom-2 left-0 w-full h-3 text-[#855B5B]/75" />
              </span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#362323]/85 max-w-xl">
              Freshly baked, irresistibly gooey and made to make your day a little sweeter.
              Welcome to your new favourite cookie corner.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <a
                href="/our-cookies"
                aria-label="Explore our 12 handmade cookie flavours"
                onClick={(e) => handleLinkClick(e, '/our-cookies')}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[#855B5B] text-[#EEDAB5] text-sm font-semibold tracking-wider hover:bg-[#362323] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#362323]"
              >
                EXPLORE OUR COOKIES
              </a>

              <a
                href="/bestsellers"
                onClick={(e) => handleLinkClick(e, '/bestsellers')}
                className="text-sm font-medium text-[#362323] hover:text-[#855B5B] underline underline-offset-4 decoration-[#B4ADAD] hover:decoration-[#855B5B] transition-colors whitespace-nowrap shrink-0 py-2"
              >
                Explore our bestselling cookies
              </a>
            </div>

            <div className="pt-4 flex items-center gap-3 text-xs tracking-wide text-[#6D6666]">
              <span>Small-batch baked daily</span>
              <span aria-hidden="true">·</span>
              <span>Real cultured butter</span>
              <span aria-hidden="true">·</span>
              <span>70% dark chocolate pools</span>
            </div>
          </div>

          {/* Visual Showcase Column */}
          <div className="lg:col-span-6 relative">
            {/* Subtle hand-drawn editorial doodles around hero image */}
            <DoodleStar className="hidden sm:block absolute -top-5 -left-4 w-7 h-7 text-[#855B5B]/75 z-10" />
            <DoodleStar className="hidden sm:block absolute top-10 -right-5 w-5 h-5 text-[#362323]/60 z-10" />

            <div className="relative p-3 sm:p-4 bg-[#F5E6CA] border border-[#B4ADAD] rounded-2xl shadow-[0_18px_40px_-24px_rgba(54,35,35,0.28)]">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4CB9E]">
                <SafeCookieImage
                  src={HERO_IMAGE}
                  alt="Stacked chocolate chip cookies on a ceramic plate with one broken open"
                  className="w-full h-full object-cover"
                  fallbackTitle="DOUGHZY Signature Stack"
                  priority
                  sizes="(max-width: 1024px) 92vw, 560px"
                  width={800}
                  height={600}
                />
              </div>

              {/* Handwritten margin annotation below photo */}
              <div className="mt-3 px-1 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-[#855B5B]">
                  <MiniCookieIcon className="w-5 h-5 shrink-0" />
                  <span className="font-handwritten text-xl">
                    Golden crisp edges, molten middle ♡
                  </span>
                </div>
                <span className="text-xs text-[#6D6666] whitespace-nowrap shrink-0">
                  Batch 01 · Morning Bake
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
