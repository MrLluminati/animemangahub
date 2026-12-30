import Link from "next/link";
import { notFound } from "next/navigation";

import { LegalAvailabilityLinks } from "@/components/catalog/LegalAvailabilityLinks";
import { RelatedTitles } from "@/components/catalog/RelatedTitles";
import { DetailHero } from "@/components/ui/DetailHero";
import { getMangaById, getMangaRelations } from "@/lib/api";

export const metadata = { title: 'Manga details | AniManga Wire', robots: { index: false, follow: true } };

type MangaDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MangaDetailPage({ params }: MangaDetailPageProps) {
  const { id } = await params;
  const [manga, relations] = await Promise.all([
    getMangaById(id),
    getMangaRelations(id)
  ]);

  if (!manga) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <Link href="/manga" className="text-sm font-semibold text-[var(--ap-primary-active)] hover:underline">
        Back to manga
      </Link>

      <DetailHero item={manga} />

      <LegalAvailabilityLinks item={manga} />

      <RelatedTitles groups={relations} />
    </div>
  );
}
