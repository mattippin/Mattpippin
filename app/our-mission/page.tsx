import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Our Mission',
  description: 'Mossbark mission: Better ingredients. Better products. Better lives for pets.',
  path: '/our-mission'
});

export default function OurMissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Our mission"
        title="Better ingredients. Better products. Better lives for pets."
        description="We are building a more intelligent, honest, and sustainable way to shop for dogs and cats — one routine at a time."
        primaryCta={{ label: 'Explore products', href: '/shop' }}
        secondaryCta={{ label: 'Read health guides', href: '/pet-health-library' }}
      />
      <section className="section-shell section-block">
        <div className="mission-steps">
          {[
            ['01', 'Raise the ingredient standard', 'Prioritize organic produce, responsible proteins, clean labels, third-party testing, and transparent supplier documentation.'],
            ['02', 'Make care easier to understand', 'Use clear education, AI-guided product discovery, and veterinary review instead of confusing claims.'],
            ['03', 'Automate the busywork', 'Forecast inventory, build campaigns, detect issues, and surface owner decisions before problems become customer friction.'],
            ['04', 'Protect the relationship', 'No dark patterns, no unsafe medical advice, no surprise subscriptions, and no selling customer trust for short-term conversion.']
          ].map(([number, title, body]) => (
            <article className="mission-step" key={number}>
              <span>{number}</span>
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <div className="section-card glass-card center-card">
          <h2>Premium can still be warm.</h2>
          <p>Mossbark should feel like Apple-level simplicity, Patagonia-level stewardship, Yeti-level durability, and veterinary-clinic-level seriousness — without hype.</p>
          <Link href="/about" className="button button-primary">Meet Mossbark</Link>
        </div>
      </section>
    </>
  );
}
