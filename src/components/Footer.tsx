import React from 'react';
import { MiniCookieIcon } from './HandDrawnAccents';

interface FooterProps {
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInquiry }) => {
  return (
    <footer className="bg-[#EEDAB5] text-[#362323] border-t border-[#B4ADAD]/70 pt-14 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#B4ADAD]/60">
          {/* Brand Lockup */}
          <div className="space-y-2">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-serif-editorial italic font-bold text-3xl text-[#362323]"
            >
              <span>DOUGHZY</span>
              <MiniCookieIcon className="w-6 h-6 text-[#855B5B]" />
            </a>
            <p className="font-handwritten text-xl text-[#855B5B]">
              A little dough, a lot of love.
            </p>
          </div>

          {/* Quiet Editorial Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-6 sm:gap-8 text-sm font-medium text-[#362323]/85"
          >
            <button
              type="button"
              onClick={onOpenInquiry}
              className="hover:text-[#855B5B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Instagram
            </button>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="hover:text-[#855B5B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Contact
            </button>
            <a
              href="#our-cookies"
              className="hover:text-[#855B5B] transition-colors whitespace-nowrap shrink-0"
            >
              Our Cookies
            </a>
            <a
              href="#journal"
              className="hover:text-[#855B5B] transition-colors whitespace-nowrap shrink-0"
            >
              Journal
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6D6666]">
          <p>© {new Date().getFullYear()} DOUGHZY. All rights reserved.</p>
          <p className="font-handwritten text-lg text-[#855B5B]">
            Made with love, baked with butter.
          </p>
        </div>
      </div>
    </footer>
  );
};
