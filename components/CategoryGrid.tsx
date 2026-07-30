import Link from 'next/link';
import { categories } from '@/lib/catalog';

export function CategoryGrid({ limit }: { limit?: number }) {
  const visibleCategories = limit ? categories.slice(0, limit) : categories;

  return (
    <div className="category-grid">
      {visibleCategories.map((category) => (
        <Link key={category.slug} className={`category-card tone-${category.color}`} href={`/collections/${category.slug}`}>
          <span className="category-icon" aria-hidden="true">{category.icon}</span>
          <span className="category-audience">{category.audience}</span>
          <h3>{category.name}</h3>
          <p>{category.description}</p>
        </Link>
      ))}
    </div>
  );
}
