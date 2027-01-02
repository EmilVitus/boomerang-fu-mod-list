"use client";

import { useState } from "react";
import {
  Gamepad2,
  Globe,
  Languages,
  Shirt,
  SlidersHorizontal,
  Users,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { modImages, type ModImage } from "@/data/media";
import type { CategoryId } from "@/data/mods";

export const categoryIcons: Record<CategoryId, LucideIcon> = {
  spiltilstand: Gamepad2,
  indstillinger: SlidersHorizontal,
  powerups: Zap,
  spillere: Users,
  online: Globe,
  kosmetik: Shirt,
  sprog: Languages,
  vaerktoej: Wrench,
};

const tileTone: Record<CategoryId, string> = {
  spiltilstand: "bg-[oklch(0.86_0.08_60)] text-[oklch(0.42_0.11_42)]",
  indstillinger: "bg-[oklch(0.89_0.04_85)] text-[oklch(0.42_0.06_60)]",
  powerups: "bg-[oklch(0.89_0.09_92)] text-[oklch(0.44_0.09_75)]",
  spillere: "bg-[oklch(0.87_0.07_150)] text-[oklch(0.38_0.08_152)]",
  online: "bg-[oklch(0.87_0.05_210)] text-[oklch(0.4_0.07_220)]",
  kosmetik: "bg-[oklch(0.88_0.05_10)] text-[oklch(0.43_0.11_15)]",
  sprog: "bg-[oklch(0.88_0.05_120)] text-[oklch(0.4_0.07_130)]",
  vaerktoej: "bg-[oklch(0.87_0.03_250)] text-[oklch(0.4_0.05_255)]",
};

function CategoryTile({ category, large }: { category: CategoryId; large?: boolean }) {
  const Icon = categoryIcons[category];
  return (
    <div className={`flex size-full items-center justify-center ${tileTone[category]}`}>
      <Icon aria-hidden strokeWidth={1.5} className={large ? "size-24" : "size-14"} />
    </div>
  );
}

export function ModPicture({
  image,
  category,
  large,
  eager,
  decorative,
}: {
  image: ModImage | undefined;
  category: CategoryId;
  large?: boolean;
  eager?: boolean;
  decorative?: boolean;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (!image || failedSrc === image.src) return <CategoryTile category={category} large={large} />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.src}
      alt={decorative ? "" : image.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailedSrc(image.src)}
      className="size-full object-cover"
    />
  );
}

export function ModThumb({ id, category, eager }: { id: string; category: CategoryId; eager?: boolean }) {
  return <ModPicture image={modImages[id]?.[0]} category={category} eager={eager} decorative />;
}
