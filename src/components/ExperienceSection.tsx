import React from 'react';
import {
  DOUBLE_FUDGE_IMAGE,
  EXPERIENCE_POUR_IMAGE,
  HERO_IMAGE,
  NUTELLA_STUFFED_IMAGE,
  STORY_IMAGE,
} from '../data/cookies';
import { SafeCookieImage } from './SafeCookieImage';
import { DoodleHeart, DoodleStar, MiniCookieIcon } from './HandDrawnAccents';

export const ExperienceSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 border-b border-[#B4ADAD]/55 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#855B5B]">
              The DOUGHZY Experience · Bakehouse Scrapbook
            </p>
            <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] text-[#362323] text-balance-headline">
              Not just cookies.{' '}
              <span className="italic font-semibold text-[#855B5B]">A whole mood.</span>
            </h1>
          </div>

          <p className="font-handwritten text-2xl text-[#855B5B] max-w-xs">
            Warm trays, glossy chocolate pours &amp; ribbons tied by hand ♡
          </p>
        </div>

        {/* Pinterest-Inspired Scrapbook Collage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Card 1: Large Chocolate Pour & Box of Assorted Cookies + Dough */}
          <figure className="md:col-span-7 bg-[#F5E6CA] border border-[#B4ADAD] rounded-2xl p-4 lg:-rotate-1 shadow-[0_14px_32px_-20px_rgba(54,35,35,0.22)]">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4CB9E]">
              <SafeCookieImage
                src={EXPERIENCE_POUR_IMAGE}
                alt="Spoon drizzling melted dark chocolate over an open box of assorted cookies"
                className="w-full h-full object-cover"
                fallbackTitle="Assorted Cookie Box & Chocolate Drizzle"
                sizes="(max-width: 768px) 92vw, 660px"
              />
            </div>
            <figcaption className="mt-3.5 px-1 flex items-center justify-between gap-4">
              <span className="font-handwritten text-2xl text-[#362323]">
                Made for the chocolate obsessed.
              </span>
              <span className="text-xs text-[#6D6666] whitespace-nowrap shrink-0">
                Assorted Gift Box · Hand-packed
              </span>
            </figcaption>
          </figure>

          {/* Right Column Stacked Scrapbook Moments */}
          <div className="md:col-span-5 space-y-6 lg:space-y-8">
            {/* Card 2: Broken Nutella / Gooey Pull */}
            <figure className="bg-[#F5E6CA] border border-[#B4ADAD] rounded-2xl p-4 lg:rotate-1">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4CB9E]">
                <SafeCookieImage
                  src={NUTELLA_STUFFED_IMAGE}
                  alt="Hand lifting half of a warm cookie oozing molten hazelnut chocolate cream"
                  className="w-full h-full object-cover"
                  fallbackTitle="Broken Warm Cookie"
                />
              </div>
              <figcaption className="mt-3 px-1 flex items-center justify-between gap-2">
                <span className="font-handwritten text-xl text-[#855B5B]">
                  One bite is never enough.
                </span>
                <DoodleHeart className="w-4 h-4 text-[#855B5B] shrink-0" />
              </figcaption>
            </figure>

            {/* Recipe Note Scrapbook Card */}
            <div className="bg-[#E4CB9E] border border-[#B4ADAD] rounded-2xl p-6 space-y-3 lg:-rotate-1">
              <div className="flex items-center justify-between text-[#855B5B]">
                <div className="flex items-center gap-2">
                  <MiniCookieIcon className="w-5 h-5" />
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                    Baker&apos;s Note
                  </span>
                </div>
                <DoodleStar className="w-4 h-4" />
              </div>
              <p className="font-serif-editorial italic text-xl text-[#362323] leading-snug">
                &ldquo;Chilled for twenty-four hours, baked at high heat until the edges turn toffee-crisp.&rdquo;
              </p>
              <p className="font-handwritten text-lg text-[#6D6666]">
                — Doughzy Morning Ritual
              </p>
            </div>
          </div>

          {/* Bottom Row Scrapbook Strip */}
          <figure className="md:col-span-4 bg-[#F5E6CA] border border-[#B4ADAD] rounded-2xl p-3.5 lg:rotate-1">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4CB9E]">
              <SafeCookieImage
                src={STORY_IMAGE}
                alt="Chocolate chunk cookies resting on parchment paper beside a spoon of chocolate"
                className="w-full h-full object-cover"
                fallbackTitle="Fresh Out of the Oven"
              />
            </div>
            <figcaption className="mt-3 px-1 font-handwritten text-xl text-[#362323]">
              Fresh out of the oven.
            </figcaption>
          </figure>

          <figure className="md:col-span-4 bg-[#F5E6CA] border border-[#B4ADAD] rounded-2xl p-3.5 lg:-rotate-1">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4CB9E]">
              <SafeCookieImage
                src={DOUBLE_FUDGE_IMAGE}
                alt="Broken double chocolate cookie showing gooey dark fudge crumbs on parchment"
                className="w-full h-full object-cover"
                fallbackTitle="Double Chocolate Fudgy"
              />
            </div>
            <figcaption className="mt-3 px-1 font-handwritten text-xl text-[#855B5B]">
              Rich cocoa &amp; molten chunks.
            </figcaption>
          </figure>

          <figure className="md:col-span-4 bg-[#F5E6CA] border border-[#B4ADAD] rounded-2xl p-3.5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4CB9E]">
              <SafeCookieImage
                src={HERO_IMAGE}
                alt="Warm chocolate chip cookies stacked beside a melted chocolate centre"
                className="w-full h-full object-cover"
                fallbackTitle="Stacked & Ready"
              />
            </div>
            <figcaption className="mt-3 px-1 font-handwritten text-xl text-[#362323]">
              Stacked high for sharing (or not).
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
