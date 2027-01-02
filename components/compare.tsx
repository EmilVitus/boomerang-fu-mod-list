"use client";

import { useRouter } from "next/navigation";
import { Tabs } from "radix-ui";
import { useEffect, useMemo, useState } from "react";

import { FeatureTable, GameVersionTable, PlayersTable } from "@/components/feature-table";
import { LineageTree } from "@/components/lineage-tree";
import { versionRows } from "@/data/game-versions";
import { mods } from "@/data/mods";
import { applyLiveMods } from "@/lib/apply-live-mods";
import type { LiveMods } from "@/lib/github-mods";
import type { LiveVersions } from "@/lib/live-versions";
import { useUi } from "@/lib/locale";

type TabId = "tree" | "features" | "players" | "versions";

const TAB_HASH: Record<TabId, string> = {
  tree: "",
  features: "#chaos-funktioner",
  players: "#ekstra-spillere",
  versions: "#spilversion",
};
const TAB_IDS = Object.keys(TAB_HASH) as TabId[];

export function Compare({ liveVersions, liveMods }: { liveVersions: LiveVersions; liveMods: LiveMods }) {
  const m = useUi();
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("tree");
  const modList = useMemo(() => applyLiveMods(mods, liveMods), [liveMods]);
  const rows = useMemo(
    () =>
      versionRows.map((row) => {
        const live = row.repo ? modList.find((mod) => mod.id === row.id) : undefined;
        return live ? { ...row, detail: live.version } : row;
      }),
    [modList],
  );
  const matchIds = useMemo(() => new Set(modList.map((mod) => mod.id)), [modList]);
  const open = (id: string) => router.push(`/mods/${id}`);
  const shared = { onOpen: open, matchIds, filtersActive: false };
  const labels: Record<TabId, string> = {
    tree: m.viewTree,
    features: m.viewFeatures,
    players: m.viewPlayers,
    versions: m.viewVersions,
  };

  useEffect(() => {
    const sync = () => setTab(TAB_IDS.find((id) => TAB_HASH[id] === window.location.hash) ?? "tree");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  function selectTab(value: string) {
    const next = value as TabId;
    setTab(next);
    window.history.replaceState(null, "", TAB_HASH[next] || window.location.pathname);
  }

  return (
    <>
      <h1 className="font-heading text-4xl leading-tight font-medium tracking-tight">{m.compareTitle}</h1>
      <p className="mt-2 text-lg text-foreground/80">{m.compareIntro}</p>
      <Tabs.Root value={tab} onValueChange={selectTab} className="mt-6">
        <Tabs.List
          aria-label={m.tabsLabel}
          className="mb-5 grid grid-cols-2 gap-1 rounded-2xl border bg-card p-1 sm:grid-cols-4"
        >
          {TAB_IDS.map((id) => (
            <Tabs.Trigger
              key={id}
              value={id}
              className="cursor-pointer rounded-xl px-2 py-2 font-medium text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              {labels[id]}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Tabs.Content value="tree">
          <LineageTree mods={modList} matchIds={matchIds} filtersActive={false} onOpen={open} />
        </Tabs.Content>
        <Tabs.Content value="features">
          <FeatureTable {...shared} />
        </Tabs.Content>
        <Tabs.Content value="players">
          <PlayersTable {...shared} />
        </Tabs.Content>
        <Tabs.Content value="versions">
          <GameVersionTable {...shared} live={liveVersions} rows={rows} />
        </Tabs.Content>
      </Tabs.Root>
    </>
  );
}
