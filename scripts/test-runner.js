/**
 * SAMBA LEAF Universal Test Runner
 * Executes unit tests for validation, formatters, menu data integrity, and WhatsApp URL builders.
 */

const fs = require('fs');
const path = require('path');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;
const failures = [];

global.describe = function (suiteName, fn) {
  console.log(`\n📦 \x1b[1m\x1b[36m${suiteName}\x1b[0m`);
  try {
    fn();
  } catch (err) {
    console.error(`  \x1b[31mSuite failed: ${err.message}\x1b[0m`);
  }
};

global.test = global.it = function (testName, fn) {
  totalTests++;
  try {
    fn();
    passedTests++;
    console.log(`  \x1b[32m✓\x1b[0m \x1b[90m${testName}\x1b[0m`);
  } catch (err) {
    failedTests++;
    failures.push({ name: testName, error: err });
    console.log(`  \x1b[31m✗\x1b[0m \x1b[1m\x1b[31m${testName}\x1b[0m`);
    console.log(`    \x1b[31m${err.message}\x1b[0m`);
  }
};

global.expect = function (actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error(`Expected [${expected}] (${typeof expected}) but got [${actual}] (${typeof actual})`);
      }
    },
    toEqual(expected) {
      const actualStr = JSON.stringify(actual);
      const expectedStr = JSON.stringify(expected);
      if (actualStr !== expectedStr) {
        throw new Error(`Expected ${expectedStr} but got ${actualStr}`);
      }
    },
    toContain(expected) {
      if (!actual || !actual.includes(expected)) {
        throw new Error(`Expected [${actual}] to contain [${expected}]`);
      }
    },
    toBeTruthy() {
      if (!actual) throw new Error(`Expected truthy value but got [${actual}]`);
    },
    toBeFalsy() {
      if (actual) throw new Error(`Expected falsy value but got [${actual}]`);
    },
    toBeGreaterThan(expected) {
      if (!(actual > expected)) throw new Error(`Expected ${actual} > ${expected}`);
    },
    toBeLessThan(expected) {
      if (!(actual < expected)) throw new Error(`Expected ${actual} < ${expected}`);
    },
    toBeDefined() {
      if (actual === undefined) throw new Error(`Expected value to be defined`);
    },
    toBeUndefined() {
      if (actual !== undefined) throw new Error(`Expected value to be undefined`);
    }
  };
};

// Run built-in test suite modules
console.log('\x1b[1m\x1b[33m⚡ Starting SAMBA LEAF Automated Quality & Integration Test Suite...\x1b[0m');

// Formatters validation
const { formatINR, formatPortion, clampQuantity, formatDurationMinutes } = require('../lib/formatters');
describe('Core Currency & Portion Formatters', () => {
  test('formats INR prices correctly', () => {
    expect(formatINR(280)).toContain('280');
    expect(formatINR(360)).toContain('360');
  });
  test('formats single portion', () => {
    expect(formatPortion(1)).toBe('1 Portion');
  });
  test('formats plural portions', () => {
    expect(formatPortion(3)).toBe('3 Portions');
  });
  test('clamps order quantities and formats preparation durations', () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(999)).toBe(200);
    expect(clampQuantity(4.6)).toBe(5);
    expect(formatDurationMinutes(25)).toBe('25 mins');
    expect(formatDurationMinutes(90)).toBe('1h 30m');
  });
});

// Menu integrity
const { MENU_ITEMS } = require('../lib/data');
describe('Culinary Menu Integrity', () => {
  test('contains four signature heritage items', () => {
    expect(MENU_ITEMS.length).toBe(4);
  });
  test('all items have valid images, descriptions and pricing', () => {
    MENU_ITEMS.forEach(item => {
      expect(typeof item.name).toBe('string');
      expect(typeof item.priceNumeric).toBe('number');
      expect(item.priceNumeric > 0).toBe(true);
      expect(item.isHalal).toBe(true);
    });
  });
});

