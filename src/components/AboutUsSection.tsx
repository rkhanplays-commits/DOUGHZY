import React from 'react';
import { BROWN_BUTTER_IMAGE } from '../data/cookies';
import { SafeCookieImage } from './SafeCookieImage';
import { DoodleHeart, DoodleStar, MiniCookieIcon } from './HandDrawnAccents';

export const AboutUsSection: React.FC = () => {
  return (
    <section id="about-us" className="py-16 sm:py-24 bg-[#E4CB9E]/45">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Narrative Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#855B5B]">
              About Us · Our Kitchen Story
            </p>

            <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] text-[#362323] text-balance-headline">
              Behind every good cookie is a{' '}
              <span className="italic font-semibold text-[#855B5B]">little love.</span>
            </h1>

            <div className="space-y-4 text-base sm:text-lg leading-relaxed text-[#362323]/85">
              <p>
                DOUGHZY started with a simple love for baking and the belief that a really good
                cookie can make any day better. What began as a little kitchen experiment turned
                into a whole lot of dough, chocolate and happiness.
              </p>
              <p>
                Every batch is made with care, baked fresh and packed with love. No complicated
                things, just really good cookies.
              </p>
            </div>

            <div className="pt-2 flex items-center gap-3 text-[#855B5B]">
              <DoodleHeart className="w-5 h-5 shrink-0" />
              <span className="font-handwritten text-2xl">
                Happiness comes in cookie-shaped packages.
              </span>
            </div>

            {/* Find Us / Bakehouse Corner Details */}
            <div
              id="find-us"
              className="mt-6 pt-6 border-t border-[#B4ADAD]/70 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#855B5B] mb-1.5">
                  Find Our Cookie Corner
                </p>
                <p className="text-sm font-medium text-[#362323]">
                  42 Buttercup Lane, Old Bakehouse Quarter
                </p>
                <p className="text-sm text-[#362323]/75 mt-0.5">
                  Follow the smell of browned butter &amp; toasted cocoa.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#855B5B] mb-1.5">
                  Oven Hours
                </p>
                <p className="text-sm font-medium text-[#362323] tabular-nums">
                  Tue – Sun · 9:00 AM – 6:00 PM
                </p>
                <p className="text-sm text-[#362323]/75 mt-0.5">
                  Warm batches on the hour until sold out.
                </p>
              </div>
            </div>
          </div>

          {/* Large Warm Cookie Photograph */}
          <div className="lg:col-span-6 relative">
            <DoodleStar className="hidden sm:block absolute -top-4 -right-3 w-6 h-6 text-[#855B5B]/75 z-10" />
            <div className="bg-[#F5E6CA] border border-[#B4ADAD] rounded-2xl p-4 shadow-[0_16px_36px_-22px_rgba(54,35,35,0.25)]">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4CB9E]">
                <SafeCookieImage
                  src={BROWN_BUTTER_IMAGE}
                  alt="Thick brown butter chocolate chip cookie resting on a rustic stoneware plate"
                  className="w-full h-full object-cover"
                  fallbackTitle="DOUGHZY Bakehouse Classic"
                  sizes="(max-width: 1024px) 92vw, 560px"
                />
              </div>
              <div className="mt-3.5 px-1 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-[#855B5B]">
                  <MiniCookieIcon className="w-5 h-5 shrink-0" />
                  <span className="font-handwritten text-xl">
                    Life&apos;s too short for boring cookies.
                  </span>
                </div>
                <span className="text-xs text-[#6D6666] whitespace-nowrap shrink-0">
                  Homemade since Day 1
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
