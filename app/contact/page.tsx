import { PageHero } from '@/components/PageHero';
import { SITE } from '@/lib/constants';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact Mossbark',
  description: 'Contact Mossbark for order help, product questions, accessibility support, wholesale, affiliate, and veterinary review inquiries.',
  path: '/contact'
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Real support, assisted by thoughtful AI."
        description="Our care team and AI concierge help with orders, returns, product comparisons, subscriptions, and education — with human escalation for sensitive questions."
      />
      <section className="section-shell section-block contact-grid">
        <form className="section-card contact-form" aria-label="Contact Mossbark">
          <label>Name<input type="text" name="name" autoComplete="name" /></label>
          <label>Email<input type="email" name="email" autoComplete="email" /></label>
          <label>Topic<select name="topic"><option>Order support</option><option>Product question</option><option>Subscription help</option><option>Wholesale</option><option>Affiliate</option><option>Accessibility</option></select></label>
          <label>Message<textarea name="message" rows={6} /></label>
          <button className="button button-primary" type="submit">Send message</button>
        </form>
        <div className="feature-stack">
          <article className="mini-feature"><span aria-hidden="true">✉</span><div><h2>Email</h2><p>{SITE.supportEmail}</p></div></article>
          <article className="mini-feature"><span aria-hidden="true">☎</span><div><h2>Phone</h2><p>{SITE.phone}<br />Monday–Friday, 8am–6pm CT</p></div></article>
          <article id="accessibility" className="mini-feature"><span aria-hidden="true">♿</span><div><h2>Accessibility</h2><p>Need help using Mossbark? Contact us and we will provide an accessible alternative path to shop or manage your account.</p></div></article>
          <article className="mini-feature"><span aria-hidden="true">⚕</span><div><h2>Medical disclaimer</h2><p>For emergencies, contact your veterinarian or local emergency clinic immediately. Mossbark cannot diagnose or treat pets.</p></div></article>
        </div>
      </section>
    </>
  );
}
