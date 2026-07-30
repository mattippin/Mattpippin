import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { products } from '@/lib/catalog';
import { ProductCard } from './ProductCard';
import { ProductPurchasePanel } from './ProductPurchasePanel';
import { SchemaScript } from './SchemaScript';
import { SITE } from '@/lib/constants';

export function ProductDetail({ product }: { product: Product }) {
  const recommended = products.filter((item) => item.slug !== product.slug).slice(0, 4);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.subtitle,
    image: product.gallery,
    sku: product.sku,
    brand: { '@type': 'Brand', name: SITE.name },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviews
    },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: product.inventory > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `${SITE.domain}/products/${product.slug}`
    }
  };

  return (
    <>
      <SchemaScript id="product-jsonld" data={productSchema} />
      <section className="product-detail section-shell">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/shop">Shop</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-detail-grid">
          <div className="product-gallery" aria-label="Product image gallery">
            <div className="main-product-image zoom-frame">
              <Image src={product.image} alt={`${product.name} main product image`} fill priority sizes="(max-width: 860px) 100vw, 54vw" />
            </div>
            <div className="thumbnail-row">
              {product.gallery.map((image, index) => (
                <button key={image} type="button" aria-label={`View image ${index + 1}`}>
                  <Image src={image} alt="" fill sizes="120px" />
                </button>
              ))}
              <button type="button" className="video-thumb" aria-label="Play product video">▶ 360°</button>
            </div>
          </div>

          <div className="product-summary">
            <p className="eyebrow">{product.badges.join(' • ')}</p>
            <h1>{product.name}</h1>
            <p className="lede">{product.subtitle}</p>
            <div className="product-rating large" aria-label={`${product.rating} stars based on ${product.reviews} reviews`}>
              <span aria-hidden="true">★★★★★</span>
              <strong>{product.rating}</strong>
              <small>{product.reviews.toLocaleString()} reviews + Q&A</small>
            </div>
            <ul className="benefit-list">
              {product.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
            </ul>
            <ProductPurchasePanel product={product} />
          </div>
        </div>
      </section>

      <section className="product-info section-shell">
        <div className="info-tabs section-card">
          <div>
            <p className="eyebrow">Ingredients</p>
            <h2>Transparent sourcing, no mystery blends.</h2>
            <ul className="pill-list">
              {product.ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Nutritional analysis</p>
            <h2>Guaranteed analysis</h2>
            <div className="nutrition-table">
              {product.nutrition.map((row) => (
                <div key={row.label}>
                  <span>{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">Vet Notes</p>
            <h2>Reviewed for responsible use.</h2>
            <p>{product.vetNote}</p>
            <p className="medical-disclaimer">This product information is educational and is not a substitute for veterinary diagnosis or treatment.</p>
          </div>
        </div>

        <div className="feature-grid three-col">
          <article className="section-card">
            <p className="eyebrow">Feeding Guide</p>
            <h3>Personalized by weight and goal.</h3>
            <p>Start with the package guide, transition over 7 days for food products, and let Autoship adjust cadence based on actual usage.</p>
          </article>
          <article className="section-card sourcing-map">
            <p className="eyebrow">Sourcing Map</p>
            <h3>Ingredient origins at a glance.</h3>
            <div className="map-visual" aria-label="Ingredient sourcing map visualization">
              <span>Alaska salmon</span>
              <span>Pacific kelp</span>
              <span>US organic farms</span>
            </div>
          </article>
          <article className="section-card">
            <p className="eyebrow">Certifications</p>
            <h3>Verified where it matters.</h3>
            <ul className="check-list">
              <li>Third-party contaminant testing</li>
              <li>Supplier code of conduct</li>
              <li>Cruelty-free standards</li>
            </ul>
          </article>
        </div>

        <div className="review-section section-card">
          <div className="split-heading">
            <div>
              <p className="eyebrow">Reviews</p>
              <h2>Real routines from real customers.</h2>
            </div>
            <button className="button button-secondary" type="button">Write a review</button>
          </div>
          <div className="customer-photo-row" aria-label="Photos from customers">
            {product.gallery.map((image, index) => (
              <div key={`customer-photo-${image}`}>
                <Image src={image} alt={`Customer photo ${index + 1} featuring ${product.name}`} fill sizes="(max-width: 860px) 33vw, 180px" />
              </div>
            ))}
          </div>
          <div className="review-grid">
            {[
              ['Maya R.', 'Our senior lab gets up easier after consistent use. I appreciate the clear dosing notes.'],
              ['Chris T.', 'The ingredient list feels honest. Autoship arrived before we ran out.'],
              ['Amelia S.', 'Customer care helped me compare options without pressuring me.']
            ].map(([name, body]) => (
              <article key={name}>
                <span aria-hidden="true">★★★★★</span>
                <h3>{name}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="faq-accordion section-card">
          <p className="eyebrow">Product FAQs</p>
          <details open>
            <summary>Can I use this with medication?</summary>
            <p>Ask your veterinarian before combining supplements with prescriptions or chronic medical conditions.</p>
          </details>
          <details>
            <summary>How fast will I see results?</summary>
            <p>Food transitions can take 7–10 days. Joint and coat support are often assessed over 30 days of consistent use.</p>
          </details>
          <details>
            <summary>Where can I ask ingredient questions?</summary>
            <p>Use live chat, product Q&A, or email care@mossbark.com. Safety and medical concerns are escalated.</p>
          </details>
        </div>

        <section aria-labelledby="recommended-heading">
          <div className="section-heading">
            <p className="eyebrow">Recommended products</p>
            <h2 id="recommended-heading">Complete the routine.</h2>
          </div>
          <div className="product-grid four-col">
            {recommended.map((item) => <ProductCard key={item.slug} product={item} compact />)}
          </div>
        </section>

        <section className="recently-viewed section-card" aria-labelledby="recent-product-heading">
          <p className="eyebrow">Recently viewed</p>
          <h2 id="recent-product-heading">Pick up where you left off.</h2>
          <div className="mini-product-row">
            {recommended.slice(0, 4).map((item) => (
              <Link key={item.slug} href={`/products/${item.slug}`}>
                <Image src={item.image} alt="" width={240} height={180} sizes="(max-width: 860px) 50vw, 180px" />
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </>
  );
}
