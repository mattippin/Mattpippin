import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { healthLibrary } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Pet Health Library',
  description: 'Mossbark pet health library with nutrition guides, breed guides, training guides, emergency care, seasonal care, and vet interviews.',
  path: '/pet-health-library'
});

export default function PetHealthLibraryPage() {
  return (
    <>
      <PageHero
        eyebrow="Pet Health Library"
        title="Education-first guidance for calmer care."
        description="Explore nutrition, breed, training, emergency, seasonal, and veterinary interview content. Mossbark AI can organize information, but never replaces a licensed veterinarian."
        primaryCta={{ label: 'Read blog', href: '/blog' }}
        secondaryCta={{ label: 'Ask concierge', href: '/ai-command-center' }}
      />
      <section className="section-shell section-block library-grid">
        {healthLibrary.map((guide) => (
          <Link key={guide.title} className="section-card library-card" href={guide.href}>
            <p className="eyebrow">Guide</p>
            <h2>{guide.title}</h2>
            <p>{guide.description}</p>
            <div className="pill-list compact-pills">
              {guide.topics.map((topic) => <span key={topic}>{topic}</span>)}
            </div>
          </Link>
        ))}
      </section>
      <section id="breed-guides" className="section-shell section-block split-feature">
        <div className="section-card">
          <p className="eyebrow">Breed guides</p>
          <h2>Advice shaped by size, coat, energy, and risk patterns.</h2>
          <p>Breed guides should explain lifestyle needs without stereotyping individual pets. Future AI personalization can combine breed, weight, activity, allergies, climate, and purchase history.</p>
        </div>
        <div id="emergency-care" className="section-card alert-card">
          <p className="eyebrow">Emergency care disclaimer</p>
          <h2>Know when AI should stop.</h2>
          <p>Difficulty breathing, collapse, uncontrolled bleeding, seizures, bloat signs, toxin ingestion, inability to urinate, severe pain, or repeated vomiting require immediate veterinary care.</p>
        </div>
      </section>
    </>
  );
}
