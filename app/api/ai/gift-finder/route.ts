import { NextRequest, NextResponse } from 'next/server';
import { buildGiftRecommendations } from '@/lib/ai-tools';

type Recipient = 'Dog parent' | 'Cat parent' | 'New puppy/kitten' | 'Senior pet family';
type GiftStyle = 'Practical' | 'Luxury' | 'Eco-friendly' | 'Wellness';

export async function GET(request: NextRequest) {
  const recipient = (request.nextUrl.searchParams.get('recipient') ?? 'Dog parent') as Recipient;
  const budget = Number(request.nextUrl.searchParams.get('budget') ?? 60);
  const style = (request.nextUrl.searchParams.get('style') ?? 'Wellness') as GiftStyle;
  return NextResponse.json(buildGiftRecommendations({ recipient, budget, style }));
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json(buildGiftRecommendations({
    recipient: (body.recipient ?? 'Dog parent') as Recipient,
    budget: Number(body.budget ?? 60),
    style: (body.style ?? 'Wellness') as GiftStyle
  }));
}
