'use client';

import { cn } from '@/lib/utils';
import { CATEGORIES } from '@/lib/constants';

interface CategoryFilterProps {
  activeCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

export function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onCategoryChange(null)}
        className={cn(
          'px-4 py-2 rounded-full text-sm font-medium transition-colors',
          activeCategory === null
            ? 'bg-primary text-white'
            : 'bg-muted text-foreground hover:bg-primary/10'
        )}
      >
        Todos
      </button>
      {CATEGORIES.map((category) => (
        <button
          key={category.slug}
          onClick={() => onCategoryChange(category.slug)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-colors',
            activeCategory === category.slug
              ? 'bg-primary text-white'
              : 'bg-muted text-foreground hover:bg-primary/10'
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