// Validation
const {
  isValidPhone,
  normalizeIndianPhone,
  isValidAddress,
  isValidPincode,
  isValidName,
  sanitizeText
} = require('../lib/validation');
describe('Customer Input Validation', () => {
  test('validates 10-digit Indian mobile numbers', () => {
    expect(isValidPhone('9876543210')).toBe(true);
    expect(isValidPhone('8123456789')).toBe(true);
  });
  test('rejects invalid phone numbers', () => {
    expect(isValidPhone('123')).toBe(false);
    expect(isValidPhone('abcdefghij')).toBe(false);
  });
  test('normalizes 10, 11 (0-prefixed), and 12 (91-prefixed) Indian mobile numbers', () => {
    expect(normalizeIndianPhone('9876543210')).toBe('919876543210');
    expect(normalizeIndianPhone('09876543210')).toBe('919876543210');
    expect(normalizeIndianPhone('+91 98765 43210')).toBe('919876543210');
    expect(normalizeIndianPhone('1234567890')).toBe(null);
  });
  test('validates delivery address length and 6-digit Indian pincodes', () => {
    expect(isValidAddress('12 Kovai Road, Karur')).toBe(true);
    expect(isValidAddress('abc')).toBe(false);
    expect(isValidPincode('639002')).toBe(true);
    expect(isValidPincode('039002')).toBe(false);
    expect(isValidPincode('6390')).toBe(false);
  });
  test('validates patron names and sanitizes control characters', () => {
    expect(isValidName('Ramesh K')).toBe(true);
    expect(isValidName('A')).toBe(false);
    expect(sanitizeText('  Hello\n\tKarur   Biryani  ')).toBe('Hello Karur Biryani');
  });
});

// WhatsApp Link Generator
const { generateWhatsAppOrderUrl } = require('../lib/whatsapp');
describe('WhatsApp Instant Ordering Protocol', () => {
  test('generates valid wa.me URI with recipient and encoded message', () => {
    const url = generateWhatsAppOrderUrl('919876543210', {
      dish: 'Chicken Biryani',
      qty: 2,
      accompaniments: 'Raitha + Thalcha'
    });
    expect(url).toContain('https://wa.me/919876543210');
    expect(url).toContain('Chicken%20Biryani');
  });
  test('encodes Tamil dish names, totals, and special characters cleanly', () => {
    const url = generateWhatsAppOrderUrl('919876543210', {
      dish: 'Mutton Biryani',
      tamilName: 'மட்டன் பிரியாணி',
      qty: 3,
      accompaniments: 'Raitha + Thalcha',
      estimatedTotalINR: 1080,
      name: 'Arun & Co',
      address: '42/1 Kovai Rd, Karur',
      notes: 'Extra banana leaves'
    });
    expect(url).toContain(encodeURIComponent('மட்டன் பிரியாணி'));
    expect(url).toContain(encodeURIComponent('Arun & Co'));
    expect(url).toContain(encodeURIComponent('Extra banana leaves'));
    expect(url).toContain('1%2C080');
  });
});

// Coupons & Discount Engine
const { validateCoupon, getCouponByCode, getBestCoupon } = require('../lib/coupons');
describe('Promotions & Coupon Engine', () => {
  test('validates SAMBAFIRST 15% discount on qualifying orders', () => {
    const res = validateCoupon('SAMBAFIRST', 600);
    expect(res.valid).toBe(true);
    expect(res.discount).toBe(90);
  });
  test('rejects coupons that do not meet min order threshold', () => {
    const res = validateCoupon('KARURFEAST', 400); // Requires 800
    expect(res.valid).toBe(false);
  });
  test('rejects unrecognized coupon codes', () => {
    const res = validateCoupon('RANDOM123', 1000);
    expect(res.valid).toBe(false);
  });
  test('looks up coupons case-insensitively and picks highest-saving promo', () => {
    const coupon = getCouponByCode('  sambafirst ');
    expect(coupon !== undefined).toBe(true);
    expect(coupon.discountValue).toBe(15);

    const best600 = getBestCoupon(600); // SAMBAFIRST gives 90 vs DINDIGULDUM 50
    expect(best600 !== null).toBe(true);
    expect(best600.coupon.code).toBe('SAMBAFIRST');
    expect(best600.discount).toBe(90);

    expect(getBestCoupon(100)).toBe(null); // Below all thresholds
  });
});

