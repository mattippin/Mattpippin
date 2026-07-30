import { NextRequest, NextResponse } from 'next/server';
import { buildNutritionPlan, type LifeStage, type PetSpecies, type WellnessGoal } from '@/lib/ai-tools';

export async function GET(request: NextRequest) {
  const species = (request.nextUrl.searchParams.get('species') ?? 'Dog') as PetSpecies;
  const stage = (request.nextUrl.searchParams.get('stage') ?? 'Adult') as LifeStage;
  const goal = (request.nextUrl.searchParams.get('goal') ?? 'Skin & coat') as WellnessGoal;
  const weight = Number(request.nextUrl.searchParams.get('weight') ?? 40);
  const sensitivities = request.nextUrl.searchParams.get('sensitivities') ?? '';

  return NextResponse.json(buildNutritionPlan({ species, stage, weight, goal, sensitivities }));
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json(buildNutritionPlan({
    species: (body.species ?? 'Dog') as PetSpecies,
    stage: (body.stage ?? 'Adult') as LifeStage,
    goal: (body.goal ?? 'Skin & coat') as WellnessGoal,
    weight: Number(body.weight ?? 40),
    sensitivities: String(body.sensitivities ?? '')
  }));
}
