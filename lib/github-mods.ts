import { versionRows } from "@/data/game-versions";

export const GITHUB_REVALIDATE_SECONDS = 3600;

export type LiveAsset = { name: string; url: string; downloads: number };

export type LiveRelease = {
  tag: string;
  prerelease: boolean;
  publishedAt: string;
  assets: LiveAsset[];
};

export type LiveMod = {
  latest: LiveRelease | null;
  zipRelease: LiveRelease | null;
  /** Keep only assets whose name contains this, when one release ships several mods. */
  assetIncludes: string | null;
  /** Install file type when a release has neither zip nor dll, e.g. ".exe" or ".smile". */
  assetExtension: string | null;
  pushedAt: string | null;
  license: string | null;
  repo: string;
  description: string | null;
  stars: number;
  downloadTotal: number;
  fetchedAt: string;
};

export type LiveMods = Record<string, LiveMod>;

type ApiAsset = { name?: unknown; browser_download_url?: unknown; download_count?: unknown };
type ApiRelease = {
  tag_name?: unknown;
  draft?: unknown;
  prerelease?: unknown;
  published_at?: unknown;
  assets?: ApiAsset[];
};
type ApiRepo = { pushed_at?: unknown; description?: unknown; stargazers_count?: unknown; license?: { spdx_id?: unknown } | null };

export async function readGithub(path: string): Promise<unknown | null> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "boomerang-fu-mod-list",
  };
  const token = process.env.GITHUB_TOKEN;
  const request = (authorization?: string) =>
    fetch(`https://api.github.com${path}`, {
      headers: authorization ? { ...headers, Authorization: authorization } : headers,
      next: { revalidate: GITHUB_REVALIDATE_SECONDS },
    });
  try {
    let response = await request(token ? `Bearer ${token}` : undefined);
    // An expired or revoked token must not be worse than having none.
    if (response.status === 401 && token) response = await request();
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

export function assetsEnding(assets: LiveAsset[], extension: string): LiveAsset[] {
  return assets.filter((asset) => asset.name.toLowerCase().endsWith(extension));
}

function parseAssets(item: ApiRelease): LiveAsset[] {
  return (item.assets ?? []).flatMap((asset) =>
    typeof asset.name === "string" && typeof asset.browser_download_url === "string"
      ? [
          {
            name: asset.name,
            url: asset.browser_download_url,
            downloads: typeof asset.download_count === "number" ? asset.download_count : 0,
          },
        ]
      : [],
  );
}

function parseRelease(item: ApiRelease): LiveRelease | null {
  if (typeof item.tag_name !== "string" || typeof item.published_at !== "string") return null;
  return {
    tag: item.tag_name,
    prerelease: item.prerelease === true,
    publishedAt: item.published_at,
    assets: parseAssets(item),
  };
}

type AssetRule = Pick<LiveMod, "assetIncludes" | "assetExtension">;

function countDownloads(releases: LiveRelease[], { assetIncludes, assetExtension }: AssetRule): number {
  const extensions = assetExtension ? [assetExtension] : [".zip", ".dll"];
  return releases
    .flatMap((release) => extensions.flatMap((extension) => assetsEnding(release.assets, extension)))
    .filter((asset) => !assetIncludes || asset.name.includes(assetIncludes))
    .reduce((sum, asset) => sum + asset.downloads, 0);
}

function parseReleases(
  body: unknown,
  rule: AssetRule,
): Pick<LiveMod, "latest" | "zipRelease" | "downloadTotal"> {
  if (!Array.isArray(body)) return { latest: null, zipRelease: null, downloadTotal: 0 };
  const published = (body as ApiRelease[])
    .filter((item) => item.draft !== true)
    .flatMap((item) => {
      const release = parseRelease(item);
      return release ? [release] : [];
    });
  return {
    latest: published[0] ?? null,
    zipRelease: published.find((release) => assetsEnding(release.assets, ".zip").length > 0) ?? null,
    downloadTotal: countDownloads(published, rule),
  };
}

function parseRepo(body: unknown): Pick<LiveMod, "pushedAt" | "license" | "description" | "stars"> {
  const repo = body as ApiRepo | null;
  const pushedAt = typeof repo?.pushed_at === "string" ? repo.pushed_at : null;
  const spdx = repo?.license?.spdx_id;
  const license = typeof spdx === "string" && spdx !== "NOASSERTION" && spdx !== "OTHER" ? spdx : null;
  const description = typeof repo?.description === "string" && repo.description.trim() ? repo.description.trim() : null;
  const stars = typeof repo?.stargazers_count === "number" ? repo.stargazers_count : 0;
  return { pushedAt, license, description, stars };
}

export async function loadLiveMods(): Promise<LiveMods> {
  const fetchedAt = new Date().toISOString();
  const entries = await Promise.all(
    versionRows.flatMap((row) => {
      if (!row.repo) return [];
      const repo = row.repo;
      return [
        (async () => {
          const [releases, info] = await Promise.all([
            readGithub(`/repos/${repo}/releases?per_page=100`),
            readGithub(`/repos/${repo}`),
          ]);
          const rule = {
            assetIncludes: row.assetIncludes ?? null,
            assetExtension: row.assetExtension ?? null,
          };
          const mod: LiveMod = {
            ...parseReleases(releases, rule),
            ...parseRepo(info),
            ...rule,
            repo,
            fetchedAt,
          };
          return [row.id, mod] as const;
        })(),
      ];
    }),
  );
  return Object.fromEntries(entries);
}
