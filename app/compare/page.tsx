import { Compare } from "@/components/compare";
import { loadLiveMods } from "@/lib/github-mods";
import { loadLiveVersions } from "@/lib/live-versions";

export const revalidate = 3600;

export default async function ComparePage() {
  const [liveVersions, liveMods] = await Promise.all([loadLiveVersions(), loadLiveMods()]);
  return <Compare liveVersions={liveVersions} liveMods={liveMods} />;
}
