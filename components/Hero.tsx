import Image from 'next/image';
import Link from 'next/link';
import { TrustBar } from './TrustBar';

export function Hero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="hero-background" aria-hidden="true" />
      <div className="section-shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Organic nutrition. Operational intelligence.</p>
          <h1 id="home-hero-title">Pure Nutrition.<br />Pure Love.<br />Pure Pet Supplies.</h1>
          <p className="lede">Organic products your pets deserve — selected with veterinary input, transparent sourcing, and a calmer buying experience.</p>
          <div className="button-row" aria-label="Shop by pet type">
            <Link className="button button-primary" href="/collections/dog-food">Shop Dogs</Link>
            <Link className="button button-secondary" href="/collections/cat-food">Shop Cats</Link>
            <Link className="button button-ghost" href="/shop">Shop All</Link>
          </div>
          <div className="hero-proof" aria-label="Customer proof">
            <strong>4.9/5 average rating</strong>
            <span>42,000+ healthy routines built</span>
            <span>30-day happiness guarantee</span>
          </div>
        </div>
        <div className="hero-media hero-photo-card">
          <Image
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1400&q=84"
            alt="A happy healthy dog and cat in a warm natural home"
            fill
            priority
            sizes="(max-width: 860px) 100vw, 48vw"
          />
          <div className="floating-card floating-card-top">
            <span aria-hidden="true">🌿</span>
            <strong>Ingredient traceability</strong>
            <small>Supplier scorecards + batch notes</small>
          </div>
          <div className="floating-card floating-card-bottom">
            <span aria-hidden="true">🩺</span>
            <strong>Vet-reviewed guidance</strong>
            <small>Education first. Sell second.</small>
          </div>
        </div>
      </div>
      <TrustBar />
    </section>
  );
}
