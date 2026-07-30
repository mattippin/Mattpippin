import { PageHero } from '@/components/PageHero';
import { SchemaScript } from '@/components/SchemaScript';
import { faqs } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'FAQ',
  description: 'Answers about Mossbark organic products, Autoship subscriptions, shipping, returns, AI recommendations, veterinary disclaimers, wholesale, and affiliate programs.',
  path: '/faq'
});

export default function FAQPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer }
    }))
  };

  return (
    <>
      <SchemaScript id="faq-jsonld" data={faqSchema} />
      <PageHero eyebrow="FAQ" title="Clear answers before you buy." description="Everything important should be easy to understand: ingredients, subscriptions, shipping, returns, AI tools, and veterinary limits." />
      <section className="section-shell section-block">
        <div className="faq-accordion section-card">
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
