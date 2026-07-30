import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Gift Cards',
  description: 'Give Mossbark digital gift cards for premium organic pet supplies, wellness routines, subscriptions, and thoughtful pet parent gifts.',
  path: '/gift-cards'
});

export default function GiftCardsPage() {
  return (
    <>
      <PageHero
        eyebrow="Gift cards"
        title="A thoughtful gift for healthier pet routines."
        description="Digital Mossbark gift cards let pet parents choose food, supplements, grooming, eco-friendly essentials, subscriptions, or a guided AI product plan."
        primaryCta={{ label: 'Use AI gift finder', href: '/ai-tools#gift-finder-heading' }}
        secondaryCta={{ label: 'Shop best sellers', href: '/shop' }}
      />
      <section className="section-shell section-block gift-card-grid">
        {[25, 50, 100, 150].map((amount) => (
          <article className="section-card gift-card" key={amount}>
            <p className="eyebrow">Digital gift card</p>
            <h2>${amount}</h2>
            <p>Delivered by email with a warm Mossbark note and easy redemption at checkout.</p>
            <button className="button button-primary" type="button">Add ${amount}</button>
          </article>
        ))}
      </section>
      <section className="section-shell section-block no-top-padding">
        <div className="section-card center-card">
          <h2>Not sure what to choose?</h2>
          <p>The AI Gift Finder can recommend practical, luxury, eco-friendly, or wellness gifts by recipient and budget.</p>
          <Link className="button button-secondary" href="/ai-tools#gift-finder-heading">Open gift finder</Link>
        </div>
      </section>
    </>
  );
}
