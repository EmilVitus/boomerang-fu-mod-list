import type { ModEntry } from "@/data/mods";
import { c, type Copy } from "@/lib/copy";
import { assetsEnding, type LiveAsset, type LiveMod, type LiveMods, type LiveRelease } from "@/lib/github-mods";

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

function matching(assets: LiveAsset[], includes: string | null): LiveAsset[] {
  return includes ? assets.filter((asset) => asset.name.includes(includes)) : assets;
}

/** A shared release tag (e.g. v1.2.0 for several mods) names the bundle, so the zip name of this mod wins. */
function versionCopy(release: LiveRelease, includes: string | null): Copy | null {
  const zip = matching(assetsEnding(release.assets, ".zip"), includes)[0];
  const fromZip = zip?.name.match(/(\d+(?:\.\d+)+)\.zip$/i)?.[1];
  const number = fromZip ?? (VERSION_TAG.test(release.tag) ? release.tag.replace(/^v/i, "") : null);
  if (!number) return null;
  return same(release.prerelease ? `${number} beta` : number);
}

/** Newest release wins. A dll on that release is the install file when it has no zip. */
function installFiles(info: LiveMod): LiveAsset[] {
  const extensions = info.assetExtension ? [info.assetExtension] : [".zip", ".dll"];
  for (const extension of extensions) {
    const files = info.latest ? matching(assetsEnding(info.latest.assets, extension), info.assetIncludes) : [];
    if (files.length > 0) return files;
  }
  return info.zipRelease ? matching(assetsEnding(info.zipRelease.assets, ".zip"), info.assetIncludes) : [];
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
      repo: info.repo,
      stars: info.stars,
      downloadTotal: info.downloadTotal,
      githubDescription: info.description ?? undefined,
    };

    const latest = info.latest;
    if (latest) {
      next.version = versionCopy(latest, info.assetIncludes) ?? mod.version;
      next.released = latest.publishedAt.slice(0, 10);
      next.releasedLabel = dayCopy(latest.publishedAt);
    }

    const updatedAt = latest?.publishedAt ?? info.pushedAt;
    if (updatedAt) {
      next.updated = updatedAt.slice(0, 10);
      next.updatedLabel = dayCopy(updatedAt);
    }

    const files = installFiles(info);
    if (files.length > 0) {
      next.links = [
        ...mod.links.filter((link) => !GITHUB_DOWNLOAD.test(link.href)),
        ...files.map((file) => ({
          label: same(`Download ${file.name}`),
          href: file.url,
        })),
      ];
      const main = files[0];
      next.downloads = downloadsCopy(main.downloads, main.name, info.fetchedAt);
    }

    return next;
  });
}
