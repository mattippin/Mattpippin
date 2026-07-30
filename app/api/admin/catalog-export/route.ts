import { NextResponse } from 'next/server';
import { categories, products } from '@/lib/catalog';

export async function GET() {
  return NextResponse.json({
    exportedAt: new Date().toISOString(),
    formatVersion: 'mossbark-catalog-v1',
    products,
    categories,
    guardrail: 'Production export should require authenticated admin RBAC, audit logs, and PII-safe scoping.'
  });
}
