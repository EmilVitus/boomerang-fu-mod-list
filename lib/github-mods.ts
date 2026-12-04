import { versionRows } from "@/data/game-versions";

export const GITHUB_MODS_TAG = "github-mods";
export const GITHUB_REVALIDATE_SECONDS = 3600;

export type LiveAsset = { name: string; url: string };

export type LiveRelease = {
  tag: string;
  prerelease: boolean;
  publishedAt: string;
  zips: LiveAsset[];
};

export type LiveMod = {
  release: LiveRelease | null;
  license: string | null;
};

export type LiveMods = Record<string, LiveMod>;

type ApiAsset = { name?: unknown; browser_download_url?: unknown };
type ApiRelease = {
  tag_name?: unknown;
  draft?: unknown;
  prerelease?: unknown;
  published_at?: unknown;
  assets?: ApiAsset[];
};

export function trackedRepos(): string[] {
  return [...new Set(versionRows.flatMap((row) => (row.repo ? [row.repo] : [])))];
}

async function readGithub(path: string): Promise<unknown | null> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "boomerang-fu-mod-list",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const response = await fetch(`https://api.github.com${path}`, {
      headers,
      next: { revalidate: GITHUB_REVALIDATE_SECONDS, tags: [GITHUB_MODS_TAG] },
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

function parseRelease(body: unknown): LiveRelease | null {
  if (!Array.isArray(body)) return null;
  const release = (body as ApiRelease[]).find((item) => item.draft !== true);
  if (!release || typeof release.tag_name !== "string" || typeof release.published_at !== "string") {
    return null;
  }
  const zips = (release.assets ?? []).flatMap((asset) =>
    typeof asset.name === "string" &&
    asset.name.toLowerCase().endsWith(".zip") &&
    typeof asset.browser_download_url === "string"
      ? [{ name: asset.name, url: asset.browser_download_url }]
      : [],
  );
  return {
    tag: release.tag_name,
    prerelease: release.prerelease === true,
    publishedAt: release.published_at,
    zips,
  };
}

async function readLicense(repo: string): Promise<string | null> {
  const body = await readGithub(`/repos/${repo}/license`);
  const spdx = (body as { license?: { spdx_id?: unknown } } | null)?.license?.spdx_id;
  if (typeof spdx !== "string" || spdx === "NOASSERTION" || spdx === "OTHER") return null;
  return spdx;
}

export async function loadLiveMods(): Promise<LiveMods> {
  const entries = await Promise.all(
    versionRows.flatMap((row) => {
      if (!row.repo) return [];
      const repo = row.repo;
      return [
        (async () => {
          const [releases, license] = await Promise.all([
            readGithub(`/repos/${repo}/releases?per_page=5`),
            readLicense(repo),
          ]);
          return [row.id, { release: parseRelease(releases), license }] as const;
        })(),
      ];
    }),
  );
  return Object.fromEntries(entries);
}
