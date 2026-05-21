'use client';

import Image, { ImageProps } from 'next/image';
import { useState, useCallback } from 'react';

interface LuxuryImageProps extends Omit<ImageProps, 'onLoad'> {
  containerClassName?: string;
  onLoad?: () => void;
}

export default function LuxuryImage({
  containerClassName,
  className,
  alt,
  onLoad,
  ...props
}: LuxuryImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    onLoad?.();
  }, [onLoad]);

  // Warm ivory/olive gradient as placeholder blur
  const blurDataURL =
    'data:image/svg+xml;base64,' +
    btoa(
      `<svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#F5F0E8;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#E8DFD0;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#8A9A7C;stop-opacity:0.3" />
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#g)" />
      </svg>`
    );

  return (
    <div className={`relative overflow-hidden ${containerClassName || ''}`}>
      {/* Shimmer skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 bg-gradient-to-br from-ivory via-limestone to-ivory-dark">
          {/* Gold shimmer sweep */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(196,169,106,0.06) 40%, rgba(196,169,106,0.12) 50%, rgba(196,169,106,0.06) 60%, transparent 100%)',
              animation: 'gold-shimmer 2s ease-out infinite',
              transformOrigin: 'left',
            }}
          />
        </div>
      )}

      {/* Image with blur-in */}
      <Image
        alt={alt}
        className={`${className || ''} transition-all duration-[1500ms] ease-out ${
          isLoaded ? 'blur-0 opacity-100' : 'blur-xl opacity-0'
        }`}
        placeholder="blur"
        blurDataURL={blurDataURL}
        onLoad={handleLoad}
        {...props}
      />
    </div>
  );
}
