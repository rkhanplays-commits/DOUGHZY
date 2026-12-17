import React from 'react';

interface AccentProps {
  className?: string;
}

export const MiniCookieIcon: React.FC<AccentProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M18 4C11.5 4 6.5 8.2 5.2 14.1C4.1 19 6.3 25.4 10.9 28.5C15.5 31.6 22.1 31.4 26.5 27.9C30.4 24.8 31.8 19.6 30.8 15.2C27.5 14.8 25.3 12.6 25.2 9.4C23.1 6.1 20.8 4 18 4Z"
      fill="#E4CB9E"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="13" cy="12.5" r="1.8" fill="currentColor" />
    <circle cx="20.5" cy="14" r="1.5" fill="currentColor" />
    <circle cx="11.5" cy="20.5" r="1.6" fill="currentColor" />
    <circle cx="19" cy="23.5" r="2" fill="currentColor" />
    <circle cx="25" cy="19.5" r="1.5" fill="currentColor" />
  </svg>
);

export const DoodleStar: React.FC<AccentProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 2.5C14.6 8.8 16.5 12.1 25.5 14C16.5 15.9 14.6 19.2 14 25.5C13.4 19.2 11.5 15.9 2.5 14C11.5 12.1 13.4 8.8 14 2.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DoodleHeart: React.FC<AccentProps> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 28 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M14 23.2C14 23.2 4 16.4 4 9.5C4 5.9 6.8 3.2 10.1 3.2C12.2 3.2 13.4 4.5 14 5.9C14.6 4.5 15.8 3.2 17.9 3.2C21.2 3.2 24 5.9 24 9.5C24 16.4 14 23.2 14 23.2Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DoodleSwirlArrow: React.FC<AccentProps> = ({ className = 'w-14 h-8' }) => (
  <svg
    viewBox="0 0 64 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 28C15 26 24 17 20 11C16 5 9 11 14 18C19 25 38 24 56 12"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M49 10L57.5 11.2L54.2 19"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DoodleUnderline: React.FC<AccentProps> = ({ className = 'w-40 h-3' }) => (
  <svg
    viewBox="0 0 180 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M3 10C48 4 118 3 177 8.5"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const LargeBittenCookieIllustration: React.FC<AccentProps> = ({
  className = 'w-24 h-24',
}) => (
  <svg
    viewBox="0 0 110 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M55 12C33.5 12 16 28.5 14 49.5C12.2 69 25 89.5 46 95.5C67 101.5 91.5 89.5 96.5 67C97.8 61.2 97.6 55.2 96 49.8C86.5 51.2 79 44.5 79.5 34.5C72.2 34.8 66.2 28.8 66.5 21.5C62.8 15.6 59 12 55 12Z"
      fill="#855B5B"
      fillOpacity="0.22"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M23 52C24 68 35 81 51 85"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeDasharray="3 4"
      strokeLinecap="round"
      opacity="0.65"
    />
    <circle cx="38" cy="36" r="4.5" fill="currentColor" opacity="0.85" />
    <circle cx="56" cy="46" r="3.8" fill="currentColor" opacity="0.85" />
    <circle cx="33" cy="60" r="4.2" fill="currentColor" opacity="0.85" />
    <circle cx="54" cy="70" r="5" fill="currentColor" opacity="0.85" />
    <circle cx="75" cy="63" r="3.8" fill="currentColor" opacity="0.85" />
    <circle cx="46" cy="24" r="2.8" fill="currentColor" opacity="0.7" />
    <circle cx="88" cy="25" r="2.2" fill="currentColor" opacity="0.7" />
    <circle cx="95" cy="34" r="1.7" fill="currentColor" opacity="0.6" />
  </svg>
);

export const CrumbledCookieIllustration: React.FC<AccentProps> = ({
  className = 'w-28 h-28',
}) => (
  <svg
    viewBox="0 0 130 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left cookie half */}
    <path
      d="M54 18C34 19 18 34 17 53C16 72 29 88 47 92L54 74L49 58L57 41L54 18Z"
      fill="#E4CB9E"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Right cookie half (tilted slightly apart) */}
    <path
      d="M72 20L76 42L68 58L74 75L68 92C88 91 105 76 107 56C108.5 38 93 21 72 20Z"
      fill="#E4CB9E"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Chocolate chips on left half */}
    <circle cx="35" cy="39" r="4" fill="#855B5B" />
    <circle cx="31" cy="60" r="3.4" fill="currentColor" opacity="0.85" />
    <circle cx="43" cy="75" r="4.2" fill="#855B5B" />
    {/* Chocolate chips on right half */}
    <circle cx="88" cy="38" r="3.8" fill="currentColor" opacity="0.85" />
    <circle cx="93" cy="61" r="4.4" fill="#855B5B" />
    <circle cx="80" cy="78" r="3.3" fill="currentColor" opacity="0.85" />
    {/* Fallen cookie crumbs */}
    <path
      d="M60 88L64 93L57 95L60 88Z"
      fill="#E4CB9E"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="62" cy="62" r="2.1" fill="#855B5B" />
    <circle cx="52" cy="98" r="1.8" fill="currentColor" opacity="0.7" />
    <circle cx="71" cy="99" r="2.2" fill="#855B5B" opacity="0.85" />
    <circle cx="114" cy="83" r="1.7" fill="currentColor" opacity="0.6" />
    <circle cx="14" cy="82" r="1.6" fill="#855B5B" opacity="0.7" />
  </svg>
);

