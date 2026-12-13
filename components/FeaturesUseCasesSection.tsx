'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Lottie, type LottieHandle } from 'lottie-react';
import { motion } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import weatherRiderImg from '@/src/assets/images/usecase_weather_rider_1797175955558.jpg';
import { USE_CASES } from '@/lib/fourways-data';
import { LOTTIE_BIKE_TELEMETRY } from '@/lib/lottie-bike-telemetry';
import { WordRevealHeading } from './WordRevealHeading';
import { RoughHighlightText } from './RoughHighlightText';

export function FeaturesUseCasesSection() {
  const [activeId, setActiveId] = useState(USE_CASES[0].id);
  const [lottiePaused, setLottiePaused] = useState(false);
  const lottieRef = useRef<LottieHandle | null>(null);
  const activeCase = USE_CASES.find((u) => u.id === activeId) ?? USE_CASES[0];

  const toggleLottie = () => {
    if (lottiePaused) {
      lottieRef.current?.play();
      setLottiePaused(false);
    } else {
      lottieRef.current?.pause();
      setLottiePaused(true);
    }
  };

  return (
    <section
      id="how-it-works"
      className="bg-[#111111] text-white py-20 sm:py-28 border-b border-white/8"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Use Cases Copy & Creator RoughNotation Heading */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white/55 mb-3">
              USE CASES
            </p>

            <WordRevealHeading
              as="h2"
              text="Ready for rain, wind and cold mornings"
              className="text-[clamp(2rem,3.6vw,3.25rem)] font-semibold tracking-tight leading-[1.08] text-white"
            />

            {/* Subheading highlighting 'content creator' with Rough Notation */}
            <h3 className="mt-5 text-lg sm:text-xl font-medium text-white/90 leading-snug">
              Built for urban commuters and every mobile{' '}
              <RoughHighlightText
                type="highlight"
                color="rgba(230, 30, 80, 0.36)"
                className="text-white font-semibold px-1"
              >
                content creator
              </RoughHighlightText>{' '}
              carrying daily gear.
            </h3>

            <p className="mt-4 text-sm sm:text-base text-white/70 max-w-lg leading-relaxed">
              {activeCase.summary}
            </p>

            {/* Interactive 4-Way Use-Case Selector */}
            <div
              role="tablist"
              aria-label="Riding use cases"
              className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2"
            >
              {USE_CASES.map((item) => {
                const selected = item.id === activeCase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(item.id)}
                    className={`px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer border ${
                      selected
                        ? 'bg-white text-[#141416] border-white'
                        : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-mono tabular-nums ${
                        selected ? 'text-[#E61E50]' : 'text-white/50'
                      }`}
                    >
                      {item.index}
                    </div>
                    <div className="text-xs font-semibold mt-0.5 truncate">
                      {item.label}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Use-Case Telemetry Row */}
            <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {activeCase.specs.map((spec) => (
                <div key={spec.label}>
                  <div className="text-xs text-white/50">{spec.label}</div>
                  <div className="mt-1 text-sm sm:text-base font-semibold text-white tabular-nums">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Editorial Image + Slow-Looping Lottie Feature Card */}
          <div className="lg:col-span-6 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#1A1A1D]"
            >
              <Image
                src={weatherRiderImg}
                alt="Rider standing beside a matte black FourWays electric bike on wet urban street"
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <div className="text-xs text-[#E61E50] font-medium">
                    {activeCase.index} · {activeCase.label}
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-white mt-0.5">
                    {activeCase.title}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Slow-looping Lottie Drivetrain & Energy Pulse Module */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/10 bg-[#17171A] p-5 flex flex-col sm:flex-row items-center justify-between gap-5"
            >
              <div className="relative w-full sm:w-56 shrink-0 rounded-xl bg-[#111113] border border-white/8 p-2">
                <Lottie
                  lottieRef={lottieRef}
                  src={LOTTIE_BIKE_TELEMETRY}
                  loop
                  autoplay
                  speed={0.45}
                  aria-label="Animated FourWays drivetrain and energy loop"
                  className="w-full h-28"
                />
                <button
                  type="button"
                  onClick={toggleLottie}
                  aria-label={lottiePaused ? 'Play telemetry animation' : 'Pause telemetry animation'}
                  className="absolute top-2 right-2 w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  {lottiePaused ? (
                    <Play className="w-3 h-3" />
                  ) : (
                    <Pause className="w-3 h-3" />
                  )}
                </button>
              </div>
              <div className="flex-1">
                <div className="text-xs font-medium text-[#E61E50]">
                  Drivetrain Telemetry Loop
                </div>
                <h4 className="mt-1 text-base font-semibold text-white">
                  Proportional torque &amp; sealed power delivery
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm text-white/65 leading-relaxed">
                  Continuous cadence sensing synchronizes motor draw with your pedal
                  stroke for silent starts and predictable range across changing city
                  weather.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
