import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublishedArticles } from '@/lib/editorial';
const categories = ['news','guides','reviews','culture'];
type Props = { params: { category: string } };
export const dynamicParams = false;
export function generateStaticParams() { return categories.map(category => ({category})); }
export function generateMetadata({params}: Props) {
 const category = params.category;
 return {title: category + ' | AniManga Wire', alternates: {canonical: '/articles/category/' + category}, robots: {index: getPublishedArticles().some(a => a.category === category), follow: true}};
}
export default function CategoryPage({params}: Props) {
 if (!categories.includes(params.category)) notFound();
 const articles = getPublishedArticles().filter(a => a.category === params.category);
 return <div className="mx-auto max-w-5xl space-y-6"><Link href="/articles">All articles</Link><h1 className="text-3xl font-bold capitalize">{params.category}</h1>{articles.length === 0 && <p>Coverage coming soon.</p>}{articles.map(a => <article key={a.slug}><h2 className="text-xl font-semibold"><Link href={'/articles/' + a.slug}>{a.title}</Link></h2><p>{a.summary}</p></article>)}</div>;
}
