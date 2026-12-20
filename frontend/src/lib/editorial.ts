import fs from 'node:fs';
import path from 'node:path';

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

// Restricted Markdown: JSON front matter, ## headings and plain paragraphs.
function loadArticles(): Article[] {
  const directory = path.join(process.cwd(), 'content', 'articles');
  return fs.readdirSync(directory).filter(name => name.endsWith('.md')).map(name => {
    const raw = fs.readFileSync(path.join(directory, name), 'utf8').replace(/\r\n/g, '\n');
    const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
    if (!match) throw new Error('Invalid article front matter: ' + name);
    const a = JSON.parse(match[1]) as Article;
    const nonempty = (v: unknown) => typeof v === 'string' && v.trim().length > 0;
    const date = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0,10) === v;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug) || name !== a.slug + '.md' ||
      !nonempty(a.title) || !nonempty(a.summary) || !nonempty(a.author) ||
      !['news','guides','reviews','culture'].includes(a.category) ||
      !['draft','published'].includes(a.status) || typeof a.spoiler !== 'boolean' ||
      !date(a.publishedAt) || (a.updatedAt !== undefined && (!date(a.updatedAt) || a.updatedAt < a.publishedAt)) ||
      !Array.isArray(a.sources) || !a.sources.every(s => s && nonempty(s.label) && typeof s.url === 'string' && /^https:\/\//i.test(s.url)) ||
      (a.image && (!/^\/images\/articles\/[a-zA-Z0-9._-]+$/.test(a.image.src) || !nonempty(a.image.alt) || !nonempty(a.image.rights))))
      throw new Error('Invalid article metadata: ' + name);
    const sections: Article['sections'] = [{ paragraphs: [] }];
    for (const block of match[2].trim().split(/\n\s*\n/)) {
      if (block.startsWith('## ') && !block.includes('\n')) sections.push({ heading: block.slice(3), paragraphs: [] });
      else if (block.trim()) sections[sections.length - 1].paragraphs.push(block.trim());
    }
    a.sections = sections.filter(s => s.paragraphs.length > 0);
    if (a.status === 'published' && !a.sections.length) throw new Error('Empty article: ' + name);
    return a;
  });
}

export function getPublishedArticles(): Article[] {
  return loadArticles().filter(a => a.status === 'published' && a.publishedAt <= new Date().toISOString().slice(0,10))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getArticle(slug: string): Article | undefined {
  return getPublishedArticles().find(a => a.slug === slug);
}
