"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";

import { GithubMark, RedditMark } from "@/components/brand-marks";
import { ModCard, useActionLabel } from "@/components/mod-card";
import { ModPicture } from "@/components/mod-thumb";
import { sourceNames, statusLabel, statusTone } from "@/components/status-tone";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { versionRows } from "@/data/game-versions";
import { modImages } from "@/data/media";
import { categories, lineage, mods, relatives } from "@/data/mods";
import { applyLiveMods } from "@/lib/apply-live-mods";
import { localize } from "@/lib/copy";
import type { LiveMods } from "@/lib/github-mods";
import { useLocale, useUi } from "@/lib/locale";
import { formatCount, loaderNames, loaderOf, mainAction, similarMods, type ViewMod } from "@/lib/mod-facts";

const linkClass =
  "rounded-sm font-medium text-primary underline underline-offset-4 decoration-primary/40 outline-none hover:decoration-primary focus-visible:ring-3 focus-visible:ring-ring/50";

export function ModDetail({ id, liveMods }: { id: string; liveMods: LiveMods }) {
  const { locale } = useLocale();
  const m = useUi();
  const labels = useActionLabel();
  const all: ViewMod[] = useMemo(() => localize(locale, applyLiveMods(mods, liveMods)), [locale, liveMods]);
  const tree = useMemo(() => localize(locale, lineage), [locale]);
  const mod = all.find((item) => item.id === id);
  if (!mod) return null;

  const family = relatives(mod.id, all, tree);
  const loader = loaderOf(mod);
  const action = mainAction(mod);
  const similar = similarMods(mod, all);
  const confirmed = versionRows.find((row) => row.id === mod.id)?.confirmed[locale];
  const facts: [string, string | null | undefined][] = [
    [m.factVersion, mod.version],
    [m.factUpdated, mod.updatedLabel],
    [m.factDownloads, mod.downloadTotal ? formatCount(mod.downloadTotal, locale) : null],
    [m.factStars, mod.stars ? formatCount(mod.stars, locale) : null],
    [m.factLoader, loader ? loaderNames[loader] : null],
    [m.factConfirmed, confirmed],
    [m.filterSource, sourceNames[mod.source]],
  ];

  return (
    <article>
      <Button variant="ghost" asChild className="-ml-2.5">
        <Link href="/">
          <ArrowLeft data-icon="inline-start" />
          {m.backToMods}
        </Link>
      </Button>

      <div className="mt-4 grid grid-cols-1 items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0">
          <h1 className="font-heading text-4xl leading-tight font-medium tracking-tight text-balance">{mod.name}</h1>
          <p className="mt-1 text-lg text-muted-foreground">
            {m.by} {mod.authors}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Badge className={statusTone[mod.status]}>{statusLabel(mod.status, locale)}</Badge>
            {mod.categories.map((category) => (
              <Badge key={category} variant="outline">
                {categories.find((item) => item.id === category)?.label[locale]}
              </Badge>
            ))}
          </div>
          <Gallery key={mod.id} mod={mod} />
        </div>

        <aside className="space-y-5 rounded-2xl border bg-card p-5 lg:sticky lg:top-6 lg:row-span-2">
          <div className="space-y-2">
            {action ? (
              <Button asChild className="h-11 w-full text-base">
                <a href={action.href} target={action.kind === "download" ? undefined : "_blank"} rel="noreferrer">
                  {action.kind === "download" ? <Download data-icon="inline-start" /> : null}
                  {labels[action.kind]}
                </a>
              </Button>
            ) : null}
            {mod.repo && action?.kind !== "source" ? (
              <Button asChild variant="outline" className="h-10 w-full">
                <a href={`https://github.com/${mod.repo}`} target="_blank" rel="noreferrer">
                  <GithubMark />
                  {m.viewSource}
                </a>
              </Button>
            ) : null}
          </div>
          <dl className="space-y-2.5 text-sm">
            {facts.map(([label, value]) =>
              value ? (
                <div key={label} className="flex items-baseline justify-between gap-4">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-right font-medium tabular-nums">{value}</dd>
                </div>
              ) : null,
            )}
          </dl>
          <div className="border-t pt-4">
            <h2 className="font-medium">{m.allLinks}</h2>
            <ul className="mt-2 space-y-2 text-sm">
              {mod.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer" className={`inline-flex items-start gap-1.5 break-all ${linkClass}`}>
                    {link.href.includes("reddit.com") ? <RedditMark /> : null}
                    {link.label}
                    <ExternalLink aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="max-w-[70ch] min-w-0 space-y-8 leading-relaxed">
          <div>
            <p className="text-lg">{mod.summary}</p>
            {mod.githubDescription ? (
              <p className="mt-3 text-muted-foreground">
                {m.onGithub}: {mod.githubDescription}
              </p>
            ) : null}
          </div>
          <Section title={m.dialogWhat}>
            <ul className="list-disc space-y-2 pl-5 marker:text-primary">
              {mod.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </Section>
          <Section title={m.dialogInstall}>
            <ol className="list-decimal space-y-2 pl-5 marker:font-medium marker:text-primary">
              {mod.install.map((step) => (
                <li key={step} className="break-words">
                  {step}
                </li>
              ))}
            </ol>
          </Section>
          <Section title={m.dialogConflicts}>
            <p>{mod.conflicts}</p>
          </Section>
          {mod.compatibility ? (
            <Section title={m.dialogGameVersion}>
              <p>{mod.compatibility}</p>
            </Section>
          ) : null}
          {family.parent || family.children.length > 0 ? (
            <Section title={m.dialogLineage}>
              {family.parent ? (
                <p>
                  {family.relation ? `${family.relation}. ` : ""}
                  {m.dialogBuiltOn}{" "}
                  <Link href={`/mods/${family.parent.id}`} className={linkClass}>
                    {family.parent.name}
                  </Link>
                  .
                </p>
              ) : null}
              {family.children.length > 0 ? (
                <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-primary">
                  {family.children.map((child) => (
                    <li key={child.mod.id}>
                      {child.relation ? `${child.relation}: ` : ""}
                      <Link href={`/mods/${child.mod.id}`} className={linkClass}>
                        {child.mod.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </Section>
          ) : null}
          <Section title={m.dialogSource}>
            <p>{mod.sourceNote}</p>
          </Section>
        </div>
      </div>

      {similar.length > 0 ? (
        <section className="mt-14">
          <h2 className="font-heading text-2xl font-medium">{m.moreLike}</h2>
          <ul className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((other) => (
              <li key={other.id}>
                <ModCard mod={other} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}

function Gallery({ mod }: { mod: ViewMod }) {
  const m = useUi();
  const images = modImages[mod.id] ?? [];
  const [index, setIndex] = useState(0);
  return (
    <div className="mt-5">
      <div className="aspect-video overflow-hidden rounded-2xl border bg-muted">
        <ModPicture image={images[index]} category={mod.categories[0]} large eager />
      </div>
      {images.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">{m.noImage}</p> : null}
      {images.length > 1 ? (
        <ul className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          {images.map((image, position) => (
            <li key={image.src}>
              <button
                type="button"
                aria-label={`${m.showImage} ${position + 1}: ${image.alt}`}
                aria-pressed={position === index}
                onClick={() => setIndex(position)}
                className="block aspect-video w-full cursor-pointer overflow-hidden rounded-lg border-2 border-transparent opacity-75 outline-none hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-primary aria-pressed:opacity-100"
              >
                <ModPicture image={image} category={mod.categories[0]} decorative />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-heading text-2xl font-medium">{title}</h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}
