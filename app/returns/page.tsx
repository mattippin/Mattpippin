import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Returns and Happiness Guarantee',
  description: 'Mossbark return policy, exchanges, subscription changes, refund approval gates, and pet food happiness guarantee.',
  path: '/returns'
});

export default function ReturnsPage() {
  return (
    <>
      <PageHero eyebrow="Returns" title="A low-friction guarantee, without waste." description="If something is wrong, we make it right responsibly — with clear policies, care-team help, and approval gates for sensitive refunds." />
      <section className="section-shell section-block policy-grid">
        {[
          ['30-day returns', 'Most unopened items can be returned within 30 days of delivery. Items must be safe, unused, and in original packaging when applicable.'],
          ['Pet food happiness support', 'If your pet refuses a qualifying food or supplement, contact us. We may offer an exchange, store credit, or guided transition support.'],
          ['Refund guardrails', 'Refunds above defined thresholds, fraud signals, safety incidents, or recurring abuse are routed to a human manager for review.'],
          ['Sustainability', 'When returns are not sanitary to resell, we prioritize safe donation, disposal guidance, or waste-minimizing alternatives.']
        ].map(([title, body]) => <article className="section-card" key={title}><h2>{title}</h2><p>{body}</p></article>)}
      </section>
    </>
  );
}
