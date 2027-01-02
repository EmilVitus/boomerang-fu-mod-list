"use client";

import Link from "next/link";
import { Clock, Download } from "lucide-react";

import { ModThumb } from "@/components/mod-thumb";
import { statusLabel, statusTone } from "@/components/status-tone";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/mods";
import { useLocale, useUi } from "@/lib/locale";
import { formatCount, loaderNames, loaderOf, mainAction, type ViewMod } from "@/lib/mod-facts";

export function useActionLabel() {
  const m = useUi();
  return { download: m.download, release: m.viewRelease, source: m.viewSource, post: m.viewPost };
}

export function ModCard({ mod, eager }: { mod: ViewMod; eager?: boolean }) {
  const { locale } = useLocale();
  const m = useUi();
  const labels = useActionLabel();
  const loader = loaderOf(mod);
  const action = mainAction(mod);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-colors duration-200 hover:border-primary/60 has-[h3_a:focus-visible]:border-ring has-[h3_a:focus-visible]:ring-3 has-[h3_a:focus-visible]:ring-ring/50">
      <div className="relative aspect-video overflow-hidden border-b bg-muted">
        <ModThumb id={mod.id} category={mod.categories[0]} eager={eager} />
        {mod.status !== "udgivet" ? (
          <Badge
            className={`absolute top-3 left-3 ${mod.status === "kildekode" ? "border-border bg-card text-foreground" : mod.status === "foraeldet" ? "bg-[oklch(0.93_0.04_25)] text-destructive" : statusTone[mod.status]}`}
          >
            {statusLabel(mod.status, locale)}
          </Badge>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-heading text-xl leading-snug font-medium text-balance">
          <Link
            href={`/mods/${mod.id}`}
            className="outline-none after:absolute after:inset-0 group-hover:text-primary"
          >
            {mod.name}
          </Link>
        </h3>
        <p className="mt-0.5 truncate text-sm text-muted-foreground" title={mod.authors}>
          {m.by} {mod.authors}
        </p>
        <p className="mt-2.5 line-clamp-3 text-[0.95rem] leading-normal text-foreground/85">{mod.summary}</p>
        <div className="mt-3 mb-4 flex flex-wrap gap-1.5">
          {loader ? <Badge className="bg-accent text-accent-foreground">{loaderNames[loader]}</Badge> : null}
          {mod.categories.slice(0, 2).map((id) => (
            <Badge key={id} variant="outline">
              {categories.find((item) => item.id === id)?.label[locale]}
            </Badge>
          ))}
          {mod.categories.length > 2 ? <Badge variant="outline">+{mod.categories.length - 2}</Badge> : null}
        </div>
        <div className="mt-auto flex items-end justify-between gap-3 border-t pt-3">
          <dl className="space-y-0.5 text-sm text-muted-foreground tabular-nums">
            {mod.downloadTotal ? (
              <div className="flex items-center gap-1.5">
                <dt>
                  <Download aria-hidden className="size-3.5" />
                  <span className="sr-only">{m.factDownloads}</span>
                </dt>
                <dd>{formatCount(mod.downloadTotal, locale)}</dd>
              </div>
            ) : null}
            <div className="flex items-center gap-1.5">
              <dt>
                <Clock aria-hidden className="size-3.5" />
                <span className="sr-only">{m.factUpdated}</span>
              </dt>
              <dd>{mod.updatedLabel}</dd>
            </div>
          </dl>
          {action ? (
            <Button asChild variant={action.kind === "download" ? "default" : "outline"} className="relative z-10">
              <a
                href={action.href}
                target={action.kind === "download" ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={`${labels[action.kind]}: ${mod.name}`}
              >
                {labels[action.kind]}
              </a>
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
