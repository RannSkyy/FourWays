'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Check } from 'lucide-react';
import { useSmoothScroll } from './SmoothScrollProvider';

export function FooterAndBackToTop() {
  const { scrollTo } = useSmoothScroll();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError(null);
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      <footer className="bg-[#111111] text-white border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-4 space-y-3">
              <div className="inline-flex items-center gap-2.5 text-white">
                <span aria-hidden="true" className="inline-flex flex-col gap-1 -skew-x-12">
                  <span className="w-5 h-1 rounded-full bg-white block" />
                  <span className="w-3.5 h-1 rounded-full bg-[#E61E50] block ml-1.5" />
                </span>
                <span className="text-base font-semibold tracking-tight">
                  FourWays®
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/60 max-w-xs leading-relaxed">
                Real urban life, reduced to four ways. Electric commuter bikes
                engineered in Switzerland for daily routes and city hubs.
              </p>
            </div>

            <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs sm:text-sm">
              <div className="space-y-2.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-white/45">
                  Explore
                </div>
                <ul className="space-y-2 text-white/75">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo('#models')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Models
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo('#how-it-works')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      How it works
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo('#performance')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      City Figures
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo('#about')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Rider Stories
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-white/45">
                  Support
                </div>
                <ul className="space-y-2 text-white/75">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo('#service')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Service Hubs
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo('#test-ride')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Test Ride
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo('#faq')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      FAQ
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollTo('#contact')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Contact
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-white/45 mb-2.5">
                Dispatch Updates
              </div>
              {newsletterSubscribed ? (
                <div className="inline-flex items-center gap-2 text-xs text-emerald-400">
                  <Check className="w-4 h-4" />
                  <span>Subscribed to FourWays hub and release notes.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} noValidate className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="you@domain.com"
                      aria-label="Newsletter email"
                      className="flex-1 px-3.5 py-2 rounded-lg bg-white/6 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#E61E50]"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-white text-[#141416] text-xs font-semibold hover:bg-white/90 transition-colors cursor-pointer"
                    >
                      Join
                    </button>
                  </div>
                  {newsletterError && (
                    <p className="text-xs text-[#ff6b8b]">{newsletterError}</p>
                  )}
                </form>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45">
            <span>© 2026 FourWays® Mobility AG. All rights reserved.</span>
            <span>Zürich · Basel · Geneva</span>
          </div>
        </div>
      </footer>

      {/* Smooth Back-to-Top Floating Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={() => scrollTo(0)}
            aria-label="Back to top"
            className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#141416] text-white border border-white/15 shadow-xl hover:bg-[#E61E50] hover:border-[#E61E50] transition-colors text-xs font-semibold cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back to top</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
