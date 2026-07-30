import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SchemaScript } from '@/components/SchemaScript';
import { articles, getArticle } from '@/lib/content';
import { SITE } from '@/lib/constants';
import { pageMetadata } from '@/lib/seo';

type RouteParams = { slug: string };

export function generateStaticParams(): RouteParams[] {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/blog/${article.slug}`,
    image: article.hero
  });
}

export default async function ArticlePage({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.hero,
    datePublished: article.date,
    author: { '@type': 'Organization', name: article.author },
    publisher: { '@type': 'Organization', name: SITE.name },
    mainEntityOfPage: `${SITE.domain}/blog/${article.slug}`
  };

  return (
    <>
      <SchemaScript id="article-jsonld" data={schema} />
      <article className="article-page section-shell page-section">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/blog">Blog</Link><span>/</span><span>{article.title}</span></nav>
        <header className="article-header">
          <p className="eyebrow">{article.category} • {article.readTime}</p>
          <h1>{article.title}</h1>
          <p className="lede">{article.description}</p>
          <div className="article-byline">By {article.author} • Published {new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
        </header>
        <Image className="article-hero-image" src={article.hero} alt="Pet wellness article visual" width={1200} height={700} priority sizes="(max-width: 940px) 100vw, 940px" />
        <div className="article-content section-card">
          <p className="medical-disclaimer">Educational content only. Contact your veterinarian for diagnosis, treatment, medication, diet changes for disease, or emergencies.</p>
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
