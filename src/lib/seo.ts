import { Metadata } from 'next';
import { SITE_CONFIG } from './constants';

export function generateMetadata(
  title: string,
  description: string,
  path: string = '/',
  image?: string
): Metadata {
  const url = `https://${SITE_CONFIG.domain}${path}`;
  const fullTitle = SITE_CONFIG.titlePattern.replace('{title}', title);
  
  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_CONFIG.siteName,
      locale: SITE_CONFIG.locale,
      type: 'website',
      images: image ? [{ url: image, width: 1200, height: 630 }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: image ? [image] : undefined,
    },
    alternates: {
      canonical: url,
    },
  };
}

export function generateArticleSchema(article: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  author: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.siteName,
      url: `https://${SITE_CONFIG.domain}`,
    },
    datePublished: article.publishedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://${SITE_CONFIG.domain}/artigo/${article.slug}`,
    },
    image: article.image,
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.siteName,
    url: `https://${SITE_CONFIG.domain}`,
    description: 'Seu portal de finanças pessoais com dicas, artigos e ferramentas para organizar sua vida financeira.',
    sameAs: [],
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `https://${SITE_CONFIG.domain}${item.url}`,
    })),
  };
}
