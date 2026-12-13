'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface WordRevealHeadingProps {
  text: string;
  scriptWord?: string;
  afterScriptText?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span';
  className?: string;
  scriptClassName?: string;
  immediate?: boolean;
}

export function WordRevealHeading({
  text,
  scriptWord,
  afterScriptText,
  as: Tag = 'h2',
  className = '',
  scriptClassName = 'font-script text-[#E61E50] font-semibold inline-block -rotate-2 ml-1.5',
  immediate = false,
}: WordRevealHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const wordNodes = el.querySelectorAll('.word-reveal-inner');
    if (wordNodes.length === 0) return;

    if (prefersReducedMotion) {
      gsap.set(wordNodes, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          wordNodes,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      } else {
        gsap.fromTo(
          wordNodes,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.045,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 96%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [text, scriptWord, afterScriptText, immediate]);

  const words = text.split(' ').filter(Boolean);
  const trailingWords = (afterScriptText ?? '').split(' ').filter(Boolean);

  return (
    <Tag ref={containerRef} className={className} style={{ textWrap: 'balance' }}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="word-reveal-clip">
            <span className="word-reveal-inner">{word}</span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
      {scriptWord ? (
        <>
          {' '}
          <span className="word-reveal-clip px-1 -mx-1">
            <span className={`word-reveal-inner ${scriptClassName}`}>
              {scriptWord}
            </span>
          </span>
        </>
      ) : null}
      {trailingWords.length > 0 ? (
        <>
          {' '}
          {trailingWords.map((word, idx) => (
            <React.Fragment key={`trail-${word}-${idx}`}>
              <span className="word-reveal-clip">
                <span className="word-reveal-inner">{word}</span>
              </span>
              {idx < trailingWords.length - 1 ? ' ' : ''}
            </React.Fragment>
          ))}
        </>
      ) : null}
    </Tag>
  );
}
