import type { Locale } from "@/lib/locale-shared";

export type Messages = {
  metaTitle: string;
  metaDescription: string;
  language: string;
  github: string;
  choiceBrowser: string;
  choiceDanish: string;
  choiceEnglish: string;
  checked: (date: string) => string;
  navMods: string;
  navCompare: string;
  navInstall: string;
  navLabel: string;
  siteName: string;
  submitMod: string;
  submitHint: string;
  issueTitle: string;
  issueBody: string;
  footerShort: string;
  listTitle: string;
  listIntro: string;
  allTypes: string;
  filterLoader: string;
  anyLoader: string;
  loaderHelp: string;
  moreFilters: string;
  sortDownloads: string;
  sortUpdated: string;
  download: string;
  downloadFile: string;
  viewSource: string;
  viewRelease: string;
  viewPost: string;
  by: string;
  factVersion: string;
  factUpdated: string;
  factDownloads: string;
  factStars: string;
  factLoader: string;
  factConfirmed: string;
  factStatus: string;
  backToMods: string;
  onGithub: string;
  allLinks: string;
  noImage: string;
  moreLike: string;
  compareTitle: string;
  compareIntro: string;
  installIntro: string;
  smileWay: string;
  smileWay1: string;
  smileWay2: string;
  smileWay3: string;
  bepinexWay: string;
  openSmile: string;
  showImage: string;
  resultCount: (shown: number, total: number) => string;
  searchPlaceholder: string;
  searchLabel: string;
  filterType: string;
  filterStatus: string;
  filterSource: string;
  filterVersion: string;
  versionRangeLabel: (from: string, to: string) => string;
  versionThumbOldest: string;
  versionThumbNewest: string;
  tableNoMatch: string;
  dialogSource: string;
  selectOthersHint: string;
  tabsLabel: string;
  filters: string;
  filterSort: string;
  viewTree: string;
  viewFeatures: string;
  viewPlayers: string;
  viewVersions: string;
  sortRank: string;
  sortName: string;
  emptyTitle: string;
  emptyBody: string;
  reset: string;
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
  dialogLineage: string;
  dialogBuiltOn: string;
  dialogRoot: string;
  dialogWhat: string;
  dialogInstall: string;
  dialogGameVersion: string;
  dialogConflicts: string;
  updatedOn: (date: string) => string;
  treeDimmed: string;
  chaosTitle: string;
  chaosIntro: string;
  chaosCaption: string;
  featureColumn: string;
  playersTitle: string;
  playersIntro: string;
  playersCaption: string;
  versionNote: string;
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
    navMods: "Mods",
    navCompare: "Sammenlign",
    navInstall: "Installation",
    navLabel: "Hovedmenu",
    siteName: "Boomerang Fu Mods",
    submitMod: "Foreslå en mod",
    submitHint: "Åbner en udfyldt skabelon på GitHub",
    issueTitle: "Forslag til mod: ",
    issueBody:
      "**Moddens navn**\n\n\n**Link** (GitHub, Reddit eller download-side)\n\n\n**Forfatter**\n\n\n**Hvad gør den?**\n\n\n**Kræver** (BepInEx, Smile eller andet)\n\n\n**Spilversion, den er prøvet på**\n\n\n**Billeder** (træk dem herind)\n",
    footerShort: "Uofficiel liste uden tilknytning til Cranky Watermelon. Billeder og beskrivelser hører til de enkelte mods og hentes fra deres GitHub-sider.",
    listTitle: "Mods til Boomerang Fu",
    listIntro: "Alle offentlige mods til pc-udgaven på Steam. Vælg en for at se billeder, installation og kompatibilitet.",
    allTypes: "Alle mods",
    filterLoader: "Kræver",
    anyLoader: "Alle",
    loaderHelp: "Smile-mods trækkes ind i SmileModManager. BepInEx-mods lægges i plugins-mappen.",
    moreFilters: "Flere filtre",
    sortDownloads: "Mest hentet",
    sortUpdated: "Senest opdateret",
    download: "Hent",
    downloadFile: "Hent filen",
    viewSource: "Se kilden",
    viewRelease: "Se udgivelsen",
    viewPost: "Se opslaget",
    by: "af",
    factVersion: "Version",
    factUpdated: "Opdateret",
    factDownloads: "Downloads",
    factStars: "Stjerner på GitHub",
    factLoader: "Kræver",
    factConfirmed: "Bekræftet på spilversion",
    factStatus: "Status",
    backToMods: "Alle mods",
    onGithub: "Beskrivelse på GitHub",
    allLinks: "Links",
    noImage: "Ingen billeder fra forfatteren endnu.",
    moreLike: "Lignende mods",
    compareTitle: "Sammenlign mods",
    compareIntro: "Hvem bygger på hvem, og hvad hver mod kan.",
    installIntro: "Der er to måder, alt efter hvad modden kræver. Det står på hver mods side.",
    smileWay: "Mods til Smile",
    smileWay1: "Hent SmileModManager, luk spillet, og tryk Install Smile.",
    smileWay2: "Hent moddens .smile-fil, og træk den ind i vinduet.",
    smileWay3: "Slå modden til, og tryk Play.",
    bepinexWay: "Mods til BepInEx",
    openSmile: "Se Smile",
    showImage: "Vis billede",
    resultCount: (shown, total) => (shown === total ? `${total} mods` : `${shown} af ${total} mods`),
    metaTitle: "Boomerang Fu-mods til Windows",
    metaDescription:
      "Alle offentlige Boomerang Fu-mods til Windows med downloadlinks, funktioner og spilversioner.",
    language: "Sprog",
    github: "Kataloget på GitHub",
    choiceBrowser: "Browser",
    choiceDanish: "Dansk",
    choiceEnglish: "Engelsk",
    checked: (date) => `Sidst manuelt opdateret ${date}`,
    searchPlaceholder: "Søg efter navn, forfatter eller powerup",
    searchLabel: "Søg i mods",
    filterType: "Type",
    filterStatus: "Status",
    filterSource: "Kildekode",
    filterVersion: "Spilversion",
    versionRangeLabel: (from, to) => `Fra ${from} til ${to}`,
    versionThumbOldest: "Ældste spilversion",
    versionThumbNewest: "Nyeste spilversion",
    tableNoMatch: "Ingen rækker matcher de valgte filtre.",
    dialogSource: "Kildekode",
    selectOthersHint: "Højreklik for at vælge alle andre",
    tabsLabel: "Sidens dele",
    filters: "Filtre",
    filterSort: "Sortering",
    viewTree: "Stamtræ",
    viewFeatures: "Chaos-funktioner",
    viewPlayers: "Ekstra spillere",
    viewVersions: "Spilversion",
    sortRank: "Mest brugbar",
    sortName: "Navn",
    emptyTitle: "Ingen mods matcher",
    emptyBody:
      "Prøv et andet ord, eller nulstil filtrene for at få hele listen tilbage.",
    reset: "Nulstil filtre",
    installTitle: "Sådan lægges en mod i",
    installFolderBefore: "Ejer du spillet på Steam, ligger det som regel i",
    installFolderAfter: ", ved siden af",
    installBepinexBefore:
      "Stack-forken, Slaughter House, de tre færdige online-mods og Players8 har BepInEx med i pakken, og SmileModManager lægger det ind for Smile. Chaos Mods Windows-script henter BepInEx, hvis det mangler; henter du kun dll-filen, skal det være der i forvejen. 8 Player Mod, online-prototyperne, Team Mint, Speedrun Timer, Mod Manager, HideSeekPlus, AllDisguises, den arabiske oversættelse, Halloween Hide & Seek, Always Storm og Hat Loader kræver, at du installerer BepInEx 5 x64 selv og starter spillet én gang, før plugin-filen lægges i",
    installBepinexMiddle: ". Seneste stabile udgave i 5.x-linjen er BepInEx",
    installBepinexAfter: (release) => release + ".",
    installOneDll:
      "Kun én BoomerangFoo.dll kan være aktiv. Chaos Mod, stack-forken, Remix og Slaughter House erstatter hinanden. 8 Player Mod kan heller ikke køre sammen med dem.",
    installAfterUpdate:
      "Efter en opdatering af spillet kan en mod få menuen til at crashe eller slet ikke loade. Fjern modden for at komme tilbage til det rene spil.",
    omittedTitle: "Ikke med i listen",
    footer: (date) =>
      `Kilder: GitHub-repos og releases for Jeffjewett27/BoomerangFoo, huseinnabil1997/BoomerangFoo-ChaosMod, Shyngyskhan-333/boomerang-fu-8-player-mod, alialyami90/BoomerangFooRemix, william-spongberg/BoomerangFooMod, exp111/BoomerangFuStuff, fraustiz/boomerang-fu-online, Vulcan5757/B-Fu-Speedrunning-Mod, Vulcan5757/B-Fu-Mod-Manager, Nordic-maker/Boomerang-Fu-Team-Mint, Nordic-maker/Boomerang-Fu-Always-Storm, blbl25522-design/BoomerangFu-Mods, IcecreamlolFu/Boomerang-Fu-Halloween-mod, acaburaz/boomerang-mods, ZDStudios/boomerang-fu-online, Kagarinokirie1/BoomerangFu-coop, FreshMag/Smile, FreshMag/Boomerogue og JonesJugHeads fire mods, plus opslag i r/BoomerangFu. Download-tal er GitHubs tæller på den nævnte fil, læst ${date}. Modsene er uofficielle og har ingen tilknytning til Cranky Watermelon.`,
    dialogLineage: "Stamtræ",
    dialogBuiltOn: "Bygget oven på",
    dialogRoot: "Udgangspunktet i sin gren.",
    dialogWhat: "Hvad den gør",
    dialogInstall: "Installation på Windows",
    dialogGameVersion: "Spilversion",
    dialogConflicts: "Kan den køre sammen med andre?",
    updatedOn: (date) => `Sidst opdateret ${date}`,
    treeDimmed:
      "Dæmpede kort matcher ikke filtret. De bliver stående, så man stadig kan se, hvad de er bygget på.",
    chaosTitle: "Chaos-familiens funktioner",
    chaosIntro:
      "Stack og Remix har Chaos Mods funktioner fra 0.5.4 med, fordi de commits ligger i deres historik. Chaos Mod 0.6.0 tilføjer 16 spillere og Passive-bots, som de forks ikke har. Delt betyder, at Remix giver mennesker og bots hver deres sæt. Efter zippen er otte controllere, commit’et 9. september 2026, efter 0.5.6-zippen fra 15. august. Boomerang Mods er kildepakken fra 13. november 2026. Den har Gravity Well, Slaughter House og et loft på otte spillere i alt. Ukendt betyder, at den funktion ikke er nævnt i kilden.",
    chaosCaption:
      "Hvilke funktioner Slaughter House 0.4.1, Chaos Mod 0.6.1, stack-forken 0.5.6, Remix og Boomerang Mods har.",
    featureColumn: "Funktion",
    playersTitle: "Ekstra spillere",
    playersIntro:
      "Spillet har seks lokale mennesker. Farvede celler er det, modden lægger oveni. Chaos Mod giver op til 16 spillere, mennesker og bots, med egen controller til hvert menneske. Remix fylder de ekstra pladser med bots. 8 Player Mod og Players8 lægger to menneskepladser til og lader bot-loftet være. Stack-forken har begge dele i koden: otte controllere blev commit’et 9. september 2026, efter 0.5.6-zippen, som allerede nævner en lobby til 12. Fysiske controllere 7 og 8 er ikke testet i 8 Player Mod. Bot-kampe er. Boomerang Fu Online er én spiller pr. computer og højst fire over nettet. ZDStudios' online-mod er også én pr. computer med op til otte, og BoomerangFu-coop har seks pladser med flere spillere pr. computer. Prototypen fra juli lægger flere lokale spillere på samme maskine, men oplyser ikke antallet.",
    playersCaption:
      "Hvor mange lokale mennesker, bots og netværksspillere hver mod lægger til.",
    versionNote:
      "Tallet eller datoen under navnet er den udgave af modden, som oplysningerne kommer fra.",
    playerHeaders: ["Mod", "Mennesker ved skærmen", "Bots", "Samlet loft", "Over nettet"],
    versionsTitle: "Bekræftet spilversion",
    versionsIntro: (version) =>
      `Spillet er på ${version}. Første versionskolonne er den nyeste spilversion, som kilden selv siger, at modden er prøvet på. «Spillet var på» er den version, Steam var på, da seneste commit eller indlæg blev lagt op.`,
    versionsLive:
      "Den kolonne læses fra Steams nyheder, den offentlige build og seneste push på GitHub. Svaret gemmes i op til en time.",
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
      "Discord-modden blev til Jeff Jewetts BepInEx-udgave, og fire projekter er forket derfra. De lægger alle BoomerangFoo.dll ind, så de erstatter hinanden. Slaughter House er forket fra 0.4.1, før de senere tilføjelser.",
    onlineFamily: "Online",
    onlineFamilySummary:
      "Samme forfatter lagde først et proof of concept op og byggede derefter den anden prototype oven på det. Boomerang Fu Online, ZDStudios' online-mod og BoomerangFu-coop er tre andre projekter med hver sin kode.",
    soloFamily: "Egen kodebase",
    soloFamilySummary:
      "8 Player Mod, Team Mint, Speedrun Timer, Mod Manager, Always Storm, Halloween Hide & Seek, Smile og Hat Loader har hver deres repo. Boomerogue og JonesJugHeads fire mods er lavet til Smile. Players8, HideSeekPlus, AllDisguises og den arabiske oversættelse ligger i samme repo, og Speedrun Timer og Mod Manager er to plugins af samme forfatter. Ingen af dem bygger på Chaos-familien eller erstatter BoomerangFoo.dll.",
  },
  en: {
    navMods: "Mods",
    navCompare: "Compare",
    navInstall: "Install guide",
    navLabel: "Main menu",
    siteName: "Boomerang Fu Mods",
    submitMod: "Submit a mod",
    submitHint: "Opens a pre-filled issue on GitHub",
    issueTitle: "Mod submission: ",
    issueBody:
      "**Mod name**\n\n\n**Link** (GitHub, Reddit or download page)\n\n\n**Author**\n\n\n**What does it do?**\n\n\n**Runs on** (BepInEx, Smile or something else)\n\n\n**Game version it was tested on**\n\n\n**Pictures** (drag them here)\n",
    footerShort: "Unofficial list, not affiliated with Cranky Watermelon. Pictures and descriptions belong to each mod and come from its GitHub page.",
    listTitle: "Mods for Boomerang Fu",
    listIntro: "Every public mod for the PC version on Steam. Pick one to see pictures, install steps and compatibility.",
    allTypes: "All mods",
    filterLoader: "Runs on",
    anyLoader: "Any",
    loaderHelp: "Smile mods are dragged into SmileModManager. BepInEx mods go into the plugins folder.",
    moreFilters: "More filters",
    sortDownloads: "Most downloaded",
    sortUpdated: "Recently updated",
    download: "Download",
    downloadFile: "Download file",
    viewSource: "View source",
    viewRelease: "View release",
    viewPost: "View post",
    by: "by",
    factVersion: "Version",
    factUpdated: "Updated",
    factDownloads: "Downloads",
    factStars: "GitHub stars",
    factLoader: "Runs on",
    factConfirmed: "Confirmed on game version",
    factStatus: "Status",
    backToMods: "All mods",
    onGithub: "Description on GitHub",
    allLinks: "Links",
    noImage: "No pictures from the author yet.",
    moreLike: "Similar mods",
    compareTitle: "Compare mods",
    compareIntro: "Which mod is built on which, and what each one can do.",
    installIntro: "There are two ways, depending on what the mod runs on. Each mod's page tells you which.",
    smileWay: "Smile mods",
    smileWay1: "Download SmileModManager, close the game, and press Install Smile.",
    smileWay2: "Download the mod's .smile file and drag it into the window.",
    smileWay3: "Turn the mod on and press Play.",
    bepinexWay: "BepInEx mods",
    openSmile: "See Smile",
    showImage: "Show picture",
    resultCount: (shown, total) => (shown === total ? `${total} mods` : `${shown} of ${total} mods`),
    metaTitle: "Boomerang Fu mods for Windows",
    metaDescription:
      "Every public Boomerang Fu mod for Windows, with download links, features and game versions.",
    language: "Language",
    github: "Catalog on GitHub",
    choiceBrowser: "Browser",
    choiceDanish: "Dansk",
    choiceEnglish: "English",
    checked: (date) => `Last manually updated ${date}`,
    searchPlaceholder: "Search by name, author, or powerup",
    searchLabel: "Search mods",
    filterType: "Type",
    filterStatus: "Status",
    filterSource: "Source code",
    filterVersion: "Game version",
    versionRangeLabel: (from, to) => `From ${from} to ${to}`,
    versionThumbOldest: "Oldest game version",
    versionThumbNewest: "Newest game version",
    tableNoMatch: "No rows match the selected filters.",
    dialogSource: "Source code",
    selectOthersHint: "Right-click to select all others",
    tabsLabel: "Page sections",
    filters: "Filters",
    filterSort: "Sort",
    viewTree: "Family tree",
    viewFeatures: "Chaos features",
    viewPlayers: "Extra players",
    viewVersions: "Game version",
    sortRank: "Most useful",
    sortName: "Name",
    emptyTitle: "No mods match",
    emptyBody:
      "Try another word, or reset the filters to get the full list back.",
    reset: "Reset filters",
    installTitle: "How to install a mod",
    installFolderBefore: "If you own the game on Steam, it is usually in",
    installFolderAfter: ", next to",
    installBepinexBefore:
      "The stack fork, Slaughter House, the three finished online mods, and Players8 include BepInEx in the download, and SmileModManager adds it for Smile. Chaos Mod's Windows script fetches BepInEx if it is missing; if you download only the dll, it has to be there already. 8 Player Mod, the online prototypes, Team Mint, Speedrun Timer, Mod Manager, HideSeekPlus, AllDisguises, the Arabic translation, Halloween Hide & Seek, Always Storm, and Hat Loader need you to install BepInEx 5 x64 yourself and start the game once before the plugin file goes in",
    installBepinexMiddle: ". The latest stable release on the 5.x line is BepInEx",
    installBepinexAfter: (release) => release + ".",
    installOneDll:
      "Only one BoomerangFoo.dll can be active. Chaos Mod, the stack fork, Remix, and Slaughter House replace each other. 8 Player Mod cannot run alongside them either.",
    installAfterUpdate:
      "After a game update, a mod can make the menu crash or not load at all. Remove the mod to get back to the unmodified game.",
    omittedTitle: "Left out of the list",
    footer: (date) =>
      `Sources: GitHub repos and releases for Jeffjewett27/BoomerangFoo, huseinnabil1997/BoomerangFoo-ChaosMod, Shyngyskhan-333/boomerang-fu-8-player-mod, alialyami90/BoomerangFooRemix, william-spongberg/BoomerangFooMod, exp111/BoomerangFuStuff, fraustiz/boomerang-fu-online, Vulcan5757/B-Fu-Speedrunning-Mod, Vulcan5757/B-Fu-Mod-Manager, Nordic-maker/Boomerang-Fu-Team-Mint, Nordic-maker/Boomerang-Fu-Always-Storm, blbl25522-design/BoomerangFu-Mods, IcecreamlolFu/Boomerang-Fu-Halloween-mod, acaburaz/boomerang-mods, ZDStudios/boomerang-fu-online, Kagarinokirie1/BoomerangFu-coop, FreshMag/Smile, FreshMag/Boomerogue, and JonesJugHead's four mods, plus posts on r/BoomerangFu. Download counts are GitHub's counter for the named file, read on ${date}. The mods are unofficial and are not affiliated with Cranky Watermelon.`,
    dialogLineage: "Family tree",
    dialogBuiltOn: "Built on top of",
    dialogRoot: "The starting point of its branch.",
    dialogWhat: "What it does",
    dialogInstall: "Installing on Windows",
    dialogGameVersion: "Game version",
    dialogConflicts: "Can it run alongside others?",
    updatedOn: (date) => `Last updated ${date}`,
    treeDimmed:
      "Dimmed cards do not match the filter. They stay so you can still see what they are built on.",
    chaosTitle: "Chaos family features",
    chaosIntro:
      "Stack and Remix include Chaos Mod's 0.5.4 features, because those commits are in their history. Chaos Mod 0.6.0 adds 16 players and Passive bots, which those forks do not have. Split means Remix gives humans and bots a set each. After the zip is eight controllers, committed on 9 September 2026, after the 0.5.6 zip from 15 August. Boomerang Mods is the source pack from 13 November 2026. It has Gravity Well, Slaughter House, and a cap of eight players in total. Unknown means the source does not mention that feature.",
    chaosCaption:
      "Which features Slaughter House 0.4.1, Chaos Mod 0.6.1, the 0.5.6 stack fork, Remix, and Boomerang Mods have.",
    featureColumn: "Feature",
    playersTitle: "Extra players",
    playersIntro:
      "The game has six local humans. Coloured cells are what the mod adds. Chaos Mod allows up to 16 players, humans and bots, with a controller of their own for each human. Remix fills the extra slots with bots. 8 Player Mod and Players8 add two human slots and leave the bot cap alone. The stack fork has both in the code: eight controllers were committed on 9 September 2026, after the 0.5.6 zip, which already mentions a lobby for 12. Physical controllers 7 and 8 are not tested in 8 Player Mod. Bot matches are. Boomerang Fu Online is one player per computer and four at most over the network. ZDStudios' online mod is also one per computer with up to eight, and BoomerangFu-coop has six seats with several players per computer. The July prototype adds several local players on the same machine, but does not state how many.",
    playersCaption: "How many local humans, bots, and online players each mod adds.",
    versionNote:
      "The number or date under each name is the edition of the mod that the details come from.",
    playerHeaders: ["Mod", "Humans at the screen", "Bots", "Combined cap", "Over the network"],
    versionsTitle: "Confirmed game version",
    versionsIntro: (version) =>
      `The game is on ${version}. The first version column is the newest game version that each mod's own source says it was tried on. “Game was on” is the version Steam was on when the latest commit or post went up.`,
    versionsLive:
      "That column is read from Steam news, the public build, and the latest GitHub push. The answer is kept for up to one hour.",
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
      "The Discord mod became Jeff Jewett's BepInEx edition, and four projects are forked from that. They all install BoomerangFoo.dll, so they replace each other. Slaughter House is forked from 0.4.1, before the later additions.",
    onlineFamily: "Online",
    onlineFamilySummary:
      "The same author posted a proof of concept first, then built the second prototype on top of it. Boomerang Fu Online, ZDStudios' online mod, and BoomerangFu-coop are three other projects, each with its own code.",
    soloFamily: "Own codebase",
    soloFamilySummary:
      "8 Player Mod, Team Mint, Speedrun Timer, Mod Manager, Always Storm, Halloween Hide & Seek, Smile, and Hat Loader each have their own repo. Boomerogue and JonesJugHead's four mods are made for Smile. Players8, HideSeekPlus, AllDisguises, and the Arabic translation share a repo, and Speedrun Timer and Mod Manager are two plugins by the same author. None of them builds on the Chaos family or replaces BoomerangFoo.dll.",
  },
};
