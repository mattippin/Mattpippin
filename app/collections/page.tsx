import { CategoryGrid } from '@/components/CategoryGrid';
import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Pet Supply Collections',
  description: 'Browse Mossbark collections for dog food, cat food, treats, supplements, grooming, health, dental, training, beds, toys, harnesses, and more.',
  path: '/collections'
});

export default function CollectionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Collections"
        title="Premium routines by need, pet, and life stage."
        description="Shop thoughtfully organized Mossbark collections with ingredient transparency, wellness education, and AI-assisted recommendations."
        primaryCta={{ label: 'Shop all', href: '/shop' }}
        secondaryCta={{ label: 'AI product finder', href: '/#ai-finder-title' }}
      />
      <section className="section-shell section-block">
        <CategoryGrid />
      </section>
    </>
  );
}
