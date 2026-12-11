'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image, { type ImageProps } from 'next/image';
import { ImageOff } from 'lucide-react';

const MAX_EXTERNAL_RETRIES = 2;

/**
 * Local-first resilient image component:
 * - Uses verified local /wp-content/uploads/ paths when present.
 * - Falls back to https://rsvschools.com/... if a local path fails.
 * - Performs controlled staggered retries (max 2) on transient network errors.
 * - Renders a clean institutional fallback if all attempts fail (never broken icon).
 */
export function ResilientImage({ src, alt, onError, className = '', ...props }: ImageProps) {
  const [attempt, setAttempt] = useState(0);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setAttempt(0);
    setFailed(false);
    setCurrentSrc(src);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [src]);

  const handleError: React.ReactEventHandler<HTMLImageElement> = (e) => {
    const srcStr = typeof src === 'string' ? src : '';

    // If local /wp-content/uploads/... failed, try remote rsvschools.com once
    if (attempt === 0 && srcStr.startsWith('/wp-content/uploads/')) {
      setAttempt(1);
      setCurrentSrc(`https://rsvschools.com${srcStr}`);
      onError?.(e);
      return;
    }

    const remoteBase = srcStr.startsWith('/wp-content/uploads/')
      ? `https://rsvschools.com${srcStr}`
      : srcStr;

    if (attempt < MAX_EXTERNAL_RETRIES && remoteBase.startsWith('http')) {
      const nextAttempt = attempt + 1;
      const delay = 600 * nextAttempt + Math.floor(Math.random() * 250);
      timerRef.current = setTimeout(() => {
        const sep = remoteBase.includes('?') ? '&' : '?';
        setAttempt(nextAttempt);
        setCurrentSrc(`${remoteBase}${sep}rsv_retry=${nextAttempt}`);
      }, delay);
    } else {
      setFailed(true);
    }

    onError?.(e);
  };

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt || 'RSV School Image'}
        className={`flex flex-col items-center justify-center bg-[#172C50]/10 text-[#172C50]/70 p-3 text-center ${
          props.fill ? 'absolute inset-0 w-full h-full' : ''
        } ${className}`}
      >
        <ImageOff className="w-5 h-5 mb-1 opacity-60" />
        <span className="text-[10px] font-medium line-clamp-2 max-w-[140px]">
          {alt || 'Image unavailable'}
        </span>
      </div>
    );
  }

  return (
    <Image
      {...props}
      src={currentSrc}
      alt={alt}
      className={className}
      onError={handleError}
    />
  );
}
