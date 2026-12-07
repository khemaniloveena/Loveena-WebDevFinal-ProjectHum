import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOrderTotals,
  filterMenuItems,
  getMumbaiCafeStatus,
  validatePickupForm,
  type MenuItem,
} from './menuLogic';

const SAMPLE_ITEMS: MenuItem[] = [
  {
    id: 'habibi-bowl',
    name: 'The Habibi Mediterranean Bowl',
    category: 'Bowls',
    priceInr: 525,
    description: 'Sundried tomato hummus, roasted peppers, labneh, garlic brown rice, crispy falafel.',
    dietaryTags: ['Vegan', 'Zero Seed Oil'],
    calories: 560,
    imageKey: 'habibi',
    featured: true,
  },
  {
    id: 'pali-caesar',
    name: 'Tofu Pali Caesar Salad',
    category: 'Salads',
    priceInr: 395,
    description: 'Kale mix, zoodles, zaatar croutons, roasted beets, aged parmesan.',
    dietaryTags: ['Keto', 'Local'],
    calories: 410,
    imageKey: 'caesar',
    featured: true,
  },
  {
    id: 'coconut-matcha',
    name: 'Coconut Cloud Matcha',
    category: 'Matcha & Brews',
    priceInr: 325,
    description: 'Ceremonial grade matcha whisked over chilled organic coconut milk.',
    dietaryTags: ['Vegan', 'Gluten-Free'],
    calories: 140,
    imageKey: 'matcha',
    featured: true,
  },
];

test('getMumbaiCafeStatus detects open afternoon hours in IST', () => {
  // 09:00 UTC = 14:30 IST (open)
  const afternoonUtc = new Date('2026-12-08T09:00:00Z');
  const status = getMumbaiCafeStatus(afternoonUtc, 'bandra');
  assert.equal(status.isOpen, true);
  assert.equal(status.statusLabel, 'Open');
});

test('getMumbaiCafeStatus detects Monday late opening at Bandra vs Versova', () => {
  // Monday 04:00 UTC = Monday 09:30 IST (Bandra closed until 11am, Versova open at 8am)
  const monMorningUtc = new Date('2026-12-07T04:00:00Z');
  const bandra = getMumbaiCafeStatus(monMorningUtc, 'bandra');
  const versova = getMumbaiCafeStatus(monMorningUtc, 'versova');
  assert.equal(bandra.isOpen, false);
  assert.match(bandra.detailLabel, /11:00 AM/);
  assert.equal(versova.isOpen, true);
});

test('filterMenuItems filters by category, dietary tag, and query', () => {
  assert.equal(filterMenuItems(SAMPLE_ITEMS, 'All', 'All', '').length, 3);
  assert.equal(filterMenuItems(SAMPLE_ITEMS, 'Salads', 'All', '').length, 1);
  assert.equal(filterMenuItems(SAMPLE_ITEMS, 'All', 'Vegan', '').length, 2);
  assert.equal(filterMenuItems(SAMPLE_ITEMS, 'All', 'All', 'matcha').length, 1);
});

test('calculateOrderTotals computes itemCount, subtotal, 5% GST, and grand total', () => {
  const totals = calculateOrderTotals([
    { item: SAMPLE_ITEMS[0], quantity: 2 },
    { item: SAMPLE_ITEMS[2], quantity: 1 },
  ]);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.subtotalInr, 1375);
  assert.equal(totals.gstInr, 69);
  assert.equal(totals.totalInr, 1444);
});

test('validatePickupForm enforces name and 10-digit Indian phone number', () => {
  assert.notEqual(validatePickupForm('A', '9820012345'), null);
  assert.notEqual(validatePickupForm('Aarav Shah', '98200'), null);
  assert.equal(validatePickupForm('Aarav Shah', '+91 98200 12345'), null);
  assert.equal(validatePickupForm('Meera Nair', '9820012345'), null);
});
