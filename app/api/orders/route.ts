import { NextResponse } from 'next/server';
import { calculateOrderPricing, OrderItemRequest } from '../../../lib/orderPricing';
import {
  isValidAddress,
  isValidName,
  isValidPhone,
  isValidPincode,
  sanitizeText
} from '../../../lib/validation';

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
    const items: OrderItemRequest[] = Array.isArray(body.items) ? body.items : [];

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

    const pricing = calculateOrderPricing({ items, couponCode, pincode });
    if (!pricing.ok) {
      return NextResponse.json({ success: false, error: pricing.error }, { status: 400 });
    }

    const orderId = `SB-${Date.now()}`;

    return NextResponse.json({
      success: true,
      orderId,
      subtotal: pricing.subtotal,
      discount: pricing.discount,
      appliedCoupon: pricing.appliedCoupon,
      deliveryFee: pricing.deliveryFee,
      total: pricing.total,
      estimatedDeliveryTime: pricing.estimatedDeliveryTime,
      loyaltyPointsEarned: pricing.loyaltyPointsEarned,
      status: 'Handi Sealed & Cooking',
      timestamp: new Date().toISOString()
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to process order payload';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
