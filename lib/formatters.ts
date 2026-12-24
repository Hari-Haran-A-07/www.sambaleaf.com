export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatPortion(qty: number): string {
  return qty === 1 ? '1 Portion' : `${qty} Portions`;
}

/**
 * Clamps a numeric quantity to an integer within [min, max].
 */
export function clampQuantity(qty: number, min = 1, max = 200): number {
  if (!Number.isFinite(qty)) return min;
  return Math.min(max, Math.max(min, Math.round(qty)));
}

/**
 * Formats delivery or dum cooking duration in human-friendly hours/minutes.
 */
export function formatDurationMinutes(minutes: number): string {
  const safeMinutes = Math.max(0, Math.round(minutes));
  if (safeMinutes < 60) {
    return `${safeMinutes} min${safeMinutes === 1 ? '' : 's'}`;
  }
  const hrs = Math.floor(safeMinutes / 60);
  const rem = safeMinutes % 60;
  return rem === 0 ? `${hrs} hr${hrs === 1 ? '' : 's'}` : `${hrs}h ${rem}m`;
}
