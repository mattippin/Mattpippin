import { AIToolSuite } from '@/components/AIToolSuite';
import { PageHero } from '@/components/PageHero';
import { SchemaScript } from '@/components/SchemaScript';
import { veterinaryDisclaimer } from '@/lib/ai-tools';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'AI Pet Wellness Tools',
  description: 'Use Mossbark AI tools for product discovery, pet nutrition guidance, breed advice, symptom triage disclaimers, shopping concierge, and gift recommendations.',
  path: '/ai-tools'
});

export default function AIToolsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Mossbark AI Pet Wellness Tools',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Web',
    description: 'AI-assisted pet product discovery, nutrition education, breed guidance, symptom triage disclaimers, and gift recommendations.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
  };

  return (
    <>
      <SchemaScript id="ai-tools-jsonld" data={schema} />
      <PageHero
        eyebrow="AI wellness suite"
        title="Personalized help with responsible limits."
        description="Product finding, nutrition education, breed planning, symptom triage disclaimers, and gift discovery — all designed to escalate medical decisions to veterinarians."
        primaryCta={{ label: 'Open tools', href: '#ai-tool-suite' }}
        secondaryCta={{ label: 'AI command center', href: '/ai-command-center' }}
      />
      <section className="section-shell section-block" id="ai-tool-suite">
        <div className="section-card disclaimer-banner">
          <p className="eyebrow">Safety first</p>
          <h2>AI is not a veterinarian.</h2>
          <p>{veterinaryDisclaimer} Emergency signs require immediate veterinary or poison-control support.</p>
        </div>
      </section>
      <section className="section-shell section-block no-top-padding">
        <AIToolSuite />
      </section>
    </>
  );
}
