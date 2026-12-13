'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Mail,
  Send,
} from 'lucide-react';
import { BIKE_MODELS, FAQ_ITEMS, SERVICE_HUBS } from '@/lib/fourways-data';
import {
  validateContactSubmission,
  type ContactSubmission,
} from '@/lib/fourways-logic';
import { WordRevealHeading } from './WordRevealHeading';

interface FaqAndContactSectionProps {
  selectedModelId: string;
  selectedHubId: string;
  preferredFormMode: 'test-ride' | 'contact';
  onChangeFormMode: (mode: 'test-ride' | 'contact') => void;
}

export function FaqAndContactSection({
  selectedModelId,
  selectedHubId,
  preferredFormMode,
  onChangeFormMode,
}: FaqAndContactSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const [overrideHubId, setOverrideHubId] = useState<string | null>(null);
  const [overrideModelId, setOverrideModelId] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactSubmission, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receiptCode, setReceiptCode] = useState<string | null>(null);

  const formState: ContactSubmission = {
    mode: preferredFormMode,
    fullName,
    email,
    hubId: overrideHubId ?? selectedHubId,
    modelId: overrideModelId ?? selectedModelId,
    preferredDate,
    message,
  };

  const handleGetInTouch = () => {
    onChangeFormMode('contact');
    setReceiptCode(null);
    const contactEl = document.getElementById('contact-form-panel');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateContactSubmission(formState);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        } else {
          setServerError(data.message || 'Unable to submit request.');
        }
        return;
      }

      setReceiptCode(data.referenceCode);
      setFullName('');
      setEmail('');
      setPreferredDate('');
      setMessage('');
    } catch {
      setServerError('Network error while sending request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="faq" className="bg-[#EAEAE8] text-[#141416] py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-20">
        {/* Top Split: Frequently Asked Questions matching Bottom-Right Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <WordRevealHeading
              as="h2"
              text="Frequently asked"
              scriptWord="questions"
              className="text-[clamp(2rem,3.5vw,3.15rem)] font-semibold tracking-tight leading-[1.08] text-[#141416]"
              scriptClassName="font-script text-[#E61E50] text-[1.18em] font-bold inline-block -rotate-2"
            />

            <p className="mt-4 text-sm sm:text-base text-[#525258] max-w-sm leading-relaxed">
              Everything you need to know before choosing your FourWays bike.
            </p>

            <button
              type="button"
              onClick={handleGetInTouch}
              className="mt-7 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-black/15 bg-white text-xs sm:text-sm font-medium text-[#141416] hover:bg-[#141416] hover:text-white transition-colors cursor-pointer"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 divide-y divide-black/10 border-t border-b border-black/10">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFaqId((prev) => (prev === item.id ? null : item.id))
                    }
                    className="w-full flex items-center justify-between gap-4 text-left py-1.5 text-sm sm:text-base font-medium text-[#141416] hover:text-[#E61E50] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#525258] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E61E50]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-2 pb-1 text-sm text-[#525258] leading-relaxed max-w-2xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Card: Book a Test Ride & Contact Form */}
        <div
          id="test-ride"
          className="scroll-mt-24 rounded-2xl bg-[#141416] text-white p-6 sm:p-10 lg:p-12"
        >
          <div id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E61E50] mb-2">
                  TEST RIDE &amp; SUPPORT
                </p>
                <WordRevealHeading
                  as="h2"
                  text="Experience FourWays on your own city"
                  scriptWord="route"
                  className="text-[clamp(1.85rem,3vw,2.75rem)] font-semibold tracking-tight leading-[1.1] text-white"
                />
                <p className="mt-4 text-sm text-white/70 leading-relaxed max-w-md">
                  Reserve a 45-minute test ride at our Zürich, Basel, or Geneva
                  service hubs, or message our engineering team for fleet and
                  camera-rig compatibility.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 space-y-2 text-xs text-white/65">
                <div>Direct studio desk: ride@fourways-mobility.example</div>
                <div>Support hours: Mon–Sun · 07:00–22:00 CET</div>
              </div>
            </div>

            <div id="contact-form-panel" className="lg:col-span-7">
              {/* Mode Switcher */}
              <div
                role="tablist"
                aria-label="Form inquiry type"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-white/8 mb-6"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={formState.mode === 'test-ride'}
                  onClick={() => {
                    onChangeFormMode('test-ride');
                    setReceiptCode(null);
                    setFieldErrors({});
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    formState.mode === 'test-ride'
                      ? 'bg-white text-[#141416]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book a Test Ride</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={formState.mode === 'contact'}
                  onClick={() => {
                    onChangeFormMode('contact');
                    setReceiptCode(null);
                    setFieldErrors({});
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    formState.mode === 'contact'
                      ? 'bg-white text-[#141416]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contact Form</span>
                </button>
              </div>

              {receiptCode ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-6 space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-emerald-400 font-semibold text-base">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>
                      {formState.mode === 'test-ride'
                        ? 'Test ride confirmed'
                        : 'Message received'}
                    </span>
                  </div>
                  <p className="text-sm text-white/85">
                    Reference <span className="font-mono font-semibold">{receiptCode}</span>{' '}
                    has been queued for our hub concierge.
                  </p>
                  <button
                    type="button"
                    onClick={() => setReceiptCode(null)}
                    className="inline-flex items-center px-4 py-2 rounded-lg bg-white text-[#141416] text-xs font-semibold hover:bg-white/90 transition-colors cursor-pointer"
                  >
                    Submit another request
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fw-full-name"
                        className="block text-xs font-medium text-white/80 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="fw-full-name"
                        type="text"
                        value={formState.fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Lukas Meyer"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white/6 border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#E61E50]"
                      />
                      {fieldErrors.fullName && (
                        <p className="mt-1 text-xs text-[#ff6b8b]">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="fw-email"
                        className="block text-xs font-medium text-white/80 mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="fw-email"
                        type="email"
                        value={formState.email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="rider@studio.ch"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white/6 border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#E61E50]"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs text-[#ff6b8b]">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="fw-model"
                        className="block text-xs font-medium text-white/80 mb-1.5"
                      >
                        Model Selection
                      </label>
                      <select
                        id="fw-model"
                        value={formState.modelId}
                        onChange={(e) => setOverrideModelId(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#1F1F23] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E61E50]"
                      >
                        {BIKE_MODELS.map((m) => (
                          <option key={m.id} value={m.id}>
                            {m.index} · {m.fullName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="fw-hub"
                        className="block text-xs font-medium text-white/80 mb-1.5"
                      >
                        Preferred Hub
                      </label>
                      <select
                        id="fw-hub"
                        value={formState.hubId}
                        onChange={(e) => setOverrideHubId(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#1F1F23] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E61E50]"
                      >
                        {SERVICE_HUBS.map((h) => (
                          <option key={h.id} value={h.id}>
                            {h.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {formState.mode === 'test-ride' ? (
                    <div>
                      <label
                        htmlFor="fw-date"
                        className="block text-xs font-medium text-white/80 mb-1.5"
                      >
                        Preferred Ride Date
                      </label>
                      <input
                        id="fw-date"
                        type="date"
                        value={formState.preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#1F1F23] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E61E50]"
                      />
                      {fieldErrors.preferredDate && (
                        <p className="mt-1 text-xs text-[#ff6b8b]">
                          {fieldErrors.preferredDate}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="fw-message"
                        className="block text-xs font-medium text-white/80 mb-1.5"
                      >
                        Your Message
                      </label>
                      <textarea
                        id="fw-message"
                        rows={3}
                        value={formState.message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your daily commute, payload needs, or fleet request..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white/6 border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#E61E50]"
                      />
                      {fieldErrors.message && (
                        <p className="mt-1 text-xs text-[#ff6b8b]">
                          {fieldErrors.message}
                        </p>
                      )}
                    </div>
                  )}

                  {serverError && (
                    <p className="text-xs text-[#ff6b8b]">{serverError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#E61E50] hover:bg-[#c91643] disabled:opacity-60 text-sm font-semibold text-white transition-colors cursor-pointer"
                  >
                    <span>
                      {submitting
                        ? 'Sending...'
                        : formState.mode === 'test-ride'
                        ? 'Reserve Test Ride'
                        : 'Send Message'}
                    </span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
