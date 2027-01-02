"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { GithubMark } from "@/components/brand-marks";
import { LanguageSwitch } from "@/components/language-switch";
import { SubmitModButton } from "@/components/submit-mod-button";
import { Button } from "@/components/ui/button";
import { CHECKED_LABEL } from "@/data/mods";
import { useLocale, useUi } from "@/lib/locale";
import { REPO_URL } from "@/lib/repo";

function BoomerangMark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="size-9 shrink-0">
      <rect width="64" height="64" rx="14" fill="#b9471d" />
      <path d="M13 21C24 15 41 12 48 17C55 22 49 40 43 51" fill="none" stroke="#fcf5e8" strokeWidth="13" strokeLinecap="round" />
      <path d="M19.5 12.5L22.5 24.5M40 41L52 45" fill="none" stroke="#b9471d" strokeWidth="3.5" />
    </svg>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const { locale } = useLocale();
  const m = useUi();
  const pathname = usePathname();
  const items = [
    { href: "/", label: m.navMods, active: pathname === "/" || pathname.startsWith("/mods") },
    { href: "/compare", label: m.navCompare, active: pathname.startsWith("/compare") },
    { href: "/install", label: m.navInstall, active: pathname.startsWith("/install") },
  ];
  return (
    <div className="flex min-h-screen flex-col bg-[radial-gradient(circle_at_top_left,oklch(0.93_0.06_70),transparent_32rem),radial-gradient(circle_at_bottom_right,oklch(0.9_0.05_140),transparent_28rem)]">
      <header className="border-b bg-card/80">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-3 gap-y-2 md:gap-x-6 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <BoomerangMark />
            <span className="font-heading text-lg font-medium whitespace-nowrap">{m.siteName}</span>
          </Link>
          <nav aria-label={m.navLabel} className="order-last flex w-full gap-1 md:order-none md:w-auto">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className="rounded-lg px-3 py-1.5 font-medium whitespace-nowrap text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitch />
            <Button variant="outline" size="icon" asChild>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={m.github}
                title={m.github}
              >
                <GithubMark />
              </a>
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">{children}</main>
      <footer className="border-t">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 text-sm leading-relaxed text-muted-foreground sm:px-6">
          <p className="max-w-[75ch]">{m.footerShort}</p>
          <p className="mt-1">{m.checked(CHECKED_LABEL[locale])}</p>
          {pathname === "/" ? null : <SubmitModButton className="mt-4" />}
        </div>
      </footer>
    </div>
  );
}
