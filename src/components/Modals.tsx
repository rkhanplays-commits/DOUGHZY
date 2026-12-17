import React, { useEffect, useState } from 'react';
import { Check, Copy, Instagram, Mail, MapPin, X } from 'lucide-react';
import { CookieItem } from '../data/cookies';
import { SafeCookieImage } from './SafeCookieImage';
import { DoodleHeart, MiniCookieIcon } from './HandDrawnAccents';

interface CookieTastingModalProps {
  cookie: CookieItem | null;
  onClose: () => void;
}

export const CookieTastingModal: React.FC<CookieTastingModalProps> = ({ cookie, onClose }) => {
  useEffect(() => {
    if (!cookie) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [cookie, onClose]);

  if (!cookie) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#362323]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tasting-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#EEDAB5] border border-[#B4ADAD] rounded-2xl p-5 sm:p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close tasting note"
          className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#F5E6CA] border border-[#B4ADAD] text-[#362323] hover:text-[#855B5B] transition-colors cursor-pointer z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4CB9E] mb-5">
          <SafeCookieImage
            src={cookie.image}
            alt={cookie.imageAlt}
            className="w-full h-full object-cover"
            fallbackTitle={cookie.name}
          />
        </div>

        <div className="flex items-center justify-between gap-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#855B5B] mb-1.5">
          <span>{cookie.category}</span>
          <span className="tabular-nums text-sm text-[#362323]">{cookie.price}</span>
        </div>

        <h3
          id="tasting-modal-title"
          className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#362323] mb-2"
        >
          {cookie.name}
        </h3>

        <p className="text-sm sm:text-base leading-relaxed text-[#362323]/85 mb-5">
          {cookie.description}
        </p>

        <div className="space-y-3 p-4 rounded-xl bg-[#F5E6CA] border border-[#B4ADAD]/70">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#855B5B]">
              Tasting Profile
            </p>
            <p className="text-sm text-[#362323] mt-0.5">{cookie.tastingNote}</p>
          </div>
          <div className="pt-2 border-t border-[#B4ADAD]/50">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#855B5B]">
              How We Enjoy It
            </p>
            <p className="text-sm text-[#362323] mt-0.5">{cookie.warmTip}</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-[#855B5B]">
          <span className="font-handwritten text-xl">Baked with love, eaten with joy ♡</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#855B5B] text-[#EEDAB5] text-xs font-semibold hover:bg-[#362323] transition-colors cursor-pointer"
          >
            Back to Cookie Menu
          </button>
        </div>
      </div>
    </div>
  );
};

interface BakehouseInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BakehouseInquiryModal: React.FC<BakehouseInquiryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@doughzy.cookies');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#362323]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#EEDAB5] border border-[#B4ADAD] rounded-2xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close bakehouse details"
          className="absolute top-4 right-4 w-10 h-10 inline-flex items-center justify-center rounded-full bg-[#F5E6CA] border border-[#B4ADAD] text-[#362323] hover:text-[#855B5B] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-[#855B5B] mb-2">
          <MiniCookieIcon className="w-6 h-6" />
          <span className="font-handwritten text-2xl">Say hello to our ovens</span>
        </div>

        <h3
          id="inquiry-modal-title"
          className="font-serif-editorial text-3xl text-[#362323] mb-2"
        >
          Let&apos;s talk{' '}
          <span className="italic font-semibold text-[#855B5B]">cookies.</span>
        </h3>

        <p className="text-sm leading-relaxed text-[#362323]/80 mb-6">
          Drop by our cookie corner for warm batches straight from the tray, or reach out for
          gift boxes and sunny afternoon catch-ups.
        </p>

        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F5E6CA] border border-[#B4ADAD]/70">
            <div className="flex items-center gap-3 min-w-0">
              <Mail className="w-4 h-4 text-[#855B5B] shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#6D6666]">Email</p>
                <a
                  href="mailto:hello@doughzy.cookies"
                  aria-label="Email DOUGHZY bakehouse at hello@doughzy.cookies"
                  className="block text-sm font-semibold text-[#362323] hover:text-[#855B5B] underline underline-offset-2 decoration-[#B4ADAD] hover:decoration-[#855B5B] truncate transition-colors"
                >
                  hello@doughzy.cookies
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={
                copied
                  ? 'Copied hello@doughzy.cookies to clipboard'
                  : 'Copy hello@doughzy.cookies email address'
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EEDAB5] border border-[#B4ADAD] text-xs font-medium text-[#362323] hover:border-[#855B5B] transition-colors shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#855B5B]" />
                  <span>Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#855B5B]" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F5E6CA] border border-[#B4ADAD]/70">
            <Instagram className="w-4 h-4 text-[#855B5B] shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6D6666]">Instagram</p>
              <p className="text-sm font-semibold text-[#362323]">@doughzy.cookies</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F5E6CA] border border-[#B4ADAD]/70">
            <MapPin className="w-4 h-4 text-[#855B5B] shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6D6666]">
                Cookie Corner
              </p>
              <p className="text-sm font-semibold text-[#362323]">
                42 Buttercup Lane · Tue–Sun, 9–6
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#B4ADAD]/55">
          <div className="flex items-center gap-1.5 text-[#855B5B]">
            <DoodleHeart className="w-4 h-4" />
            <span className="font-handwritten text-xl">Your daily dose of doughlicious</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bakehouse contact window"
            className="text-xs font-semibold text-[#362323] hover:text-[#855B5B] cursor-pointer py-1 px-2"
          >
            Close window
          </button>
        </div>
      </div>
    </div>
  );
};
