'use client';

import React, { useEffect, useState } from 'react';
import Image, { type ImageProps } from 'next/image';

/**
 * Wraps next/image with automatic staggered retry on transient
 * network errors (such as ERR_CONNECTION_RESET during initial bursts).
 */
export function ResilientImage({ src, alt, onError, ...props }: ImageProps) {
  const [attempt, setAttempt] = useState(0);
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    setAttempt(0);
    setCurrentSrc(src);
  }, [src]);

  const handleError: React.ReactEventHandler<HTMLImageElement> = (e) => {
    if (attempt < 3 && typeof src === 'string' && src.startsWith('http')) {
      const nextAttempt = attempt + 1;
      const delay = 450 * nextAttempt + Math.floor(Math.random() * 250);
      setTimeout(() => {
        const sep = src.includes('?') ? '&' : '?';
        setAttempt(nextAttempt);
        setCurrentSrc(`${src}${sep}rsv_retry=${nextAttempt}`);
      }, delay);
    }
    onError?.(e);
  };

  return <Image {...props} src={currentSrc} alt={alt} onError={handleError} />;
}
