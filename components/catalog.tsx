"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Search, ExternalLink, SlidersHorizontal } from "lucide-react";
import { Tabs } from "radix-ui";

import {
  FeatureTable,
  GameVersionTable,
  PlayersTable,
  wasOnLabel,
} from "@/components/feature-table";
import type { LiveVersions } from "@/lib/live-versions";
import { LanguageSwitch } from "@/components/language-switch";
import { LineageTree } from "@/components/lineage-tree";
import { sourceNames, sourceTone, statusLabel, statusTone } from "@/components/status-tone";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import {
  BEPINEX_RELEASE,
  CHECKED_LABEL,
  categories,
  lineage,
  mods,
  omitted,
  relatives,
  statuses,
  type CategoryId,
  type SourceAccess,
  type StatusId,
} from "@/data/mods";
import { versionRows } from "@/data/game-versions";
import { applyLiveMods } from "@/lib/apply-live-mods";
import { localize } from "@/lib/copy";
import type { LiveMods } from "@/lib/github-mods";
import { pointRank } from "@/lib/game-clock";
import { useLocale, useUi } from "@/lib/locale";

type SortId = "rank" | "newest" | "name";
const SOURCE_IDS: SourceAccess[] = ["open", "available", "closed"];

type TabId = "tree" | "grid" | "features" | "players" | "versions";
const TAB_HASH: Record<TabId, string> = {
  tree: "",
  grid: "#gitter",
  features: "#chaos-funktioner",
  players: "#ekstra-spillere",
  versions: "#spilversion",
};
const TAB_IDS = Object.keys(TAB_HASH) as TabId[];

function tabFromHash(hash: string): TabId {
  return TAB_IDS.find((id) => TAB_HASH[id] === hash) ?? "tree";
}

type GroupId = "mods" | "compare";

function groupOf(tab: TabId): GroupId {
  return tab === "features" || tab === "players" ? "compare" : "mods";
}

function GithubMark() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-current">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function RedditMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 3.314 1.343 6.314 3.515 8.485l-2.286 2.286C.775 23.225 1.097 24 1.738 24H12c6.627 0 12-5.373 12-12S18.627 0 12 0Zm4.388 3.199c1.104 0 1.999.895 1.999 1.999 0 1.105-.895 2-1.999 2-.946 0-1.739-.657-1.947-1.539v.002c-1.147.162-2.032 1.15-2.032 2.341v.007c1.776.067 3.4.567 4.686 1.363.473-.363 1.064-.58 1.707-.58 1.547 0 2.802 1.254 2.802 2.802 0 1.117-.655 2.081-1.601 2.531-.088 3.256-3.637 5.876-7.997 5.876-4.361 0-7.905-2.617-7.998-5.87-.954-.447-1.614-1.415-1.614-2.538 0-1.548 1.255-2.802 2.803-2.802.645 0 1.239.218 1.712.585 1.275-.79 2.881-1.291 4.64-1.365v-.01c0-1.663 1.263-3.034 2.88-3.207.188-.911.993-1.595 1.959-1.595Zm-8.085 8.376c-.784 0-1.459.78-1.506 1.797-.047 1.016.64 1.429 1.426 1.429.786 0 1.371-.369 1.418-1.385.047-1.017-.553-1.841-1.338-1.841Zm7.406 0c-.786 0-1.385.824-1.338 1.841.047 1.017.634 1.385 1.418 1.385.785 0 1.473-.413 1.426-1.429-.046-1.017-.721-1.797-1.506-1.797Zm-3.703 4.013c-.974 0-1.907.048-2.77.135-.147.015-.241.168-.183.305.483 1.154 1.622 1.964 2.953 1.964 1.33 0 2.47-.81 2.953-1.964.057-.137-.037-.29-.184-.305-.863-.087-1.795-.135-2.769-.135Z" />
    </svg>
  );
}

