import Link from 'next/link';
import { ProductCard } from '@/components/ProductCard';
import { products } from '@/lib/catalog';
import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Autoship Subscriptions',
  description: 'Build Mossbark Autoship subscriptions for dog food, cat food, supplements, dental, grooming, and eco-friendly essentials with reorder prediction and flexible controls.',
  path: '/subscriptions'
});

export default function SubscriptionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Autoship"
        title="Subscriptions that feel controlled, not trapped."
        description="Save up to 15%, receive refill reminders, skip anytime, and let Mossbark forecast reorder timing from your pet profile and order history."
        primaryCta={{ label: 'Start with best sellers', href: '#autoship-products' }}
        secondaryCta={{ label: 'Manage account', href: '/account-dashboard' }}
      />
      <section className="section-shell section-block feature-grid three-col">
        {[
          ['Flexible cadence', 'Choose every 2, 4, 6, 8, or 12 weeks. AI suggests adjustments before you run out or overstock.'],
          ['One-click reorder', 'Repeat previous orders, build bundles, and combine shipments to reduce waste.'],
          ['Transparent controls', 'Pause, skip, cancel, edit products, update payment, or change address from the account dashboard.']
        ].map(([title, body]) => <article className="section-card" key={title}><h2>{title}</h2><p>{body}</p></article>)}
      </section>
      <section id="autoship-products" className="section-shell section-block">
        <div className="section-heading split-heading"><div><p className="eyebrow">Autoship eligible</p><h2>Start a routine.</h2></div><Link href="/shop" className="button button-secondary">Shop all</Link></div>
        <div className="product-grid four-col">
          {products.filter((product) => product.subscriptionPrice).slice(0, 4).map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </section>
    </>
  );
}
