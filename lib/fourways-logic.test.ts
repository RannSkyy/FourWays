import test from 'node:test';
import assert from 'node:assert/strict';
import { BIKE_MODELS } from './fourways-data';
import {
  calculateCartTotals,
  filterCatalog,
  formatCurrency,
  validateContactSubmission,
} from './fourways-logic';

test('calculateCartTotals applies FOURWAYS20 20% discount and free shipping above $2,000', () => {
  const totals = calculateCartTotals(
    [
      {
        modelId: 'daily-rider',
        modelName: 'Daily Rider',
        swatchId: 'obsidian',
        swatchName: 'Obsidian Matte',
        unitPrice: 2550,
        quantity: 1,
      },
    ],
    'fourways20'
  );

  assert.equal(totals.itemCount, 1);
  assert.equal(totals.subtotal, 2550);
  assert.equal(totals.discountAmount, 510);
  assert.equal(totals.shippingFee, 0);
  assert.equal(totals.total, 2040);
  assert.equal(totals.promoApplied, true);
});

test('calculateCartTotals handles empty bag cleanly', () => {
  const totals = calculateCartTotals([], 'FOURWAYS20');
  assert.equal(totals.itemCount, 0);
  assert.equal(totals.total, 0);
  assert.equal(totals.promoApplied, false);
});

test('filterCatalog matches model names and technical highlights', () => {
  const cargoResults = filterCatalog(BIKE_MODELS, 'camera');
  assert.equal(cargoResults.length, 1);
  assert.equal(cargoResults[0]?.id, 'urban-cargo');

  const allResults = filterCatalog(BIKE_MODELS, '');
  assert.equal(allResults.length, BIKE_MODELS.length);
});

test('validateContactSubmission enforces required fields and email format', () => {
  const invalid = validateContactSubmission({
    mode: 'test-ride',
    fullName: 'A',
    email: 'not-an-email',
    hubId: 'west-side',
    modelId: 'daily-rider',
    preferredDate: '',
    message: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.preferredDate);

  const valid = validateContactSubmission({
    mode: 'contact',
    fullName: 'Clara Hofstetter',
    email: 'clara@studio.ch',
    hubId: 'west-side',
    modelId: 'urban-cargo',
    preferredDate: '',
    message: 'Interested in mounting racks for a cinema rig.',
  });
  assert.equal(valid.valid, true);
});

test('formatCurrency formats whole USD dollars cleanly', () => {
  assert.equal(formatCurrency(2550), '$2,550');
});
