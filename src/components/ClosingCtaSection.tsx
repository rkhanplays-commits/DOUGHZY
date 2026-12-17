import React from 'react';
import { DoodleHeart, DoodleStar, LargeBittenCookieIllustration } from './HandDrawnAccents';

interface ClosingCtaSectionProps {
  onOpenInquiry: () => void;
}

export const ClosingCtaSection: React.FC<ClosingCtaSectionProps> = ({ onOpenInquiry }) => {
  return (
    <section className="relative py-20 sm:py-28 bg-[#362323] text-[#EEDAB5] overflow-hidden">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10 text-center relative">
        {/* Decorative Cream Stars & Cookie Illustration */}
        <DoodleStar className="hidden sm:block absolute top-2 left-6 w-6 h-6 text-[#EEDAB5]/60" />
        <DoodleStar className="hidden sm:block absolute bottom-4 right-8 w-7 h-7 text-[#EEDAB5]/55" />
        <DoodleHeart className="hidden sm:block absolute top-8 right-16 w-5 h-5 text-[#855B5B]" />

        <div className="flex justify-center mb-6">
          <LargeBittenCookieIllustration className="w-20 h-20 sm:w-24 sm:h-24 text-[#EEDAB5]" />
        </div>

        <p className="font-handwritten text-2xl sm:text-[28px] text-[#EEDAB5]/85 mb-3">
          Freshly baked, dangerously irresistible.
        </p>

        <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[56px] leading-[1.1] text-[#EEDAB5] text-balance-headline mb-4">
          Got a cookie{' '}
          <span className="italic font-semibold">craving?</span>
        </h1>

        <p className="text-lg sm:text-xl text-[#EEDAB5]/80 max-w-md mx-auto mb-8">
          We&apos;ve got just the thing.
        </p>

        <a
          href="/contact"
          aria-label="Contact DOUGHZY cookie boutique and view bakehouse hours"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onOpenInquiry();
          }}
          className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-[#855B5B] text-[#EEDAB5] text-sm font-semibold tracking-wider hover:bg-[#EEDAB5] hover:text-[#362323] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EEDAB5]"
        >
          LET&apos;S GET COOKIE-ING
        </a>
      </div>
    </section>
  );
};
