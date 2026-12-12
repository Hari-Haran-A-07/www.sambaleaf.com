import { NextResponse } from 'next/server';
import { MENU_ITEMS } from '../../../lib/data';
import { validateCoupon } from '../../../lib/coupons';
import { calculateDeliveryFee } from '../../../lib/deliveryZones';
import { calculatePointsEarned } from '../../../lib/loyalty';
import {
  isValidAddress,
  isValidName,
  isValidPhone,
  isValidPincode,
  sanitizeText
} from '../../../lib/validation';

interface OrderItemInput {
  dishId?: string;
  menuItemId?: string;
  quantity?: number;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const customerName = typeof body.customerName === 'string' ? sanitizeText(body.customerName, 80) : '';
    const contactPhone = typeof body.phoneNumber === 'string'
      ? body.phoneNumber
      : typeof body.phone === 'string'
      ? body.phone
      : '';
    const address = typeof body.address === 'string' ? sanitizeText(body.address, 300) : '';
    const pincode = typeof body.pincode === 'string' ? body.pincode.trim() : '';
    const couponCode = typeof body.couponCode === 'string' ? body.couponCode.trim() : '';
    const items: OrderItemInput[] = Array.isArray(body.items) ? body.items : [];

    if (!customerName || !contactPhone || !address || items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Missing required order fields' },
        { status: 400 }
      );
    }

    if (!isValidName(customerName)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid patron name (2–80 characters)' },
        { status: 400 }
      );
    }

    if (!isValidPhone(contactPhone)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit Indian phone number' },
        { status: 400 }
      );
    }

    if (!isValidAddress(address)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a complete Karur delivery address' },
        { status: 400 }
      );
    }

    if (pincode && !isValidPincode(pincode)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 6-digit Indian PIN code' },
        { status: 400 }
      );
    }

    let subtotal = 0;
    for (const item of items) {
      const targetId = item.dishId || item.menuItemId;
      const menuItem = MENU_ITEMS.find((m) => m.id === targetId && m.availability);
      if (!menuItem || typeof menuItem.priceNumeric !== 'number') {
        return NextResponse.json(
          { success: false, error: `Unknown or unavailable menu item: ${targetId || 'unspecified'}` },
          { status: 400 }
        );
      }

      const quantity = Number(item.quantity ?? 1);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 200) {
        return NextResponse.json(
          { success: false, error: `Invalid quantity for ${menuItem.name}` },
          { status: 400 }
        );
      }

      subtotal += menuItem.priceNumeric * quantity;
    }

    let discount = 0;
    let appliedCoupon: string | null = null;
    if (couponCode) {
      const couponCheck = validateCoupon(couponCode, subtotal);
      if (couponCheck.valid) {
        discount = couponCheck.discount;
        appliedCoupon = couponCode.toUpperCase();
      }
    }

    const discountedSubtotal = Math.max(0, subtotal - discount);
    const deliveryCalc = pincode ? calculateDeliveryFee(pincode, discountedSubtotal) : null;
    const deliveryFee = deliveryCalc ? deliveryCalc.fee : 0;
    const estimatedDeliveryTime = deliveryCalc?.zone?.timeEstimate ?? '25–35 Mins';
    const total = discountedSubtotal + deliveryFee;
    const loyaltyPointsEarned = calculatePointsEarned(total);
    const orderId = `SB-${Date.now()}`;

    return NextResponse.json({
      success: true,
      orderId,
      subtotal,
      discount,
      appliedCoupon,
      deliveryFee,
      total,
      estimatedDeliveryTime,
      loyaltyPointsEarned,
      status: 'Handi Sealed & Cooking',
      timestamp: new Date().toISOString()
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to process order payload';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
