export interface LoyaltyTier {
  id: string;
  name: string;
  tamilName: string;
  minPoints: number;
  perks: string[];
  discountRate: number;
}

export interface TierProgress {
  currentTier: LoyaltyTier;
  nextTier: LoyaltyTier | null;
  pointsToNext: number;
  progressPercent: number;
}

export const LOYALTY_TIERS: LoyaltyTier[] = [
  {
    id: 'bronze',
    name: 'Samba Bronze',
    tamilName: 'சம்பா வெண்கலம்',
    minPoints: 0,
    perks: ['Free accompaniments upgrade', 'Standard WhatsApp order priority'],
    discountRate: 0
  },
  {
    id: 'silver',
    name: 'Silver Dum Circle',
    tamilName: 'வெள்ளி தம் வட்டம்',
    minPoints: 200,
    perks: ['5% off on all weekend orders', '15-min early batch notification', 'Complimentary extra boiled egg'],
    discountRate: 5
  },
  {
    id: 'gold',
    name: 'Gold Ustad Guild',
    tamilName: 'தங்க உஸ்தாத் கழகம்',
    minPoints: 500,
    perks: ['10% off all orders', 'Guaranteed Sunday Handi allocation', 'Exclusive invitation to Ramadan Sehri feasts', 'Free Elaneer Payasam with every order'],
    discountRate: 10
  }
];

export function calculatePointsEarned(totalSpentINR: number): number {
  if (!Number.isFinite(totalSpentINR) || totalSpentINR <= 0) return 0;
  return Math.floor(totalSpentINR / 10);
}

export function getUserTier(points: number): LoyaltyTier {
  if (points >= 500) return LOYALTY_TIERS[2];
  if (points >= 200) return LOYALTY_TIERS[1];
  return LOYALTY_TIERS[0];
}

/**
 * Computes progress toward the next Royal Dum loyalty tier.
 */
export function getTierProgress(points: number): TierProgress {
  const safePoints = Math.max(0, Math.floor(points));
  const currentTier = getUserTier(safePoints);
  const currentIdx = LOYALTY_TIERS.findIndex((t) => t.id === currentTier.id);
  const nextTier = currentIdx < LOYALTY_TIERS.length - 1 ? LOYALTY_TIERS[currentIdx + 1] : null;

  if (!nextTier) {
    return {
      currentTier,
      nextTier: null,
      pointsToNext: 0,
      progressPercent: 100
    };
  }

  const span = nextTier.minPoints - currentTier.minPoints;
  const gainedInTier = safePoints - currentTier.minPoints;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gainedInTier / span) * 100)));

  return {
    currentTier,
    nextTier,
    pointsToNext: Math.max(0, nextTier.minPoints - safePoints),
    progressPercent
  };
}

/**
 * Calculates member tier discount for a given subtotal and accumulated point balance.
 */
export function calculateLoyaltyDiscount(
  subtotalINR: number,
  points: number
): { discountRate: number; discountAmount: number; finalTotal: number } {
  const safeSubtotal = Math.max(0, subtotalINR);
  const tier = getUserTier(points);
  const discountAmount = Math.round((safeSubtotal * tier.discountRate) / 100);
  return {
    discountRate: tier.discountRate,
    discountAmount,
    finalTotal: Math.max(0, safeSubtotal - discountAmount)
  };
}
