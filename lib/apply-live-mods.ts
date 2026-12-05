import type { ModEntry } from "@/data/mods";
import { c, type Copy } from "@/lib/copy";
import type { LiveMods } from "@/lib/github-mods";

const GITHUB_DOWNLOAD = /github\.com\/[^/]+\/[^/]+\/releases\/download\//;
const VERSION_TAG = /^v?\d+(\.\d+)+$/i;
const same = (text: string) => c(text, text);

function dayCopy(iso: string): Copy {
  const date = new Date(iso);
  const format = (locale: string) =>
    new Intl.DateTimeFormat(locale, {
      timeZone: "Europe/Copenhagen",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  return c(format("da-DK"), format("en-GB"));
}

export function applyLiveMods(mods: ModEntry[], live: LiveMods): ModEntry[] {
  return mods.map((mod) => {
    const info = live[mod.id];
    if (!info) return mod;

    const next: ModEntry = {
      ...mod,
      source: info.license ? "open" : mod.source,
    };

    const release = info.release;
    if (!release) return next;

    if (VERSION_TAG.test(release.tag)) {
      const version = release.tag.replace(/^v/i, "");
      next.version = same(release.prerelease ? `${version} beta` : version);
    }
    next.released = release.publishedAt.slice(0, 10);
    next.releasedLabel = dayCopy(release.publishedAt);

    if (release.zips.length > 0) {
      next.links = [
        ...mod.links.filter((link) => !GITHUB_DOWNLOAD.test(link.href)),
        ...release.zips.map((zip) => ({
          label: same(`Download ${zip.name}`),
          href: zip.url,
        })),
      ];
    }

    return next;
  });
}
