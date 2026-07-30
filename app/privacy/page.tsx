import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'Mossbark privacy policy covering account data, AI personalization, cookies, SMS/email consent, GDPR, CCPA, and data minimization.',
  path: '/privacy'
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Personalization should respect boundaries." description="Mossbark is designed for consent-aware personalization, clear preferences, data minimization, and privacy rights under GDPR and CCPA principles." />
      <section className="section-shell section-block policy-page">
        {[
          ['Information we collect', 'We collect information needed to operate the store: account details, order history, delivery information, support messages, reviews, pet profiles you choose to provide, and consented analytics events.'],
          ['How AI uses data', 'AI recommendations may use product browsing, purchases, pet profile fields, quiz answers, inventory availability, and content engagement. Sensitive decisions such as refunds, pricing changes, and medical content publishing require human approval gates.'],
          ['Your choices', 'You can opt out of marketing emails/SMS, adjust cookie preferences, request access, correction, deletion, or portability where applicable, and shop as a guest when supported.'],
          ['Security', 'Production deployment should enforce HTTPS, role-based access, encrypted secrets, audit logs, fraud monitoring, bot protection, and PCI-compliant payment processors.']
        ].map(([title, body]) => <article key={title} className="section-card"><h2>{title}</h2><p>{body}</p></article>)}
        <article id="cookies" className="section-card">
          <h2>Cookie preferences</h2>
          <p>Essential cookies power checkout and security. Analytics, personalization, and marketing cookies should be controlled through a consent banner and preference center before production launch.</p>
          <button type="button" className="button button-secondary">Open cookie preferences</button>
        </article>
      </section>
    </>
  );
}
