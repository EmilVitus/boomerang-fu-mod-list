import type { Locale } from "@/lib/locale-shared";

export type Messages = {
  metaTitle: string;
  metaDescription: string;
  language: string;
  github: string;
  languageGroup: string;
  choiceBrowser: string;
  choiceDanish: string;
  choiceEnglish: string;
  browserDanish: string;
  browserEnglish: string;
  checked: (date: string) => string;
  title: string;
  intro: string;
  statMods: string;
  statZip: string;
  statSource: string;
  statOnline: string;
  searchPlaceholder: string;
  searchLabel: string;
  filterType: string;
  filterStatus: string;
  filterSource: string;
  sourceAll: string;
  sourceOpen: string;
  sourceAvailable: string;
  sourceClosed: string;
  filterVersion: string;
  versionRangeLabel: (from: string, to: string) => string;
  versionThumbOldest: string;
  versionThumbNewest: string;
  tableNoMatch: string;
  dialogSource: string;
  filterView: string;
  filterSort: string;
  viewTree: string;
  viewList: string;
  viewFeatures: string;
  viewPlayers: string;
  viewVersions: string;
  sortRank: string;
  sortNewest: string;
  sortName: string;
  count: (shown: number, total: number, inTree: boolean) => string;
  emptyTitle: string;
  emptyBody: string;
  reset: string;
  readDetails: string;
  sourceLink: string;
  installTitle: string;
  installFolderBefore: string;
  installFolderAfter: string;
  installBepinexBefore: string;
  installBepinexMiddle: string;
  installBepinexAfter: (release: string) => string;
  installOneDll: string;
  installAfterUpdate: string;
  omittedTitle: string;
  footer: (date: string) => string;
  dialogVersion: (authors: string, version: string) => string;
  dialogLineage: string;
  dialogBuiltOn: string;
  dialogRoot: string;
  dialogWhat: string;
  dialogInstall: string;
  dialogGameVersion: string;
  dialogConflicts: string;
  dialogDownloads: (downloads: string, date: string) => string;
  treeDimmed: string;
  chaosTitle: string;
  chaosIntro: string;
  chaosCaption: string;
  featureColumn: string;
  playersTitle: string;
  playersIntro: string;
  playersCaption: string;
  playerHeaders: [string, string, string, string, string];
  versionsTitle: string;
  versionsIntro: (version: string) => string;
  versionsLive: string;
  versionsSilent: (version: string) => string;
  versionsUnnamed: (version: string) => string;
  versionsStale: string;
  versionsCaption: string;
  versionSortStandard: string;
  versionSortOldest: string;
  versionSortNewest: string;
  versionHeaders: [string, string, string, string];
  chaosFamily: string;
  chaosFamilySummary: string;
  onlineFamily: string;
  onlineFamilySummary: string;
  soloFamily: string;
  soloFamilySummary: string;
};

