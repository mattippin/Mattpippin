import { ShopExperience } from '@/components/ShopExperience';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Shop Organic Dog, Cat, Health, Grooming, and Eco Pet Supplies',
  description: 'Use advanced filters, smart search, AI recommendations, wishlist, compare, bundles, reviews, Q&A, and Autoship for premium pet supplies.',
  path: '/shop'
});

export default function ShopPage() {
  return (
    <section className="section-shell page-section">
      <ShopExperience />
    </section>
  );
}
