import Image from 'next/image';
import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { CategoryGrid } from '@/components/CategoryGrid';
import { ProductCard } from '@/components/ProductCard';
import { AIProductFinder } from '@/components/AIProductFinder';
import { SchemaScript } from '@/components/SchemaScript';
import { products } from '@/lib/catalog';
import { articles } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { SITE } from '@/lib/constants';

export const metadata = pageMetadata({
  title: 'Premium Organic Pet Supplies Built Around Trust',
  description: 'Shop organic dog food, cat food, supplements, grooming, and eco-friendly pet essentials with AI-powered guidance and vet-reviewed education.'
});

export default function HomePage() {
  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: SITE.name,
    url: SITE.domain,
    description: SITE.shortDescription,
    priceRange: '$$-$$$',
    slogan: SITE.tagline
  };

  return (
    <>
      <SchemaScript id="home-store-jsonld" data={homeSchema} />
      <Hero />

      <section className="section-shell section-block" aria-labelledby="categories-heading">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Featured categories</p>
            <h2 id="categories-heading">Everything for a healthier pet routine.</h2>
            <p>Curated by need, life stage, and product standards — not endless aisles.</p>
          </div>
          <Link className="button button-secondary" href="/collections">View all collections</Link>
        </div>
        <CategoryGrid limit={12} />
      </section>

      <section className="section-shell section-block" aria-labelledby="best-sellers-heading">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Best sellers</p>
            <h2 id="best-sellers-heading">Proof-backed favorites.</h2>
            <p>High-repeat-purchase products with transparent ingredients, reviews, Q&A, and subscription savings.</p>
          </div>
          <Link className="button button-primary" href="/shop">Shop all products</Link>
        </div>
        <div className="product-grid four-col">
          {products.slice(0, 4).map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </section>

      <section className="section-shell section-block">
        <AIProductFinder />
      </section>

      <section className="section-shell section-block split-feature">
        <div className="section-card mission-card">
          <p className="eyebrow">The Mossbark standard</p>
          <h2>Better ingredients. Better products. Better lives for pets.</h2>
          <p>We combine organic-first merchandising, veterinary review, supplier scorecards, and AI-assisted operations so every recommendation is calmer, clearer, and more accountable.</p>
          <ul className="check-list">
            <li>Ingredient transparency and sourcing notes on product pages</li>
            <li>Human approval gates for pricing, refunds, supplier onboarding, and medical content</li>
            <li>Education-first copywriting that avoids exaggerated health claims</li>
          </ul>
          <div className="button-row">
            <Link className="button button-primary" href="/our-mission">Our mission</Link>
            <Link className="button button-secondary" href="/ai-command-center">AI operating system</Link>
          </div>
        </div>
        <div className="feature-stack">
          {[
            ['Autonomous inventory', 'Forecast stockouts, recommend reorders, and escalate purchase approvals.'],
            ['AI merchandising', 'Research trends, compare suppliers, write PDP drafts, and build bundles.'],
            ['CRO engine', 'Run ethical A/B tests, personalize journeys, and protect accessibility.'],
            ['Care concierge', 'Answer order questions 24/7 and escalate urgent veterinary red flags.']
          ].map(([title, copy]) => (
            <article className="mini-feature" key={title}>
              <span aria-hidden="true">✦</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell section-block" aria-labelledby="autoship-heading">
        <div className="autoship-banner glass-card">
          <div>
            <p className="eyebrow">Subscriptions</p>
            <h2 id="autoship-heading">Autoship that learns your real cadence.</h2>
            <p>Save up to 15%, skip anytime, and let Mossbark predict reorder timing from quantity, pet profile, and actual usage — with owner-controlled guardrails.</p>
          </div>
          <Link className="button button-primary" href="/subscriptions">Build Autoship</Link>
        </div>
      </section>

      <section className="section-shell section-block" aria-labelledby="library-heading">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Education first</p>
            <h2 id="library-heading">Pet health library.</h2>
            <p>Guides for nutrition, breed needs, training, emergency care, seasonal routines, and veterinary interviews.</p>
          </div>
          <Link className="button button-secondary" href="/pet-health-library">Explore library</Link>
        </div>
        <div className="article-grid">
          {articles.slice(0, 3).map((article) => (
            <Link key={article.slug} className="article-card" href={`/blog/${article.slug}`}>
              <Image src={article.hero} alt="Pet wellness article visual" width={720} height={500} sizes="(max-width: 860px) 100vw, 33vw" />
              <span>{article.category} • {article.readTime}</span>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
