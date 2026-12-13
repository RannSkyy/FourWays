'use client';

import React, { useEffect, useRef } from 'react';
import { annotate } from 'rough-notation';

interface RoughHighlightTextProps {
  children: React.ReactNode;
  type?: 'highlight' | 'underline' | 'box' | 'circle';
  color?: string;
  strokeWidth?: number;
  className?: string;
}

export function RoughHighlightText({
  children,
  type = 'highlight',
  color = 'rgba(230, 30, 80, 0.28)',
  strokeWidth = 2,
  className = '',
}: RoughHighlightTextProps) {
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const annotation = annotate(el, {
      type,
      color,
      strokeWidth,
      multiline: true,
      animate: !prefersReducedMotion,
      animationDuration: 750,
      padding: [2, 6],
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            annotation.show();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      annotation.remove();
    };
  }, [type, color, strokeWidth]);

  return (
    <span ref={spanRef} className={`inline-block relative ${className}`}>
      {children}
    </span>
  );
}
