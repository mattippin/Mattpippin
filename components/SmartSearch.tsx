'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { categories, products } from '@/lib/catalog';

export function SmartSearch() {
  const [query, setQuery] = useState('');

  const suggestions = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];

    const productMatches = products
      .filter((product) => `${product.name} ${product.subtitle} ${product.badges.join(' ')}`.toLowerCase().includes(normalized))
      .slice(0, 4)
      .map((product) => ({ type: 'Product', label: product.name, description: product.subtitle, href: `/products/${product.slug}` }));

    const categoryMatches = categories
      .filter((category) => `${category.name} ${category.description}`.toLowerCase().includes(normalized))
      .slice(0, 3)
      .map((category) => ({ type: 'Collection', label: category.name, description: category.description, href: `/collections/${category.slug}` }));

    return [...productMatches, ...categoryMatches].slice(0, 6);
  }, [query]);

  return (
    <div className="smart-search" id="smart-search">
      <label htmlFor="site-smart-search">Smart search</label>
      <div className="search-input-shell">
        <span aria-hidden="true">⌕</span>
        <input
          id="site-smart-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try joint support, salmon, wipes, puppy bundle..."
          autoComplete="off"
          aria-controls="smart-search-results"
        />
      </div>
      <div id="smart-search-results" className="search-results" aria-live="polite">
        {suggestions.length > 0 ? suggestions.map((suggestion) => (
          <Link key={`${suggestion.type}-${suggestion.href}`} href={suggestion.href}>
            <span>{suggestion.type}</span>
            <strong>{suggestion.label}</strong>
            <small>{suggestion.description}</small>
          </Link>
        )) : query ? (
          <div className="empty-state">No exact match. Ask the AI concierge or browse all collections.</div>
        ) : (
          <div className="search-hints">
            <span>Popular: dental sticks</span>
            <span>senior joint support</span>
            <span>cat hydration</span>
          </div>
        )}
      </div>
    </div>
  );
}
