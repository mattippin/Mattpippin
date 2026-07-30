import { NextRequest, NextResponse } from 'next/server';
import { triageSymptoms } from '@/lib/ai-tools';

export async function GET(request: NextRequest) {
  const symptoms = request.nextUrl.searchParams.get('symptoms') ?? '';
  return NextResponse.json(triageSymptoms(symptoms));
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json(triageSymptoms(String(body.symptoms ?? '')));
}
