import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Shipping Policy',
  description: 'Mossbark shipping policy with free shipping over $49, order tracking, carbon-conscious fulfillment, and Autoship delivery planning.',
  path: '/shipping'
});

export default function ShippingPage() {
  return (
    <>
      <PageHero eyebrow="Shipping" title="Fast, trackable, and planned around your pet’s routine." description="Orders over $49 ship free. Autoship forecasts help products arrive before you run out while minimizing unnecessary shipments." />
      <section className="section-shell section-block feature-grid three-col">
        {[
          ['Free shipping over $49', 'Most US orders over $49 qualify for free standard shipping. Expedited options appear at checkout when available.'],
          ['Order tracking', 'Tracking links are sent by email/SMS when consented. The account dashboard also shows shipment status and reorder timing.'],
          ['Address autocomplete', 'Checkout supports address autocomplete and validation to reduce failed deliveries and customer support tickets.']
        ].map(([title, copy]) => <article className="section-card" key={title}><h2>{title}</h2><p>{copy}</p></article>)}
      </section>
    </>
  );
}
