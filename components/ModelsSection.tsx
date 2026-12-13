'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  BatteryCharging,
  Gauge,
  Scale,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import bikeStudioImg from '@/src/assets/images/bike_daily_rider_1797175954907.jpg';
import { BIKE_MODELS, type BikeModel, type ColorSwatch } from '@/lib/fourways-data';
import { formatCurrency } from '@/lib/fourways-logic';
import { WordRevealHeading } from './WordRevealHeading';

interface ModelsSectionProps {
  selectedModelId: string;
  onSelectModel: (modelId: string) => void;
  onAddToCart: (model: BikeModel, swatch: ColorSwatch) => void;
  onInspectModel: (model: BikeModel) => void;
}

export function ModelsSection({
  selectedModelId,
  onSelectModel,
  onAddToCart,
  onInspectModel,
}: ModelsSectionProps) {
  const activeModel =
    BIKE_MODELS.find((m) => m.id === selectedModelId) ?? BIKE_MODELS[0];
  const [swatchId, setSwatchId] = useState(activeModel.swatches[0].id);

  const activeSwatch =
    activeModel.swatches.find((s) => s.id === swatchId) ?? activeModel.swatches[0];

  return (
    <section
      id="models"
      className="bg-[#EAEAE8] text-[#141416] py-16 sm:py-24 border-b border-black/8"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Studio Bike Frame Showcase */}
        <motion.div
          key={`${activeModel.id}-${activeSwatch.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-4xl aspect-[16/9] sm:aspect-[21/10] rounded-2xl overflow-hidden bg-[#E2E2DF] mb-10 sm:mb-14"
        >
          <Image
            src={bikeStudioImg}
            alt={`${activeModel.fullName} electric bike in ${activeSwatch.name}`}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            referrerPolicy="no-referrer"
            className={`object-cover object-center transition-all duration-300 ${activeSwatch.frameTint}`}
          />
          <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-6 bg-white/88 backdrop-blur-sm px-3 py-1.5 rounded-md border border-black/8 text-xs font-medium text-[#141416] flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full border border-black/20"
              style={{ backgroundColor: activeSwatch.hex }}
            />
            <span>
              {activeModel.index} · {activeModel.fullName} · {activeSwatch.name}
            </span>
          </div>
        </motion.div>

        {/* Details + Spec Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Model Title, Copy, Swatches & Buy CTAs */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#66666B] mb-2">
              {activeModel.category}
            </p>

            <WordRevealHeading
              key={activeModel.id}
              as="h2"
              text={activeModel.titlePrefix}
              scriptWord={activeModel.titleScript}
              className="text-[clamp(2.25rem,3.8vw,3.5rem)] font-semibold tracking-tight leading-[1.08] text-[#141416]"
              scriptClassName="font-script text-[#E61E50] text-[1.18em] font-bold inline-block -rotate-2 ml-1.5"
            />

            <p className="mt-4 text-sm sm:text-base text-[#525258] max-w-md leading-relaxed">
              {activeModel.description}
            </p>

            {/* Color Swatches */}
            <div className="mt-6 flex items-center gap-3">
              {activeModel.swatches.map((swatch) => {
                const isSelected = swatch.id === activeSwatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    aria-label={`Select ${swatch.name} finish`}
                    aria-pressed={isSelected}
                    onClick={() => setSwatchId(swatch.id)}
                    className={`w-7 h-7 rounded-full transition-transform cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-offset-2 ring-offset-[#EAEAE8] ring-[#141416] scale-110'
                        : 'border border-black/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}
              <span className="ml-2 text-xs text-[#66666B]">{activeSwatch.name}</span>
            </div>

            {/* Buy & Learn More Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onAddToCart(activeModel, activeSwatch)}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-[#141416] text-white text-sm font-medium hover:bg-[#27272B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="tabular-nums">
                  Buy for {formatCurrency(activeModel.price)}
                </span>
                <ShoppingBag className="w-4 h-4 text-[#E61E50]" />
              </button>

              <button
                type="button"
                onClick={() => onInspectModel(activeModel)}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-lg border border-black/15 bg-white/60 text-[#141416] text-sm font-medium hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Learn more</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: 2x2 Technical Specs Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-x-8 gap-y-8 sm:gap-x-12 lg:pl-12 pt-2">
            <div className="border-t border-black/10 pt-5">
              <Gauge className="w-4 h-4 text-[#E61E50] mb-3" />
              <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141416] tabular-nums">
                {activeModel.rangeKm}{' '}
                <span className="text-lg font-normal text-[#525258]">km</span>
              </div>
              <div className="mt-1 text-xs text-[#66666B]">Range</div>
            </div>

            <div className="border-t border-black/10 pt-5">
              <Scale className="w-4 h-4 text-[#E61E50] mb-3" />
              <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141416] tabular-nums">
                {activeModel.weightKg}{' '}
                <span className="text-lg font-normal text-[#525258]">kg</span>
              </div>
              <div className="mt-1 text-xs text-[#66666B]">Weight</div>
            </div>

            <div className="border-t border-black/10 pt-5">
              <BatteryCharging className="w-4 h-4 text-[#E61E50] mb-3" />
              <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141416] tabular-nums">
                {activeModel.batteryWh}{' '}
                <span className="text-lg font-normal text-[#525258]">Wh</span>
              </div>
              <div className="mt-1 text-xs text-[#66666B]">Battery</div>
            </div>

            <div className="border-t border-black/10 pt-5">
              <Zap className="w-4 h-4 text-[#E61E50] mb-3" />
              <div className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141416] tabular-nums">
                {activeModel.motorW}{' '}
                <span className="text-lg font-normal text-[#525258]">W</span>
              </div>
              <div className="mt-1 text-xs text-[#66666B]">Motor</div>
            </div>
          </div>
        </div>

        {/* Bottom Model Index Strip (01 City | 02 | 03 | 04) */}
        <div
          role="tablist"
          aria-label="Bike models"
          className="mt-14 pt-6 border-t border-black/10 flex flex-wrap items-center justify-center gap-4 sm:gap-8"
        >
          {BIKE_MODELS.map((model) => {
            const active = model.id === activeModel.id;
            return (
              <button
                key={model.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectModel(model.id)}
                className={`text-xs sm:text-sm font-medium pb-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[#141416] border-b-2 border-[#E61E50]'
                    : 'text-[#73737A] hover:text-[#141416]'
                }`}
              >
                <span className="tabular-nums mr-1.5">{model.index}</span>
                <span>{model.fullName}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
