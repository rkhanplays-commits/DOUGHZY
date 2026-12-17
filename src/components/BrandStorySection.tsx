import React from 'react';
import { STORY_IMAGE } from '../data/cookies';
import { SafeCookieImage } from './SafeCookieImage';
import { DoodleHeart, DoodleStar, DoodleSwirlArrow } from './HandDrawnAccents';

export const BrandStorySection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 border-b border-[#B4ADAD]/55">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Asymmetrical Portrait Visual */}
          <div className="lg:col-span-5 relative">
            <div className="max-w-md mx-auto lg:mx-0">
              <div className="p-3 bg-[#F5E6CA] border border-[#B4ADAD] rounded-t-[140px] rounded-b-2xl">
                <div className="aspect-[3/4] overflow-hidden rounded-t-[130px] rounded-b-xl bg-[#E4CB9E]">
                  <SafeCookieImage
                    src={STORY_IMAGE}
                    alt="Fresh chocolate chunk cookies cooling on parchment beside melted dark chocolate"
                    className="w-full h-full object-cover"
                    fallbackTitle="Freshly Baked Daily"
                    sizes="(max-width: 1024px) 88vw, 440px"
                    width={600}
                    height={800}
                  />
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between px-2">
                <span className="font-handwritten text-xl text-[#855B5B]">
                  fresh off the cooling rack
                </span>
                <DoodleStar className="w-4 h-4 text-[#855B5B]/75" />
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#855B5B]">
              A little introduction · Homemade at heart
            </p>

            <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[44px] leading-[1.15] text-[#362323] text-balance-headline">
              A little{' '}
              <span className="italic font-semibold text-[#855B5B]">something sweet...</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#362323]/85 max-w-2xl">
              We believe the best moments come with something freshly baked. From buttery classics
              to rich chocolatey indulgences, every DOUGHZY cookie is made to bring a little
              happiness to your everyday.
            </p>

            {/* Handwritten Note Callout */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <DoodleSwirlArrow className="w-12 h-7 text-[#855B5B] shrink-0" />
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#F5E6CA] border border-[#B4ADAD]/80 rounded-lg -rotate-1">
                <DoodleHeart className="w-4 h-4 text-[#855B5B] shrink-0" />
                <span className="font-handwritten text-xl sm:text-2xl text-[#362323]">
                  Warning: may cause cookie cravings ♡
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#B4ADAD]/55 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-serif-editorial italic text-xl text-[#362323]">Browned Butter</p>
                <p className="text-sm text-[#362323]/75 mt-1">
                  Simmered slowly until nutty, aromatic, and deeply golden.
                </p>
              </div>
              <div>
                <p className="font-serif-editorial italic text-xl text-[#362323]">Gooey Centres</p>
                <p className="text-sm text-[#362323]/75 mt-1">
                  Pulled from the oven just before the middles finish setting.
                </p>
              </div>
              <div>
                <p className="font-serif-editorial italic text-xl text-[#362323]">No Shortcuts</p>
                <p className="text-sm text-[#362323]/75 mt-1">
                  24-hour rested dough for chewy edges and rich flavour.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
