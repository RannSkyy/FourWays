'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Tag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { BIKE_MODELS, type BikeModel } from '@/lib/fourways-data';
import {
  calculateCartTotals,
  filterCatalog,
  formatCurrency,
  type CartItem,
} from '@/lib/fourways-logic';
import { useSmoothScroll } from './SmoothScrollProvider';

interface ModalsAndDrawersProps {
  cartItems: CartItem[];
  promoCode: string;
  onChangePromoCode: (code: string) => void;
  onUpdateQty: (modelId: string, swatchId: string, delta: number) => void;
  onRemoveItem: (modelId: string, swatchId: string) => void;
  onClearCart: () => void;
  cartOpen: boolean;
  onCloseCart: () => void;
  searchOpen: boolean;
  onCloseSearch: () => void;
  accountOpen: boolean;
  onCloseAccount: () => void;
  inspectModel: BikeModel | null;
  onCloseInspectModel: () => void;
  onPickModelFromSearch: (modelId: string) => void;
  onAddModelDefault: (model: BikeModel) => void;
}

export function ModalsAndDrawers({
  cartItems,
  promoCode,
  onChangePromoCode,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  cartOpen,
  onCloseCart,
  searchOpen,
  onCloseSearch,
  accountOpen,
  onCloseAccount,
  inspectModel,
  onCloseInspectModel,
  onPickModelFromSearch,
  onAddModelDefault,
}: ModalsAndDrawersProps) {
  const { scrollTo } = useSmoothScroll();
  const [searchQuery, setSearchQuery] = useState('');
  const [promoDraft, setPromoDraft] = useState<string | null>(null);
  const [orderPlacedCode, setOrderPlacedCode] = useState<string | null>(null);
  const promoInput = promoDraft ?? promoCode;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseCart();
        onCloseSearch();
        onCloseAccount();
        onCloseInspectModel();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCloseCart, onCloseSearch, onCloseAccount, onCloseInspectModel]);

  const totals = calculateCartTotals(cartItems, promoCode);
  const filteredModels = filterCatalog(BIKE_MODELS, searchQuery);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    onChangePromoCode(promoInput.trim().toUpperCase());
    setPromoDraft(null);
  };

  const handleCheckout = () => {
    const code = `FW-ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderPlacedCode(code);
    onClearCart();
  };

  return (
    <>
      {/* 1. Shopping Bag Slide-Over Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseCart}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Shopping bag"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md bg-[#141416] text-white h-full flex flex-col justify-between border-l border-white/10 shadow-2xl"
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-4 h-4 text-[#E61E50]" />
                  <h2 className="text-base font-semibold">
                    Your Bag ({totals.itemCount})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCloseCart}
                  aria-label="Close shopping bag"
                  className="w-9 h-9 rounded-lg hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {orderPlacedCode ? (
                  <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-5 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Reservation Confirmed</span>
                    </div>
                    <p className="text-sm text-white/80">
                      Order <span className="font-mono font-semibold">{orderPlacedCode}</span>{' '}
                      is queued for hub inspection and delivery scheduling.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setOrderPlacedCode(null);
                        onCloseCart();
                      }}
                      className="px-4 py-2 rounded-lg bg-white text-[#141416] text-xs font-semibold cursor-pointer"
                    >
                      Continue exploring
                    </button>
                  </div>
                ) : cartItems.length === 0 ? (
                  <div className="py-12 text-center space-y-4">
                    <p className="text-sm text-white/65">
                      Your configuration bag is currently empty.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onCloseCart();
                        scrollTo('#models');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white text-[#141416] text-xs font-semibold cursor-pointer"
                    >
                      <span>Browse FourWays models</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={`${item.modelId}-${item.swatchId}`}
                      className="rounded-xl bg-white/5 border border-white/10 p-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {item.modelName}
                        </div>
                        <div className="text-xs text-white/60 mt-0.5">
                          {item.swatchName}
                        </div>
                        <div className="text-xs font-medium text-[#E61E50] tabular-nums mt-1.5">
                          {formatCurrency(item.unitPrice)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`Decrease quantity for ${item.modelName}`}
                          onClick={() =>
                            onUpdateQty(item.modelId, item.swatchId, -1)
                          }
                          className="w-8 h-8 rounded-md bg-white/8 hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity for ${item.modelName}`}
                          onClick={() =>
                            onUpdateQty(item.modelId, item.swatchId, 1)
                          }
                          className="w-8 h-8 rounded-md bg-white/8 hover:bg-white/15 inline-flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${item.modelName} from bag`}
                          onClick={() => onRemoveItem(item.modelId, item.swatchId)}
                          className="w-8 h-8 rounded-md hover:bg-white/10 text-white/60 hover:text-white inline-flex items-center justify-center cursor-pointer ml-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cartItems.length > 0 && !orderPlacedCode && (
                <div className="p-6 border-t border-white/10 space-y-4 bg-[#111113]">
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoDraft(e.target.value)}
                      placeholder="Promo code (e.g. FOURWAYS20)"
                      aria-label="Promo code"
                      className="flex-1 px-3 py-2 rounded-lg bg-white/6 border border-white/12 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#E61E50]"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-lg bg-white/12 hover:bg-white/20 text-xs font-medium text-white cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-white/70">
                      <span>Subtotal</span>
                      <span className="tabular-nums">
                        {formatCurrency(totals.subtotal)}
                      </span>
                    </div>
                    {totals.promoApplied && (
                      <div className="flex justify-between text-[#E61E50]">
                        <span>Discount ({promoCode})</span>
                        <span className="tabular-nums">
                          -{formatCurrency(totals.discountAmount)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-white/70">
                      <span>Shipping</span>
                      <span className="tabular-nums">
                        {totals.shippingFee === 0
                          ? 'Complimentary'
                          : formatCurrency(totals.shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-semibold text-white pt-2 border-t border-white/10">
                      <span>Total</span>
                      <span className="tabular-nums">
                        {formatCurrency(totals.total)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="w-full py-3 rounded-lg bg-[#E61E50] hover:bg-[#c91643] text-sm font-semibold text-white transition-colors cursor-pointer"
                  >
                    Reserve Build · {formatCurrency(totals.total)}
                  </button>
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseSearch}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search models"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="relative z-10 w-full max-w-xl rounded-2xl bg-[#161618] text-white border border-white/12 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
                <Search className="w-4 h-4 text-[#E61E50]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search models, range (120 km), cargo, camera rig..."
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={onCloseSearch}
                  aria-label="Close search"
                  className="w-8 h-8 rounded-lg hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 max-h-80 overflow-y-auto space-y-1.5">
                {filteredModels.length === 0 ? (
                  <p className="text-xs text-white/55 text-center py-6">
                    No matching FourWays configurations found.
                  </p>
                ) : (
                  filteredModels.map((model) => (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => {
                        onPickModelFromSearch(model.id);
                        onCloseSearch();
                        scrollTo('#models');
                      }}
                      className="w-full text-left px-3.5 py-3 rounded-xl hover:bg-white/8 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <div className="text-xs text-[#E61E50] font-medium">
                          {model.index} · {model.category}
                        </div>
                        <div className="text-sm font-semibold text-white">
                          {model.fullName}
                        </div>
                        <div className="text-xs text-white/60 mt-0.5 line-clamp-1">
                          {model.description}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-semibold tabular-nums">
                          {formatCurrency(model.price)}
                        </div>
                        <div className="text-[11px] text-white/55 tabular-nums">
                          {model.rangeKm} km
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Account & 20% Off Promo Modal */}
      <AnimatePresence>
        {accountOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseAccount}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Rider pass and promo code"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-md rounded-2xl bg-[#161618] text-white border border-white/12 p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4 text-[#E61E50]" />
                  <h2 className="text-base font-semibold">
                    FourWays Rider Pass
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCloseAccount}
                  aria-label="Close rider pass modal"
                  className="w-8 h-8 rounded-lg hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E61E50]">
                  <Tag className="w-3.5 h-3.5" />
                  <span>LAUNCH PERK · 20% OFF</span>
                </div>
                <p className="text-sm text-white/85">
                  Activate code <span className="font-mono font-semibold">FOURWAYS20</span>{' '}
                  to take 20% off any FourWays model in your bag.
                </p>
                <button
                  type="button"
                  onClick={() => onChangePromoCode('FOURWAYS20')}
                  className="mt-2 px-4 py-2 rounded-lg bg-[#E61E50] hover:bg-[#c91643] text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  {promoCode === 'FOURWAYS20'
                    ? 'FOURWAYS20 Active in Bag'
                    : 'Activate 20% Discount'}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onCloseAccount();
                    scrollTo('#test-ride');
                  }}
                  className="px-3.5 py-2.5 rounded-lg bg-white/8 hover:bg-white/14 text-xs font-medium text-white cursor-pointer"
                >
                  Book Test Ride
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onCloseAccount();
                    scrollTo('#service');
                  }}
                  className="px-3.5 py-2.5 rounded-lg bg-white/8 hover:bg-white/14 text-xs font-medium text-white cursor-pointer"
                >
                  Find Nearest Hub
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. Model Spec Sheet Modal */}
      <AnimatePresence>
        {inspectModel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseInspectModel}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${inspectModel.fullName} specifications`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="relative z-10 w-full max-w-lg rounded-2xl bg-[#EAEAE8] text-[#141416] border border-black/15 p-6 sm:p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#66666B]">
                    {inspectModel.index} · {inspectModel.category}
                  </div>
                  <h2 className="text-2xl font-semibold mt-0.5">
                    {inspectModel.titlePrefix}{' '}
                    <span className="font-script text-[#E61E50]">
                      {inspectModel.titleScript}
                    </span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCloseInspectModel}
                  aria-label="Close specification sheet"
                  className="w-9 h-9 rounded-lg hover:bg-black/8 inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-[#525258] leading-relaxed">
                {inspectModel.description}
              </p>

              <div className="grid grid-cols-3 gap-3 bg-white rounded-xl p-4 border border-black/8">
                <div>
                  <div className="text-[11px] text-[#66666B]">Charge Time</div>
                  <div className="text-sm font-semibold tabular-nums mt-0.5">
                    {inspectModel.chargeHours}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#66666B]">Assist Limit</div>
                  <div className="text-sm font-semibold tabular-nums mt-0.5">
                    {inspectModel.topSpeedKmh} km/h
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#66666B]">Total Mass</div>
                  <div className="text-sm font-semibold tabular-nums mt-0.5">
                    {inspectModel.weightKg} kg
                  </div>
                </div>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-[#27272B]">
                {inspectModel.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E61E50] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-3 border-t border-black/10">
                <div className="text-lg font-semibold tabular-nums">
                  {formatCurrency(inspectModel.price)}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddModelDefault(inspectModel);
                    onCloseInspectModel();
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#141416] text-white text-xs sm:text-sm font-semibold hover:bg-[#27272B] transition-colors cursor-pointer"
                >
                  Add to Bag
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
