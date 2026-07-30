import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { formatPrice } from '@/lib/catalog';

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  return (
    <article className={`product-card ${compact ? 'product-card-compact' : ''}`}>
      <Link className="product-image-link" href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
        <Image src={product.image} alt={`${product.name} product lifestyle image`} fill sizes={compact ? '(max-width: 860px) 100vw, 25vw' : '(max-width: 860px) 100vw, 33vw'} />
        <span className="product-badge">{product.badges[0]}</span>
      </Link>
      <div className="product-card-body">
        <div className="product-rating" aria-label={`${product.rating} out of 5 stars from ${product.reviews} reviews`}>
          <span aria-hidden="true">★★★★★</span>
          <strong>{product.rating}</strong>
          <small>({product.reviews.toLocaleString()})</small>
        </div>
        <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
        <p>{product.subtitle}</p>
        <div className="product-meta-row">
          <div>
            <strong>{formatPrice(product.price)}</strong>
            {product.compareAt ? <del>{formatPrice(product.compareAt)}</del> : null}
          </div>
          {product.subscriptionPrice ? <small>Autoship {formatPrice(product.subscriptionPrice)}</small> : <small>One-time purchase</small>}
        </div>
        <div className="product-actions">
          <Link className="button button-primary button-small" href={`/products/${product.slug}`}>View</Link>
          <button className="button button-secondary button-small" type="button">Add</button>
        </div>
      </div>
    </article>
  );
}
