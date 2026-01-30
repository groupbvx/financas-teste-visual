import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Clock, Calendar, User } from 'lucide-react';
import { getArticleBySlug, getArticles } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import { Breadcrumb, Schema } from '@/components/seo';
import { ShareButtons } from '@/components/blog';
import { Badge } from '@/components/ui';
import { Newsletter } from '@/components/sections';
import { generateArticleSchema, generateMetadata as genMeta } from '@/lib/seo';

interface ArticlePageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug);
  
  if (!article) {
    return genMeta('Artigo não encontrado', 'Este artigo não está disponível.', `/artigo/${params.slug}`);
  }

  return genMeta(
    article.title,
    article.excerpt,
    `/artigo/${article.slug}`,
    article.featuredImage
  );
}

export async function generateStaticParams() {
  const { articles } = await getArticles({ limit: 100 });
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const schema = generateArticleSchema({
    title: article.title,
    description: article.excerpt,
    slug: article.slug,
    publishedAt: article.publishedAt,
    author: article.author,
    image: article.featuredImage,
  });

  return (
    <>
      <Schema data={schema} />
      
      <article className="py-12">
        <div className="max-w-container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Breadcrumb 
              items={[
                { label: 'Artigos', href: '/artigos' },
                { label: article.title }
              ]} 
            />

            {/* Header */}
            <header className="mb-8">
              <Badge variant="primary" className="mb-4">{article.category}</Badge>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
                {article.title}
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                {article.excerpt}
              </p>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(article.publishedAt)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{article.readingTime} min de leitura</span>
                </div>
              </div>

              <ShareButtons title={article.title} slug={article.slug} />
            </header>

            {/* Featured Image */}
            {article.featuredImage && (
              <div className="mb-8 rounded-card overflow-hidden">
                <img
                  src={article.featuredImage}
                  alt={article.title}
                  className="w-full h-auto"
                />
              </div>
            )}

            {/* Content */}
            <div 
              className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-foreground prose-p:text-foreground/80 prose-a:text-primary prose-strong:text-foreground"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-8 pt-8 border-t border-muted">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Share */}
            <div className="mt-8 pt-8 border-t border-muted">
              <ShareButtons title={article.title} slug={article.slug} />
            </div>
          </div>
        </div>
      </article>

      <Newsletter />
    </>
  );
}
