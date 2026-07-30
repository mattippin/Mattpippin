import { notFound } from 'next/navigation';
import { CategoryGrid } from '@/components/CategoryGrid';
import { PageHero } from '@/components/PageHero';
import { ProductCard } from '@/components/ProductCard';
import { categories, getCategory, products, productsForCategory } from '@/lib/catalog';
import { pageMetadata } from '@/lib/seo';

type RouteParams = { slug: string };

export function generateStaticParams(): RouteParams[] {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return pageMetadata({
    title: `${category.name} Collection`,
    description: category.description,
    path: `/collections/${category.slug}`
  });
}

export default async function CollectionDetailPage({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const collectionProducts = productsForCategory(category.slug);
  const fallbacks = collectionProducts.length ? collectionProducts : products.slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow={`${category.audience} collection`}
        title={category.name}
        description={`${category.description} Mossbark filters every recommendation through sourcing, safety, customer sentiment, and repeat-purchase value.`}
        primaryCta={{ label: 'Shop products', href: '#collection-products' }}
        secondaryCta={{ label: 'Ask AI concierge', href: '/ai-command-center' }}
      />
      <section id="collection-products" className="section-shell section-block">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Curated assortment</p>
            <h2>{category.name} products</h2>
            <p>{collectionProducts.length ? 'Sorted by trust, performance, and routine fit.' : 'This collection is being expanded by the merchandising agent. Explore related best sellers while new supplier approvals are reviewed.'}</p>
          </div>
          <div className="toolbar-badges"><span>Smart filters</span><span>Reviews</span><span>Autoship</span></div>
        </div>
        <div className="product-grid four-col">
          {fallbacks.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </section>
      <section className="section-shell section-block">
        <div className="section-card">
          <p className="eyebrow">Collection FAQ</p>
          <details open>
            <summary>How does Mossbark choose products for {category.name}?</summary>
            <p>We score ingredient quality, supplier reliability, customer reviews, safety documentation, repeat purchase behavior, and category fit. Sensitive launches require human approval.</p>
          </details>
          <details>
            <summary>Can I compare products in this collection?</summary>
            <p>Yes. Visit the Shop page to compare benefits, ratings, ingredients, and subscription pricing across products.</p>
          </details>
        </div>
      </section>
      <section className="section-shell section-block">
        <div className="section-heading">
          <p className="eyebrow">More collections</p>
          <h2>Explore adjacent routines.</h2>
        </div>
        <CategoryGrid limit={6} />
      </section>
    </>
  );
}