// Loyalty Points & Tier Engine
const {
  calculatePointsEarned,
  getUserTier,
  getTierProgress,
  calculateLoyaltyDiscount
} = require('../lib/loyalty');
describe('Royal Dum VIP Loyalty Rewards', () => {
  test('accurately calculates 1 point per 10 rupees spent', () => {
    expect(calculatePointsEarned(560)).toBe(56);
    expect(calculatePointsEarned(1200)).toBe(120);
    expect(calculatePointsEarned(-50)).toBe(0);
  });
  test('promotes high-frequency patrons to Gold Ustad tier', () => {
    const goldTier = getUserTier(520);
    expect(goldTier.id).toBe('gold');
    expect(goldTier.discountRate).toBe(10);
  });
  test('computes next-tier progress percentage and remaining points', () => {
    const bronzeProgress = getTierProgress(100); // 100 of 200 to silver
    expect(bronzeProgress.currentTier.id).toBe('bronze');
    expect(bronzeProgress.nextTier.id).toBe('silver');
    expect(bronzeProgress.pointsToNext).toBe(100);
    expect(bronzeProgress.progressPercent).toBe(50);

    const goldProgress = getTierProgress(600);
    expect(goldProgress.nextTier).toBe(null);
    expect(goldProgress.progressPercent).toBe(100);
  });
  test('calculates tier-based member discounts accurately', () => {
    const silverDisc = calculateLoyaltyDiscount(1000, 250); // 5%
    expect(silverDisc.discountRate).toBe(5);
    expect(silverDisc.discountAmount).toBe(50);
    expect(silverDisc.finalTotal).toBe(950);
  });
});

// Currency Conversion Engine
const { convertFromINR, isSupportedCurrency, getSupportedCurrencies } = require('../lib/currency');
describe('Multi-Currency Converter for NRI Gifting', () => {
  test('returns standard INR formatting for domestic orders', () => {
    const res = convertFromINR(500, 'INR');
    expect(res.formatted).toBe('₹500');
    expect(res.raw).toBe(500);
  });
  test('converts INR accurately to USD and AED', () => {
    const usd = convertFromINR(845, 'USD'); // 845 / 84.5 = 10
    expect(usd.raw).toBe(10);
    expect(usd.formatted).toContain('$10');
  });
  test('validates supported currencies and lists all 7 options', () => {
    expect(isSupportedCurrency('AED')).toBe(true);
    expect(isSupportedCurrency('XYZ')).toBe(false);
    expect(getSupportedCurrencies().length).toBe(7);
  });
});

// Karur Delivery Radius & Zone Engine
const {
  getDeliveryZone,
  isWithinDeliveryCoverage,
  calculateDeliveryFee,
  listAllZones,
  findDeliveryZone
} = require('../lib/deliveryZones');
describe('Karur Hyperlocal Delivery Engine', () => {
  test('identifies central Karur postal zones correctly', () => {
    const zone = getDeliveryZone('639002');
    expect(zone !== null).toBe(true);
    expect(zone.hub).toContain('Kovai Road');
  });
  test('returns zero delivery fee when order exceeds zone threshold', () => {
    const calc = calculateDeliveryFee('639004', 600); // threshold is 500
    expect(calc.isFree).toBe(true);
    expect(calc.fee).toBe(0);
  });
  test('applies appropriate transit fee when under threshold', () => {
    const calc = calculateDeliveryFee('639005', 300); // threshold is 600, fee 30
    expect(calc.isFree).toBe(false);
    expect(calc.fee).toBe(30);
    expect(calc.remainingForFree).toBe(300);
  });
  test('correctly flags unserviced pincodes', () => {
    expect(isWithinDeliveryCoverage('999999')).toBe(false);
    expect(getDeliveryZone('999999')).toBe(null);
  });
  test('lists sorted Karur zones and matches neighborhood names', () => {
    const zones = listAllZones();
    expect(zones.length).toBe(5);
    expect(zones[0].pincode).toBe('639001');
    const byName = findDeliveryZone('Thanthonimalai');
    expect(byName !== null).toBe(true);
    expect(byName.pincode).toBe('639005');
    expect(findDeliveryZone('Chennai')).toBe(null);
  });
});

