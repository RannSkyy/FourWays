import { BIKE_MODELS, type BikeModel } from './fourways-data';

export interface CartItem {
  modelId: string;
  modelName: string;
  swatchId: string;
  swatchName: string;
  unitPrice: number;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discountRate: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  promoApplied: boolean;
}

export interface ContactSubmission {
  mode: 'test-ride' | 'contact';
  fullName: string;
  email: string;
  hubId: string;
  modelId: string;
  preferredDate: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactSubmission, string>>;
}

export const PROMO_CODES: Record<string, number> = {
  FOURWAYS20: 0.2,
  URBAN10: 0.1,
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateCartTotals(
  items: CartItem[],
  promoCode?: string
): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + Math.max(0, item.quantity), 0);
  const subtotal = items.reduce(
    (sum, item) => sum + Math.max(0, item.unitPrice) * Math.max(0, item.quantity),
    0
  );

  const normalizedCode = (promoCode ?? '').trim().toUpperCase();
  const discountRate = PROMO_CODES[normalizedCode] ?? 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const discountedSubtotal = subtotal - discountAmount;
  const shippingFee = itemCount === 0 || discountedSubtotal >= 2000 ? 0 : 95;
  const total = Math.max(0, discountedSubtotal + shippingFee);

  return {
    itemCount,
    subtotal,
    discountRate,
    discountAmount,
    shippingFee,
    total,
    promoApplied: discountRate > 0 && itemCount > 0,
  };
}

export function filterCatalog(models: BikeModel[], query: string): BikeModel[] {
  const clean = query.trim().toLowerCase();
  if (!clean) {
    return models;
  }

  return models.filter((model) => {
    const haystack = [
      model.fullName,
      model.category,
      model.description,
      `${model.rangeKm} km`,
      `${model.weightKg} kg`,
      ...model.highlights,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(clean);
  });
}

export function validateContactSubmission(payload: ContactSubmission): ValidationResult {
  const errors: Partial<Record<keyof ContactSubmission, string>> = {};

  if (!payload.fullName || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!payload.email || !emailPattern.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!payload.hubId) {
    errors.hubId = 'Please select a service hub.';
  }

  if (!payload.modelId || !BIKE_MODELS.some((m) => m.id === payload.modelId)) {
    errors.modelId = 'Please select a FourWays model.';
  }

  if (payload.mode === 'test-ride' && !payload.preferredDate) {
    errors.preferredDate = 'Please select a preferred ride date.';
  }

  if (payload.mode === 'contact' && (!payload.message || payload.message.trim().length < 8)) {
    errors.message = 'Please include a short note (at least 8 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
