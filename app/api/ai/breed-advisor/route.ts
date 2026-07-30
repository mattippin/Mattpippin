import { NextRequest, NextResponse } from 'next/server';
import { buildBreedAdvice, type PetSpecies } from '@/lib/ai-tools';

type Lifestyle = 'Apartment' | 'Suburban' | 'Active trail' | 'Senior/low impact';

export async function GET(request: NextRequest) {
  const species = (request.nextUrl.searchParams.get('species') ?? 'Dog') as PetSpecies;
  const breed = request.nextUrl.searchParams.get('breed') ?? 'mixed breed';
  const lifestyle = (request.nextUrl.searchParams.get('lifestyle') ?? 'Suburban') as Lifestyle;
  return NextResponse.json(buildBreedAdvice({ species, breed, lifestyle }));
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json(buildBreedAdvice({
    species: (body.species ?? 'Dog') as PetSpecies,
    breed: String(body.breed ?? 'mixed breed'),
    lifestyle: (body.lifestyle ?? 'Suburban') as Lifestyle
  }));
}