// Nutritional Data & Macronutrient Engine
const { DISH_NUTRITION, calculateMealNutrition } = require('../lib/nutrition');
describe('Nutritional Intelligence & Calorie Engine', () => {
  test('contains valid nutritional profiles for all core signature dishes', () => {
    expect(DISH_NUTRITION['chicken-biryani'].calories).toBe(680);
    expect(DISH_NUTRITION['chicken-biryani'].proteinGrams).toBe(36);
    expect(DISH_NUTRITION['mutton-biryani'].calories).toBe(780);
  });
  test('accurately calculates composite meal calories and proteins', () => {
    const meal = calculateMealNutrition([
      { dishId: 'chicken-biryani', quantity: 2 },
      { dishId: 'onion-raitha', quantity: 1 }
    ]);
    expect(meal.totalCalories).toBe(680 * 2 + 75);
    expect(meal.totalProtein).toBe(36 * 2 + 4.2);
  });
  test('returns zero totals for empty or zero-quantity orders', () => {
    const emptyMeal = calculateMealNutrition([{ dishId: 'chicken-biryani', quantity: 0 }]);
    expect(emptyMeal.totalCalories).toBe(0);
  });
});

// Analytics & Event Telemetry Engine
const { trackEvent, getBufferedEvents, clearBufferedEvents } = require('../lib/analytics');
describe('Client Telemetry & Privacy Event Engine', () => {
  test('dispatches and records events into in-memory buffer', () => {
    clearBufferedEvents();
    trackEvent('view_dish', { dishId: 'chicken-biryani', price: 280 });
    const events = getBufferedEvents();
    expect(events.length).toBe(1);
    expect(events[0].type).toBe('view_dish');
  });
  test('strips PII fields from tracking payload to protect patron privacy', () => {
    clearBufferedEvents();
    trackEvent('initiate_whatsapp_order', {
      orderId: 'SB-1001',
      customerPhone: '9876543210',
      deliveryAddress: '42 Kovai Road',
      dishCount: 3
    });
    const events = getBufferedEvents();
    expect(events.length).toBe(1);
    expect(events[0].payload.orderId).toBe('SB-1001');
    expect(events[0].payload.dishCount).toBe(3);
    expect(events[0].payload.customerPhone).toBeUndefined();
    expect(events[0].payload.deliveryAddress).toBeUndefined();
  });
});

// Resilient Client Storage & Expiry Engine
const { setStoredItem, getStoredItem, removeStoredItem } = require('../lib/storage');
describe('Client Resilience & TTL Storage Engine', () => {
  test('persists and retrieves arbitrary JSON data with fallback', () => {
    const key = 'test_item_sample';
    setStoredItem(key, { flavor: 'seeraga-samba', spiced: true });
    const val = getStoredItem(key, null);
    expect(val !== null).toBe(true);
    expect(val.flavor).toBe('seeraga-samba');
    expect(val.spiced).toBe(true);
  });
  test('returns defaultValue when key is missing or evicted', () => {
    const missing = getStoredItem('non_existent_key_99', 'default_leaf');
    expect(missing).toBe('default_leaf');
  });
  test('removes item completely upon removeStoredItem call', () => {
    setStoredItem('temp_to_delete', 12345);
    removeStoredItem('temp_to_delete');
    expect(getStoredItem('temp_to_delete', -1)).toBe(-1);
  });
});

// Feast Yield & Bulk Catering Engine
const { calculateFeastEstimate, getBulkDiscountPercent, calculatePackageEstimate } = require('../lib/catering');
describe('Feast Yield & Bulk Catering Engine', () => {
  test('computes 60/40 chicken-mutton split and rice yield accurately', () => {
    const est = calculateFeastEstimate(20, 'mixed');
    expect(est.chickenPortions).toBe(12);
    expect(est.muttonPortions).toBe(8);
    expect(est.rawRiceKg).toBe(2.4);
    expect(est.bananaLeaves).toBe(22);
    expect(est.discountPercent).toBe(0);
  });
  test('applies tiered bulk discounts at 25, 50, and 100 guest milestones', () => {
    expect(getBulkDiscountPercent(20)).toBe(0);
    expect(getBulkDiscountPercent(25)).toBe(5);
    expect(getBulkDiscountPercent(50)).toBe(10);
    expect(getBulkDiscountPercent(100)).toBe(15);
    const est100 = calculateFeastEstimate(100, 'chicken');
    expect(est100.baseCost).toBe(28000);
    expect(est100.discountedCost).toBe(23800);
    expect(est100.savingsAmount).toBe(4200);
  });
  test('enforces minimum guest count when calculating package estimates', () => {
    const grand = calculatePackageEstimate('grand', 20); // grand requires min 50
    expect(grand !== null).toBe(true);
    expect(grand.effectiveGuests).toBe(50);
    expect(grand.totalEstimate).toBe(50 * 580);
  });
});

