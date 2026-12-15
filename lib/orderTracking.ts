import { isValidPhone } from './validation';

export interface TrackingStep {
  step: number;
  title: string;
  desc: string;
}

export interface TrackingState {
  orderId: string;
  customerName: string;
  items: string[];
  currentStep: number;
  riderName: string;
  riderPhone: string;
  estArrival: string;
  totalAmount: number;
}

export const ORDER_STEPS: TrackingStep[] = [
  { step: 1, title: 'Order Verified', desc: 'Samba rice and tender meat weighed' },
  { step: 2, title: 'Handi Sealed', desc: 'Wheat dough seam applied over copper dega' },
  { step: 3, title: 'Slow Woodfire Dum', desc: 'Infusing over mango wood embers' },
  { step: 4, title: 'Aroma Lifted & Packed', desc: 'Inspected by Ustad with hot raitha & thalcha' },
  { step: 5, title: 'Out on Karur Streets', desc: 'Thermal insulated dispatch to your door' }
];

const SEEDED_ORDERS: Record<string, TrackingState> = {
  'SL-7824': {
    orderId: 'SL-7824',
    customerName: 'Praveen K.',
    items: ['2x Seeraga Samba Chicken Biryani', '1x Dindigul Thalcha', '1x Onion Raitha'],
    currentStep: 4,
    riderName: 'Murugan S.',
    riderPhone: '+91 94421 88320',
    estArrival: '18 mins',
    totalAmount: 600
  },
  'SB-1001': {
    orderId: 'SB-1001',
    customerName: 'Karthik V.',
    items: ['1x Seeraga Samba Mutton Biryani', '1x Onion Raitha'],
    currentStep: 5,
    riderName: 'Selva Kumar',
    riderPhone: '+91 98422 12904',
    estArrival: '8 mins',
    totalAmount: 360
  }
};

const RIDERS = [
  { name: 'Murugan S.', phone: '+91 94421 88320' },
  { name: 'Selva Kumar', phone: '+91 98422 12904' },
  { name: 'Arjun P.', phone: '+91 97880 44219' }
];

/**
 * Checks whether a tracking query matches an order ID (SL-/SB-) or valid phone number.
 */
export function isValidTrackingQuery(query: string): boolean {
  const cleaned = query.trim().toUpperCase();
  if (!cleaned) return false;
  if (/^(SL|SB)-[A-Z0-9]{4,14}$/.test(cleaned)) return true;
  if (/^[A-Z0-9]{6,12}$/.test(cleaned) && !/^\d+$/.test(cleaned)) return true;
  return isValidPhone(cleaned);
}

/**
 * Returns deterministic handi tracking details for a valid order ID or phone query.
 */
export function lookupOrderStatus(query: string): TrackingState | null {
  const cleaned = query.trim().toUpperCase();
  if (!isValidTrackingQuery(cleaned)) return null;

  if (SEEDED_ORDERS[cleaned]) {
    return SEEDED_ORDERS[cleaned];
  }

  // Deterministic hash across characters so repeated lookups remain consistent
  let hash = 0;
  for (let i = 0; i < cleaned.length; i++) {
    hash = (hash * 31 + cleaned.charCodeAt(i)) >>> 0;
  }

  const currentStep = (hash % 3) + 3; // Steps 3..5
  const rider = RIDERS[hash % RIDERS.length];
  const etaMinutes = currentStep === 5 ? 8 : currentStep === 4 ? 16 : 24;
  const formattedId = isValidPhone(cleaned) ? `SL-${cleaned.slice(-4)}` : cleaned;

  return {
    orderId: formattedId,
    customerName: 'Valued Karur Patron',
    items:
      hash % 2 === 0
        ? ['1x Signature Mutton Biryani', '1x Seeraga Samba Chicken Biryani']
        : ['2x Seeraga Samba Chicken Biryani', '1x Dindigul Thalcha'],
    currentStep,
    riderName: rider.name,
    riderPhone: rider.phone,
    estArrival: `${etaMinutes} mins`,
    totalAmount: hash % 2 === 0 ? 640 : 560
  };
}
