import { formatINR } from './formatters';
import { sanitizeText } from './validation';

export interface WhatsAppOrderDetails {
  dish: string;
  tamilName?: string;
  qty: number;
  accompaniments: string;
  estimatedTotalINR?: number;
  name?: string;
  address?: string;
  notes?: string;
}

export function generateWhatsAppOrderUrl(
  phone: string,
  orderDetails: WhatsAppOrderDetails
): string {
  const dishTitle = orderDetails.tamilName
    ? `${orderDetails.dish} (${orderDetails.tamilName})`
    : orderDetails.dish;

  const cleanName = orderDetails.name ? sanitizeText(orderDetails.name, 80) : '';
  const cleanAddress = orderDetails.address ? sanitizeText(orderDetails.address, 300) : '';
  const cleanNotes = orderDetails.notes ? sanitizeText(orderDetails.notes, 200) : '';

  const totalLine =
    typeof orderDetails.estimatedTotalINR === 'number' && orderDetails.estimatedTotalINR > 0
      ? `*Estimated Total:* ${formatINR(orderDetails.estimatedTotalINR)}\n`
      : '';

  const msg = encodeURIComponent(
    `*SAMBALEAF — NEW ORDER INQUIRY (KARUR)*\n\n` +
      `*Dish:* ${dishTitle}\n` +
      `*Quantity:* ${orderDetails.qty} Portion(s)\n` +
      `*Accompaniments:* ${orderDetails.accompaniments}\n` +
      totalLine +
      (cleanName ? `*Customer:* ${cleanName}\n` : '') +
      (cleanAddress ? `*Karur Delivery Location:* ${cleanAddress}\n` : '') +
      (cleanNotes ? `*Notes:* ${cleanNotes}\n` : '') +
      `*Dietary:* 100% Halal Verified\n\n` +
      `Please confirm order preparation time. Thank you!`
  );

  return `https://wa.me/${phone}?text=${msg}`;
}
