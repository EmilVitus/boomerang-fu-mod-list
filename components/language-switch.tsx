"use client";

import { useLocale, useUi } from "@/lib/locale";
import type { Preference } from "@/lib/locale-shared";

const choices: Preference[] = ["browser", "da", "en"];

export function LanguageSwitch() {
  const { preference, setPreference } = useLocale();
  const m = useUi();
  const labels: Record<Preference, string> = {
    browser: "Auto",
    da: m.choiceDanish,
    en: m.choiceEnglish,
  };

  return (
    <select
      aria-label={m.language}
      value={preference}
      onChange={(event) => setPreference(event.target.value as Preference)}
      className="h-8 cursor-pointer rounded-lg border bg-background px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {choices.map((choice) => (
        <option key={choice} value={choice}>
          {labels[choice]}
        </option>
      ))}
    </select>
  );
}
