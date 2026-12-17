import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MiniCookieIcon } from './HandDrawnAccents';

interface NavbarProps {
  onOpenInquiry: () => void;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/', ariaLabel: 'DOUGHZY cookie boutique home' },
    { label: 'Our Cookies', href: '/our-cookies', ariaLabel: 'Explore the 12-flavour cookie menu' },
    { label: 'Journal', href: '/journal', ariaLabel: 'Read the DOUGHZY cookie journal' },
    { label: 'About Us', href: '/about-us', ariaLabel: 'Learn about DOUGHZY kitchen story' },
    { label: 'Find Us', href: '/find-us', ariaLabel: 'Find DOUGHZY cookie corner hours and address' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#EEDAB5]/95 backdrop-blur-xs border-b border-[#B4ADAD]/70">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="DOUGHZY cookie boutique home"
          className="font-serif-editorial italic font-bold text-2xl sm:text-[26px] tracking-tight text-[#362323] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#855B5B]"
        >
          DOUGHZY
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium text-[#362323]/85"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-label={link.ariaLabel}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#855B5B] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#855B5B] after:transition-all after:duration-150 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#855B5B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Decorative cookie + single CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            aria-label="Contact DOUGHZY cookie boutique and view bakehouse hours"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onOpenInquiry();
            }}
            className="hidden sm:inline-flex items-center gap-2.5 text-sm font-medium text-[#362323] hover:text-[#855B5B] transition-colors duration-150 py-2 px-3 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#855B5B]"
          >
            <MiniCookieIcon className="w-6 h-6 text-[#855B5B] shrink-0" />
            <span className="border-b border-[#855B5B]/60 pb-0.5">Let&apos;s Talk Cookies</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#362323] hover:text-[#855B5B] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#B4ADAD]/60 bg-[#F5E6CA] px-6 py-5 space-y-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-label={link.ariaLabel}
                onClick={(e) => {
                  setMobileOpen(false);
                  handleLinkClick(e, link.href);
                }}
                className="text-base font-medium text-[#362323] hover:text-[#855B5B] py-1.5"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#B4ADAD]/50">
            <a
              href="/contact"
              aria-label="Contact DOUGHZY cookie boutique and view bakehouse hours"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                setMobileOpen(false);
                onOpenInquiry();
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#855B5B] py-2 cursor-pointer"
            >
              <MiniCookieIcon className="w-5 h-5" />
              <span>Let&apos;s Talk Cookies</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
