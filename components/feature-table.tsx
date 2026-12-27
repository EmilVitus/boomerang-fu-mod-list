"use client";

import { Fragment, useMemo, useState } from "react";

import {
  chaosColumns,
  chaosFeatureGroups,
  featureCellLabel,
  type FeatureCell,
} from "@/data/chaos-features";
import type { VersionRow } from "@/data/game-versions";
import { pointRank } from "@/lib/game-clock";
import type { LiveVersions } from "@/lib/live-versions";
import { playerRows } from "@/data/player-counts";
import { Button } from "@/components/ui/button";
import { localize } from "@/lib/copy";
import { useLocale, useUi } from "@/lib/locale";

const cellClass: Record<FeatureCell, string> = {
  ja: "bg-primary/15 text-primary font-medium",
  nej: "text-muted-foreground",
  ukendt: "text-muted-foreground italic",
  delt: "bg-[oklch(0.93_0.04_85)] font-medium text-[oklch(0.4_0.08_55)]",
  "efter-zip": "bg-[oklch(0.93_0.04_200)] font-medium text-[oklch(0.4_0.06_210)]",
};

const raisedClass = "bg-primary/15 font-medium text-primary";

/* Below `sm` each row becomes a card, with the column name taken from `data-label`. */
const stackedTable = "w-full border-separate border-spacing-0 text-sm max-sm:block";
const stackedRow = "max-sm:grid max-sm:grid-cols-2 max-sm:border-b max-sm:pb-2 max-sm:last:border-b-0";
const stackedName =
  "border-t bg-card px-3 py-2 text-left font-normal max-sm:col-span-2 max-sm:border-t-0 sm:sticky sm:left-0 sm:z-10";
const stackedCell =
  "px-3 py-2 align-middle sm:border-t max-sm:py-1 max-sm:before:block max-sm:before:text-xs max-sm:before:font-normal max-sm:before:text-muted-foreground max-sm:before:not-italic max-sm:before:content-[attr(data-label)]";

type VersionSort = "standard" | "oldest" | "newest";

export type ModFilter = {
  matchIds: ReadonlySet<string>;
  filtersActive: boolean;
};

