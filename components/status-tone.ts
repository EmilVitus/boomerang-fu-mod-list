import { statuses, type SourceAccess, type StatusId } from "@/data/mods";
import type { Locale } from "@/lib/locale-shared";

export const statusTone: Record<StatusId, string> = {
  udgivet: "bg-primary text-primary-foreground",
  beta: "bg-[oklch(0.72_0.12_85)] text-[oklch(0.28_0.04_48)]",
  prototype: "bg-[oklch(0.55_0.08_200)] text-white",
  kildekode: "border-border bg-transparent text-foreground",
  foraeldet: "bg-destructive/15 text-destructive",
  discord: "bg-secondary text-secondary-foreground",
};

export const sourceTone: Record<SourceAccess, string> = {
  open: "bg-[oklch(0.9_0.07_150)] text-[oklch(0.3_0.08_150)]",
  available: "bg-[oklch(0.93_0.05_85)] text-[oklch(0.38_0.08_60)]",
  closed: "bg-muted text-muted-foreground",
};

export const sourceNames: Record<SourceAccess, string> = {
  open: "Open source",
  available: "Source available",
  closed: "Closed source",
};

export function statusLabel(id: StatusId, locale: Locale) {
  return statuses.find((status) => status.id === id)?.label[locale] ?? id;
}
