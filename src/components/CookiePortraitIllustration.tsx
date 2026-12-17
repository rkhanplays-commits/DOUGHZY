import React from 'react';
import { CookieItem } from '../data/cookies';

interface PortraitProps {
  variant: NonNullable<CookieItem['illustrationVariant']>;
  title: string;
}

export const CookiePortraitIllustration: React.FC<PortraitProps> = ({ variant, title }) => {
  const palettes: Record<
    NonNullable<CookieItem['illustrationVariant']>,
    {
      bg: string;
      dough: string;
      doughShade: string;
      accent: string;
      chip: string;
      highlight: string;
      note: string;
    }
  > = {
    'red-velvet': {
      bg: '#E8D1AA',
      dough: '#855B5B',
      doughShade: '#694444',
      accent: '#EEDAB5',
      chip: '#F5E6CA',
      highlight: '#B4ADAD',
      note: 'velvet crumb & white choc',
    },
    tiramisu: {
      bg: '#E6CFA7',
      dough: '#C8A878',
      doughShade: '#A98758',
      accent: '#F5E6CA',
      chip: '#362323',
      highlight: '#855B5B',
      note: 'espresso & cocoa dust',
    },
    brookie: {
      bg: '#E7CFA5',
      dough: '#C9A979',
      doughShade: '#362323',
      accent: '#855B5B',
      chip: '#362323',
      highlight: '#EEDAB5',
      note: 'half brownie, half cookie',
    },
    'single-serve': {
      bg: '#EAD3AA',
      dough: '#CFAF7D',
      doughShade: '#AE8B58',
      accent: '#362323',
      chip: '#362323',
      highlight: '#F5E6CA',
      note: 'giant batch for one',
    },
    biscoff: {
      bg: '#E8D0A4',
      dough: '#B98C5E',
      doughShade: '#8E643B',
      accent: '#EEDAB5',
      chip: '#855B5B',
      highlight: '#F5E6CA',
      note: 'spiced caramel swirl',
    },
    'triple-choc': {
      bg: '#E5CCA1',
      dough: '#4C3232',
      doughShade: '#362323',
      accent: '#855B5B',
      chip: '#EEDAB5',
      highlight: '#F5E6CA',
      note: 'dark, milk & cream chunks',
    },
    'cookies-cream': {
      bg: '#E9D3AC',
      dough: '#DEC395',
      doughShade: '#BE9F6E',
      accent: '#362323',
      chip: '#362323',
      highlight: '#F5E6CA',
      note: 'crushed cocoa wafers',
    },
    'salted-caramel': {
      bg: '#E7CF9F',
      dough: '#C79F6B',
      doughShade: '#A27844',
      accent: '#855B5B',
      chip: '#F5E6CA',
      highlight: '#EEDAB5',
      note: 'amber ribbons & sea salt',
    },
    'strawberry-cheesecake': {
      bg: '#EAD4AD',
      dough: '#D5B285',
      doughShade: '#B68E5E',
      accent: '#855B5B',
      chip: '#F5E6CA',
      highlight: '#EEDAB5',
      note: 'berry jam & sweet cream',
    },
  };

  const p = palettes[variant];

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden select-none"
      style={{ backgroundColor: p.bg }}
      role="img"
      aria-label={`${title} patisserie illustration`}
    >
      {/* Delicate vintage patisserie frame inside card */}
      <div className="absolute inset-3 border border-[#855B5B]/25 rounded-lg pointer-events-none" />

      <svg
        viewBox="0 0 260 185"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-4/5 h-4/5 drop-shadow-sm"
      >
        {/* Plate shadow */}
        <ellipse cx="130" cy="150" rx="76" ry="13" fill="#362323" fillOpacity="0.1" />
        {/* Ceramic saucer rim */}
        <ellipse
          cx="130"
          cy="144"
          rx="84"
          ry="16"
          fill="#F5E6CA"
          stroke="#B4ADAD"
          strokeWidth="1.25"
        />

        {/* Main Cookie Body */}
        {variant === 'brookie' ? (
          <g>
            {/* Left half cookie dough */}
            <path
              d="M130 42C94 42 74 68 74 96C74 124 94 146 130 146V42Z"
              fill={p.dough}
              stroke="#362323"
              strokeWidth="1.6"
            />
            {/* Right half dark brownie */}
            <path
              d="M130 42C166 42 186 68 186 96C186 124 166 146 130 146V42Z"
              fill={p.doughShade}
              stroke="#362323"
              strokeWidth="1.6"
            />
            {/* Brownie crackles */}
            <path d="M142 64L154 74L148 86" stroke="#855B5B" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M158 98L170 108" stroke="#855B5B" strokeWidth="1.5" strokeLinecap="round" />
            {/* Chocolate chips on left */}
            <circle cx="98" cy="78" r="5" fill="#362323" />
            <circle cx="114" cy="104" r="6" fill="#362323" />
            <circle cx="96" cy="122" r="4.5" fill="#362323" />
            <circle cx="118" cy="66" r="4" fill="#362323" />
          </g>
        ) : (
          <g>
            {/* Organic scalloped artisan cookie */}
            <path
              d="M130 40C151 39 171 49 180 67C189 85 186 112 173 128C160 143 139 148 119 146C98 144 79 130 74 109C69 89 77 65 93 52C104 43 117 40 130 40Z"
              fill={p.dough}
              stroke="#362323"
              strokeWidth="1.6"
            />
            {/* Baked edge shading */}
            <path
              d="M84 118C94 136 116 144 140 141C161 138 176 123 180 104"
              stroke={p.doughShade}
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.45"
            />
          </g>
        )}

        {/* Flavour-specific toppings */}
        {variant === 'red-velvet' && (
          <g>
            <rect x="97" y="72" width="12" height="10" rx="3" fill={p.chip} stroke="#362323" strokeWidth="1" />
            <rect x="142" y="64" width="13" height="11" rx="3" fill={p.chip} stroke="#362323" strokeWidth="1" />
            <rect x="118" y="102" width="14" height="11" rx="3" fill={p.chip} stroke="#362323" strokeWidth="1" />
            <rect x="148" y="112" width="10" height="9" rx="2.5" fill={p.chip} stroke="#362323" strokeWidth="1" />
            <circle cx="128" cy="84" r="14" fill={p.accent} fillOpacity="0.6" />
          </g>
        )}

        {variant === 'tiramisu' && (
          <g>
            <ellipse cx="130" cy="92" rx="34" ry="25" fill={p.accent} stroke="#855B5B" strokeWidth="1.2" />
            <path d="M104 86C116 78 144 78 156 86" stroke="#855B5B" strokeWidth="1.6" strokeLinecap="round" />
            {/* Cocoa dust dots */}
            <circle cx="118" cy="89" r="1.6" fill="#362323" />
            <circle cx="130" cy="84" r="1.4" fill="#362323" />
            <circle cx="141" cy="92" r="1.7" fill="#362323" />
            <circle cx="126" cy="98" r="1.5" fill="#362323" />
            <circle cx="136" cy="102" r="1.3" fill="#362323" />
            <circle cx="113" cy="99" r="1.4" fill="#362323" />
          </g>
        )}

        {variant === 'single-serve' && (
          <g>
            <circle cx="130" cy="93" r="56" stroke="#855B5B" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="104" cy="76" r="6" fill="#362323" />
            <circle cx="142" cy="70" r="5.5" fill="#362323" />
            <circle cx="126" cy="96" r="7" fill="#362323" />
            <circle cx="155" cy="102" r="5.5" fill="#362323" />
            <circle cx="102" cy="112" r="5" fill="#362323" />
            <circle cx="132" cy="124" r="4.5" fill="#362323" />
          </g>
        )}

        {variant === 'biscoff' && (
          <g>
            <path
              d="M95 88C110 74 148 76 164 90"
              stroke={p.accent}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect
              x="110"
              y="76"
              width="40"
              height="24"
              rx="4"
              fill="#B98C5E"
              stroke="#362323"
              strokeWidth="1.4"
              transform="rotate(-8 130 88)"
            />
            <line x1="118" y1="88" x2="142" y2="85" stroke="#362323" strokeWidth="1" opacity="0.5" />
          </g>
        )}

        {variant === 'triple-choc' && (
          <g>
            <circle cx="102" cy="78" r="6" fill="#F5E6CA" stroke="#362323" strokeWidth="1" />
            <circle cx="145" cy="74" r="6.5" fill="#855B5B" stroke="#362323" strokeWidth="1" />
            <circle cx="124" cy="98" r="7" fill="#362323" stroke="#855B5B" strokeWidth="1" />
            <circle cx="156" cy="106" r="5.5" fill="#F5E6CA" stroke="#362323" strokeWidth="1" />
            <circle cx="104" cy="115" r="5.5" fill="#855B5B" stroke="#362323" strokeWidth="1" />
            <circle cx="132" cy="125" r="4.5" fill="#F5E6CA" stroke="#362323" strokeWidth="1" />
          </g>
        )}

        {variant === 'cookies-cream' && (
          <g>
            <path d="M98 74L112 70L110 83L97 82Z" fill="#362323" />
            <path d="M138 66L152 72L145 83L134 76Z" fill="#362323" />
            <path d="M114 96L131 94L129 109L112 106Z" fill="#362323" />
            <path d="M148 106L161 114L151 124L142 115Z" fill="#362323" />
            <circle cx="104" cy="114" r="4.5" fill="#362323" />
            <circle cx="128" cy="76" r="4" fill="#F5E6CA" />
            <circle cx="138" cy="122" r="4.5" fill="#F5E6CA" />
          </g>
        )}

        {variant === 'salted-caramel' && (
          <g>
            <path
              d="M94 82C108 94 126 70 144 82C158 92 164 108 148 118C132 128 112 116 98 114"
              stroke="#855B5B"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Sea salt flakes */}
            <rect x="115" y="79" width="4" height="4" transform="rotate(20 115 79)" fill="#F5E6CA" />
            <rect x="136" y="96" width="4.5" height="4.5" transform="rotate(-15 136 96)" fill="#F5E6CA" />
            <rect x="112" y="109" width="3.5" height="3.5" transform="rotate(35 112 109)" fill="#F5E6CA" />
            <rect x="147" y="114" width="4" height="4" transform="rotate(10 147 114)" fill="#F5E6CA" />
          </g>
        )}

        {variant === 'strawberry-cheesecake' && (
          <g>
            <ellipse cx="130" cy="92" rx="30" ry="22" fill="#F5E6CA" stroke="#855B5B" strokeWidth="1.2" />
            <path
              d="M114 86C122 76 138 78 146 88C152 96 142 108 128 106C116 104 109 94 114 86Z"
              fill="#855B5B"
              fillOpacity="0.65"
            />
            <circle cx="126" cy="90" r="2" fill="#EEDAB5" />
            <circle cx="137" cy="94" r="1.8" fill="#EEDAB5" />
            <circle cx="129" cy="99" r="1.6" fill="#EEDAB5" />
          </g>
        )}

        {/* Tiny hand-drawn sparkles */}
        <path d="M52 54L54 48L56 54L62 56L56 58L54 64L52 58L46 56L52 54Z" fill="#855B5B" opacity="0.65" />
        <circle cx="206" cy="64" r="2.2" fill="#855B5B" opacity="0.5" />
      </svg>

      <span className="font-handwritten text-base text-[#855B5B] -mt-3">
        {p.note}
      </span>
    </div>
  );
};
