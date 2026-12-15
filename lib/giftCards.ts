import { formatINR } from './formatters';
import { sanitizeText } from './validation';

export interface GiftVoucher {
  id: string;
  code: string;
  amount: number;
  title: string;
  recipientName: string;
  senderName: string;
  occasion: string;
  personalNote: string;
  validUntil: string;
}

export const VOUCHER_DENOMINATIONS = [
  { amount: 500, label: 'Biryani for Two', sublabel: '2x Chicken Biryani + Sides' },
  { amount: 1000, label: 'Family Feast Handi', sublabel: 'Serves 4–5 with Raitha & Thalcha' },
  { amount: 2500, label: 'Grand Royal Dum Feast', sublabel: 'Bulk party feast with Mutton Sukka' },
  { amount: 5000, label: 'Celebration Catering Pass', sublabel: 'For weddings & special occasions' }
];

export function generateVoucherCode(amount: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let rand = '';
  for (let i = 0; i < 6; i++) {
    rand += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `SAMBA-${amount}-${rand}`;
}

export function isValidVoucherCode(code: string): boolean {
  return /^SAMBA-\d{3,5}-[A-Z0-9]{6}$/.test(code.trim().toUpperCase());
}

/**
 * Creates a sanitized digital gift voucher valid for 1 year across Karur.
 */
export function createGiftVoucher(params: {
  amount: number;
  recipientName: string;
  senderName: string;
  occasion: string;
  personalNote?: string;
}): GiftVoucher {
  const denomination = VOUCHER_DENOMINATIONS.find((d) => d.amount === params.amount);
  const expiresAt = new Date();
  expiresAt.setFullYear(expiresAt.getFullYear() + 1);

  return {
    id: `gc-${Date.now()}`,
    code: generateVoucherCode(params.amount),
    amount: params.amount,
    title: denomination?.label || 'SAMBALEAF Feast Voucher',
    recipientName: sanitizeText(params.recipientName, 80),
    senderName: sanitizeText(params.senderName, 80),
    occasion: sanitizeText(params.occasion, 80) || 'Celebration Feast',
    personalNote: sanitizeText(params.personalNote || '', 240),
    validUntil: expiresAt.toISOString().split('T')[0]
  };
}

/**
 * Generates an encoded WhatsApp message link for sharing a feast voucher safely.
 */
export function buildGiftVoucherShareUrl(voucher: GiftVoucher): string {
  const message =
    `🎉 *SAMBALEAF Authentic Dindigul Biryani Feast Voucher!*\n\n` +
    `Dear *${voucher.recipientName}*,\n` +
    `${voucher.senderName} has gifted you a ${formatINR(voucher.amount)} Biryani Feast for your ${voucher.occasion}!\n\n` +
    `*Voucher Code:* \`${voucher.code}\`\n` +
    `*Valid Until:* ${voucher.validUntil}\n\n` +
    `Redeem anytime on https://sambaleaf.com or via WhatsApp (+91 98765 43210).\n` +
    `_May your feast be blessed with the finest Seeraga Samba aroma!_`;

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
