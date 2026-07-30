'use client';

import { useState } from 'react';
import type { Product } from '@/lib/catalog';
import { formatPrice } from '@/lib/catalog';

export function ProductPurchasePanel({ product }: { product: Product }) {
  const [subscription, setSubscription] = useState(Boolean(product.subscriptionPrice));
  const [quantity, setQuantity] = useState(1);
  const activePrice = subscription && product.subscriptionPrice ? product.subscriptionPrice : product.price;

  return (
    <aside className="purchase-panel section-card" aria-label="Purchase options">
      <div className="product-price-line">
        <strong>{formatPrice(activePrice)}</strong>
        {product.compareAt ? <del>{formatPrice(product.compareAt)}</del> : null}
      </div>
      {product.subscriptionPrice ? (
        <div className="purchase-options" role="radiogroup" aria-label="Purchase frequency">
          <label className={subscription ? 'selected' : ''}>
            <input type="radio" name="purchase" checked={subscription} onChange={() => setSubscription(true)} />
            <span>
              <strong>Autoship & save 15%</strong>
              <small>Pause, skip, or cancel anytime. AI reorder reminders included.</small>
            </span>
          </label>
          <label className={!subscription ? 'selected' : ''}>
            <input type="radio" name="purchase" checked={!subscription} onChange={() => setSubscription(false)} />
            <span>
              <strong>One-time purchase</strong>
              <small>No commitment. Still backed by the Mossbark guarantee.</small>
            </span>
          </label>
        </div>
      ) : null}
      <label>
        Quantity
        <select value={quantity} onChange={(event) => setQuantity(Number(event.target.value))}>
          {[1, 2, 3, 4, 5, 6].map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
      </label>
      <button className="button button-primary full-width" type="button">Add {quantity} to cart</button>
      <button className="button button-secondary full-width" type="button">Buy with Shop Pay</button>
      <ul className="purchase-promises">
        <li>Free shipping over $49</li>
        <li>30-day money back guarantee</li>
        <li>Secure checkout: Shop Pay, Apple Pay, PayPal, BNPL</li>
      </ul>
      <div className="sticky-add-to-cart" role="region" aria-label="Sticky add to cart">
        <span>{product.name}</span>
        <button className="button button-primary button-small" type="button">Add — {formatPrice(activePrice)}</button>
      </div>
    </aside>
  );
}
