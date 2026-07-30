import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Terms of Service',
  description: 'Mossbark terms of service for shopping, subscriptions, product information, AI tools, loyalty, affiliates, and acceptable use.',
  path: '/terms'
});

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Terms" title="Clear expectations for a trusted store." description="These terms outline shopping, subscriptions, educational content, AI assistance, partner programs, and customer responsibilities." />
      <section className="section-shell section-block policy-page">
        {[
          ['Shopping and checkout', 'Prices, promotions, inventory, taxes, shipping, and payment availability may change. Checkout should use PCI-compliant processors such as Shop Pay, Apple Pay, Google Pay, PayPal, Amazon Pay, cards, and BNPL.'],
          ['Subscriptions', 'Autoship customers can pause, skip, change cadence, or cancel before the next processing date. Renewal reminders and account controls should be visible and accessible.'],
          ['Educational content', 'Mossbark content and AI responses are informational and cannot diagnose, treat, or replace veterinary care. Emergency concerns require immediate professional help.'],
          ['Rewards, affiliates, and wholesale', 'Program terms, commissions, points, coupons, and eligibility may vary and should be monitored for fraud, abuse, and brand safety.'],
          ['Responsible automation', 'The AI operating system may draft content, recommendations, and operational actions. Sensitive actions are gated by human approval and audit logs.']
        ].map(([title, body]) => <article key={title} className="section-card"><h2>{title}</h2><p>{body}</p></article>)}
      </section>
    </>
  );
}
