import { brand } from '@/config/brand';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getArticle, getPublishedArticles } from '../../../lib/editorial';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return getPublishedArticles().map(a => ({ slug: a.slug }));
}
export async function generateMetadata({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) return { robots: { index: false, follow: false } };
  return { title: article.title + ' | AniManga Wire', description: article.summary, alternates: { canonical: "/articles/" + article.slug }, openGraph: { type: "article", url: "/articles/" + article.slug, title: article.title, description: article.summary, publishedTime: article.publishedAt, modifiedTime: article.updatedAt, authors: [article.author], ...(article.image ? { images: [article.image.src] } : {}) }, twitter: { card: "summary_large_image", title: article.title, description: article.summary, images: [article.image?.src || brand.banner.youtubePreview] } };
}
export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  return <div className="mx-auto max-w-3xl px-4 py-10">
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({'@context':'https://schema.org','@type':article.category === 'news' ? 'NewsArticle' : 'Article',headline:article.title,description:article.summary,datePublished:article.publishedAt,dateModified:article.updatedAt || article.publishedAt,author:{'@type':'Organization',name:article.author},publisher:{'@type':'Organization',name:brand.brandName},mainEntityOfPage:new URL('/articles/'+article.slug,brand.websiteUrl).href,...(article.image ? {image:new URL(article.image.src,brand.websiteUrl).href}: {})}).replace(/</g,'\\u003c')}} />
      <header>
        <p>{article.category}</p>
        <h1 className="text-3xl font-bold">{article.title}</h1>
        <p className="mt-3">{article.summary}</p>
        <p className="mt-3 text-sm">By {article.author} · <time dateTime={article.publishedAt}>{article.publishedAt}</time></p>
        {article.updatedAt && <p className="text-sm">Updated <time dateTime={article.updatedAt}>{article.updatedAt}</time></p>}
        {article.spoiler && <p className="mt-4 font-semibold">Spoiler warning</p>}
      </header>
      {article.image && <figure className="mt-6"><Image src={article.image.src} alt={article.image.alt} width={1200} height={675} className="h-auto w-full object-contain" /><figcaption className="text-sm">{article.image.rights}</figcaption></figure>}
      {article.sections.map((section, i) => <section key={i} className="mt-6">
        {section.heading && <h2 className="text-xl font-semibold">{section.heading}</h2>}
        {section.paragraphs.map((paragraph, j) => <p key={j} className="mt-3 leading-relaxed">{paragraph}</p>)}
      </section>)}
      {article.sources.length > 0 && <section className="mt-8"><h2 className="text-xl font-semibold">Sources</h2><ul>{article.sources.filter(s => /^https:\/\//i.test(s.url)).map((source, i) => <li key={i}><a className="underline" href={source.url} rel="noopener noreferrer">{source.label}</a></li>)}</ul></section>}
    </article>
  </div>;
}
