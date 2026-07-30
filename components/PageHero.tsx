import Image from 'next/image';
import Link from 'next/link';

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  image?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export function PageHero({ eyebrow, title, description, image, primaryCta, secondaryCta }: PageHeroProps) {
  return (
    <section className="page-hero section-shell">
      <div className="hero-copy narrow-copy">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        <p className="lede">{description}</p>
        {(primaryCta || secondaryCta) ? (
          <div className="button-row">
            {primaryCta ? <Link className="button button-primary" href={primaryCta.href}>{primaryCta.label}</Link> : null}
            {secondaryCta ? <Link className="button button-secondary" href={secondaryCta.href}>{secondaryCta.label}</Link> : null}
          </div>
        ) : null}
      </div>
      {image ? (
        <div className="hero-media page-hero-media">
          <Image src={image} alt="A healthy pet enjoying a calm Mossbark lifestyle" fill sizes="(max-width: 860px) 100vw, 42vw" />
        </div>
      ) : null}
    </section>
  );
}
