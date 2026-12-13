'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Clock,
  Headphones,
  MapPin,
  Minus,
  Navigation,
  Plus,
  Search,
  Star,
} from 'lucide-react';
import { SERVICE_HUBS, type ServiceHub } from '@/lib/fourways-data';
import { WordRevealHeading } from './WordRevealHeading';
import { useSmoothScroll } from './SmoothScrollProvider';

interface ServiceAndMapSectionProps {
  selectedHubId: string;
  onSelectHub: (hubId: string) => void;
  onBookAtHub: (hubId: string) => void;
}

export function ServiceAndMapSection({
  selectedHubId,
  onSelectHub,
  onBookAtHub,
}: ServiceAndMapSectionProps) {
  const { scrollTo } = useSmoothScroll();
  const [zoomLevel, setZoomLevel] = useState(1);
  const [showDirections, setShowDirections] = useState(false);

  const activeHub: ServiceHub =
    SERVICE_HUBS.find((h) => h.id === selectedHubId) ?? SERVICE_HUBS[0];

  return (
    <section
      id="service"
      className="bg-[#EAEAE8] text-[#141416] py-20 sm:py-28 border-b border-black/8"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Panel: Service Overview matching Reference */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#66666B] mb-2">
                SERVICE
              </p>

              <WordRevealHeading
                as="h2"
                text="The bike that fits your"
                scriptWord="urban"
                afterScriptText="life"
                className="text-[clamp(2rem,3.5vw,3.15rem)] font-semibold tracking-tight leading-[1.1] text-[#141416]"
                scriptClassName="font-script text-[#E61E50] text-[1.18em] font-bold inline-block -rotate-2"
              />

              <p className="mt-4 text-sm sm:text-base text-[#525258] max-w-md leading-relaxed">
                Certified service points across the country. Same-day mobile
                repair where available, plus live charger bay telemetry at every
                city hub.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowDirections((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#141416] text-white text-xs sm:text-sm font-medium hover:bg-[#27272B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Service Finder</span>
                  <Search className="w-3.5 h-3.5 text-[#E61E50]" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('#models')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-black/15 bg-white/70 text-[#141416] text-xs sm:text-sm font-medium hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Browse all models</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 48h Turnaround & 24/7 Support Metrics */}
            <div className="mt-12 grid grid-cols-2 gap-6 pt-8 border-t border-black/10">
              <div>
                <Clock className="w-4 h-4 text-[#E61E50] mb-3" />
                <div className="text-3xl font-semibold tracking-tight text-[#141416] tabular-nums">
                  48 <span className="text-lg font-normal text-[#525258]">h</span>
                </div>
                <div className="mt-1 text-xs text-[#66666B]">
                  Service turnaround
                </div>
              </div>

              <div>
                <Headphones className="w-4 h-4 text-[#E61E50] mb-3" />
                <div className="text-3xl font-semibold tracking-tight text-[#141416] tabular-nums">
                  24/7
                </div>
                <div className="mt-1 text-xs text-[#66666B]">Remote support</div>
              </div>
            </div>
          </div>

          {/* Right Panel: Dark Interactive Hub Map matching Top-Left Reference */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative min-h-[450px] sm:min-h-[490px] rounded-2xl overflow-hidden bg-[#141417] text-white border border-black/15 flex flex-col justify-between p-5 sm:p-6"
            >
              {/* Subtle Architectural Dark Street Grid Canvas */}
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-transform duration-300 pointer-events-none"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <div
                  className="w-full h-full opacity-25"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                    backgroundSize: '44px 44px',
                  }}
                />
                {/* Diagonal River / Boulevard Lines */}
                <div className="absolute left-[18%] top-0 bottom-0 w-px bg-white/10 rotate-12" />
                <div className="absolute left-[56%] top-0 bottom-0 w-px bg-white/10 -rotate-12" />
                <div className="absolute top-[46%] inset-x-0 h-px bg-white/10 -rotate-3" />
              </div>

              {/* Top Map Bar: Hub Selector Tabs & Zoom Controls */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Service hubs"
                  className="flex flex-wrap items-center gap-1.5 bg-black/55 backdrop-blur-sm p-1 rounded-lg border border-white/10"
                >
                  {SERVICE_HUBS.map((hub) => {
                    const active = hub.id === activeHub.id;
                    return (
                      <button
                        key={hub.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          onSelectHub(hub.id);
                          setShowDirections(false);
                        }}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white text-[#141416]'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        {hub.name}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Zoom out map"
                    onClick={() =>
                      setZoomLevel((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))
                    }
                    className="w-9 h-9 rounded-lg bg-[#1F1F24] border border-white/10 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-[#2B2B31] transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Zoom in map"
                    onClick={() =>
                      setZoomLevel((z) => Math.min(1.3, Number((z + 0.15).toFixed(2))))
                    }
                    className="w-9 h-9 rounded-lg bg-[#1F1F24] border border-white/10 inline-flex items-center justify-center text-white/85 hover:text-white hover:bg-[#2B2B31] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Interactive Map Pins Area */}
              <div className="relative z-10 flex-1 min-h-[160px] my-3">
                {SERVICE_HUBS.map((hub) => {
                  const isActive = hub.id === activeHub.id;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => {
                        onSelectHub(hub.id);
                        setShowDirections(false);
                      }}
                      aria-label={`Select ${hub.name}`}
                      style={{ left: `${hub.mapX}%`, top: `${hub.mapY}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#E61E50] text-white shadow-lg scale-105 z-20'
                          : 'bg-[#222226]/90 text-white/80 border border-white/15 hover:border-white/40 z-10'
                      }`}
                    >
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="whitespace-nowrap">{hub.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Hub Detail Card matching Reference */}
              <div className="relative z-10 rounded-xl bg-[#1A1A1E]/95 backdrop-blur-md border border-white/12 p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-medium text-emerald-400">
                      {activeHub.statusLabel}
                    </div>
                    <h3 className="text-lg font-semibold text-white mt-0.5">
                      {activeHub.name}
                    </h3>
                    <p className="text-xs text-white/60">{activeHub.address}</p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-white/80 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-[#E61E50] fill-[#E61E50]" />
                        {activeHub.rating} ({activeHub.reviewCount})
                      </span>
                      <span aria-hidden="true" className="text-white/30">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 text-white/70">
                        <Navigation className="w-3 h-3 text-white/60" />
                        {activeHub.etaLabel}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3 sm:gap-5 text-left sm:text-right border-t sm:border-t-0 border-white/10 pt-3 sm:pt-0">
                    <div>
                      <div className="text-[11px] text-white/50">Ports</div>
                      <div className="text-sm font-semibold text-white tabular-nums mt-0.5">
                        {activeHub.portsAvailable}/{activeHub.portsTotal}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-white/50">Avg. wait</div>
                      <div className="text-sm font-semibold text-white tabular-nums mt-0.5">
                        {activeHub.avgWaitMinutes} min
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-white/50">Sessions</div>
                      <div className="text-sm font-semibold text-white tabular-nums mt-0.5">
                        {activeHub.sessionsCount}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-white/50">Total</div>
                      <div className="text-sm font-semibold text-white tabular-nums mt-0.5">
                        {activeHub.totalRidersLabel}
                      </div>
                    </div>
                  </div>
                </div>

                {showDirections && (
                  <div className="mt-4 pt-3 border-t border-white/10 text-xs text-white/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span>
                      Protected bike lane access via Limmatquai · Step-free bay
                      entry and express 65W charger docks on Level 1.
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookAtHub(activeHub.id)}
                      className="text-[#E61E50] font-semibold hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book test ride here →
                    </button>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowDirections((prev) => !prev)}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/16 text-xs font-medium text-white transition-colors cursor-pointer"
                  >
                    <span>{showDirections ? 'Hide route notes' : 'Get directions'}</span>
                    <Navigation className="w-3.5 h-3.5 text-[#E61E50]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onBookAtHub(activeHub.id)}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#E61E50] hover:bg-[#c91643] text-xs font-medium text-white transition-colors cursor-pointer"
                  >
                    <span>Book ride at this hub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
