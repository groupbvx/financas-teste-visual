import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui';
import { Badge } from '@/components/ui';
import { formatDate } from '@/lib/utils';

interface ArticleCardProps {
  article: {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    publishedAt: string;
    readingTime: number;
    featuredImage?: string;
  };
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Card hover className="group">
      {/* Image */}
      <div className="relative h-48 bg-muted overflow-hidden">
        {article.featuredImage ? (
          <img
            src={article.featuredImage}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
            <span className="text-4xl">📊</span>
          </div>
        )}
        <div className="absolute top-4 left-4">
          <Badge variant="primary">{article.category}</Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-heading font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          <Link href={`/artigo/${article.slug}`}>
            {article.title}
          </Link>
        </h3>

        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{formatDate(article.publishedAt)}</span>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{article.readingTime} min</span>
          </div>
        </div>

        <Link 
          href={`/artigo/${article.slug}`}
          className="inline-flex items-center gap-1 text-primary font-medium mt-4 group-hover:gap-2 transition-all"
        >
          Ler mais
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </Card>
  );
}
