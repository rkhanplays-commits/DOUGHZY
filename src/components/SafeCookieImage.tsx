import React, { useMemo, useState } from 'react';
import { MiniCookieIcon } from './HandDrawnAccents';

interface SafeCookieImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  sizes?: string;
  width?: number;
  height?: number;
}

function getOptimizedStem(src: string): string | null {
  const match = src.match(/^(?:\/src\/assets\/images|\/assets\/aistudio)\/([^/]+)\.(?:jpg|jpeg|png)$/i);
  return match ? match[1] : null;
}

export const SafeCookieImage: React.FC<SafeCookieImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'DOUGHZY Fresh Bake',
  priority = false,
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px',
  width = 800,
  height = 600,
}) => {
  const [failed, setFailed] = useState(false);
  const stem = useMemo(() => getOptimizedStem(src), [src]);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#E4CB9E] text-[#362323]"
        role="img"
        aria-label={alt}
      >
        <MiniCookieIcon className="w-12 h-12 text-[#855B5B] mb-2" />
        <p className="font-serif-editorial italic text-base text-[#362323]">{fallbackTitle}</p>
        <p className="font-handwritten text-sm text-[#6D6666]">Fresh from the oven</p>
      </div>
    );
  }

  const imgProps = {
    src,
    alt,
    width,
    height,
    referrerPolicy: 'no-referrer' as const,
    onError: () => setFailed(true),
    className,
    loading: priority ? ('eager' as const) : ('lazy' as const),
    decoding: priority ? ('sync' as const) : ('async' as const),
    fetchPriority: priority ? ('high' as const) : ('low' as const),
  };

  if (!stem) {
    return <img {...imgProps} />;
  }

  const avifSrcSet = `/assets/optimized/${stem}-480.avif 480w, /assets/optimized/${stem}-800.avif 800w`;
  const webpSrcSet = `/assets/optimized/${stem}-480.webp 480w, /assets/optimized/${stem}-800.webp 800w`;

  return (
    <picture className="block w-full h-full">
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img {...imgProps} />
    </picture>
  );
};
