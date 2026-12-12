export type MeatPreference = 'mixed' | 'mutton' | 'chicken';

export interface FeastEstimate {
  guests: number;
  meatPreference: MeatPreference;
  chickenPortions: number;
  muttonPortions: number;
  rawRiceKg: number;
  raithaLitres: number;
  thalchaLitres: number;
  bananaLeaves: number;
  baseCost: number;
  discountPercent: number;
  discountedCost: number;
  savingsAmount: number;
}

export interface CateringPackage {
  id: string;
  name: string;
  pricePerPerson: number;
  minGuests: number;
  items: string[];
  popular?: boolean;
}

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: 'silver',
    name: 'Silver Handi Feast',
    pricePerPerson: 320,
    minGuests: 15,
    items: [
      'Seeraga Samba Chicken Biryani (2 succulent pieces)',
      'Rich Dindigul Brinjal Thalcha',
      'Shallot & Curd Onion Raitha',
      'Masala Braised Country Egg',
      'Sanitized Whole Plantain Leaf & Cutlery'
    ]
  },
  {
    id: 'gold',
    name: 'Royal Ustad Dega Feast',
    pricePerPerson: 420,
    minGuests: 25,
    popular: true,
    items: [
      'Choice of Mutton or Chicken Seeraga Samba Biryani',
      'Crispy Boneless Chicken 65',
      'Authentic Dindigul Thalcha & Onion Raitha',
      'Masala Braised Egg',
      'Tender Coconut Elaneer Payasam',
      'Eco-Friendly Banana Leaf Setup & Warm Thermal Delivery'
    ]
  },
  {
    id: 'grand',
    name: 'Grand Kalyana Virundhu',
    pricePerPerson: 580,
    minGuests: 50,
    items: [
      'Slow Woodfire Mutton Biryani (Bone-in tender goat)',
      'Karur Pepper Mutton Chukka',
      'Crispy Chicken 65',
      'Dindigul Thalcha + Onion Raitha + Lemon Pickle',
      'Tender Coconut Elaneer Payasam + Nannari Herb Sarbath',
      'Full On-Site Live Dum Carving & Service Staff (Optional)'
    ]
  }
];

const CHICKEN_PORTION_PRICE = 280;
const MUTTON_PORTION_PRICE = 360;

/**
 * Returns the bulk tier discount percentage based on guest count.
 */
export function getBulkDiscountPercent(guests: number): number {
  if (guests >= 100) return 15;
  if (guests >= 50) return 10;
  if (guests >= 25) return 5;
  return 0;
}

/**
 * Computes required raw Seeraga Samba rice, accompaniments, banana leaf buffer,
 * and tiered bulk pricing for a custom Karur event feast.
 */
export function calculateFeastEstimate(
  guests: number,
  meatPreference: MeatPreference = 'mixed'
): FeastEstimate {
  const safeGuests = Math.max(1, Math.floor(guests));

  const chickenPortions =
    meatPreference === 'chicken'
      ? safeGuests
      : meatPreference === 'mixed'
      ? Math.ceil(safeGuests * 0.6)
      : 0;

  const muttonPortions =
    meatPreference === 'mutton'
      ? safeGuests
      : meatPreference === 'mixed'
      ? Math.floor(safeGuests * 0.4)
      : 0;

  const rawRiceKg = +(safeGuests * 0.12).toFixed(1);
  const raithaLitres = +(safeGuests * 0.08).toFixed(1);
  const thalchaLitres = +(safeGuests * 0.1).toFixed(1);
  const bananaLeaves = safeGuests + Math.ceil(safeGuests * 0.1);

  const baseCost =
    chickenPortions * CHICKEN_PORTION_PRICE + muttonPortions * MUTTON_PORTION_PRICE;
  const discountPercent = getBulkDiscountPercent(safeGuests);
  const discountedCost = Math.round(baseCost * (1 - discountPercent / 100));

  return {
    guests: safeGuests,
    meatPreference,
    chickenPortions,
    muttonPortions,
    rawRiceKg,
    raithaLitres,
    thalchaLitres,
    bananaLeaves,
    baseCost,
    discountPercent,
    discountedCost,
    savingsAmount: baseCost - discountedCost
  };
}

/**
 * Calculates total package investment while enforcing the package minimum guest count.
 */
export function calculatePackageEstimate(
  packageId: string,
  guests: number
): { pkg: CateringPackage; effectiveGuests: number; totalEstimate: number } | null {
  const pkg = CATERING_PACKAGES.find((p) => p.id === packageId);
  if (!pkg) return null;

  const effectiveGuests = Math.max(pkg.minGuests, Math.floor(guests));
  return {
    pkg,
    effectiveGuests,
    totalEstimate: pkg.pricePerPerson * effectiveGuests
  };
}
