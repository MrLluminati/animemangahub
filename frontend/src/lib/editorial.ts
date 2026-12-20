// Imported only by server-rendered editorial routes.

export type Article = {
  slug: string;
  title: string;
  summary: string;
  category: 'news' | 'guides' | 'reviews' | 'culture';
  author: string;
  publishedAt: string;
  updatedAt?: string;
  status: 'draft' | 'published';
  spoiler: boolean;
  image?: { src: string; alt: string; rights: string };
  sources: { label: string; url: string }[];
  sections: { heading?: string; paragraphs: string[] }[];
};

// Only reviewed original articles belong in this registry.
const articles: Article[] = [];

export function getPublishedArticles(): Article[] {
  return articles.filter(a => a.status === 'published')
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getArticle(slug: string): Article | undefined {
  return getPublishedArticles().find(a => a.slug === slug);
}
