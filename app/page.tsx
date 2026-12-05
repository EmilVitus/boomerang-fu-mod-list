import { Catalog } from "@/components/catalog";
import { loadLiveMods } from "@/lib/github-mods";
import { loadLiveVersions } from "@/lib/live-versions";

export const revalidate = 3600;

export default async function HomePage() {
  const [liveVersions, liveMods] = await Promise.all([loadLiveVersions(), loadLiveMods()]);
  return <Catalog liveVersions={liveVersions} liveMods={liveMods} />;
}
