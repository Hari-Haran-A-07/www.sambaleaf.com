import { NextResponse } from 'next/server';
import { REVIEWS_DATA, getAverageRating } from '../../../lib/reviewsData';
import { isValidName, sanitizeText } from '../../../lib/validation';

export async function GET() {
  const stats = getAverageRating();
  return NextResponse.json({
    success: true,
    stats,
    reviews: REVIEWS_DATA
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawAuthor = typeof body.patronName === 'string'
      ? body.patronName
      : typeof body.author === 'string'
      ? body.author
      : '';
    const author = sanitizeText(rawAuthor, 80);
    const comment = typeof body.comment === 'string' ? sanitizeText(body.comment, 500) : '';
    const location = typeof body.location === 'string' && body.location.trim()
      ? sanitizeText(body.location, 80)
      : 'Karur';
    const orderItem = typeof body.dish === 'string' && body.dish.trim()
      ? sanitizeText(body.dish, 80)
      : typeof body.orderItem === 'string' && body.orderItem.trim()
      ? sanitizeText(body.orderItem, 80)
      : 'Custom Order';
    const numericRating = Number(body.rating);

    if (!author || !comment || body.rating === undefined || body.rating === null) {
      return NextResponse.json(
        { success: false, error: 'Author, rating and comment are required' },
        { status: 400 }
      );
    }

    if (!isValidName(author)) {
      return NextResponse.json(
        { success: false, error: 'Author name must be between 2 and 80 characters' },
        { status: 400 }
      );
    }

    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return NextResponse.json(
        { success: false, error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    if (comment.length < 5) {
      return NextResponse.json(
        { success: false, error: 'Comment must be at least 5 characters' },
        { status: 400 }
      );
    }

    const newReview = {
      id: `rev-${Date.now()}`,
      author,
      location,
      rating: Math.round(numericRating * 10) / 10,
      date: 'Just now',
      comment,
      orderItem,
      verifiedBuyer: true,
      avatarSeed: author.toLowerCase().replace(/\s+/g, '')
    };

    return NextResponse.json(
      {
        success: true,
        message: 'Review received and queued for verified publication.',
        review: newReview
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to parse review payload';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}
