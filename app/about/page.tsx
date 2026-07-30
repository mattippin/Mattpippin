import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About Mossbark',
  description: 'Meet Mossbark, a premium organic pet supply company built on ingredient transparency, veterinary review, AI-assisted operations, and customer trust.',
  path: '/about'
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Mossbark"
        title="A premium pet supply company designed around trust."
        description="Mossbark exists to make better pet care feel simple: clearer ingredients, calmer guidance, responsible automation, and products selected for real lives with dogs and cats."
        image="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1400&q=82"
        primaryCta={{ label: 'Shop best sellers', href: '/shop' }}
        secondaryCta={{ label: 'Our mission', href: '/our-mission' }}
      />
      <section className="section-shell section-block split-feature">
        <div className="section-card">
          <p className="eyebrow">What we believe</p>
          <h2>Educate first. Sell second.</h2>
          <p>Pet parents deserve plain language and proof. We avoid exaggerated claims, identify where veterinary care is needed, and build product pages that explain ingredients, feeding, sourcing, and limits.</p>
        </div>
        <div className="feature-stack">
          {[
            ['Ingredient transparency', 'Every premium product page is built to show ingredients, nutritional analysis, sourcing context, and certifications.'],
            ['Veterinary review', 'Health and nutrition content includes review workflows and disclaimers so education stays responsible.'],
            ['AI with guardrails', 'Automation helps research, forecast, personalize, and support — while sensitive actions require human approval.']
          ].map(([title, copy]) => (
            <article className="mini-feature" key={title}>
              <span aria-hidden="true">🌲</span>
              <div><h3>{title}</h3><p>{copy}</p></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
