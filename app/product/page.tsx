import { ProductDetail } from '@/components/ProductDetail';
import { getProduct } from '@/lib/catalog';
import { pageMetadata } from '@/lib/seo';

const product = getProduct('joint-thrive-senior-chews');

export const metadata = pageMetadata({
  title: 'Joint Thrive Senior Chews',
  description: 'Mobility support with green-lipped mussel, MSM, organic turmeric, vet notes, nutrition details, customer reviews, FAQs, and Autoship savings.',
  path: '/product'
});

export default function ProductPage() {
  if (!product) return null;
  return <ProductDetail product={product} />;
}
