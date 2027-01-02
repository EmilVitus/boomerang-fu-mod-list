"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { LayoutGrid, Search, SlidersHorizontal } from "lucide-react";

import { wasOnLabel } from "@/components/feature-table";
import { ModCard } from "@/components/mod-card";
import { categoryIcons } from "@/components/mod-thumb";
import { sourceNames } from "@/components/status-tone";
import { SubmitModButton } from "@/components/submit-mod-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { versionRows } from "@/data/game-versions";
import { categories, mods, statuses, type CategoryId, type SourceAccess, type StatusId } from "@/data/mods";
import { applyLiveMods } from "@/lib/apply-live-mods";
import { localize } from "@/lib/copy";
import { pointRank } from "@/lib/game-clock";
import type { LiveMods } from "@/lib/github-mods";
import type { LiveVersions } from "@/lib/live-versions";
import { useLocale, useUi } from "@/lib/locale";
import { LOADERS, loaderNames, loaderOf, type Loader, type ViewMod } from "@/lib/mod-facts";

type SortId = "rank" | "downloads" | "updated" | "name";

type Filters = {
  query: string;
  category: CategoryId | null;
  loader: Loader | null;
  statuses: StatusId[];
  sources: SourceAccess[];
  range: [number, number] | null;
  sort: SortId;
};

const EMPTY: Filters = {
  query: "",
  category: null,
  loader: null,
  statuses: [],
  sources: [],
  range: null,
  sort: "rank",
};

const SOURCE_IDS: SourceAccess[] = ["open", "available", "closed"];
const STORAGE_KEY = "mod-list-filters";
const OLD_HASHES = ["#chaos-funktioner", "#ekstra-spillere", "#spilversion"];

function readStored(): Filters {
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null");
    return stored ? { ...EMPTY, ...stored } : EMPTY;
  } catch {
    return EMPTY;
  }
}

function toggle<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((other) => other !== item) : [...list, item];
}

