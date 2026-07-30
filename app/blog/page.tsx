import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { articles } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Mossbark Blog',
  description: 'Educational blog with pet health guides, nutrition guides, breed guides, training guides, emergency care, seasonal care, and vet interviews.',
  path: '/blog'
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Calm, science-backed pet education."
        description="Nutrition, training, health, seasonal safety, and product explainers written to help pet parents make better decisions."
      />
      <section className="section-shell section-block">
        <div className="article-grid">
          {articles.map((article) => (
            <Link key={article.slug} className="article-card" href={`/blog/${article.slug}`}>
              <Image src={article.hero} alt="Pet wellness educational article" width={720} height={500} sizes="(max-width: 860px) 100vw, 33vw" />
              <span>{article.category} • {article.readTime}</span>
              <h2>{article.title}</h2>
              <p>{article.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
