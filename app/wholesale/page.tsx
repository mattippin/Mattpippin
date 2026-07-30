import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Wholesale Pet Supplies',
  description: 'Mossbark wholesale for veterinarians, groomers, pet boutiques, shelters, trainers, and specialty retailers.',
  path: '/wholesale'
});

export default function WholesalePage() {
  return (
    <>
      <PageHero eyebrow="Wholesale" title="Premium products for trusted pet care professionals." description="Clinics, groomers, trainers, boutiques, shelters, and specialty retailers can apply for wholesale pricing, education kits, and replenishment automation." />
      <section className="section-shell section-block feature-grid three-col">
        {[
          ['Curated assortment', 'Start with proven best sellers, clean merchandising copy, shelf cards, QR education, and reorder forecasts.'],
          ['Operational support', 'Inventory alerts, exportable price lists, product import/export, and account dashboards simplify repeat orders.'],
          ['Responsible standards', 'Supplier documentation, review moderation, and claim compliance protect customers and partners.']
        ].map(([title, copy]) => <article className="section-card" key={title}><h2>{title}</h2><p>{copy}</p></article>)}
      </section>
    </>
  );
}