export function Catalog({ liveVersions, liveMods }: { liveVersions: LiveVersions; liveMods: LiveMods }) {
  const { locale } = useLocale();
  const m = useUi();
  const router = useRouter();
  const [filters, setFilters] = useState<Filters>(EMPTY);
  const [ready, setReady] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  useEffect(() => {
    if (OLD_HASHES.includes(window.location.hash)) {
      router.replace(`/compare${window.location.hash}`);
      return;
    }
    setFilters(readStored());
    setReady(true);
  }, [router]);

  useEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
    } catch {
      return;
    }
  }, [filters, ready]);

  const patch = (next: Partial<Filters>) => setFilters((current) => ({ ...current, ...next }));

  const all: ViewMod[] = useMemo(
    () => localize(locale, applyLiveMods(mods, liveMods)),
    [locale, liveMods],
  );

  const { steps, stepById } = useMemo(() => {
    const points = versionRows.flatMap((row) => {
      const cell = liveVersions.rows[row.id];
      return cell
        ? [{ id: row.id, rank: pointRank(cell), label: wasOnLabel(cell.version, cell.unnamedAfter, locale) }]
        : [];
    });
    const byRank = new Map(points.filter((point) => Number.isFinite(point.rank)).map((point) => [point.rank, point.label]));
    const sorted = [...byRank.entries()].sort(([a], [b]) => a - b);
    const index = new Map(sorted.map(([rank], position) => [rank, position]));
    return {
      steps: sorted.map(([, label]) => label),
      stepById: new Map(points.map((point) => [point.id, index.get(point.rank)])),
    };
  }, [liveVersions.rows, locale]);

  const lastStep = Math.max(steps.length - 1, 0);
  const lo = Math.min(filters.range?.[0] ?? 0, lastStep);
  const hi = Math.min(filters.range?.[1] ?? lastStep, lastStep);
  const rangeActive = lo > 0 || hi < lastStep;

  const beforeCategory = useMemo(() => {
    const needle = filters.query.trim().toLowerCase();
    return all.filter((mod) => {
      if (filters.loader && loaderOf(mod) !== filters.loader) return false;
      if (filters.statuses.length > 0 && !filters.statuses.includes(mod.status)) return false;
      if (filters.sources.length > 0 && !filters.sources.includes(mod.source)) return false;
      if (rangeActive) {
        const step = stepById.get(mod.id);
        if (step === undefined || step < lo || step > hi) return false;
      }
      if (!needle) return true;
      return [
        mod.name,
        mod.authors,
        mod.summary,
        mod.githubDescription ?? "",
        ...mod.features,
        ...mod.categories.map((id) => categories.find((item) => item.id === id)?.label[locale] ?? ""),
      ]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [all, filters, hi, lo, locale, rangeActive, stepById]);

  const visible = useMemo(() => {
    const category = filters.category;
    return beforeCategory
      .filter((mod) => !category || mod.categories.includes(category))
      .sort((a, b) => {
        if (filters.sort === "name") return a.name.localeCompare(b.name, locale);
        if (filters.sort === "updated") return b.updated.localeCompare(a.updated) || a.rank - b.rank;
        if (filters.sort === "downloads") return (b.downloadTotal ?? 0) - (a.downloadTotal ?? 0) || a.rank - b.rank;
        return a.rank - b.rank;
      });
  }, [beforeCategory, filters.category, filters.sort, locale]);

  const moreCount = filters.statuses.length + filters.sources.length + (rangeActive ? 1 : 0);
  const panelCount = moreCount + (filters.category ? 1 : 0) + (filters.loader ? 1 : 0);
  const active = panelCount > 0 || filters.query.trim().length > 0;
  const reset = () => setFilters({ ...EMPTY, sort: filters.sort });

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="max-w-3xl">
        <h1 className="font-heading text-4xl leading-tight font-medium tracking-tight text-balance">{m.listTitle}</h1>
        <p className="mt-2 text-lg leading-relaxed text-foreground/80">{m.listIntro}</p>
        </div>
        <SubmitModButton className="h-10 px-4" />
      </div>

      <div className="mt-7 grid grid-cols-1 items-start gap-x-8 gap-y-3 lg:grid-cols-[14rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
        <aside className={`order-2 lg:sticky lg:top-6 lg:order-none lg:row-span-2 lg:block ${panelOpen ? "" : "hidden"}`}>
          <div id="filters" className="space-y-6 max-lg:rounded-2xl max-lg:border max-lg:bg-card max-lg:p-4">
            <FilterGroup title={m.filterType}>
              <ul className="space-y-0.5">
                <li>
                  <CategoryButton
                    icon={<LayoutGrid aria-hidden />}
                    label={m.allTypes}
                    count={beforeCategory.length}
                    pressed={!filters.category}
                    onClick={() => patch({ category: null })}
                  />
                </li>
                {categories.map((category) => {
                  const Icon = categoryIcons[category.id];
                  return (
                    <li key={category.id}>
                      <CategoryButton
                        icon={<Icon aria-hidden />}
                        label={category.label[locale]}
                        count={beforeCategory.filter((mod) => mod.categories.includes(category.id)).length}
                        pressed={filters.category === category.id}
                        onClick={() => patch({ category: filters.category === category.id ? null : category.id })}
                      />
                    </li>
                  );
                })}
              </ul>
            </FilterGroup>
            <FilterGroup title={m.filterLoader}>
              <div className="flex flex-wrap gap-1.5">
                <Chip pressed={!filters.loader} onClick={() => patch({ loader: null })}>
                  {m.anyLoader}
                </Chip>
                {LOADERS.map((loader) => (
                  <Chip key={loader} pressed={filters.loader === loader} onClick={() => patch({ loader })}>
                    {loaderNames[loader]}
                  </Chip>
                ))}
              </div>
              <p className="mt-2 text-sm leading-snug text-muted-foreground">{m.loaderHelp}</p>
            </FilterGroup>
            <details className="group/more">
              <summary className="cursor-pointer rounded-md font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                {m.moreFilters}
                {moreCount > 0 ? ` (${moreCount})` : ""}
              </summary>
              <div className="mt-4 space-y-5">
                <FilterGroup title={m.filterStatus}>
                  <div className="flex flex-wrap gap-1.5">
                    {statuses.map((status) => (
                      <Chip
                        key={status.id}
                        pressed={filters.statuses.includes(status.id)}
                        onClick={() => patch({ statuses: toggle(filters.statuses, status.id) })}
                      >
                        {status.label[locale]}
                      </Chip>
                    ))}
                  </div>
                </FilterGroup>
                <FilterGroup title={m.filterSource}>
                  <div className="flex flex-wrap gap-1.5">
                    {SOURCE_IDS.map((id) => (
                      <Chip
                        key={id}
                        pressed={filters.sources.includes(id)}
                        onClick={() => patch({ sources: toggle(filters.sources, id) })}
                      >
                        {sourceNames[id]}
                      </Chip>
                    ))}
                  </div>
                </FilterGroup>
                {steps.length > 1 ? (
                  <FilterGroup title={m.filterVersion}>
                    <div className="px-1 pt-1.5">
                      <Slider
                        min={0}
                        max={lastStep}
                        step={1}
                        minStepsBetweenThumbs={0}
                        value={[lo, hi]}
                        onValueChange={(value) =>
                          patch({ range: [Math.min(value[0], value[1]), Math.max(value[0], value[1])] })
                        }
                        thumbLabels={[m.versionThumbOldest, m.versionThumbNewest]}
                      />
                      <p className="mt-3 text-sm text-muted-foreground tabular-nums">
                        {m.versionRangeLabel(steps[lo], steps[hi])}
                      </p>
                    </div>
                  </FilterGroup>
                ) : null}
              </div>
            </details>
          </div>
        </aside>

        <div className="order-1 flex min-w-0 flex-wrap items-center gap-3 lg:order-none">
            <div className="relative min-w-56 flex-1 max-lg:basis-full">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={filters.query}
                onChange={(event) => patch({ query: event.target.value })}
                placeholder={m.searchPlaceholder}
                aria-label={m.searchLabel}
                className="h-10 bg-card pl-9 placeholder:text-muted-foreground"
              />
            </div>
          <Button
            type="button"
            variant="outline"
            className="h-10 px-3.5 lg:hidden"
            aria-expanded={panelOpen}
            aria-controls="filters"
            onClick={() => setPanelOpen((open) => !open)}
          >
            <SlidersHorizontal data-icon="inline-start" />
            {m.filters}
            {panelCount > 0 ? ` (${panelCount})` : ""}
          </Button>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              {m.filterSort}
              <select
                value={filters.sort}
                onChange={(event) => patch({ sort: event.target.value as SortId })}
                className="h-10 cursor-pointer rounded-lg border bg-card px-2.5 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <option value="rank">{m.sortRank}</option>
                <option value="downloads">{m.sortDownloads}</option>
                <option value="updated">{m.sortUpdated}</option>
                <option value="name">{m.sortName}</option>
              </select>
            </label>
          </div>

        <section aria-label={m.navMods} className="order-3 min-w-0 lg:order-none">
          <div className="mb-4 flex min-h-8 items-center justify-between gap-3">
            <p aria-live="polite" className="text-sm text-muted-foreground tabular-nums">
              {m.resultCount(visible.length, all.length)}
            </p>
            {active ? (
              <Button type="button" variant="ghost" onClick={reset}>
                {m.reset}
              </Button>
            ) : null}
          </div>
          {visible.length === 0 ? (
            <div className="rounded-2xl border border-dashed bg-card/70 px-6 py-14 text-center">
              <h2 className="font-heading text-2xl">{m.emptyTitle}</h2>
              <p className="mx-auto mt-2 max-w-md text-muted-foreground">{m.emptyBody}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <Button onClick={reset}>{m.reset}</Button>
                <SubmitModButton />
              </div>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((mod, index) => (
                <li key={mod.id}>
                  <ModCard mod={mod} eager={index < 6} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={title}>
      <p className="mb-2 font-medium">{title}</p>
      {children}
    </div>
  );
}

function CategoryButton({
  icon,
  label,
  count,
  pressed,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  count: number;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-foreground/85 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-primary aria-pressed:font-medium aria-pressed:text-primary-foreground max-lg:min-h-11 [&_svg]:size-4 [&_svg]:shrink-0"
    >
      {icon}
      <span className="flex-1">{label}</span>
      <span className="text-sm tabular-nums opacity-80">{count}</span>
    </button>
  );
}

function Chip({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <Button type="button" size="sm" className="max-lg:h-10 max-lg:px-3.5" variant={pressed ? "default" : "outline"} aria-pressed={pressed} onClick={onClick}>
      {children}
    </Button>
  );
}
