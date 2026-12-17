import React from 'react';
import { CrumbledCookieIllustration, DoodleHeart, DoodleStar } from './HandDrawnAccents';

interface NotFoundPageProps {
  requestedPath: string;
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  requestedPath,
  onNavigate,
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      aria-labelledby="not-found-heading"
      className="relative py-16 sm:py-24 lg:py-28 min-h-[calc(100vh-14rem)] flex items-center justify-center overflow-hidden"
    >
      <div className="max-w-[760px] w-full mx-auto px-4 sm:px-6">
        <div className="relative bg-[#F5E6CA] border border-[#B4ADAD] rounded-2xl p-8 sm:p-12 lg:p-14 text-center shadow-[0_18px_40px_-24px_rgba(54,35,35,0.22)]">
          {/* Subtle hand-drawn corner accents */}
          <DoodleStar className="hidden sm:block absolute top-6 left-6 w-5 h-5 text-[#855B5B]/75" />
          <DoodleHeart className="hidden sm:block absolute top-6 right-6 w-5 h-5 text-[#855B5B]/75" />

          <div className="flex justify-center mb-5 text-[#362323]">
            <CrumbledCookieIllustration className="w-28 h-24 sm:w-32 sm:h-28" />
          </div>

          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#855B5B] mb-3 tabular-nums">
            Error 404 · Fresh Batch Not Found
          </p>

          <h1
            id="not-found-heading"
            className="font-serif-editorial text-3xl sm:text-5xl leading-[1.12] text-[#362323] text-balance-headline mb-4"
          >
            Oops! This cookie{' '}
            <span className="italic font-semibold text-[#855B5B]">crumbled.</span>
          </h1>

          <p className="font-handwritten text-2xl sm:text-[26px] text-[#855B5B] mb-4">
            Someone nibbled this crumb right off the cooling rack ♡
          </p>

          <p className="text-base sm:text-lg leading-relaxed text-[#362323]/80 max-w-lg mx-auto mb-3">
            The page you&apos;re looking for might have moved, changed names, or never left the
            mixing bowl. Let&apos;s get you back to the warm trays.
          </p>

          {requestedPath && requestedPath !== '/' && (
            <p className="text-xs text-[#6D6666] mb-8 break-all">
              Requested address: <span className="font-medium text-[#362323]/75">{requestedPath}</span>
            </p>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-2">
            <a
              href="/"
              aria-label="Return to the DOUGHZY homepage"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-[#855B5B] text-[#EEDAB5] text-sm font-semibold tracking-wider hover:bg-[#362323] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#362323]"
            >
              RETURN TO HOMEPAGE
            </a>

            <a
              href="/our-cookies"
              aria-label="Browse all 12 DOUGHZY handmade cookie flavours"
              onClick={(e) => handleLinkClick(e, '/our-cookies')}
              className="text-sm font-medium text-[#362323] hover:text-[#855B5B] underline underline-offset-4 decoration-[#B4ADAD] hover:decoration-[#855B5B] transition-colors whitespace-nowrap shrink-0 py-2"
            >
              Explore our 12-cookie menu
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-[#B4ADAD]/55 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#6D6666]">
            <a
              href="/bestsellers"
              onClick={(e) => handleLinkClick(e, '/bestsellers')}
              className="hover:text-[#855B5B] transition-colors"
            >
              View house bestsellers
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/journal"
              onClick={(e) => handleLinkClick(e, '/journal')}
              className="hover:text-[#855B5B] transition-colors"
            >
              Read the cookie journal
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/find-us"
              onClick={(e) => handleLinkClick(e, '/find-us')}
              className="hover:text-[#855B5B] transition-colors"
            >
              Find our cookie corner
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
