import type { ModEntry } from "@/data/mods";
import { c, type Copy } from "@/lib/copy";
import type { LiveMods, LiveRelease } from "@/lib/github-mods";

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

function versionCopy(release: LiveRelease): Copy | null {
  if (!VERSION_TAG.test(release.tag)) return null;
  const version = release.tag.replace(/^v/i, "");
  return same(release.prerelease ? `${version} beta` : version);
}

function downloadsCopy(count: number, name: string, fetchedAt: string): Copy {
  const day = dayCopy(fetchedAt);
  const word = count === 1 ? "download" : "downloads";
  return c(`${count} ${word} af ${name}, læst ${day.da}.`, `${count} ${word} of ${name}, read on ${day.en}.`);
}

export function applyLiveMods(mods: ModEntry[], live: LiveMods): ModEntry[] {
  return mods.map((mod) => {
    const info = live[mod.id];
    if (!info) return mod;

    const next: ModEntry = {
      ...mod,
      source: info.license ? "open" : mod.source,
    };

    const latest = info.latest;
    if (latest) {
      next.version = versionCopy(latest) ?? mod.version;
      next.released = latest.publishedAt.slice(0, 10);
      next.releasedLabel = dayCopy(latest.publishedAt);
    }

    const updatedAt = latest?.publishedAt ?? info.pushedAt;
    if (updatedAt) {
      next.updated = updatedAt.slice(0, 10);
      next.updatedLabel = dayCopy(updatedAt);
      next.updatedFromGithub = true;
    }

    const zipRelease = info.zipRelease;
    if (zipRelease && zipRelease.zips.length > 0) {
      next.links = [
        ...mod.links.filter((link) => !GITHUB_DOWNLOAD.test(link.href)),
        ...zipRelease.zips.map((zip) => ({
          label: same(`Download ${zip.name}`),
          href: zip.url,
        })),
      ];
      const main = zipRelease.zips[0];
      next.downloads = downloadsCopy(main.downloads, main.name, info.fetchedAt);
    }

    return next;
  });
}
