import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Veteran Owned Pet Supply Company',
  description: 'Mossbark is a veteran-owned premium pet supply brand guided by service, discipline, transparency, and care.',
  path: '/veteran-owned'
});

export default function VeteranOwnedPage() {
  return (
    <>
      <PageHero
        eyebrow="Veteran owned"
        title="Built with service, discipline, and accountability."
        description="Mossbark’s operating philosophy is shaped by veteran values: prepare thoroughly, communicate clearly, take responsibility, and serve families with integrity."
        image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=82"
      />
      <section className="section-shell section-block feature-grid three-col">
        {[
          ['Service before sales', 'Support teams are trained to solve the customer’s real problem, including when that means recommending veterinary care instead of a product.'],
          ['Mission clarity', 'Every product and automation flow maps back to healthier routines, transparent sourcing, and repeatable operations.'],
          ['Community commitment', 'Mossbark is designed to partner with shelters, trainers, rescues, veterans, and local pet care professionals.']
        ].map(([title, copy]) => (
          <article className="section-card" key={title}>
            <p className="eyebrow">Mossbark value</p>
            <h2>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </section>
    </>
  );
}
