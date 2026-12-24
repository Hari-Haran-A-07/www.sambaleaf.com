export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  description: string;
}

export const ACTIVE_COUPONS: Coupon[] = [
  {
    code: 'SAMBAFIRST',
    discountType: 'percentage',
    discountValue: 15,
    minOrderValue: 280,
    description: '15% Off Your First Authentic Dum Order'
  },
  {
    code: 'KARURFEAST',
    discountType: 'fixed',
    discountValue: 100,
    minOrderValue: 800,
    description: '₹100 Flat Savings on Family & Bulk Orders'
  },
  {
    code: 'DINDIGULDUM',
    discountType: 'fixed',
    discountValue: 50,
    minOrderValue: 500,
    description: '₹50 Off Pure Heritage Dum Handi'
  }
];

export function getCouponByCode(code: string): Coupon | undefined {
  const normalized = code.trim().toUpperCase();
  return ACTIVE_COUPONS.find((c) => c.code === normalized);
}

export function validateCoupon(
  code: string,
  currentTotal: number
): { valid: boolean; discount: number; message: string } {
  const coupon = getCouponByCode(code);

  if (!coupon) {
    return { valid: false, discount: 0, message: 'Invalid coupon code. Try SAMBAFIRST or KARURFEAST.' };
  }

  if (currentTotal < coupon.minOrderValue) {
    return {
      valid: false,
      discount: 0,
      message: `Code ${coupon.code} requires a minimum order of ₹${coupon.minOrderValue}`
    };
  }

  const discount =
    coupon.discountType === 'percentage'
      ? Math.round((currentTotal * coupon.discountValue) / 100)
      : Math.min(currentTotal, coupon.discountValue);

  return {
    valid: true,
    discount,
    message: `${coupon.description} applied successfully!`
  };
}

/**
 * Recommends the active promo code yielding the highest savings for a given subtotal.
 */
export function getBestCoupon(
  currentTotal: number
): { coupon: Coupon; discount: number } | null {
  if (!Number.isFinite(currentTotal) || currentTotal <= 0) return null;

  let best: { coupon: Coupon; discount: number } | null = null;
  for (const coupon of ACTIVE_COUPONS) {
    const check = validateCoupon(coupon.code, currentTotal);
    if (check.valid && (!best || check.discount > best.discount)) {
      best = { coupon, discount: check.discount };
    }
  }
  return best;
}
