import Link from 'next/link';
import { getPublishedArticles } from '../../lib/editorial';

export const metadata = { title: 'Articles | AniManga Wire', alternates: { canonical: '/articles' }, description: 'Anime and manga news, guides and editorial coverage.', robots: { index: getPublishedArticles().length > 0, follow: true } };

export default function ArticlesPage() {
  const articles = getPublishedArticles();
  return <div className="mx-auto max-w-5xl px-4 py-10">
    <h1 className="text-3xl font-bold">Articles</h1>
    <nav aria-label="Article categories" className="mt-4 flex flex-wrap gap-4">{["news","guides","reviews","culture"].map(category => <Link className="capitalize underline" key={category} href={"/articles/category/" + category}>{category}</Link>)}</nav>
    {articles.length === 0 ? <p className="mt-4">Editorial coverage is coming soon.</p> :
      <div className="mt-6 space-y-6">{articles.map(article =>
        <article key={article.slug}>
          <p className="text-sm">{article.category} · {article.publishedAt}</p>
          <h2 className="text-xl font-semibold"><Link href={'/articles/' + article.slug}>{article.title}</Link></h2>
          <p>{article.summary}</p>
        </article>
      )}</div>}
  </div>;
}
