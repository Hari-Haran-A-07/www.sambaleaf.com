export interface KitchenScheduleStatus {
  isOpen: boolean;
  currentPhase: 'Lunch Dum' | 'Evening Dum' | 'Resting / Pre-order';
  activeBatch: number;
  badgeText: string;
  badgeSubtext: string;
  nextBatchEstimate: string;
  istTimestamp: string;
}

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

export const KITCHEN_WINDOWS = {
  lunch: { startHour: 11.5, endHour: 15.5, label: '11:30 AM' },
  evening: { startHour: 18.5, endHour: 22.5, label: '6:30 PM' }
} as const;

/**
 * Computes real-time Karur woodfire kitchen status using IST (UTC+05:30).
 */
export function getKitchenScheduleStatus(referenceDate: Date = new Date()): KitchenScheduleStatus {
  const istDate = new Date(referenceDate.getTime() + IST_OFFSET_MS);
  const hours = istDate.getUTCHours();
  const minutes = istDate.getUTCMinutes();
  const decimalHours = hours + minutes / 60;
  const istTimestamp = istDate.toISOString().replace('Z', '+05:30');

  const isLunch =
    decimalHours >= KITCHEN_WINDOWS.lunch.startHour &&
    decimalHours <= KITCHEN_WINDOWS.lunch.endHour;

  const isEvening =
    decimalHours >= KITCHEN_WINDOWS.evening.startHour &&
    decimalHours <= KITCHEN_WINDOWS.evening.endHour;

  if (isLunch) {
    return {
      isOpen: true,
      currentPhase: 'Lunch Dum',
      activeBatch: 2,
      badgeText: 'LUNCH DUM ACTIVE',
      badgeSubtext: 'Fresh handis unsealed',
      nextBatchEstimate: 'Current Batch Active',
      istTimestamp
    };
  }

  if (isEvening) {
    return {
      isOpen: true,
      currentPhase: 'Evening Dum',
      activeBatch: 5,
      badgeText: 'EVENING DUM ACTIVE',
      badgeSubtext: 'Hot dispatch across Karur',
      nextBatchEstimate: 'Current Batch Active',
      istTimestamp
    };
  }

  const nextBatchEstimate =
    decimalHours < KITCHEN_WINDOWS.lunch.startHour
      ? `Next Batch: ${KITCHEN_WINDOWS.lunch.label} Today`
      : decimalHours < KITCHEN_WINDOWS.evening.startHour
      ? `Next Batch: ${KITCHEN_WINDOWS.evening.label} Today`
      : `Next Batch: ${KITCHEN_WINDOWS.lunch.label} Tomorrow`;

  const badgeSubtext =
    decimalHours < KITCHEN_WINDOWS.lunch.startHour
      ? 'Next batch: 11:30 AM'
      : decimalHours < KITCHEN_WINDOWS.evening.startHour
      ? 'Next batch: 6:30 PM'
      : 'Next batch: 11:30 AM';

  return {
    isOpen: false,
    currentPhase: 'Resting / Pre-order',
    activeBatch: 1,
    badgeText: 'PRE-ORDERS ACCEPTED',
    badgeSubtext,
    nextBatchEstimate,
    istTimestamp
  };
}
