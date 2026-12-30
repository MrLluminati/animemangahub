import Link from "next/link";
import { getPublishedArticles } from "@/lib/editorial";

import { SurfaceLogo } from "@/components/brand/SurfaceLogo";
import { SearchBox } from "@/components/search/SearchBox";
import { SurfaceCard } from "@/components/theme/SurfaceCard";
import { ThemeBadge } from "@/components/theme/ThemeBadge";
import { ThemeButton } from "@/components/theme/ThemeButton";
import { TitleCard } from "@/components/ui/TitleCard";
import { brand } from "@/config/brand";
import { getTopManga, getTrendingAnime } from "@/lib/api";

export const metadata = {
  alternates: { canonical: '/' },
  openGraph: { url: brand.websiteUrl, title: 'AniManga Wire — Anime News, Manga Updates & Release Dates', description: brand.description, siteName: brand.brandName, type: 'website' as const, images: [brand.banner.youtubePreview] }
};

export default async function HomePage() {
  const articles = getPublishedArticles().slice(0, 6);
  const [anime, manga] = await Promise.all([
    getTrendingAnime().catch(() => []),
    getTopManga().catch(() => [])
  ]);

  return (
    <div className="space-y-12">
      <SurfaceCard elevated className="p-5 sm:p-8 md:p-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr),320px] lg:items-center">
          <div className="min-w-0 space-y-6">
            <ThemeBadge>{brand.brandName}</ThemeBadge>
            <h1 className="anipulse-heading max-w-4xl text-4xl md:text-6xl">
              The discovery hub for anime and manga fans.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[var(--ap-text-muted)]">
              {brand.tagline} Search titles, explore trending anime and manga, and find official watch/read sources with reviews and personal lists coming next.
            </p>
            <div>
              <SearchBox />
            </div>
            <div className="flex flex-wrap gap-4">
              <ThemeButton as={Link} href="/anime">
                Explore Anime
              </ThemeButton>
              <ThemeButton as={Link} href="/manga" variant="secondary">
                Explore Manga
              </ThemeButton>
            </div>
          </div>

          <div className="hidden lg:block">
            <SurfaceLogo
              family="full"
              alt={brand.brandName}
              width={1916}
              height={821}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </SurfaceCard>

      {articles.length > 0 && <section>
        <h2 className="anipulse-heading mb-5 text-2xl">Latest articles</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{articles.map(article => <SurfaceCard key={article.slug} className="p-5"><p className="text-sm">{article.category}</p><h3 className="text-xl font-semibold"><Link href={"/articles/" + article.slug}>{article.title}</Link></h3><p className="mt-2">{article.summary}</p></SurfaceCard>)}</div>
        <Link href="/articles" className="mt-4 inline-block underline">All articles</Link>
      </section>}
      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="anipulse-heading text-2xl">Trending anime</h2>
            <p className="text-sm text-[var(--ap-text-muted)]">Live public data from Jikan/MyAnimeList.</p>
          </div>
          <Link href="/anime" className="text-sm font-semibold text-[var(--ap-primary-active)] hover:underline">View all</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {anime.slice(0, 8).map((item, index) => <TitleCard key={`anime-${item.malId}`} item={item} priority={index === 0} />)}
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="anipulse-heading text-2xl">Top manga</h2>
            <p className="text-sm text-[var(--ap-text-muted)]">A first catalog layer before local database caching.</p>
          </div>
          <Link href="/manga" className="text-sm font-semibold text-[var(--ap-primary-active)] hover:underline">View all</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {manga.slice(0, 8).map((item) => <TitleCard key={`manga-${item.malId}`} item={item} />)}
        </div>
      </section>
    </div>
  );
}