function formatDay(iso: string, locale: "da" | "en") {
  return new Intl.DateTimeFormat(locale === "da" ? "da-DK" : "en-GB", {
    timeZone: "Europe/Copenhagen",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}

export function wasOnLabel(version: string, unnamedAfter: string | null, locale: "da" | "en") {
  if (!unnamedAfter) return version;
  return locale === "da" ? `Nyere end ${unnamedAfter}` : `Newer than ${unnamedAfter}`;
}

export function FeatureTable({
  onOpen,
  matchIds,
  filtersActive,
}: { onOpen: (id: string) => void } & ModFilter) {
  const { locale } = useLocale();
  const m = useUi();
  const copy = useMemo(
    () => localize(locale, { chaosColumns, chaosFeatureGroups, featureCellLabel }),
    [locale],
  );
  const columns = copy.chaosColumns.filter((column) => !filtersActive || matchIds.has(column.id));
  const hasChaosMatch = columns.length > 0;

  return (
    <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-6">
      <h2 className="font-heading text-2xl font-medium">{m.chaosTitle}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{m.chaosIntro}</p>
      <p className="mt-2 text-sm font-medium">{m.versionNote}</p>
      {hasChaosMatch ? (
      <div className="mt-4 max-h-[70vh] overflow-auto rounded-xl border">
        <table className="w-full border-separate border-spacing-0 text-sm sm:min-w-[44rem] max-sm:text-[11px] max-sm:leading-tight">
          <caption className="sr-only">{m.chaosCaption}</caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky top-0 left-0 z-30 bg-card px-3 py-3 text-left font-medium max-sm:px-1.5"
              >
                {m.featureColumn}
              </th>
              {columns.map((column) => (
                <th
                  key={column.id}
                  scope="col"
                  className="sticky top-0 z-20 bg-card px-2 py-3 text-center font-medium max-sm:px-px max-sm:align-bottom"
                >
                  <button
                    type="button"
                    onClick={() => onOpen(column.id)}
                    className="rounded-md px-1 py-0.5 hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none max-sm:px-0 max-sm:text-[10px]"
                  >
                    <span className="block">{column.label}</span>
                    <span className="block text-xs font-normal text-muted-foreground max-sm:text-[10px]">
                      {column.detail}
                    </span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {copy.chaosFeatureGroups.map((group) => (
              <Fragment key={group.title}>
                <tr>
                  <th
                    colSpan={columns.length + 1}
                    scope="colgroup"
                    className="bg-muted/70 px-3 py-2 text-left font-heading text-base font-medium"
                  >
                    {group.title}
                  </th>
                </tr>
                {group.rows.map((feature) => (
                  <tr key={feature.name} className="border-t">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 border-t bg-card px-3 py-2 text-left font-normal max-sm:px-1.5"
                    >
                      {feature.name}
                    </th>
                    {columns.map((column) => {
                      const cell = feature.cells[column.id];
                      return (
                        <td
                          key={column.id}
                          className={`border-t px-2 py-2 text-center max-sm:px-0.5 ${cellClass[cell]}`}
                        >
                          {copy.featureCellLabel[cell]}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
          {m.tableNoMatch}
        </p>
      )}
    </section>
  );
}

export function PlayersTable({
  onOpen,
  matchIds,
  filtersActive,
}: { onOpen: (id: string) => void } & ModFilter) {
  const { locale } = useLocale();
  const m = useUi();
  const copy = useMemo(() => localize(locale, { playerRows }), [locale]);
  const hasPlayerMatch = copy.playerRows.some((row) => row.id !== null && matchIds.has(row.id));
  const playerRowsShown = copy.playerRows.filter(
    (row) => row.id === null || !filtersActive || matchIds.has(row.id),
  );

  return (
    <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-6">
      <h2 className="font-heading text-2xl font-medium">{m.playersTitle}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{m.playersIntro}</p>
      <p className="mt-2 text-sm font-medium">{m.versionNote}</p>
      {hasPlayerMatch || !filtersActive ? (
      <div className="mt-4 overflow-auto rounded-xl border max-sm:max-h-[70vh]">
        <table className={`${stackedTable} sm:min-w-[44rem]`}>
          <caption className="sr-only">{m.playersCaption}</caption>
          <thead className="max-sm:hidden">
            <tr>
              {m.playerHeaders.map(
                (label, index) => (
                  <th
                    key={label}
                    scope="col"
                    className={
                      "sticky top-0 bg-card px-3 py-3 text-left font-medium " +
                      (index === 0 ? "left-0 z-30" : "z-20")
                    }
                  >
                    {label}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="max-sm:block">
            {playerRowsShown.map((row) => (
              <tr key={row.name} className={stackedRow}>
                <th
                  scope="row"
                  className={stackedName}
                >
                  {row.id ? (
                    <button
                      type="button"
                      onClick={() => row.id && onOpen(row.id)}
                      className="rounded-md text-left hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                      <span className="block font-medium">{row.name}</span>
                      <span className="block text-xs text-muted-foreground">{row.detail}</span>
                    </button>
                  ) : (
                    <>
                      <span className="block font-medium">{row.name}</span>
                      <span className="block text-xs text-muted-foreground">{row.detail}</span>
                    </>
                  )}
                </th>
                <td data-label={m.playerHeaders[1]} className={`${stackedCell} ${row.extraHumans ? raisedClass : ""}`}>
                  {row.humans}
                </td>
                <td data-label={m.playerHeaders[2]} className={`${stackedCell} ${row.extraBots ? raisedClass : ""}`}>
                  {row.bots}
                </td>
                <td data-label={m.playerHeaders[3]} className={stackedCell}>{row.cap}</td>
                <td data-label={m.playerHeaders[4]} className={`${stackedCell} ${row.extraOnline ? raisedClass : ""}`}>
                  {row.online}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
          {m.tableNoMatch}
        </p>
      )}
    </section>
  );
}

export function GameVersionTable({
  onOpen,
  live,
  rows: sourceRows,
  matchIds,
  filtersActive,
}: {
  onOpen: (id: string) => void;
  live: LiveVersions;
  rows: VersionRow[];
} & ModFilter) {
  const { locale } = useLocale();
  const m = useUi();
  const [versionSort, setVersionSort] = useState<VersionSort>("newest");
  const copy = useMemo(() => localize(locale, { versionRows: sourceRows }), [locale, sourceRows]);
  const rows = useMemo(() => {
    const withLive = copy.versionRows
      .filter((row) => !filtersActive || matchIds.has(row.id))
      .map((row) => {
      const cell = live.rows[row.id];
      return {
        ...row,
        atCommit: cell ? wasOnLabel(cell.version, cell.unnamedAfter, locale) : row.atCommit,
        atCommitWhen: cell ? formatDay(cell.at, locale) : row.atCommitWhen,
        sortRank: cell ? pointRank(cell) : pointRank({ version: row.atCommit, unnamedAfter: null }),
      };
    });
    if (versionSort === "standard") return withLive;
    const direction = versionSort === "oldest" ? 1 : -1;
    return withLive
      .map((row, index) => ({ row, index }))
      .sort((a, b) => direction * (a.row.sortRank - b.row.sortRank) || a.index - b.index)
      .map((item) => item.row);
  }, [copy.versionRows, filtersActive, live.rows, locale, matchIds, versionSort]);
  const current = live.current;
  const currentLabel = `${wasOnLabel(current.version, current.unnamedAfter, locale)} ${
    locale === "da" ? "fra" : "from"
  } ${formatDay(current.at, locale)}`;

  return (
    <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-6">
      <h2 className="font-heading text-2xl font-medium">{m.versionsTitle}</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {m.versionsIntro(currentLabel)} {live.steam && live.github ? m.versionsLive : m.versionsStale}{" "}
        {current.unnamedAfter ? m.versionsUnnamed(current.unnamedAfter) : null}
        {current.silent && !current.unnamedAfter ? m.versionsSilent(current.version) : null}
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-start">
        <p id="spilversion-sortering" className="w-24 shrink-0 pt-1.5 text-sm font-medium text-muted-foreground">
          {m.filterSort}
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-labelledby="spilversion-sortering">
          {(
            [
              ["newest", m.versionSortNewest],
              ["oldest", m.versionSortOldest],
              ["standard", m.versionSortStandard],
            ] as const
          ).map(([id, label]) => (
            <Button
              key={id}
              type="button"
              size="sm"
              variant={versionSort === id ? "default" : "outline"}
              aria-pressed={versionSort === id}
              onClick={() => setVersionSort(id)}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
      {rows.length > 0 ? (
      <div className="mt-4 overflow-auto rounded-xl border max-sm:max-h-[70vh]">
        <table className={`${stackedTable} sm:min-w-[56rem]`}>
          <caption className="sr-only">{m.versionsCaption}</caption>
          <thead className="max-sm:hidden">
            <tr>
              {m.versionHeaders.map((label, index) => (
                <th
                  key={label}
                  scope="col"
                  className={
                    "sticky top-0 bg-card px-3 py-3 text-left font-medium " +
                    (index === 0 ? "left-0 z-30" : "z-20")
                  }
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="max-sm:block">
            {rows.map((row) => (
              <tr key={row.id} className={stackedRow}>
                <th
                  scope="row"
                  className={stackedName}
                >
                  <button
                    type="button"
                    onClick={() => onOpen(row.id)}
                    className="rounded-md text-left hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    <span className="block font-medium">{row.name}</span>
                    <span className="block text-xs text-muted-foreground">{row.detail}</span>
                  </button>
                </th>
                <td
                  data-label={m.versionHeaders[1]}
                  className={`${stackedCell} ${row.known ? "font-medium" : "text-muted-foreground italic"}`}
                >
                  {row.confirmed}
                </td>
                <td data-label={m.versionHeaders[2]} className={stackedCell}>
                  <span className="block font-medium">{row.atCommit}</span>
                  <span className="block text-xs text-muted-foreground">{row.atCommitWhen}</span>
                </td>
                <td
                  data-label={m.versionHeaders[3]}
                  className={`${stackedCell} text-muted-foreground max-sm:col-span-2`}
                >
                  {row.note}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed px-4 py-6 text-center text-sm text-muted-foreground">
          {m.tableNoMatch}
        </p>
      )}
    </section>
  );
}
