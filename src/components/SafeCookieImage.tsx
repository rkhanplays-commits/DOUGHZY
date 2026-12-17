import React, { useState } from 'react';
import { MiniCookieIcon } from './HandDrawnAccents';

interface SafeCookieImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeCookieImage: React.FC<SafeCookieImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'DOUGHZY Fresh Bake',
}) => {
  const [failed, setFailed] = useState(false);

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

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};
