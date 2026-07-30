'use client';

import { useMemo, useState } from 'react';
import { products } from '@/lib/catalog';
import { ProductCard } from './ProductCard';

type FinderState = {
  pet: 'Dog' | 'Cat' | 'Both';
  stage: 'Puppy/Kitten' | 'Adult' | 'Senior';
  goal: 'Digestion' | 'Skin & coat' | 'Mobility' | 'Dental' | 'Eco cleanup';
};

export function AIProductFinder() {
  const [state, setState] = useState<FinderState>({ pet: 'Dog', stage: 'Adult', goal: 'Skin & coat' });

  const recommendations = useMemo(() => {
    return products
      .map((product) => {
        let score = 0;
        if (state.pet === 'Both' || product.petTypes.includes(state.pet)) score += 3;
        if (state.stage === 'Senior' && product.categorySlugs.includes('senior-pets')) score += 4;
        if (state.stage === 'Puppy/Kitten' && (product.categorySlugs.includes('puppies') || product.categorySlugs.includes('kittens'))) score += 4;
        if (state.goal === 'Skin & coat' && product.slug.includes('omega')) score += 5;
        if (state.goal === 'Mobility' && product.slug.includes('joint')) score += 5;
        if (state.goal === 'Dental' && product.categorySlugs.includes('dental')) score += 5;
        if (state.goal === 'Eco cleanup' && product.categorySlugs.includes('eco-friendly')) score += 5;
        if (state.goal === 'Digestion' && product.ingredients.some((ingredient) => /pumpkin|prebiotic|chicory/i.test(ingredient))) score += 4;
        return { product, score };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((entry) => entry.product);
  }, [state]);

  return (
    <section className="ai-finder section-card" aria-labelledby="ai-finder-title">
      <div className="section-heading split-heading">
        <div>
          <p className="eyebrow">AI Product Finder</p>
          <h2 id="ai-finder-title">A calmer way to choose.</h2>
          <p>Answer three questions and Mossbark recommends a transparent starting point. Always confirm medical concerns with your veterinarian.</p>
        </div>
        <span className="ai-pill">Human-safe guardrails active</span>
      </div>
      <div className="finder-controls" role="group" aria-label="Product finder questions">
        <label>
          Pet
          <select value={state.pet} onChange={(event) => setState((value) => ({ ...value, pet: event.target.value as FinderState['pet'] }))}>
            <option>Dog</option>
            <option>Cat</option>
            <option>Both</option>
          </select>
        </label>
        <label>
          Life stage
          <select value={state.stage} onChange={(event) => setState((value) => ({ ...value, stage: event.target.value as FinderState['stage'] }))}>
            <option>Puppy/Kitten</option>
            <option>Adult</option>
            <option>Senior</option>
          </select>
        </label>
        <label>
          Primary goal
          <select value={state.goal} onChange={(event) => setState((value) => ({ ...value, goal: event.target.value as FinderState['goal'] }))}>
            <option>Digestion</option>
            <option>Skin & coat</option>
            <option>Mobility</option>
            <option>Dental</option>
            <option>Eco cleanup</option>
          </select>
        </label>
      </div>
      <div className="product-grid three-col">
        {recommendations.map((product) => <ProductCard key={product.slug} product={product} compact />)}
      </div>
    </section>
  );
}
