import { lineage, type ModEntry } from "@/data/mods";
import { localize } from "@/lib/copy";

export type ViewMod = ReturnType<typeof localize<ModEntry[]>>[number];
export type Loader = "smile" | "bepinex";

export const loaderNames: Record<Loader, string> = { smile: "Smile", bepinex: "BepInEx" };
export const LOADERS: Loader[] = ["smile", "bepinex"];

const basedOn = new Map(lineage.map((entry) => [entry.id, entry.basedOn]));

export function loaderOf(mod: Pick<ViewMod, "id" | "status">): Loader | null {
  if (mod.id === "smile" || basedOn.get(mod.id) === "smile") return "smile";
  if (mod.status === "discord") return null;
  return "bepinex";
}

export type MainAction = { kind: "download" | "release" | "source" | "post"; href: string };

export function mainAction(mod: Pick<ViewMod, "links">): MainAction | null {
  const find = (pattern: RegExp) => mod.links.find((link) => pattern.test(link.href))?.href;
  const file = find(/\/releases\/(latest\/)?download\/|\/raw\/.+\.dll$/);
  if (file) return { kind: "download", href: file };
  const release = find(/\/releases(\/latest)?$/);
  if (release) return { kind: "release", href: release };
  const first = mod.links[0]?.href;
  if (!first) return null;
  return { kind: first.startsWith("https://github.com/") ? "source" : "post", href: first };
}

export function formatCount(value: number, locale: string) {
  return new Intl.NumberFormat(locale === "da" ? "da-DK" : "en-GB").format(value);
}

export function similarMods(mod: ViewMod, all: ViewMod[], limit = 3): ViewMod[] {
  return all
    .filter((other) => other.id !== mod.id && other.status !== "foraeldet" && other.status !== "discord")
    .map((other) => ({
      other,
      shared: other.categories.filter((category) => mod.categories.includes(category)).length,
    }))
    .filter((item) => item.shared > 0)
    .sort((a, b) => b.shared - a.shared || a.other.rank - b.other.rank)
    .slice(0, limit)
    .map((item) => item.other);
}
