'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { categories, products } from '@/lib/catalog';
import { ProductCard } from './ProductCard';
import { SmartSearch } from './SmartSearch';

type SortKey = 'featured' | 'rating' | 'price-low' | 'price-high';

export function ShopExperience() {
  const [pet, setPet] = useState<'All' | 'Dog' | 'Cat'>('All');
  const [category, setCategory] = useState('all');
  const [subscriptionOnly, setSubscriptionOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>('featured');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
    const list = products.filter((product) => {
      const petMatch = pet === 'All' || product.petTypes.includes(pet);
      const categoryMatch = category === 'all' || product.categorySlugs.includes(category);
      const subscriptionMatch = !subscriptionOnly || Boolean(product.subscriptionPrice);
      return petMatch && categoryMatch && subscriptionMatch;
    });

    return [...list].sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      return b.reviews - a.reviews;
    });
  }, [pet, category, subscriptionOnly, sort]);

  function toggleList(slug: string, list: string[], setter: (value: string[]) => void, max = 999) {
    if (list.includes(slug)) {
      setter(list.filter((item) => item !== slug));
      return;
    }
    setter([...list, slug].slice(-max));
  }

  const comparedProducts = products.filter((product) => compare.includes(product.slug));

  return (
    <div className="shop-layout">
      <aside className="filter-panel section-card" aria-label="Advanced product filters">
        <p className="eyebrow">Advanced filters</p>
        <h2>Find the right routine.</h2>
        <label>
          Pet type
          <select value={pet} onChange={(event) => setPet(event.target.value as 'All' | 'Dog' | 'Cat')}>
            <option>All</option>
            <option>Dog</option>
            <option>Cat</option>
          </select>
        </label>
        <label>
          Collection
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">All collections</option>
            {categories.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
          </select>
        </label>
        <label>
          Sort
          <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
            <option value="featured">Featured</option>
            <option value="rating">Highest rated</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
        </label>
        <label className="checkbox-row">
          <input type="checkbox" checked={subscriptionOnly} onChange={(event) => setSubscriptionOnly(event.target.checked)} />
          Autoship eligible only
        </label>
        <div className="filter-note">
          <strong>{filteredProducts.length}</strong> matches. Smart personalization can use pet profile, allergies, order history, and consented behavior signals.
        </div>
      </aside>

      <section className="shop-results" aria-label="Product results">
        <SmartSearch />
        <div className="result-toolbar">
          <div>
            <p className="eyebrow">Shop Mossbark</p>
            <h1>Premium pet supplies with proof.</h1>
          </div>
          <div className="toolbar-badges" aria-label="Shop features">
            <span>AI recommendations</span>
            <span>Frequently bought together</span>
            <span>Reviews + Q&A</span>
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div key={product.slug} className="shop-product-wrapper">
              <ProductCard product={product} />
              <div className="quick-tools" aria-label={`Quick actions for ${product.name}`}>
                <button type="button" onClick={() => toggleList(product.slug, wishlist, setWishlist)}>
                  {wishlist.includes(product.slug) ? 'Saved' : 'Wishlist'}
                </button>
                <button type="button" onClick={() => toggleList(product.slug, compare, setCompare, 3)}>
                  {compare.includes(product.slug) ? 'Comparing' : 'Compare'}
                </button>
                <button type="button">Reorder</button>
              </div>
            </div>
          ))}
        </div>

        <section className="section-card bundle-card" aria-labelledby="bundle-heading">
          <div>
            <p className="eyebrow">Frequently bought together</p>
            <h2 id="bundle-heading">Senior comfort bundle</h2>
            <p>Joint Thrive Senior Chews + Calm Coat Omega Oil + Clean Paw Wipes. Save 12% and simplify refills with Autoship.</p>
          </div>
          <button type="button" className="button button-primary">Add bundle</button>
        </section>

        <section className="compare-panel section-card" aria-label="Compare products">
          <div className="split-heading">
            <div>
              <p className="eyebrow">Compare products</p>
              <h2>Transparent decisions, not guesswork.</h2>
            </div>
            <button type="button" className="button button-secondary button-small" onClick={() => setCompare([])}>Clear</button>
          </div>
          {comparedProducts.length ? (
            <div className="compare-grid">
              {comparedProducts.map((product) => (
                <div key={product.slug}>
                  <strong>{product.name}</strong>
                  <span>{product.rating} stars</span>
                  <span>{product.badges.join(' • ')}</span>
                  <span>{product.benefits[0]}</span>
                </div>
              ))}
            </div>
          ) : (
            <p>Select up to three products to compare ingredients, benefits, certifications, and subscription value.</p>
          )}
        </section>

        <section className="recently-viewed section-card" aria-label="Recently viewed products">
          <p className="eyebrow">Recently viewed</p>
          <div className="mini-product-row">
            {products.slice(0, 4).map((product) => (
              <a key={product.slug} href={`/products/${product.slug}`}>
                <Image src={product.image} alt="" width={240} height={180} sizes="(max-width: 860px) 50vw, 180px" />
                <span>{product.name}</span>
              </a>
            ))}
          </div>
        </section>
      </section>
    </div>
  );
}
