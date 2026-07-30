import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Order Tracking',
  description: 'Track Mossbark orders, Autoship refills, delivery exceptions, carrier updates, and reorder timing in one calm customer experience.',
  path: '/order-tracking'
});

export default function OrderTrackingPage() {
  return (
    <>
      <PageHero
        eyebrow="Order tracking"
        title="Know exactly where your pet’s routine is."
        description="Track shipments, delivery exceptions, Autoship refills, returns, and reorder timing with proactive AI support and human escalation."
      />
      <section className="section-shell section-block tracking-layout">
        <form className="section-card tracking-form" aria-label="Track an order">
          <h2>Track your order</h2>
          <label>Order number<input placeholder="MB1048" /></label>
          <label>Email or ZIP code<input placeholder="you@example.com or 35203" /></label>
          <button className="button button-primary" type="submit">Track order</button>
          <p className="compliance-note">Demo tracking UI. Production connects to Shopify orders, 3PL/carrier APIs, returns, fraud checks, and consented SMS/email updates.</p>
        </form>
        <div className="section-card tracking-timeline" aria-label="Sample tracking timeline">
          <p className="eyebrow">Sample shipment</p>
          <h2>Order #MB1048</h2>
          {[
            ['Confirmed', 'Payment authorized and inventory reserved.'],
            ['Packed', 'Fulfillment QA checked lot numbers and subscription items.'],
            ['In transit', 'Carrier scan received. Delivery forecast: Friday.'],
            ['Next best action', 'AI recommends adding Omega Oil before the next Autoship cut-off.']
          ].map(([title, copy]) => <div key={title}><strong>{title}</strong><p>{copy}</p></div>)}
        </div>
      </section>
    </>
  );
}