// Karur IST Kitchen Schedule & Dum Batch Windows
const { getKitchenScheduleStatus } = require('../lib/kitchenSchedule');
describe('IST Kitchen Schedule & Batch Windows', () => {
  test('activates Lunch Dum window between 11:30 AM and 3:30 PM IST', () => {
    const lunch = getKitchenScheduleStatus(new Date('2026-12-12T07:00:00Z')); // 12:30 IST
    expect(lunch.isOpen).toBe(true);
    expect(lunch.currentPhase).toBe('Lunch Dum');
    expect(lunch.activeBatch).toBe(2);
  });
  test('activates Evening Dum window between 6:30 PM and 10:30 PM IST', () => {
    const dinner = getKitchenScheduleStatus(new Date('2026-12-12T14:30:00Z')); // 20:00 IST
    expect(dinner.isOpen).toBe(true);
    expect(dinner.currentPhase).toBe('Evening Dum');
    expect(dinner.activeBatch).toBe(5);
  });
  test('identifies resting windows and next batch schedules accurately', () => {
    const morning = getKitchenScheduleStatus(new Date('2026-12-12T04:00:00Z')); // 09:30 IST
    expect(morning.isOpen).toBe(false);
    expect(morning.nextBatchEstimate).toContain('11:30 AM Today');

    const afternoon = getKitchenScheduleStatus(new Date('2026-12-12T11:30:00Z')); // 17:00 IST
    expect(afternoon.isOpen).toBe(false);
    expect(afternoon.nextBatchEstimate).toContain('6:30 PM Today');

    const lateNight = getKitchenScheduleStatus(new Date('2026-12-12T17:30:00Z')); // 23:00 IST
    expect(lateNight.isOpen).toBe(false);
    expect(lateNight.nextBatchEstimate).toContain('11:30 AM Tomorrow');
  });
});

// Karur Pickup Hubs Directory
const { KARUR_PICKUP_HUBS, getPickupHubById, getPickupHubByPincode, buildGoogleMapsUrl } = require('../lib/hubs');
describe('Karur Pickup Hubs Directory', () => {
  test('contains all three Karur pickup hubs with coordinates', () => {
    expect(KARUR_PICKUP_HUBS.length).toBe(3);
    const kovai = getPickupHubById('kovai-road');
    expect(kovai !== undefined).toBe(true);
    expect(kovai.pincode).toBe('639002');
  });
  test('matches served Karur pincodes to nearest hub', () => {
    const vengamedu = getPickupHubByPincode('639004');
    expect(vengamedu !== null).toBe(true);
    expect(vengamedu.id).toBe('kovai-road');
    expect(getPickupHubByPincode('639005').id).toBe('thanthoni');
    expect(getPickupHubByPincode('600001')).toBe(null);
  });
  test('builds encoded Google Maps navigation URLs', () => {
    const url = buildGoogleMapsUrl('10.9574,78.0805');
    expect(url).toContain('https://www.google.com/maps/search/?api=1&query=');
    expect(url).toContain('10.9574');
  });
});

// Allergen Safety & Dietary Filtering
const { getAllergenProfile, filterDishesByDietary } = require('../lib/allergenData');
describe('Allergen Safety & Dietary Matrix', () => {
  test('resolves allergen profile via canonical thalcha ID and legacy alias', () => {
    const canonical = getAllergenProfile('thalcha');
    const legacy = getAllergenProfile('dindigul-thalcha');
    expect(canonical !== undefined).toBe(true);
    expect(canonical.dishId).toBe('thalcha');
    expect(legacy.dishName).toBe(canonical.dishName);
  });
  test('filters dishes by dairy-free, nut-free, gluten-free, and spice intensity', () => {
    const dairyFree = filterDishesByDietary({ dairyFree: true });
    expect(dairyFree.length).toBe(1);
    expect(dairyFree[0].dishId).toBe('thalcha');
    const glutenAndNutFree = filterDishesByDietary({ glutenFree: true, nutFree: true });
    expect(glutenAndNutFree.length).toBe(4);
    const mildOnly = filterDishesByDietary({ spiceIntensity: 'Mild' });
    expect(mildOnly.length).toBe(1);
    expect(mildOnly[0].dishId).toBe('onion-raitha');
  });
});

