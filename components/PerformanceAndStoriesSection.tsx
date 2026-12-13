'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import portrait1Img from '@/src/assets/images/story_rider_portrait_1_1797175955552.jpg';
import portrait2Img from '@/src/assets/images/story_rider_portrait_2_1797175956607.jpg';
import weatherRiderImg from '@/src/assets/images/usecase_weather_rider_1797175955558.jpg';
import { RIDING_MODES, RIDER_STORIES, type RidingMode } from '@/lib/fourways-data';
import { WordRevealHeading } from './WordRevealHeading';
import { RoughHighlightText } from './RoughHighlightText';

const STORY_IMAGES = {
  portrait1: portrait1Img,
  portrait2: portrait2Img,
  weather: weatherRiderImg,
} as const;

export function PerformanceAndStoriesSection() {
  const [modeId, setModeId] = useState<RidingMode['id']>('mixed');
  const activeMode =
    RIDING_MODES.find((m) => m.id === modeId) ?? RIDING_MODES[1];

  return (
    <section
      id="about"
      className="bg-[#F4F4F2] text-[#141416] border-b border-black/8"
    >
      {/* Part A: Real-World City Riding Figures (#performance) */}
      <div
        id="performance"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-24 border-b border-black/8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <WordRevealHeading
              as="h2"
              text="The figures that fit"
              scriptWord="real"
              afterScriptText="city riding"
              className="text-[clamp(2rem,3.5vw,3.15rem)] font-semibold tracking-tight leading-[1.1] text-[#141416]"
              scriptClassName="font-script text-[#E61E50] text-[1.18em] font-bold inline-block -rotate-2"
            />

            <p className="mt-4 text-sm sm:text-base text-[#525258] max-w-md leading-relaxed">
              Real-world range across typical scenarios — from flat city
              commutes to mixed terrain and trips with a light load.
            </p>

            {/* Interactive Mode Selector */}
            <div
              role="tablist"
              aria-label="Riding range modes"
              className="mt-7 inline-flex items-center gap-1 p-1 rounded-lg bg-[#E4E4E1]"
            >
              {RIDING_MODES.map((mode) => {
                const selected = mode.id === activeMode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setModeId(mode.id)}
                    className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'bg-white text-[#141416] shadow-sm'
                        : 'text-[#66666B] hover:text-[#141416]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <motion.div
              key={activeMode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-5xl sm:text-6xl font-semibold tracking-tight text-[#141416] tabular-nums">
                {activeMode.rangeKm}{' '}
                <span className="text-2xl font-normal text-[#525258]">km</span>
              </div>

              {/* Pink Telemetry Bar matching Reference */}
              <div className="mt-5 h-1.5 w-full rounded-full bg-black/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${activeMode.barPercent}%` }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-[#E61E50] rounded-full"
                />
              </div>

              <div className="mt-5">
                <div className="text-sm font-semibold text-[#141416]">
                  {activeMode.subtitle}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-[#66666B]">
                  {activeMode.conditions}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Part B: Rider & Content Creator Stories (Motion cards + hover) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#66666B] mb-2">
            RIDER STORIES
          </p>
          <h2 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-semibold tracking-tight leading-[1.12] text-[#141416]">
            <WordRevealHeading
              as="span"
              text="Designed for commuters, couriers, and every urban"
              className="inline"
            />{' '}
            <RoughHighlightText
              type="underline"
              color="#E61E50"
              strokeWidth={3}
              className="font-semibold text-[#141416]"
            >
              content creator
            </RoughHighlightText>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RIDER_STORIES.map((story, idx) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -5 }}
              className="rounded-2xl bg-white border border-black/8 overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full bg-[#E2E2DF] overflow-hidden">
                <Image
                  src={STORY_IMAGES[story.imageVariant]}
                  alt={`${story.name} riding ${story.bikeUsed}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 440px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div
                    aria-label={`${story.rating} out of 5 stars`}
                    className="flex items-center gap-1 mb-3"
                  >
                    {Array.from({ length: story.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 text-[#E61E50] fill-[#E61E50]"
                      />
                    ))}
                  </div>

                  <p className="text-sm text-[#27272B] leading-relaxed">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-black/8">
                  <div className="text-sm font-semibold text-[#141416]">
                    {story.name}
                  </div>
                  <div className="text-xs text-[#66666B] mt-0.5">
                    {story.role} · {story.city}
                  </div>
                  <div className="text-[11px] font-medium text-[#E61E50] mt-1">
                    {story.bikeUsed}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
