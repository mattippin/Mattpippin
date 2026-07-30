import { notFound } from 'next/navigation';
import { ProductDetail } from '@/components/ProductDetail';
import { getProduct, products } from '@/lib/catalog';
import { pageMetadata } from '@/lib/seo';

type RouteParams = { slug: string };

export function generateStaticParams(): RouteParams[] {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: product.name,
    description: product.subtitle,
    path: `/products/${product.slug}`,
    image: product.image
  });
}

export default async function DynamicProductPage({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
