import { MENU_ITEMS } from './data';
import { validateCoupon } from './coupons';
import { calculateDeliveryFee } from './deliveryZones';
import { calculatePointsEarned } from './loyalty';

export interface OrderItemRequest {
  dishId?: string;
  menuItemId?: string;
  quantity?: number;
}

export type OrderPricingResult =
  | {
      ok: true;
      subtotal: number;
      discount: number;
      appliedCoupon: string | null;
      deliveryFee: number;
      total: number;
      estimatedDeliveryTime: string;
      loyaltyPointsEarned: number;
    }
  | {
      ok: false;
      error: string;
    };

/**
 * Authoritatively computes order subtotal, promo discount, Karur zone delivery fee,
 * final payable total, and Royal Dum loyalty points from server catalog data.
 */
export function calculateOrderPricing(params: {
  items: OrderItemRequest[];
  couponCode?: string;
  pincode?: string;
}): OrderPricingResult {
  const { items, couponCode = '', pincode = '' } = params;

  if (!Array.isArray(items) || items.length === 0) {
    return { ok: false, error: 'Order must contain at least one menu item' };
  }

  let subtotal = 0;
  for (const item of items) {
    const targetId = item.dishId || item.menuItemId;
    const menuItem = MENU_ITEMS.find((m) => m.id === targetId && m.availability);
    if (!menuItem || typeof menuItem.priceNumeric !== 'number') {
      return {
        ok: false,
        error: `Unknown or unavailable menu item: ${targetId || 'unspecified'}`
      };
    }

    const quantity = Number(item.quantity ?? 1);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 200) {
      return { ok: false, error: `Invalid quantity for ${menuItem.name}` };
    }

    subtotal += menuItem.priceNumeric * quantity;
  }

  let discount = 0;
  let appliedCoupon: string | null = null;
  const trimmedCoupon = couponCode.trim();
  if (trimmedCoupon) {
    const couponCheck = validateCoupon(trimmedCoupon, subtotal);
    if (couponCheck.valid) {
      discount = couponCheck.discount;
      appliedCoupon = trimmedCoupon.toUpperCase();
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const trimmedPincode = pincode.trim();
  const deliveryCalc = trimmedPincode
    ? calculateDeliveryFee(trimmedPincode, discountedSubtotal)
    : null;
  const deliveryFee = deliveryCalc ? deliveryCalc.fee : 0;
  const estimatedDeliveryTime = deliveryCalc?.zone?.timeEstimate ?? '25–35 Mins';
  const total = discountedSubtotal + deliveryFee;
  const loyaltyPointsEarned = calculatePointsEarned(total);

  return {
    ok: true,
    subtotal,
    discount,
    appliedCoupon,
    deliveryFee,
    total,
    estimatedDeliveryTime,
    loyaltyPointsEarned
  };
}
