'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { BIKE_MODELS } from '@/lib/fourways-data';
import { formatCurrency } from '@/lib/fourways-logic';
import { useSmoothScroll } from './SmoothScrollProvider';

interface NavbarProps {
  cartCount: number;
  onSelectModel: (modelId: string) => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
}

export function Navbar({
  cartCount,
  onSelectModel,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
}: NavbarProps) {
  const { scrollTo } = useSmoothScroll();
  const [openDropdown, setOpenDropdown] = useState<'models' | 'service' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleAnchor = (sectionId: string) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    scrollTo(sectionId);
  };

  const handleModelPick = (modelId: string) => {
    onSelectModel(modelId);
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    scrollTo('#models');
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#111111]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Left Navigation Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-white/90"
        >
          {/* Models Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'models' ? null : 'models'))
              }
              aria-expanded={openDropdown === 'models'}
              className="inline-flex items-center gap-1 py-2 text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Models</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'models' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openDropdown === 'models' && (
              <div className="absolute left-0 top-full mt-2 w-72 rounded-xl bg-[#161618] border border-white/12 p-2 shadow-2xl">
                {BIKE_MODELS.map((model) => (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => handleModelPick(model.id)}
                    className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/8 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div>
                      <div className="text-xs text-[#E61E50] font-medium">
                        {model.index} · {model.category}
                      </div>
                      <div className="text-sm font-semibold text-white">
                        {model.fullName}
                      </div>
                    </div>
                    <span className="text-xs text-white/70 tabular-nums">
                      {formatCurrency(model.price)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Service Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'service' ? null : 'service'))
              }
              aria-expanded={openDropdown === 'service'}
              className="inline-flex items-center gap-1 py-2 text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Service</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'service' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openDropdown === 'service' && (
              <div className="absolute left-0 top-full mt-2 w-60 rounded-xl bg-[#161618] border border-white/12 p-2 shadow-2xl">
                <button
                  type="button"
                  onClick={() => handleAnchor('#service')}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-white/90 hover:bg-white/8 hover:text-white transition-colors cursor-pointer"
                >
                  Service Hubs &amp; Map
                </button>
                <button
                  type="button"
                  onClick={() => handleAnchor('#performance')}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-white/90 hover:bg-white/8 hover:text-white transition-colors cursor-pointer"
                >
                  Real City Figures
                </button>
                <button
                  type="button"
                  onClick={() => handleAnchor('#faq')}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-white/90 hover:bg-white/8 hover:text-white transition-colors cursor-pointer"
                >
                  Warranty &amp; FAQ
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleAnchor('#about')}
            className="py-2 text-white/85 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleAnchor('#how-it-works')}
            className="py-2 text-white/85 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            How it works
          </button>
          <button
            type="button"
            onClick={() => handleAnchor('#test-ride')}
            className="py-2 text-white/85 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Test ride
          </button>
          <button
            type="button"
            onClick={() => handleAnchor('#contact')}
            className="py-2 text-white/85 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Center Brand Logo Mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleAnchor('#top');
          }}
          aria-label="FourWays Home"
          className="inline-flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2"
        >
          <span aria-hidden="true" className="inline-flex flex-col gap-1 -skew-x-12">
            <span className="w-5 h-1 rounded-full bg-white block" />
            <span className="w-3.5 h-1 rounded-full bg-[#E61E50] block ml-1.5" />
          </span>
          <span className="text-sm font-semibold tracking-tight">FourWays®</span>
        </a>

        {/* Right Action Zone */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleAnchor('#service')}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[13px] font-medium text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#E61E50]" />
            <span>Find a service</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search models and specifications"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Open rider account and promo perks"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <User className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative w-10 h-10 inline-flex items-center justify-center rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E61E50] text-white text-[10px] font-semibold inline-flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#121214] border-t border-white/10 px-4 py-5 space-y-4 max-h-[82vh] overflow-y-auto">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-white/50 uppercase mb-2">
              Models
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {BIKE_MODELS.map((model) => (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => handleModelPick(model.id)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-white/5 text-left text-sm text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>
                    <span className="text-[#E61E50] mr-2 font-mono text-xs">
                      {model.index}
                    </span>
                    {model.fullName}
                  </span>
                  <span className="text-xs text-white/65 tabular-nums">
                    {formatCurrency(model.price)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => handleAnchor('#service')}
              className="px-3 py-2.5 rounded-lg bg-white/5 text-left text-sm text-white hover:bg-white/10 cursor-pointer"
            >
              Service Hubs
            </button>
            <button
              type="button"
              onClick={() => handleAnchor('#how-it-works')}
              className="px-3 py-2.5 rounded-lg bg-white/5 text-left text-sm text-white hover:bg-white/10 cursor-pointer"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => handleAnchor('#about')}
              className="px-3 py-2.5 rounded-lg bg-white/5 text-left text-sm text-white hover:bg-white/10 cursor-pointer"
            >
              About &amp; Stories
            </button>
            <button
              type="button"
              onClick={() => handleAnchor('#test-ride')}
              className="px-3 py-2.5 rounded-lg bg-white/5 text-left text-sm text-white hover:bg-white/10 cursor-pointer"
            >
              Test ride
            </button>
            <button
              type="button"
              onClick={() => handleAnchor('#contact')}
              className="px-3 py-2.5 rounded-lg bg-white/5 text-left text-sm text-white hover:bg-white/10 cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => handleAnchor('#faq')}
              className="px-3 py-2.5 rounded-lg bg-white/5 text-left text-sm text-white hover:bg-white/10 cursor-pointer"
            >
              FAQ
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
