import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/lib/catalog';

export async function GET(request: NextRequest) {
  const pet = request.nextUrl.searchParams.get('pet');
  const goal = (request.nextUrl.searchParams.get('goal') ?? '').toLowerCase();

  const ranked = products
    .map((product) => {
      let score = product.rating;
      if (pet && product.petTypes.some((type) => type.toLowerCase() === pet.toLowerCase())) score += 3;
      if (goal && `${product.name} ${product.subtitle} ${product.categorySlugs.join(' ')} ${product.benefits.join(' ')}`.toLowerCase().includes(goal)) score += 5;
      if (product.subscriptionPrice) score += 1;
      return { product, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ product, score }) => ({ slug: product.slug, name: product.name, score: Number(score.toFixed(2)), url: `/products/${product.slug}` }));

  return NextResponse.json({ recommendations: ranked, disclaimer: 'Recommendations are informational and do not replace veterinary advice.' });
}
