'use client';

import { useState } from 'react';
import Image, { type ImageProps } from 'next/image';

const FALLBACK_SRC = '/images/logo.webp';

type ShopImageProps = Omit<ImageProps, 'onError' | 'src'> & {
  src: string;
};

/**
 * Resilient product image with automatic fallback to Weca Offroad Centre logo
 * if an asset ever fails to load.
 */
export function ShopImage({ src, alt, className, ...props }: ShopImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const usingFallback = failedSrc === src;

  return (
    <Image
      {...props}
      src={usingFallback ? FALLBACK_SRC : src}
      alt={alt}
      className={usingFallback ? 'object-contain p-6 opacity-50 grayscale' : className}
      onError={() => {
        if (!usingFallback) setFailedSrc(src);
      }}
    />
  );
}