function emphasize(text: string, token: string) {
  const [before, after] = text.split(token);
  if (after === undefined) return text;
  return (
    <>
      {before}
      <span className="font-medium">{token}</span>
      {after}
    </>
  );
}

export function Catalog({
  liveVersions,
  liveMods,
}: {
  liveVersions: LiveVersions;
  liveMods: LiveMods;
}) {
  const { locale } = useLocale();
  const m = useUi();
  const [query, setQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<CategoryId[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<StatusId[]>([]);
  const [selectedSources, setSelectedSources] = useState<SourceAccess[]>([]);
  const [versionRange, setVersionRange] = useState<[number, number] | null>(null);
  const [sort, setSort] = useState<SortId>("rank");
  const [openId, setOpenId] = useState<string | null>(null);
  const [tab, setTab] = useState<TabId>("tree");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    const sync = () => setTab(tabFromHash(window.location.hash));
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const lastInGroup = useRef<Record<GroupId, TabId>>({ mods: "tree", compare: "features" });
  const group = groupOf(tab);

  useEffect(() => {
    lastInGroup.current[groupOf(tab)] = tab;
  }, [tab]);

  function selectGroup(next: GroupId) {
    if (next !== group) selectTab(lastInGroup.current[next]);
  }

  function selectTab(value: string) {
    const next = value as TabId;
    setTab(next);
    // Radix can report one click twice (mousedown, then focus).
    if (window.location.hash === TAB_HASH[next]) return;
    const url = TAB_HASH[next] || window.location.pathname + window.location.search;
    window.history.pushState(null, "", url);
  }

  const liveModList = useMemo(() => applyLiveMods(mods, liveMods), [liveMods]);

  const liveVersionRows = useMemo(
    () =>
      versionRows.map((row) => {
        const live = row.repo ? liveModList.find((mod) => mod.id === row.id) : undefined;
        return live ? { ...row, detail: live.version } : row;
      }),
    [liveModList],
  );

  const copy = useMemo(
    () =>
      localize(locale, {
        mods: liveModList,
        categories,
        statuses,
        lineage,
        omitted,
        versionRows: liveVersionRows,
        checked: CHECKED_LABEL,
        bepinex: BEPINEX_RELEASE,
      }),
    [locale, liveModList, liveVersionRows],
  );

  const versionById = useMemo(() => {
    const byId = new Map<string, { rank: number; label: string }>();
    for (const row of copy.versionRows) {
      const cell = liveVersions.rows[row.id];
      if (cell) {
        byId.set(row.id, {
          rank: pointRank(cell),
          label: wasOnLabel(cell.version, cell.unnamedAfter, locale),
        });
      } else if (/^\d+(\.\d+)+$/.test(row.atCommit)) {
        byId.set(row.id, {
          rank: pointRank({ version: row.atCommit, unnamedAfter: null }),
          label: row.atCommit,
        });
      }
    }
    return byId;
  }, [copy.versionRows, liveVersions.rows, locale]);

  const versionSteps = useMemo(() => {
    const byRank = new Map<number, string>();
    for (const { rank, label } of versionById.values()) {
      if (Number.isFinite(rank) && !byRank.has(rank)) byRank.set(rank, label);
    }
    return [...byRank.entries()]
      .sort(([a], [b]) => a - b)
      .map(([rank, label]) => ({ rank, label }));
  }, [versionById]);

  const stepIndexById = useMemo(() => {
    const indexByRank = new Map(versionSteps.map((step, index) => [step.rank, index]));
    const byId = new Map<string, number>();
    for (const [id, { rank }] of versionById) {
      const index = indexByRank.get(rank);
      if (index !== undefined) byId.set(id, index);
    }
    return byId;
  }, [versionById, versionSteps]);

  const lastStep = Math.max(versionSteps.length - 1, 0);
  const rangeLo = versionRange?.[0] ?? 0;
  const rangeHi = versionRange?.[1] ?? lastStep;
  const versionActive = versionRange !== null && (rangeLo > 0 || rangeHi < lastStep);

  const sourceCount = copy.mods.filter(
    (mod) => mod.status === "kildekode" || mod.status === "discord",
  ).length;
  const readyCount = copy.mods.length - sourceCount;
  const onlineCount = copy.mods.filter((mod) => mod.categories.includes("online")).length;

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = copy.mods.filter((mod) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.every((category) => mod.categories.includes(category))
      ) {
        return false;
      }
      if (selectedStatuses.length > 0 && !selectedStatuses.includes(mod.status)) {
        return false;
      }
      if (selectedSources.length > 0 && !selectedSources.includes(mod.source)) return false;
      if (versionActive) {
        const index = stepIndexById.get(mod.id);
        if (index === undefined || index < rangeLo || index > rangeHi) return false;
      }
      if (!needle) return true;
      const haystack = [
        mod.name,
        mod.authors,
        mod.summary,
        mod.version,
        mod.updatedLabel,
        ...mod.features,
        ...mod.categories.map(
          (category) => copy.categories.find((item) => item.id === category)?.label ?? category,
        ),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });

    return filtered.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name, locale);
      if (sort === "newest") return b.released.localeCompare(a.released);
      return a.rank - b.rank;
    });
  }, [
    copy,
    locale,
    query,
    selectedCategories,
    selectedStatuses,
    sort,
    selectedSources,
    versionActive,
    stepIndexById,
    rangeLo,
    rangeHi,
  ]);

  const matchIds = useMemo(() => new Set(visible.map((mod) => mod.id)), [visible]);

  const openMod = copy.mods.find((mod) => mod.id === openId) ?? null;
  const filtersActive =
    query.trim().length > 0 ||
    selectedCategories.length > 0 ||
    selectedStatuses.length > 0 ||
    selectedSources.length > 0 ||
    versionActive;
  const activeFilterCount =
    (query.trim() ? 1 : 0) +
    selectedCategories.length +
    selectedStatuses.length +
    selectedSources.length +
    (versionActive ? 1 : 0);
  const onModsTab = group === "mods";

  function toggleCategory(id: CategoryId) {
    setSelectedCategories((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function toggleStatus(id: StatusId) {
    setSelectedStatuses((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function toggleSource(id: SourceAccess) {
    setSelectedSources((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function resetFilters() {
    setQuery("");
    setSelectedCategories([]);
    setSelectedStatuses([]);
    setSelectedSources([]);
    setVersionRange(null);
  }

  const emptyState = (
    <div className="mt-8 rounded-2xl border border-dashed bg-card/70 px-6 py-14 text-center">
      <p className="font-heading text-2xl">{m.emptyTitle}</p>
      <p className="mx-auto mt-2 max-w-md text-muted-foreground">{m.emptyBody}</p>
      <Button className="mt-5" onClick={resetFilters}>
        {m.reset}
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,oklch(0.93_0.06_70),transparent_32rem),radial-gradient(circle_at_bottom_right,oklch(0.9_0.05_140),transparent_28rem)]">
      <header className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pt-6 pb-6 sm:px-6 sm:pt-8">
        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-4 min-[1180px]:grid-cols-[minmax(0,1fr)_auto]">
          <p className="font-heading pt-1 text-sm tracking-[0.18em] text-primary uppercase min-[1180px]:col-start-1 min-[1180px]:row-start-1">
            Steam · Windows · BepInEx
          </p>
          <div className="ml-auto flex flex-col items-end gap-1 min-[1180px]:col-start-2 min-[1180px]:row-start-1 min-[1180px]:row-span-2">
            <div className="flex items-start gap-3">
              <Button variant="outline" size="icon-sm" asChild>
                <a
                  href="https://github.com/EmilVitus/boomerang-fu-mod-list"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={m.github}
                >
                  <GithubMark />
                </a>
              </Button>
              <LanguageSwitch />
            </div>
            <p className="text-sm text-muted-foreground">{m.checked(copy.checked)}</p>
          </div>
          <div className="max-w-3xl min-[1180px]:col-start-1 min-[1180px]:row-start-2">
            <h1 className="font-heading text-4xl leading-tight font-medium tracking-tight sm:text-6xl">
              {m.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground/80">{m.intro}</p>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label={m.statMods} value={String(copy.mods.length)} />
          <Stat label={m.statReady} value={String(readyCount)} />
          <Stat label={m.statSource} value={String(sourceCount)} />
          <Stat label={m.statOnline} value={String(onlineCount)} />
        </dl>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
        <Tabs.Root value={tab} onValueChange={selectTab}>
          <div
            role="group"
            aria-label={m.tabsLabel}
            className="mb-2 grid grid-cols-2 gap-1 rounded-2xl border bg-card p-1 shadow-sm"
          >
            <GroupButton pressed={group === "mods"} onClick={() => selectGroup("mods")}>
              {m.groupMods}
            </GroupButton>
            <GroupButton pressed={group === "compare"} onClick={() => selectGroup("compare")}>
              {m.groupCompare}
            </GroupButton>
          </div>
          <Tabs.List
            aria-label={group === "mods" ? m.groupMods : m.groupCompare}
            className="mb-4 flex flex-wrap justify-center gap-2"
          >
            {group === "mods" ? (
              <>
                <TabButton value="tree">{m.viewTree}</TabButton>
                <TabButton value="grid">{m.viewGrid}</TabButton>
                <TabButton value="versions">{m.viewVersions}</TabButton>
              </>
            ) : (
              <>
                <TabButton value="features">{m.viewFeatures}</TabButton>
                <TabButton value="players">{m.viewPlayers}</TabButton>
              </>
            )}
          </Tabs.List>

          {!onModsTab ? (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-expanded={filtersOpen}
                aria-controls="filters"
                onClick={() => setFiltersOpen((open) => !open)}
              >
                <SlidersHorizontal data-icon="inline-start" />
                {m.filters}
                {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
              </Button>
              {filtersActive ? (
                <Button variant="ghost" size="sm" onClick={resetFilters}>
                  {m.reset}
                </Button>
              ) : null}
            </div>
          ) : null}

          <section
            id="filters"
            className={
              "rounded-2xl border bg-card/90 p-4 shadow-sm sm:p-5 " +
              (onModsTab ? "" : filtersOpen ? "mb-4" : "hidden")
            }
          >
            <div className="flex flex-col gap-4">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={m.searchPlaceholder}
                  aria-label={m.searchLabel}
                  className="h-10 bg-background pl-9"
                />
              </div>
              <FilterRow label={m.filterType}>
                {copy.categories.map((category) => (
                  <FilterChip
                    key={category.id}
                    pressed={selectedCategories.includes(category.id)}
                    onClick={() => toggleCategory(category.id)}
                    onSelectOthers={() =>
                      setSelectedCategories(
                        copy.categories.map((item) => item.id).filter((id) => id !== category.id),
                      )
                    }
                  >
                    {category.label}
                  </FilterChip>
                ))}
              </FilterRow>
              <FilterRow label={m.filterStatus}>
                {copy.statuses.map((status) => (
                  <FilterChip
                    key={status.id}
                    pressed={selectedStatuses.includes(status.id)}
                    onClick={() => toggleStatus(status.id)}
                    onSelectOthers={() =>
                      setSelectedStatuses(
                        copy.statuses.map((item) => item.id).filter((id) => id !== status.id),
                      )
                    }
                  >
                    {status.label}
                  </FilterChip>
                ))}
              </FilterRow>
              <FilterRow label={m.filterSource}>
                {SOURCE_IDS.map((id) => (
                  <FilterChip
                    key={id}
                    pressed={selectedSources.includes(id)}
                    onClick={() => toggleSource(id)}
                    onSelectOthers={() =>
                      setSelectedSources(SOURCE_IDS.filter((item) => item !== id))
                    }
                  >
                    {sourceNames[id]}
                  </FilterChip>
                ))}
              </FilterRow>
              {versionSteps.length > 1 ? (
                <FilterRow label={m.filterVersion}>
                  <div className="flex w-full max-w-md flex-col gap-3 px-1 pt-2 sm:w-md">
                    <Slider
                      min={0}
                      max={lastStep}
                      step={1}
                      minStepsBetweenThumbs={0}
                      value={[rangeLo, rangeHi]}
                      onValueChange={(value) =>
                        setVersionRange([
                          Math.min(value[0], value[1]),
                          Math.max(value[0], value[1]),
                        ])
                      }
                      thumbLabels={[m.versionThumbOldest, m.versionThumbNewest]}
                    />
                    <p className="text-sm text-muted-foreground">
                      {m.versionRangeLabel(
                        versionSteps[rangeLo].label,
                        versionSteps[rangeHi].label,
                      )}
                    </p>
                  </div>
                </FilterRow>
              ) : null}
              {onModsTab ? (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {tab === "grid" ? (
                    <FilterRow label={m.filterSort}>
                      <FilterChip pressed={sort === "rank"} onClick={() => setSort("rank")}>
                        {m.sortRank}
                      </FilterChip>
                      <FilterChip pressed={sort === "newest"} onClick={() => setSort("newest")}>
                        {m.sortNewest}
                      </FilterChip>
                      <FilterChip pressed={sort === "name"} onClick={() => setSort("name")}>
                        {m.sortName}
                      </FilterChip>
                    </FilterRow>
                  ) : (
                    <span />
                  )}
                  <p className="text-sm text-muted-foreground">
                    {m.count(visible.length, copy.mods.length, tab === "tree")}
                  </p>
                </div>
              ) : null}
            </div>
          </section>

          <TabPanel value="tree">
            {visible.length === 0 ? (
              emptyState
            ) : (
              <LineageTree
                mods={liveModList}
                matchIds={matchIds}
                filtersActive={filtersActive}
                onOpen={setOpenId}
              />
            )}
          </TabPanel>
          <TabPanel value="grid">
            {visible.length === 0 ? (
              emptyState
            ) : (
              <ul className="mt-6 grid gap-4 md:grid-cols-2">
                {visible.map((mod) => (
                  <li key={mod.id}>
                    <article className="flex h-full flex-col rounded-2xl border bg-card p-5 shadow-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge className={statusTone[mod.status]}>
                          {statusLabel(mod.status, locale)}
                        </Badge>
                        <Badge className={sourceTone[mod.source]}>{sourceNames[mod.source]}</Badge>
                        <span className="text-sm text-muted-foreground">{mod.version}</span>
                      </div>
                      <h2 className="font-heading mt-3 text-2xl leading-snug font-medium">
                        {mod.name}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">{mod.authors}</p>
                      <UpdatedLine text={m.updatedOn(mod.updatedLabel)} />
                      <p className="mt-3 flex-1 leading-relaxed text-foreground/85">
                        {mod.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {mod.categories.map((category) => (
                          <Badge key={category} variant="outline">
                            {copy.categories.find((item) => item.id === category)?.label ??
                              category}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <Button onClick={() => setOpenId(mod.id)}>{m.readDetails}</Button>
                        <Button variant="outline" asChild>
                          <a href={mod.links[0]?.href} target="_blank" rel="noreferrer">
                            {m.sourceLink}
                            <ExternalLink data-icon="inline-end" />
                          </a>
                        </Button>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            )}
          </TabPanel>

          <TabPanel value="features">
            <FeatureTable onOpen={setOpenId} matchIds={matchIds} filtersActive={filtersActive} />
          </TabPanel>
          <TabPanel value="players">
            <PlayersTable onOpen={setOpenId} matchIds={matchIds} filtersActive={filtersActive} />
          </TabPanel>
          <TabPanel value="versions">
            <div className="mt-6">
              <GameVersionTable
                onOpen={setOpenId}
                live={liveVersions}
                rows={liveVersionRows}
                matchIds={matchIds}
                filtersActive={filtersActive}
              />
            </div>
          </TabPanel>

          {onModsTab ? (
            <>
              {filtersActive && visible.length > 0 ? (
                <div className="mt-4 flex justify-end">
                  <Button variant="ghost" onClick={resetFilters}>
                    {m.reset}
                  </Button>
                </div>
              ) : null}

              <section className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="min-w-0 rounded-2xl border bg-card p-5 break-words sm:p-6">
                  <h2 className="font-heading text-2xl font-medium">{m.installTitle}</h2>
                  <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed">
                    <li>
                      {m.installFolderBefore}{" "}
                      <span className="font-medium">
                        C:\Program Files (x86)\Steam\steamapps\common\Boomerang Fu
                      </span>
                      {m.installFolderAfter} <span className="font-medium">Boomerang Fu.exe</span>.
                    </li>
                    <li>
                      {m.installBepinexBefore} <span className="font-medium">BepInEx\plugins</span>
                      {m.installBepinexMiddle} {m.installBepinexAfter(copy.bepinex)}
                    </li>
                    <li>{emphasize(m.installOneDll, "BoomerangFoo.dll")}</li>
                    <li>{m.installAfterUpdate}</li>
                  </ol>
                </div>
                <div className="min-w-0 rounded-2xl border bg-card p-5 break-words sm:p-6">
                  <h2 className="font-heading text-2xl font-medium">{m.omittedTitle}</h2>
                  <ul className="mt-4 space-y-4">
                    {copy.omitted.map((item) => (
                      <li key={item.title}>
                        <p className="font-medium">{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {item.body}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </>
          ) : null}
        </Tabs.Root>

        <footer className="mt-10 text-sm leading-relaxed text-muted-foreground">
          <Separator className="mb-4" />
          <p>{m.footer(copy.checked)}</p>
        </footer>
      </main>

      <Dialog open={openMod !== null} onOpenChange={(open) => !open && setOpenId(null)}>
        {openMod ? (
          <ModDialog
            mod={openMod}
            lineageList={copy.lineage}
            modList={copy.mods}
            onOpen={setOpenId}
          />
        ) : null}
      </Dialog>
    </div>
  );
}

function GroupButton({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="cursor-pointer rounded-xl px-3 py-2 font-medium text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none aria-pressed:bg-primary aria-pressed:text-primary-foreground"
    >
      {children}
    </button>
  );
}

function TabButton({ value, children }: { value: TabId; children: ReactNode }) {
  return (
    <Tabs.Trigger
      value={value}
      className="cursor-pointer rounded-lg border bg-card px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none data-[state=active]:border-primary data-[state=active]:bg-primary/15 data-[state=active]:text-primary"
    >
      {children}
    </Tabs.Trigger>
  );
}

/* Inactive panels stay mounted so their text is in the page and their sort order is kept. */
function TabPanel({ value, children }: { value: TabId; children: ReactNode }) {
  return (
    <Tabs.Content value={value} forceMount className="data-[state=inactive]:hidden">
      {children}
    </Tabs.Content>
  );
}

function UpdatedLine({ text }: { text: string }) {
  return <p className="mt-1 text-sm text-muted-foreground">{text}</p>;
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-card/80 px-4 py-3">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-heading text-3xl font-medium">{value}</dd>
    </div>
  );
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <p className="w-24 shrink-0 pt-1.5 text-sm font-medium text-muted-foreground">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function FilterChip({
  pressed,
  onClick,
  onSelectOthers,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  onSelectOthers?: () => void;
  children: ReactNode;
}) {
  const m = useUi();
  return (
    <Button
      type="button"
      size="sm"
      variant={pressed ? "default" : "outline"}
      aria-pressed={pressed}
      onClick={onClick}
      title={onSelectOthers ? m.selectOthersHint : undefined}
      onContextMenu={
        onSelectOthers
          ? (event) => {
              event.preventDefault();
              onSelectOthers();
            }
          : undefined
      }
    >
      {children}
    </Button>
  );
}

function ModDialog({
  mod,
  modList,
  lineageList,
  onOpen,
}: {
  mod: ReturnType<typeof localize<typeof mods>>[number];
  modList: ReturnType<typeof localize<typeof mods>>;
  lineageList: ReturnType<typeof localize<typeof lineage>>;
  onOpen: (id: string) => void;
}) {
  const { locale } = useLocale();
  const m = useUi();
  const family = relatives(mod.id, modList, lineageList);
  const parent = family.parent;
  const mainLink = mod.links[0];
  const MainMark = mainLink?.href.startsWith("https://github.com/")
    ? GithubMark
    : mainLink?.href.startsWith("https://www.reddit.com/")
      ? RedditMark
      : null;
  return (
    <DialogContent showCloseButton className="sm:max-w-2xl max-h-[min(86vh,820px)] overflow-y-auto">
      <DialogHeader>
        <div className="flex flex-wrap items-center gap-2">
          <Badge className={statusTone[mod.status]}>{statusLabel(mod.status, locale)}</Badge>
          <span className="text-sm text-muted-foreground">{m.updatedOn(mod.updatedLabel)}</span>
        </div>
        <div className="flex items-center gap-2">
          <DialogTitle className="text-2xl">{mod.name}</DialogTitle>
          {MainMark ? (
            <Button variant="outline" size="icon-sm" asChild className="shrink-0">
              <a
                href={mainLink.href}
                target="_blank"
                rel="noreferrer"
                aria-label={mainLink.label}
                title={mainLink.label}
              >
                <MainMark />
              </a>
            </Button>
          ) : null}
        </div>
        <DialogDescription>{m.dialogVersion(mod.authors, mod.version)}</DialogDescription>
      </DialogHeader>
      {parent || family.children.length > 0 ? (
        <Section title={m.dialogLineage}>
          {parent ? (
            <p>
              {family.relation ? `${family.relation}. ` : ""}
              {m.dialogBuiltOn}{" "}
              <button
                type="button"
                className="font-medium text-primary underline-offset-4 hover:underline"
                onClick={() => onOpen(parent.id)}
              >
                {parent.name}
              </button>
              .
            </p>
          ) : (
            <p>{m.dialogRoot}</p>
          )}
          {family.children.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {family.children.map((child) => (
                <li key={child.mod.id}>
                  {child.relation ? `${child.relation}: ` : ""}
                  <button
                    type="button"
                    className="font-medium text-primary underline-offset-4 hover:underline"
                    onClick={() => onOpen(child.mod.id)}
                  >
                    {child.mod.name}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </Section>
      ) : null}
      <Section title={m.dialogWhat}>
        <ul className="list-disc space-y-2 pl-5">
          {mod.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </Section>
      <Section title={m.dialogInstall}>
        <ol className="list-decimal space-y-2 pl-5">
          {mod.install.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Section>
      {mod.compatibility ? (
        <Section title={m.dialogGameVersion}>
          <p>{mod.compatibility}</p>
        </Section>
      ) : null}
      <Section title={m.dialogConflicts}>
        <p>{mod.conflicts}</p>
      </Section>
      <Section title={m.dialogSource}>
        <p>
          <span className="font-medium">{sourceNames[mod.source]}.</span> {mod.sourceNote}
        </p>
      </Section>
      {mod.downloads ? <p className="text-sm text-muted-foreground">{mod.downloads}</p> : null}
      <div className="flex flex-wrap gap-2">
        {mod.links.map((link) => (
          <Button key={link.href} variant="outline" asChild>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label}
              <ExternalLink data-icon="inline-end" />
            </a>
          </Button>
        ))}
      </div>
    </DialogContent>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="font-heading text-lg font-medium">{title}</h3>
      <div className="mt-2 leading-relaxed text-foreground/90">{children}</div>
    </section>
  );
}
