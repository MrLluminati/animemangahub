import { brand } from '@/config/brand';
import { getPublishedArticles } from '@/lib/editorial';
const xml = (s: string) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
export const dynamic = 'force-static';
export function GET() {
 const items = getPublishedArticles().map(a => {
 const url = xml(new URL('/articles/' + a.slug, brand.websiteUrl).href);
 return '<item><title>'+xml(a.title)+'</title><link>'+url+'</link><guid>'+url+'</guid><description>'+xml(a.summary)+'</description><pubDate>'+new Date(a.publishedAt).toUTCString()+'</pubDate></item>';
 }).join('');
 return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>'+xml(brand.brandName)+'</title><link>'+xml(brand.websiteUrl)+'</link><description>'+xml(brand.description)+'</description>'+items+'</channel></rss>', {headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
}