// Custom Handi Feast Box Engine
const { calculateComboBoxSummary, buildComboWhatsAppUrl } = require('../lib/comboBox');
describe('Custom Handi Feast Box Configurator', () => {
  test('calculates combined price, calories, and catalog dishId accurately', () => {
    const combo = calculateComboBoxSummary('b-mutton', 's-chukka', 'd-elaneer');
    expect(combo.totalPrice).toBe(360 + 220 + 90);
    expect(combo.totalCalories).toBe(710 + 390 + 180);
    expect(combo.menuItemId).toBe('mutton-biryani');
  });
  test('generates encoded WhatsApp order URI with full box selections', () => {
    const combo = calculateComboBoxSummary('b-chicken', 's-c65', 'd-nannari');
    const url = buildComboWhatsAppUrl('919876543210', combo);
    expect(url).toContain('https://wa.me/919876543210');
    expect(url).toContain('Chicken%2065');
    expect(url).toContain('Nannari');
  });
});

// Live Order Tracking & FAQ Discovery
const { isValidTrackingQuery, lookupOrderStatus } = require('../lib/orderTracking');
const { CULINARY_FAQS, searchFaqs } = require('../lib/faqData');
describe('Live Handi Order Tracking & FAQ Search', () => {
  test('validates order IDs and returns deterministic tracking state', () => {
    expect(isValidTrackingQuery('SL-7824')).toBe(true);
    expect(isValidTrackingQuery('9876543210')).toBe(true);
    expect(isValidTrackingQuery('ab')).toBe(false);

    const seeded = lookupOrderStatus('sl-7824');
    expect(seeded !== null).toBe(true);
    expect(seeded.orderId).toBe('SL-7824');
    expect(seeded.currentStep).toBe(4);

    const first = lookupOrderStatus('SB-9042');
    const second = lookupOrderStatus('SB-9042');
    expect(first.currentStep).toBe(second.currentStep);
    expect(first.riderName).toBe(second.riderName);
  });
  test('filters culinary FAQs by category and keyword query', () => {
    expect(CULINARY_FAQS.length).toBe(6);
    expect(searchFaqs('', 'halal').length).toBe(1);
    expect(searchFaqs('seeraga samba', 'craft').length).toBe(1);
    expect(searchFaqs('unmatched-xyz').length).toBe(0);
  });
});

// Menu Discovery, Customer Reviews & Digital Gifting
const { getMenuItemById, searchMenuItems } = require('../lib/data');
const { filterReviews, getRatingDistribution } = require('../lib/reviewsData');
const { createGiftVoucher, isValidVoucherCode, buildGiftVoucherShareUrl } = require('../lib/giftCards');
describe('Menu Search, Reviews & Digital Gift Vouchers', () => {
  test('searches catalog by English/Tamil keyword and category', () => {
    expect(getMenuItemById('thalcha').priceNumeric).toBe(50);
    expect(searchMenuItems('mutton', 'biryani').length).toBe(1);
    expect(searchMenuItems('சிக்கன்', 'biryani').length).toBe(1);
    expect(searchMenuItems('', 'accompaniment').length).toBe(2);
  });
  test('filters verified patron reviews and aggregates star distribution', () => {
    const muttonReviews = filterReviews('mutton');
    expect(muttonReviews.length).toBeGreaterThan(0);
    const dist = getRatingDistribution();
    expect(dist[5]).toBe(5);
  });
  test('generates validated gift vouchers and encoded WhatsApp share links', () => {
    const voucher = createGiftVoucher({
      amount: 1000,
      recipientName: 'Arun & Priya',
      senderName: 'Karthik',
      occasion: 'Wedding Anniversary'
    });
    expect(isValidVoucherCode(voucher.code)).toBe(true);
    const shareUrl = buildGiftVoucherShareUrl(voucher);
    expect(shareUrl).toContain('https://wa.me/?text=');
    expect(shareUrl).toContain(encodeURIComponent(voucher.code));
  });
});

