import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Affiliate and Influencer Portal',
  description: 'Apply to the Mossbark affiliate and influencer portal for premium organic pet supplies, educational content, brand-safe campaigns, and transparent commissions.',
  path: '/affiliate'
});

export default function AffiliatePage() {
  return (
    <>
      <PageHero eyebrow="Affiliate portal" title="Partner with a pet wellness brand built for trust." description="Mossbark works with educators, trainers, groomers, veterinarians, rescues, and creators who value responsible product recommendations." />
      <section className="section-shell section-block contact-grid">
        <div className="section-card">
          <h2>Program standards</h2>
          <ul className="check-list">
            <li>No exaggerated medical claims or fear-based content</li>
            <li>Clear disclosure on every post and landing page</li>
            <li>Brand-safe creative library generated with approval workflows</li>
            <li>AI outreach helps identify fit, but humans approve partnerships</li>
          </ul>
        </div>
        <form className="section-card contact-form" aria-label="Affiliate application">
          <label>Name<input type="text" /></label>
          <label>Email<input type="email" /></label>
          <label>Primary channel<input type="text" placeholder="Instagram, YouTube, clinic, blog..." /></label>
          <label>Why Mossbark?<textarea rows={5} /></label>
          <button className="button button-primary" type="submit">Apply</button>
        </form>
      </section>
    </>
  );
}
