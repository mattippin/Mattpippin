import { NextRequest, NextResponse } from 'next/server';
import { categories, products } from '@/lib/catalog';

export async function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get('q') ?? '').toLowerCase();
  const productResults = products
    .filter((product) => `${product.name} ${product.subtitle} ${product.badges.join(' ')} ${product.ingredients.join(' ')}`.toLowerCase().includes(query))
    .slice(0, 8)
    .map((product) => ({ type: 'product', title: product.name, url: `/products/${product.slug}`, price: product.price, rating: product.rating }));

  const categoryResults = categories
    .filter((category) => `${category.name} ${category.description}`.toLowerCase().includes(query))
    .slice(0, 5)
    .map((category) => ({ type: 'collection', title: category.name, url: `/collections/${category.slug}` }));

  return NextResponse.json({ query, results: [...productResults, ...categoryResults] });
}
