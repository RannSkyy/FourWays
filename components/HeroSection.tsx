'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, CalendarPlus } from 'lucide-react';
import heroRiderImg from '@/src/assets/images/hero_fourways_rider_1797175952782.jpg';
import { HERO_EDITIONS } from '@/lib/fourways-data';
import { VantaNetBackground } from './VantaNetBackground';
import { WordRevealHeading } from './WordRevealHeading';
import { useSmoothScroll } from './SmoothScrollProvider';

interface HeroSectionProps {
  onSelectModel: (modelId: string) => void;
  onOpenPromo: () => void;
}

export function HeroSection({ onSelectModel, onOpenPromo }: HeroSectionProps) {
  const { scrollTo } = useSmoothScroll();
  const [editionIdx, setEditionIdx] = useState(0);
  const current = HERO_EDITIONS[editionIdx] ?? HERO_EDITIONS[0];

  const handleExplore = () => {
    onSelectModel(current.linkedModelId);
    scrollTo('#models');
  };

  return (
    <section
      id="top"
      className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden bg-[#111111] text-white flex flex-col justify-between pt-24 pb-8"
    >
      {/* Background Photography */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroRiderImg}
          alt="Urban cyclist in rust corduroy suit riding a matte charcoal FourWays electric commuter bike"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-[center_42%] scale-[1.12]"
        />
        {/* Vanta.js NET WebGL Layer blended subtly with hero */}
        <VantaNetBackground className="absolute inset-0 w-full h-full opacity-40 mix-blend-screen" />
        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0e0e10]/90 via-[#0e0e10]/55 to-[#0e0e10]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0e0e10]/85 via-transparent to-[#0e0e10]/45"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 my-auto py-12 lg:py-16">
        <div className="max-w-2xl">
          {/* Interactive Hero Edition Switcher (01 FourWays | 02 | 03) */}
          <div
            role="tablist"
            aria-label="Hero editions"
            className="flex items-center gap-3 mb-7"
          >
            {HERO_EDITIONS.map((item, idx) => {
              const active = idx === editionIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setEditionIdx(idx)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white/15 text-white border border-white/25'
                      : 'text-white/55 hover:text-white border border-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Display Headline with GSAP Word Reveal + Pink Handwritten Script */}
          <WordRevealHeading
            key={current.id}
            as="h1"
            immediate
            text={`${current.headlineTop} ${current.headlineBottom} ${current.headlineEnd}`}
            scriptWord={current.scriptWord}
            className="text-[clamp(2.35rem,5vw,4.25rem)] font-semibold tracking-tight leading-[1.06] text-white"
            scriptClassName="font-script text-[#E61E50] text-[1.16em] font-bold inline-block -rotate-3 ml-1"
          />

          <p className="mt-5 text-sm sm:text-base text-white/80 max-w-md leading-relaxed">
            {current.subcopy}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleExplore}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-white text-[#141416] text-sm font-semibold hover:bg-[#F3F3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore models</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#test-ride')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book a test ride</span>
              <CalendarPlus className="w-4 h-4 text-[#E61E50]" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Scroll Indicator + Co-Founder Signature */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10 flex items-end justify-between gap-4">
        <div className="hidden sm:block text-xs text-white/55 pl-10">
          Zürich · Basel · Geneva
        </div>

        <button
          type="button"
          onClick={() => scrollTo('#models')}
          aria-label="Scroll down to models"
          className="mx-auto sm:mx-0 inline-flex flex-col items-center gap-1.5 text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <span className="text-[11px] font-medium tracking-wide">Scroll</span>
          <span className="w-6 h-8 rounded-full border border-white/35 inline-flex items-center justify-center">
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </span>
        </button>

        <div className="text-right">
          <div className="font-script text-xl sm:text-2xl text-white/90 leading-none -rotate-3">
            Chris Brown
          </div>
          <div className="mt-1 text-[11px] text-white/75 font-medium">
            Chris Brown
          </div>
          <div className="text-[11px] text-white/50">
            Co-Founder of FourWays®
          </div>
        </div>
      </div>

      {/* Right-Edge Vertical 20% Off Tab scoped to Hero */}
      <button
        type="button"
        onClick={onOpenPromo}
        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white text-[#141416] hover:bg-[#E61E50] hover:text-white transition-colors px-2 py-4 rounded-l-md shadow-lg text-[11px] font-bold tracking-[0.14em] uppercase [writing-mode:vertical-rl] cursor-pointer"
      >
        GET 20% OFF
      </button>
    </section>
  );
}