export const ui: Record<Locale, Messages> = {
  da: {
    metaTitle: "Boomerang Fu-mods til Windows",
    metaDescription:
      "Katalog over offentlige Boomerang Fu-mods til Windows: Chaos Mod, stack-fork, otte spillere, online-spil, Team Mint, en speedrun-timer, Mod Manager og hatte.",
    language: "Sprog",
    github: "Kataloget på GitHub",
    languageGroup: "Vælg sprog",
    choiceBrowser: "Browser",
    choiceDanish: "Dansk",
    choiceEnglish: "Engelsk",
    browserDanish: "Browseren er sat til dansk.",
    browserEnglish: "Browseren er ikke dansk, så siden vises på engelsk.",
    checked: (date) => `Sidst opdateret ${date}`,
    title: "Alle offentlige Boomerang Fu-mods til Windows",
    intro:
      "Femten mods og forks, som kan hentes eller læses uden at være med i en lukket gruppe. Stamtræet viser, hvilken der er bygget oven på hvilken. En tabel viser, hvilken spilversion hver mod er bekræftet på.",
    statMods: "Mods i listen",
    statZip: "Med en zip",
    statSource: "Kun kilde eller Discord",
    statOnline: "Med online-funktion",
    searchPlaceholder: "Søg efter navn, forfatter eller powerup",
    searchLabel: "Søg i mods",
    filterType: "Type",
    filterStatus: "Status",
    filterSource: "Kildekode",
    sourceAll: "Alle",
    sourceOpen: "Åben kildekode",
    sourceAvailable: "Source available",
    sourceClosed: "Lukket kildekode",
    filterVersion: "Spilversion",
    versionRangeLabel: (from, to) => `Fra ${from} til ${to}`,
    versionThumbOldest: "Ældste spilversion",
    versionThumbNewest: "Nyeste spilversion",
    tableNoMatch: "Ingen rækker matcher de valgte filtre.",
    dialogSource: "Kildekode",
    filterView: "Visning",
    filterSort: "Sortering",
    viewTree: "Stamtræ",
    viewList: "Liste",
    viewFeatures: "Funktionstabel",
    viewPlayers: "Ekstra spillere",
    viewVersions: "Spilversion",
    sortRank: "Mest brugbar",
    sortNewest: "Nyeste",
    sortName: "Navn",
    count: (shown, total, inTree) =>
      `${shown} af ${total} ${inTree ? "i træet" : "vist"}`,
    emptyTitle: "Ingen mods matcher",
    emptyBody:
      "Søgningen og filtrene rammer ingen af de femten poster. Ryd dem, og hele listen kommer tilbage.",
    reset: "Nulstil filtre",
    readDetails: "Læs detaljer",
    sourceLink: "Kilde",
    installTitle: "Sådan lægges en mod i",
    installFolderBefore: "Ejer du spillet på Steam, ligger det som regel i",
    installFolderAfter: ", ved siden af",
    installBepinexBefore:
      "Chaos Mod, stack-forken og Boomerang Fu Online har BepInEx med i zippen. 8 Player Mod, online-prototyperne, Team Mint, Speedrun Timer og Mod Manager kræver, at du installerer BepInEx 5 x64 selv og starter spillet én gang, før plugin-filen lægges i",
    installBepinexMiddle: ". Seneste stabile udgave i 5.x-linjen er BepInEx",
    installBepinexAfter: (release) => release + ".",
    installOneDll:
      "Kun én BoomerangFoo.dll kan være aktiv. Chaos Mod, stack-forken, Remix og Slaughter House erstatter hinanden. 8 Player Mod kan heller ikke køre sammen med dem.",
    installAfterUpdate:
      "Efter 1.4.1 skal du regne med, at menuen kan crashe eller at modden slet ikke loader. Fjern dll’en for at komme tilbage til det rene spil.",
    omittedTitle: "Ikke med i listen",
    footer: (date) =>
      `Kilder: GitHub-repos og releases for Jeffjewett27/BoomerangFoo, huseinnabil1997/BoomerangFoo-ChaosMod, Shyngyskhan-333/boomerang-fu-8-player-mod, alialyami90/BoomerangFooRemix, william-spongberg/BoomerangFooMod, exp111/BoomerangFuStuff, fraustiz/boomerang-fu-online, Vulcan5757/B-Fu-Speedrunning-Mod, Vulcan5757/B-Fu-Mod-Manager og Nordic-maker/Boomerang-Fu-Team-Mint, plus opslag i r/BoomerangFu. Download-tal er GitHubs tæller på den nævnte fil, læst ${date}. Modsene er uofficielle og har ingen tilknytning til Cranky Watermelon.`,
    dialogVersion: (authors, version) => `${authors}. Version ${version}.`,
    dialogLineage: "Stamtræ",
    dialogBuiltOn: "Bygget oven på",
    dialogRoot: "Udgangspunktet i sin gren.",
    dialogWhat: "Hvad den gør",
    dialogInstall: "Installation på Windows",
    dialogGameVersion: "Spilversion",
    dialogConflicts: "Kan den køre sammen med andre?",
    dialogDownloads: (downloads, date) => `${downloads}, læst ${date}.`,
    treeDimmed:
      "Dæmpede kort matcher ikke filtret. De bliver stående, så man stadig kan se, hvad de er bygget på.",
    chaosTitle: "Chaos-familiens funktioner",
    chaosIntro:
      "Stack og Remix har Chaos Mods funktioner fra 0.5.4 med, fordi de commits ligger i deres historik. Delt betyder, at Remix giver mennesker og bots hver deres sæt. Efter zippen er otte controllere, commit’et 9. september 2026, efter 0.5.6-zippen fra 15. august. Boomerang Mods er kildepakken fra 13. november 2026. Den har Gravity Well, Slaughter House og et loft på otte spillere i alt. Ukendt betyder, at den funktion ikke er nævnt i kilden.",
    chaosCaption:
      "Hvilke funktioner Slaughter House 0.4.1, Chaos Mod 0.5.4, stack-forken 0.5.6, Remix og Boomerang Mods har.",
    featureColumn: "Funktion",
    playersTitle: "Ekstra spillere",
    playersIntro:
      "Spillet har seks lokale mennesker. Farvede celler er det, modden lægger oveni. Chaos Mod og Remix fylder de ekstra pladser med bots. 8 Player Mod lægger to menneskepladser til og lader bot-loftet være. Stack-forken har begge dele i koden: otte controllere blev commit’et 9. september 2026, efter 0.5.6-zippen, som allerede nævner en lobby til 12. Fysiske controllere 7 og 8 er ikke testet i 8 Player Mod. Bot-kampe er. Boomerang Fu Online er én spiller pr. computer og højst fire over nettet. Prototypen fra juli lægger flere lokale spillere på samme maskine, men oplyser ikke antallet.",
    playersCaption:
      "Hvor mange lokale mennesker, bots og netværksspillere hver mod lægger til.",
    playerHeaders: ["Mod", "Mennesker ved skærmen", "Bots", "Samlet loft", "Over nettet"],
    versionsTitle: "Bekræftet spilversion",
    versionsIntro: (version) =>
      `Spillet er på ${version}. Første versionskolonne er den nyeste spilversion, som kilden selv siger, at modden er prøvet på. «Spillet var på» er den version, Steam var på, da seneste commit eller indlæg blev lagt op.`,
    versionsLive:
      "Den kolonne læses fra Steams nyheder, den offentlige build og seneste push på GitHub. Svaret gemmes i op til seks timer.",
    versionsSilent: (version) =>
      `${version} står ikke i Steams nyheder. Datoen er tidspunktet, hvor den offentlige build blev skiftet.`,
    versionsUnnamed: (version) =>
      `Steam har skiftet build uden at navngive versionen. Den er nyere end ${version}.`,
    versionsStale:
      "Steam eller GitHub svarede ikke denne gang, så kolonnen bruger de senest kendte datoer.",
    versionsCaption:
      "Bekræftet spilversion, og hvilken version Steam var på ved seneste opdatering.",
    versionSortStandard: "Standard",
    versionSortOldest: "Ældste spilversion",
    versionSortNewest: "Nyeste spilversion",
    versionHeaders: [
      "Mod",
      "Nyeste bekræftede spilversion",
      "Spillet var på",
      "Hvad kilden siger",
    ],
    chaosFamily: "Chaos-familien",
    chaosFamilySummary:
      "Discord-modden blev til Jeff Jewetts BepInEx-udgave, og fire projekter er forket derfra. De lægger alle BoomerangFoo.dll ind, så de erstatter hinanden. Kortet for Chaos Mod viser udgivelse 0.5.4. Slaughter House er forket fra 0.4.1, før de senere tilføjelser.",
    onlineFamily: "Online",
    onlineFamilySummary:
      "Samme forfatter lagde først et proof of concept op og byggede derefter den anden prototype oven på det. Boomerang Fu Online er et andet projekt, med egen kode og en zip fra 7. november 2026.",
    soloFamily: "Egen kodebase",
    soloFamilySummary:
      "8 Player Mod, Team Mint, Speedrun Timer, Mod Manager, Always Storm og Hat Loader har hver deres repo. Speedrun Timer og Mod Manager er to plugins af samme forfatter. Ingen af dem bygger på Chaos-familien eller erstatter BoomerangFoo.dll.",
  },
  en: {
    metaTitle: "Boomerang Fu mods for Windows",
    metaDescription:
      "A catalog of public Boomerang Fu mods for Windows: Chaos Mod, the stack fork, eight players, online play, Team Mint, a speedrun timer, Mod Manager, and hats.",
    language: "Language",
    github: "Catalog on GitHub",
    languageGroup: "Choose language",
    choiceBrowser: "Browser",
    choiceDanish: "Dansk",
    choiceEnglish: "English",
    browserDanish: "The browser is set to Danish.",
    browserEnglish: "The browser is not Danish, so this page is in English.",
    checked: (date) => `Last updated ${date}`,
    title: "Every public Boomerang Fu mod for Windows",
    intro:
      "Fifteen mods and forks you can download or read without joining a closed group. The family tree shows which one is built on which. A table lists the game version each mod is confirmed on.",
    statMods: "Mods in the list",
    statZip: "With a zip",
    statSource: "Source or Discord only",
    statOnline: "With online play",
    searchPlaceholder: "Search by name, author, or powerup",
    searchLabel: "Search mods",
    filterType: "Type",
    filterStatus: "Status",
    filterSource: "Source code",
    sourceAll: "All",
    sourceOpen: "Open source",
    sourceAvailable: "Source available",
    sourceClosed: "Closed source",
    filterVersion: "Game version",
    versionRangeLabel: (from, to) => `From ${from} to ${to}`,
    versionThumbOldest: "Oldest game version",
    versionThumbNewest: "Newest game version",
    tableNoMatch: "No rows match the selected filters.",
    dialogSource: "Source code",
    filterView: "View",
    filterSort: "Sort",
    viewTree: "Family tree",
    viewList: "List",
    viewFeatures: "Feature table",
    viewPlayers: "Extra players",
    viewVersions: "Game version",
    sortRank: "Most useful",
    sortNewest: "Newest",
    sortName: "Name",
    count: (shown, total, inTree) =>
      `${shown} of ${total} ${inTree ? "in the tree" : "shown"}`,
    emptyTitle: "No mods match",
    emptyBody:
      "The search and filters miss all fifteen entries. Clear them and the full list comes back.",
    reset: "Reset filters",
    readDetails: "Read details",
    sourceLink: "Source",
    installTitle: "How to install a mod",
    installFolderBefore: "If you own the game on Steam, it is usually in",
    installFolderAfter: ", next to",
    installBepinexBefore:
      "Chaos Mod, the stack fork, and Boomerang Fu Online include BepInEx in the zip. 8 Player Mod, the online prototypes, Team Mint, Speedrun Timer, and Mod Manager need you to install BepInEx 5 x64 yourself and start the game once before the plugin file goes in",
    installBepinexMiddle: ". The latest stable release on the 5.x line is BepInEx",
    installBepinexAfter: (release) => release + ".",
    installOneDll:
      "Only one BoomerangFoo.dll can be active. Chaos Mod, the stack fork, Remix, and Slaughter House replace each other. 8 Player Mod cannot run alongside them either.",
    installAfterUpdate:
      "After 1.4.1, expect the menu to crash or the mod not to load at all. Remove the dll to get back to the unmodified game.",
    omittedTitle: "Left out of the list",
    footer: (date) =>
      `Sources: GitHub repos and releases for Jeffjewett27/BoomerangFoo, huseinnabil1997/BoomerangFoo-ChaosMod, Shyngyskhan-333/boomerang-fu-8-player-mod, alialyami90/BoomerangFooRemix, william-spongberg/BoomerangFooMod, exp111/BoomerangFuStuff, fraustiz/boomerang-fu-online, Vulcan5757/B-Fu-Speedrunning-Mod, Vulcan5757/B-Fu-Mod-Manager, and Nordic-maker/Boomerang-Fu-Team-Mint, plus posts on r/BoomerangFu. Download counts are GitHub's counter for the named file, read on ${date}. The mods are unofficial and are not affiliated with Cranky Watermelon.`,
    dialogVersion: (authors, version) => `${authors}. Version ${version}.`,
    dialogLineage: "Family tree",
    dialogBuiltOn: "Built on top of",
    dialogRoot: "The starting point of its branch.",
    dialogWhat: "What it does",
    dialogInstall: "Installing on Windows",
    dialogGameVersion: "Game version",
    dialogConflicts: "Can it run alongside others?",
    dialogDownloads: (downloads, date) => `${downloads}, read on ${date}.`,
    treeDimmed:
      "Dimmed cards do not match the filter. They stay so you can still see what they are built on.",
    chaosTitle: "Chaos family features",
    chaosIntro:
      "Stack and Remix include Chaos Mod's 0.5.4 features, because those commits are in their history. Split means Remix gives humans and bots a set each. After the zip is eight controllers, committed on 9 September 2026, after the 0.5.6 zip from 15 August. Boomerang Mods is the source pack from 13 November 2026. It has Gravity Well, Slaughter House, and a cap of eight players in total. Unknown means the source does not mention that feature.",
    chaosCaption:
      "Which features Slaughter House 0.4.1, Chaos Mod 0.5.4, the 0.5.6 stack fork, Remix, and Boomerang Mods have.",
    featureColumn: "Feature",
    playersTitle: "Extra players",
    playersIntro:
      "The game has six local humans. Coloured cells are what the mod adds. Chaos Mod and Remix fill the extra slots with bots. 8 Player Mod adds two human slots and leaves the bot cap alone. The stack fork has both in the code: eight controllers were committed on 9 September 2026, after the 0.5.6 zip, which already mentions a lobby for 12. Physical controllers 7 and 8 are not tested in 8 Player Mod. Bot matches are. Boomerang Fu Online is one player per computer and four at most over the network. The July prototype adds several local players on the same machine, but does not state how many.",
    playersCaption: "How many local humans, bots, and online players each mod adds.",
    playerHeaders: ["Mod", "Humans at the screen", "Bots", "Combined cap", "Over the network"],
    versionsTitle: "Confirmed game version",
    versionsIntro: (version) =>
      `The game is on ${version}. The first version column is the newest game version that each mod's own source says it was tried on. “Game was on” is the version Steam was on when the latest commit or post went up.`,
    versionsLive:
      "That column is read from Steam news, the public build, and the latest GitHub push. The answer is kept for up to six hours.",
    versionsSilent: (version) =>
      `${version} is not in Steam’s news. The date is when the public build changed.`,
    versionsUnnamed: (version) =>
      `Steam changed the build without naming the version. It is newer than ${version}.`,
    versionsStale:
      "Steam or GitHub did not answer this time, so the column uses the last known dates.",
    versionsCaption: "Confirmed game version, and which version Steam was on at the latest update.",
    versionSortStandard: "Standard",
    versionSortOldest: "Oldest game version",
    versionSortNewest: "Newest game version",
    versionHeaders: [
      "Mod",
      "Newest confirmed game version",
      "Game was on",
      "What the source says",
    ],
    chaosFamily: "The Chaos family",
    chaosFamilySummary:
      "The Discord mod became Jeff Jewett's BepInEx edition, and four projects are forked from that. They all install BoomerangFoo.dll, so they replace each other. The Chaos Mod card shows release 0.5.4. Slaughter House is forked from 0.4.1, before the later additions.",
    onlineFamily: "Online",
    onlineFamilySummary:
      "The same author posted a proof of concept first, then built the second prototype on top of it. Boomerang Fu Online is a separate project, with its own code and a zip from 7 November 2026.",
    soloFamily: "Own codebase",
    soloFamilySummary:
      "8 Player Mod, Team Mint, Speedrun Timer, Mod Manager, Always Storm, and Hat Loader each have their own repo. Speedrun Timer and Mod Manager are two plugins by the same author. None of them builds on the Chaos family or replaces BoomerangFoo.dll.",
  },
};
