import { Metadata } from 'next';
import { getArticles } from '@/lib/api';
import { ArticleCard } from '@/components/blog';
import { Newsletter } from '@/components/sections';
import { Breadcrumb } from '@/components/seo';
import { SkeletonCard } from '@/components/ui';
import { generateMetadata as genMeta } from '@/lib/seo';

export const metadata: Metadata = genMeta(
  'Artigos',
  'Confira nossos artigos sobre finanças pessoais, investimentos, economia e planejamento financeiro.',
  '/artigos'
);

export default async function ArticlesPage() {
  const { articles } = await getArticles({ limit: 12 });

  return (
    <>
      <section className="py-12 bg-muted">
        <div className="max-w-container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Artigos' }]} />
          
          <div className="max-w-2xl">
            <h1 className="text-4xl font-heading font-bold text-foreground mb-4">
              Artigos
            </h1>
            <p className="text-lg text-muted-foreground">
              Conteúdo educativo sobre finanças pessoais, investimentos e economia.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-container mx-auto px-4">
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                Nenhum artigo encontrado no momento.
              </p>
              <p className="text-sm text-muted-foreground">
                Em breve teremos conteúdo disponível para você.
              </p>
            </div>
          )}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
