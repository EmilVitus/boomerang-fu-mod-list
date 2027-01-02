"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { BEPINEX_RELEASE, CHECKED_LABEL, omitted } from "@/data/mods";
import { localize } from "@/lib/copy";
import { useLocale, useUi } from "@/lib/locale";

const pathClass = "font-medium break-words";
const listClass = "mt-4 list-decimal space-y-3 pl-5 marker:font-medium marker:text-primary";

export function InstallGuide() {
  const { locale } = useLocale();
  const m = useUi();
  return (
    <div className="max-w-[72ch] leading-relaxed">
      <h1 className="font-heading text-4xl leading-tight font-medium tracking-tight">{m.installTitle}</h1>
      <p className="mt-2 text-lg text-foreground/80">{m.installIntro}</p>

      <section className="mt-9">
        <h2 className="font-heading text-2xl font-medium">{m.smileWay}</h2>
        <ol className={listClass}>
          <li>{m.smileWay1}</li>
          <li>{m.smileWay2}</li>
          <li>{m.smileWay3}</li>
        </ol>
        <Button asChild className="mt-5 h-10 px-4">
          <Link href="/mods/smile">{m.openSmile}</Link>
        </Button>
      </section>

      <section className="mt-11">
        <h2 className="font-heading text-2xl font-medium">{m.bepinexWay}</h2>
        <ol className={listClass}>
          <li>
            {m.installFolderBefore}{" "}
            <span className={pathClass}>C:\Program Files (x86)\Steam\steamapps\common\Boomerang Fu</span>
            {m.installFolderAfter} <span className={pathClass}>Boomerang Fu.exe</span>.
          </li>
          <li>
            {m.installBepinexBefore} <span className={pathClass}>BepInEx\plugins</span>
            {m.installBepinexMiddle} {m.installBepinexAfter(BEPINEX_RELEASE[locale])}
          </li>
          <li>{m.installOneDll}</li>
          <li>{m.installAfterUpdate}</li>
        </ol>
      </section>

      <section className="mt-11">
        <h2 className="font-heading text-2xl font-medium">{m.omittedTitle}</h2>
        <dl className="mt-4 space-y-4">
          {localize(locale, omitted).map((item) => (
            <div key={item.title}>
              <dt className="font-medium">{item.title}</dt>
              <dd className="mt-0.5 text-muted-foreground">{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-11 border-t pt-5 text-sm break-words text-muted-foreground">{m.footer(CHECKED_LABEL[locale])}</p>
    </div>
  );
}
