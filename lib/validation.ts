export function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= 10 && cleaned.length <= 13;
}

/**
 * Normalizes a valid Indian mobile number to 12-digit `91XXXXXXXXXX` format,
 * or returns null when the number cannot be normalized cleanly.
 */
export function normalizeIndianPhone(phone: string): string | null {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) {
    return `91${digits}`;
  }
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    return `91${digits.slice(1)}`;
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits;
  }
  return null;
}

export function isValidAddress(address: string): boolean {
  return address.trim().length >= 5;
}

/**
 * Validates a standard 6-digit Indian postal PIN code (first digit 1-9).
 */
export function isValidPincode(pincode: string): boolean {
  return /^[1-9]\d{5}$/.test(pincode.trim());
}

/**
 * Validates patron or recipient names (2-80 chars after normalization).
 */
export function isValidName(name: string): boolean {
  const cleaned = name.trim();
  return cleaned.length >= 2 && cleaned.length <= 80;
}

/**
 * Trims control characters and bounds length for user-supplied order/review text.
 */
export function sanitizeText(input: string, maxLength = 500): string {
  return input
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}