// Authoritative Server-Side Order Pricing Engine
const { calculateOrderPricing } = require('../lib/orderPricing');
describe('Server-Side Order Pricing Engine', () => {
  test('computes subtotal, coupon discount, zone delivery fee, and loyalty points', () => {
    const res = calculateOrderPricing({
      items: [{ dishId: 'chicken-biryani', quantity: 2 }], // 560
      couponCode: 'SAMBAFIRST', // 15% = 84 -> discounted 476
      pincode: '639004' // threshold 500 -> fee 25 -> total 501
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.subtotal).toBe(560);
      expect(res.discount).toBe(84);
      expect(res.appliedCoupon).toBe('SAMBAFIRST');
      expect(res.deliveryFee).toBe(25);
      expect(res.total).toBe(501);
      expect(res.loyaltyPointsEarned).toBe(50);
    }
  });
  test('rejects unknown items and invalid quantities cleanly', () => {
    const badItem = calculateOrderPricing({
      items: [{ dishId: 'nonexistent-dish', quantity: 1 }]
    });
    expect(badItem.ok).toBe(false);

    const badQty = calculateOrderPricing({
      items: [{ dishId: 'mutton-biryani', quantity: 0 }]
    });
    expect(badQty.ok).toBe(false);
  });
});

// Tamil Culinary Ritual, Glossary, Provenance & Pairings
const { DINING_RITUAL_STEPS, getWrappedRitualIndex } = require('../lib/diningRitual');
const { CULINARY_GLOSSARY, searchGlossaryTerms } = require('../lib/glossaryData');
const { SPICE_PROVENANCE, filterIngredientsByCategory } = require('../lib/provenanceData');
const { CULINARY_PAIRINGS, filterPairingsByCategory } = require('../lib/pairingsData');
describe('Heritage Ritual, Glossary, Provenance & Pairings', () => {
  test('wraps banana leaf dining ritual steps cyclically', () => {
    expect(DINING_RITUAL_STEPS.length).toBe(5);
    expect(getWrappedRitualIndex(0, -1)).toBe(4);
    expect(getWrappedRitualIndex(4, 1)).toBe(0);
  });
  test('searches Tamil culinary glossary by English, Tamil, and phonetic terms', () => {
    expect(CULINARY_GLOSSARY.length).toBe(6);
    expect(searchGlossaryTerms('ustad').length).toBe(1);
    expect(searchGlossaryTerms('தால்ச்சா').length).toBe(1);
  });
  test('filters provenance ingredients and digestive pairings by category', () => {
    expect(SPICE_PROVENANCE.length).toBe(6);
    expect(filterIngredientsByCategory('Spices').length).toBe(2);
    expect(CULINARY_PAIRINGS.length).toBe(4);
    expect(filterPairingsByCategory('Digestive Broth').length).toBe(2);
  });
});

// Web Vitals Performance & Budget Monitor
const {
  rateWebVital,
  logMetric,
  getRecordedMetrics,
  clearRecordedMetrics,
  getWebVitalsBudgetStatus
} = require('../lib/performance');
describe('Web Vitals Performance & Budget Monitor', () => {
  test('classifies FCP, LCP, and CLS thresholds accurately', () => {
    expect(rateWebVital('FCP', 1200)).toBe('good');
    expect(rateWebVital('LCP', 3200)).toBe('needs-improvement');
    expect(rateWebVital('CLS', 0.35)).toBe('poor');
  });
  test('records metrics in buffer and evaluates budget health', () => {
    clearRecordedMetrics();
    logMetric('FCP', 950);
    logMetric('LCP', 1800);
    expect(getRecordedMetrics().length).toBe(2);
    expect(getWebVitalsBudgetStatus().status).toBe('healthy');

    logMetric('CLS', 0.4);
    const summary = getWebVitalsBudgetStatus();
    expect(summary.status).toBe('needs-attention');
    expect(summary.poor).toBe(1);
    expect(summary.good).toBe(2);
  });
});

// Summary
console.log('\n-----------------------------------------------------');
console.log(`\x1b[1mTest Results: ${passedTests}/${totalTests} Passed (${failedTests} Failed)\x1b[0m`);
if (failedTests > 0) {
  console.log('\x1b[31m❌ Some tests failed!\x1b[0m');
  process.exit(1);
} else {
  console.log('\x1b[32m✨ All SAMBA LEAF integration tests passed successfully!\x1b[0m\n');
  process.exit(0);
}
