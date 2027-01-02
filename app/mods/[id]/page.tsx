import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ModDetail } from "@/components/mod-detail";
import { modImages } from "@/data/media";
import { mods } from "@/data/mods";
import { loadLiveMods } from "@/lib/github-mods";
import { ui } from "@/lib/messages";
import { getRequestLocale } from "@/lib/request-locale";

export const revalidate = 3600;

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const mod = mods.find((item) => item.id === id);
  if (!mod) return {};
  const { locale } = await getRequestLocale();
  const title = `${mod.name[locale]} | ${ui[locale].siteName}`;
  const description = mod.summary[locale];
  const image = modImages[id]?.[0]?.src;
  return {
    title,
    description,
    openGraph: { title, description, url: `/mods/${id}`, ...(image ? { images: [image] } : {}) },
  };
}

export default async function ModPage({ params }: Props) {
  const { id } = await params;
  if (!mods.some((mod) => mod.id === id)) notFound();
  return <ModDetail id={id} liveMods={await loadLiveMods()} />;
}
