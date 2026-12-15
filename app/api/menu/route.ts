import { NextResponse } from 'next/server';
import { searchMenuItems } from '../../../lib/data';
import { MenuItem } from '../../../lib/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCategory = searchParams.get('category');
  const query = searchParams.get('q') || '';

  const category: 'all' | MenuItem['category'] =
    rawCategory === 'biryani' || rawCategory === 'accompaniment' ? rawCategory : 'all';

  const items = searchMenuItems(query, category);

  return NextResponse.json({
    success: true,
    total: items.length,
    kitchen: 'Karur Woodfire Central Hearth',
    data: items
  });
}
