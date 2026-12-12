import { NextResponse } from 'next/server';
import { getKitchenScheduleStatus } from '../../../lib/kitchenSchedule';

export async function GET() {
  const schedule = getKitchenScheduleStatus();

  return NextResponse.json({
    success: true,
    isOpen: schedule.isOpen,
    currentPhase: schedule.currentPhase,
    activeBatch: schedule.activeBatch,
    location: 'Karur, Tamil Nadu',
    halalCertified: true,
    woodfireSource: 'Tamarind & Mango Wood Charcoal',
    nextBatchEstimate: schedule.nextBatchEstimate,
    timestamp: schedule.istTimestamp
  });
}
