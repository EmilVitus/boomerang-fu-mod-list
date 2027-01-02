import { c, type Copy } from "@/lib/copy";

export const CHECKED_LABEL = c("27. december 2026", "27 December 2026");

export const BEPINEX_RELEASE = c(
  "5.4.23.6, udgivet 24. oktober 2026",
  "5.4.23.6, released 24 October 2026",
);

export const categories = [
  { id: "spiltilstand", label: c("Spiltilstande", "Game modes") },
  { id: "indstillinger", label: c("Indstillinger", "Settings") },
  { id: "powerups", label: c("Powerups", "Powerups") },
  { id: "spillere", label: c("Flere spillere", "More players") },
  { id: "online", label: c("Online", "Online") },
  { id: "kosmetik", label: c("Kosmetik", "Cosmetic") },
  { id: "sprog", label: c("Sprog", "Language") },
  { id: "vaerktoej", label: c("Værktøj", "Tool") },
] as const;

export const statuses = [
  { id: "udgivet", label: c("Udgivet", "Released") },
  { id: "beta", label: c("Beta", "Beta") },
  { id: "prototype", label: c("Prototype", "Prototype") },
  { id: "kildekode", label: c("Kun kildekode", "Source only") },
  { id: "foraeldet", label: c("Forældet", "Outdated") },
  { id: "discord", label: c("Kun Discord", "Discord only") },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
export type StatusId = (typeof statuses)[number]["id"];

export type ModLink = {
  label: Copy;
  href: string;
};

export type LineageEntry = {
  id: string;
  basedOn: string | null;
  relation: Copy | null;
};

export const lineage: LineageEntry[] = [
  { id: "original", basedOn: null, relation: null },
  { id: "chaos", basedOn: "original", relation: c("BepInEx-udgave", "BepInEx edition") },
  { id: "slaughter", basedOn: "chaos", relation: c("Fork af 0.4.1", "Fork of 0.4.1") },
  {
    id: "stack",
    basedOn: "chaos",
    relation: c("Viderebygning til 0.5.6", "Continuation to 0.5.6"),
  },
  {
    id: "remix",
    basedOn: "chaos",
    relation: c("Fork efter december 2025", "Fork after December 2025"),
  },
  {
    id: "gravity",
    basedOn: "chaos",
    relation: c(
      "Chaos, Slaughter House og Gravity Well",
      "Chaos, Slaughter House and Gravity Well",
    ),
  },
  { id: "online-1", basedOn: null, relation: null },
  { id: "online-2", basedOn: "online-1", relation: c("Næste prototype", "Next prototype") },
  { id: "online-github", basedOn: null, relation: null },
  { id: "online-zd", basedOn: null, relation: null },
  { id: "online-coop", basedOn: null, relation: null },
  { id: "eight", basedOn: null, relation: null },
  { id: "hats", basedOn: null, relation: null },
  { id: "speedrun", basedOn: null, relation: null },
  { id: "team-mint", basedOn: null, relation: null },
  { id: "manager", basedOn: null, relation: null },
  { id: "always-storm", basedOn: null, relation: null },
  { id: "players8", basedOn: null, relation: null },
  { id: "hideseek", basedOn: null, relation: null },
  { id: "arabic", basedOn: null, relation: null },
  { id: "halloween", basedOn: null, relation: null },
  { id: "alldisguises", basedOn: null, relation: null },
  { id: "smile", basedOn: null, relation: null },
  { id: "boomerogue", basedOn: "smile", relation: c("Lavet med Smile", "Made with Smile") },
  { id: "lucky-book", basedOn: "smile", relation: c("Lavet med Smile", "Made with Smile") },
  { id: "wardrobe", basedOn: "smile", relation: c("Lavet med Smile", "Made with Smile") },
  { id: "hideseek-additions", basedOn: "smile", relation: c("Lavet med Smile", "Made with Smile") },
  { id: "ps-buttons", basedOn: "smile", relation: c("Lavet med Smile", "Made with Smile") },
];

export type LineageView = {
  id: string;
  basedOn: string | null;
  relation: string | null;
};

export function relatives<T extends { id: string }>(
  id: string,
  modList: T[],
  lineageList: LineageView[],
) {
  const self = lineageList.find((entry) => entry.id === id);
  const parent = self?.basedOn
    ? (modList.find((mod) => mod.id === self.basedOn) ?? null)
    : null;
  const children = lineageList
    .filter((entry) => entry.basedOn === id)
    .flatMap((entry) => {
      const mod = modList.find((item) => item.id === entry.id);
      return mod ? [{ relation: entry.relation, mod }] : [];
    });
  return { relation: self?.relation ?? null, parent, children };
}

export type SourceAccess = "open" | "available" | "closed";

export type ModEntry = {
  id: string;
  name: Copy;
  authors: Copy;
  version: Copy;
  released: string;
  releasedLabel: Copy;
  updated: string;
  updatedLabel: Copy;
  source: SourceAccess;
  sourceNote: Copy;
  status: StatusId;
  categories: CategoryId[];
  summary: Copy;
  features: Copy[];
  install: Copy[];
  compatibility?: Copy;
  conflicts: Copy;
  links: ModLink[];
  downloads?: Copy;
  downloadTotal?: number;
  stars?: number;
  repo?: string;
  githubDescription?: string;
  rank: number;
};

const same = (text: string) => c(text, text);

export const mods: ModEntry[] = [
  {
    id: "chaos",
    name: same("Boomerang Foo: Chaos Mod"),
    authors: c(
      "Jeff Jewett (Jeffjewett27), oprindeligt ws13sk",
      "Jeff Jewett (Jeffjewett27), originally ws13sk",
    ),
    version: same("0.6.1"),
    released: "2026-12-12",
    releasedLabel: c("12. december 2026", "12 December 2026"),
    updated: "2026-12-12",
    updatedLabel: c("12. december 2026", "12 December 2026"),
    status: "udgivet",
    categories: ["spiltilstand", "indstillinger", "powerups", "spillere"],
    summary: c(
      "Den mod, de fleste pc-spillere mener, når de siger Boomerang Fu-mod. Nye spiltilstande, en lang række modifiers i menuen og op til 16 spillere, mennesker og bots i samme kamp.",
      "The mod most PC players mean when they say Boomerang Fu mod. New game modes, a long list of modifiers in the menu, and up to 16 players, humans and bots in the same match.",
    ),
    features: [
      c(
        "Spiltilstande: Power Drain, Juggernaut, Survive 'Till Dawn og Team Golden.",
        "Game modes: Power Drain, Juggernaut, Survive 'Till Dawn, and Team Golden.",
      ),
      c(
        "Kampens længde, hurtigere powerup-spawn, maks. powerups, start-powerups, hoppende og større boomeranger.",
        "Match length, faster powerup spawn, max powerups, starting powerups, bouncy and larger boomerangs.",
      ),
      c(
        "Spilhastighed fra 10 % til 500 %, sudden death-tider, knockback og en indstilling uden boomeranger.",
        "Game speed from 10% to 500%, sudden death times, knockback, and a setting with no boomerangs.",
      ),
      c(
        "Powerup-modifiers for blandt andet Bamboozled, Decoy, Explosive, Fire, Hover, Caffeinated og Shield.",
        "Powerup modifiers for Bamboozled, Decoy, Explosive, Fire, Hover, Caffeinated, and Shield, among others.",
      ),
      c(
        "Skjult bot-sværhedsgrad kaldet Impossible, og oversættelser via en JSON-fil.",
        "A hidden bot difficulty called Impossible, and translations via a JSON file.",
      ),
      c(
        "Fra 0.6.0: op til 16 spillere, i en hvilken som helst blanding af mennesker og bots. Hver spiller bruger sin egen controller. Der er 12 spawn-punkter, og hold starter på hver sin side. Med 13 til 16 spillere står nogle oven i hinanden.",
        "From 0.6.0: up to 16 players, in any mix of humans and bots. Each player uses their own controller. There are 12 spawn points, and teams start on opposite sides. With 13 to 16 players, some still overlap.",
      ),
      c(
        "Ny bot-sværhedsgrad Passive under Easy. Passive bots går rundt og angriber ikke. Hvis kun de er tilbage, tager de sig selv ud, så runden slutter.",
        "A new bot difficulty, Passive, below Easy. Passive bots wander and never attack. If only they are left, they take themselves out so the round ends.",
      ),
      c(
        "Bamboozle har nye kollisioner: Pass giver den videre, Contagious smitter og beholder den, Cursed er en varm kartoffel, og Terminal vender ikke styringen.",
        "Bamboozle has new collide effects: Pass hands it over, Contagious spreads it and keeps it, Cursed is a hot potato, and Terminal does not flip the controls.",
      ),
    ],
    install: [
      c(
        "Nemmest på Windows: luk spillet, hent bfoo-windows-install-latest.bat fra den nyeste udgivelse og dobbeltklik på den. Den lægger BepInEx ind, hvis det mangler, installerer den nyeste BoomerangFoo.dll og sletter andre kopier af den. Advarer Windows, så vælg Flere oplysninger og Kør alligevel.",
        "Easiest on Windows: close the game, download bfoo-windows-install-latest.bat from the newest release, and double-click it. It adds BepInEx if it is missing, installs the newest BoomerangFoo.dll, and removes other copies of it. If Windows warns you, choose More info, then Run anyway.",
      ),
      c(
        "Vil du installere manuelt, så hent BoomerangFoo.dll fra releasen. Udgivelsen har ingen zip.",
        "To install by hand, download BoomerangFoo.dll from the release. The release has no zip.",
      ),
      c(
        "Har du allerede Chaos Mod, så erstat BepInEx\\plugins\\BoomerangFoo\\BoomerangFoo.dll med den nye fil. Newtonsoft.Json.dll kan slettes. Udgivelsen siger, at mappen også er valgfri.",
        "If you already have Chaos Mod, replace BepInEx\\plugins\\BoomerangFoo\\BoomerangFoo.dll with the new file. Newtonsoft.Json.dll can be deleted. The release says the folder is optional too.",
      ),
      c(
        "Har du ikke BepInEx, så installér BepInEx 5 x64 i spilmappen, start spillet én gang, og læg BoomerangFoo.dll i BepInEx\\plugins\\BoomerangFoo. Typisk sti: C:\\Program Files (x86)\\Steam\\steamapps\\common\\Boomerang Fu.",
        "If you do not have BepInEx, install BepInEx 5 x64 in the game folder, start the game once, and put BoomerangFoo.dll in BepInEx\\plugins\\BoomerangFoo. Typical path: C:\\Program Files (x86)\\Steam\\steamapps\\common\\Boomerang Fu.",
      ),
      c(
        "Start spillet. Versionsteksten i hovedmenuen skal indeholde Mod.",
        "Start the game. The version text on the main menu should contain Mod.",
      ),
    ],
    conflicts: c(
      "Kun én BoomerangFoo.dll kan ligge i plugin-mappen. Den kan ikke køre samtidig med stack-forken, Remix, Slaughter House eller 8 Player Mod, fordi de retter de samme metoder.",
      "Only one BoomerangFoo.dll can sit in the plugin folder. It cannot run at the same time as the stack fork, Remix, Slaughter House, or 8 Player Mod, because they patch the same methods.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/Jeffjewett27/BoomerangFoo" },
      {
        label: same("Download BoomerangFoo.dll"),
        href: "https://github.com/Jeffjewett27/BoomerangFoo/releases/download/v0.6.1/BoomerangFoo.dll",
      },
      {
        label: c("Windows-installationsscript", "Windows install script"),
        href: "https://github.com/Jeffjewett27/BoomerangFoo/releases/latest/download/bfoo-windows-install-latest.bat",
      },
      { label: same("Releases"), href: "https://github.com/Jeffjewett27/BoomerangFoo/releases" },
    ],
    source: "open",
    sourceNote: c(
      "BepInEx-udgaven ligger på GitHub under MIT-licens.",
      "The BepInEx edition is on GitHub under the MIT license.",
    ),
    rank: 1,
  },
  {
    id: "stack",
    name: c("Chaos Mod, stack-fork", "Chaos Mod, stack fork"),
    authors: c(
      "huseinnabil1997, bygget oven på Jeffjewett27",
      "huseinnabil1997, built on Jeffjewett27",
    ),
    version: same("0.5.6"),
    released: "2026-08-15",
    releasedLabel: c("15. august 2026", "15 August 2026"),
    updated: "2026-09-09",
    updatedLabel: c("9. september 2026", "9 September 2026"),
    status: "udgivet",
    categories: ["spiltilstand", "indstillinger", "powerups", "spillere"],
    summary: c(
      "En viderebygning af Chaos Mod, hvor den samme powerup kan stables op til tre gange, bøger kan rulles som en gacha, og lobbyen kan tage otte controllere og tolv spillere i alt.",
      "A continuation of Chaos Mod where the same powerup can stack up to three times, books can be rolled like a gacha, and the lobby can take eight controllers and twelve players in total.",
    ),
    features: [
      c(
        "Stack Same Powerup: samme evne op til tre gange. Eksplosionsradius, spor, fart, skjolde, decoys og ekstra discs skalerer med stakken.",
        "Stack Same Powerup: the same ability up to three times. Explosion radius, trails, speed, shields, decoys, and extra discs scale with the stack.",
      ),
      c(
        "Book gacha: Normal, Magnet, Pity, Map Types, Double og et ikon på bogen, så man kan se evnen.",
        "Book gacha: Normal, Magnet, Pity, Map Types, Double, and an icon on the book so you can see the ability.",
      ),
      c(
        "Max Books begrænser hvor mange bøger der spawner pr. bane.",
        "Max Books limits how many books spawn per map.",
      ),
      c(
        "Otte lokale controllere via Rewired. Resten af pladserne kan stadig være bots. Unikke figurer er slået til.",
        "Eight local controllers via Rewired. The remaining slots can still be bots. Unique characters are turned on.",
      ),
      c(
        "Tolv spillere med ekstra spawn-punkter og en afslutningsskærm med tolv pladser.",
        "Twelve players, with extra spawn points and a results screen with twelve slots.",
      ),
      c(
        "De oprindelige Chaos-tilstande og modifiers følger med. F1 er debug, ikke en menu.",
        "The original Chaos modes and modifiers come along. F1 is debug, not a menu.",
      ),
    ],
    install: [
      c(
        "Kræver Boomerang Fu på Steam til Windows.",
        "Requires Boomerang Fu on Steam for Windows.",
      ),
      c(
        "Hent zippen fra den nyeste udgivelse, og pak den ud ved siden af Boomerang Fu.exe.",
        "Download the zip from the newest release and extract it next to Boomerang Fu.exe.",
      ),
      c(
        "Start spillet. Mod skal stå i versionslinjen i hovedmenuen.",
        "Start the game. Mod should appear in the version line on the main menu.",
      ),
      c(
        "Lad Newtonsoft.Json.dll blive liggende, når du kun udskifter BoomerangFoo.dll.",
        "Leave Newtonsoft.Json.dll in place when you only replace BoomerangFoo.dll.",
      ),
    ],
    conflicts: c(
      "Erstatter den samme BoomerangFoo.dll som den originale Chaos Mod. Kør den ikke sammen med Remix, Slaughter House eller 8 Player Mod.",
      "It replaces the same BoomerangFoo.dll as the original Chaos Mod. Do not run it with Remix, Slaughter House, or 8 Player Mod.",
    ),
    links: [
      {
        label: same("GitHub"),
        href: "https://github.com/huseinnabil1997/BoomerangFoo-ChaosMod",
      },
      {
        label: same("Download 0.5.6"),
        href: "https://github.com/huseinnabil1997/BoomerangFoo-ChaosMod/releases/download/v0.5.6/BoomerangFoo-0.5.6.zip",
      },
    ],
    source: "open",
    sourceNote: c(
      "Forken ligger på GitHub under MIT-licens.",
      "The fork is on GitHub under the MIT license.",
    ),
    rank: 2,
  },
  {
    id: "eight",
    name: same("8 Player Mod"),
    authors: same("Shyngyskhan-333"),
    version: same("3.0.0 beta"),
    released: "2026-10-16",
    releasedLabel: c("16. oktober 2026", "16 October 2026"),
    updated: "2026-10-16",
    updatedLabel: c("16. oktober 2026", "16 October 2026"),
    status: "beta",
    categories: ["spillere"],
    summary: c(
      "En selvstændig BepInEx-plugin, der hæver den lokale grænse fra seks til otte spillere. Den rører ikke powerups eller spiltilstande, kun input, UI og spawn.",
      "A standalone BepInEx plugin that raises the local limit from six to eight players. It does not touch powerups or game modes, only input, UI, and spawn.",
    ),
    features: [
      c(
        "Rewired får otte spillere, før InputManager starter, så spiller 7 og 8 har deres eget input.",
        "Rewired gets eight players before InputManager starts, so players 7 and 8 have their own input.",
      ),
      c(
        "Otte lobby-pladser, otte ikoner, en scoretavle der kan være på 1080p, og et podie til otte.",
        "Eight lobby slots, eight icons, a scoreboard that fits on 1080p, and a podium for eight.",
      ),
      c(
        "Ekstra spawn-punkter på 54 af 57 baner, når der er syv eller otte spillere. Holdkampe deler punkterne i to sider.",
        "Extra spawn points on 54 of 57 maps when there are seven or eight players. Team matches split the points into two sides.",
      ),
      c(
        "Med seks eller færre spillere kører spawn-koden ikke.",
        "With six or fewer players the spawn code does not run.",
      ),
      c(
        "Golden Disc får kortere overlevelsestid ved syv og otte spillere.",
        "Golden Disc gets a shorter survival time at seven and eight players.",
      ),
    ],
    install: [
      c(
        "Installér BepInEx 5.4.23.x x64 i spilmappen og start spillet én gang.",
        "Install BepInEx 5.4.23.x x64 in the game folder and start the game once.",
      ),
      c(
        "Hent zippen fra den nyeste udgivelse. Kør install.ps1, eller læg BepInEx\\plugins\\BoomerangFu8P.dll i spillets plugins-mappe.",
        "Download the zip from the newest release. Run install.ps1, or put BepInEx\\plugins\\BoomerangFu8P.dll in the game's plugins folder.",
      ),
      c(
        "Slå XInput fra i spillets indstillinger. XInput stopper ved fire Xbox-controllere. Uden den bruger Rewired Raw Input.",
        "Turn XInput off in the game settings. XInput stops at four Xbox controllers. Without it, Rewired uses Raw Input.",
      ),
    ],
    conflicts: c(
      "Kan ikke køre samtidig med Chaos Mod eller dens forks. De patcher de samme metoder.",
      "It cannot run at the same time as Chaos Mod or its forks. They patch the same methods.",
    ),
    links: [
      {
        label: same("GitHub"),
        href: "https://github.com/Shyngyskhan-333/boomerang-fu-8-player-mod",
      },
      {
        label: same("Download 3.0.0 beta"),
        href: "https://github.com/Shyngyskhan-333/boomerang-fu-8-player-mod/releases/download/v3.0.0/BoomerangFu8P-3.0.0.zip",
      },
    ],
    source: "open",
    sourceNote: c(
      "Kildekoden ligger på GitHub under MIT-licens.",
      "The source is on GitHub under the MIT license.",
    ),
    rank: 3,
  },
  {
    id: "online-2",
    name: c("Online Multiplayer, andet prototype", "Online Multiplayer, second prototype"),
    authors: c("Noob_Kid på Reddit", "Noob_Kid on Reddit"),
    version: same("Prototype 2"),
    released: "2026-07-09",
    releasedLabel: c("9. juli 2026", "9 July 2026"),
    updated: "2026-07-09",
    updatedLabel: c("9. juli 2026", "9 July 2026"),
    status: "prototype",
    categories: ["online", "spillere"],
    summary: c(
      "En online-prototype til Steam-udgaven. Flere lokale spillere og bots på samme maskine, plus tilfældig matchmaking og et lobby-overlay. Boomerang Fu Online på GitHub er en nyere, færdig pakke fra en anden forfatter.",
      "An online prototype for the Steam version. Several local players and bots on the same machine, plus random matchmaking and a lobby overlay. Boomerang Fu Online on GitHub is a newer, finished pack from another author.",
    ),
    features: [
      c(
        "Online-funktioner åbnes med O på tastatur eller START på controller, inde i en lobby.",
        "Online features open with O on a keyboard or START on a controller, inside a lobby.",
      ),
      c(
        "Flere lokale spillere pr. maskine og bots.",
        "Several local players per machine, and bots.",
      ),
      c(
        "Tilfældig matchmaking og ændringer i lobbyens UI.",
        "Random matchmaking and changes to the lobby UI.",
      ),
      c(
        "Kendt fejl: flere lokale spillere kan spawne oven i hinanden i solo-spiltilstande.",
        "Known issue: several local players can spawn on top of each other in solo game modes.",
      ),
      c(
        "En spiller har rapporteret, at den ikke vil køre under Proton.",
        "One player has reported that it will not run under Proton.",
      ),
    ],
    install: [
      c(
        "Installér BepInEx via linket i Reddit-opslaget, start spillet én gang, og luk det igen.",
        "Install BepInEx from the link in the Reddit post, start the game once, and close it again.",
      ),
      c(
        "Læg mod-filen i BepInEx\\plugins. Selve filen ligger som et link i opslaget, ikke på GitHub.",
        "Put the mod file in BepInEx\\plugins. The file itself is a link in the post, not on GitHub.",
      ),
      c(
        "Start spillet og åbn online-menuen med O eller START.",
        "Start the game and open the online menu with O or START.",
      ),
    ],
    compatibility: c(
      "Skrevet til Steam-versionen i juli 2026, altså efter 1.3.7 og før 1.4.0. Den er en prototype, og 1.4.0 fra 3. november 2026 og 1.4.1 fra 19. november kan have ændret de klasser, den hooker.",
      "Written for the Steam version in July 2026, after 1.3.7 and before 1.4.0. It is a prototype, and 1.4.0 from 3 November 2026 and 1.4.1 from 19 November may have changed the classes it hooks.",
    ),
    conflicts: c(
      "Ikke testet sammen med Chaos Mod eller 8 Player Mod. Læg den ikke i samme plugins-mappe som den første prototype eller som Boomerang Fu Online.",
      "Not tested together with Chaos Mod or 8 Player Mod. Do not put it in the same plugins folder as the first prototype or as Boomerang Fu Online.",
    ),
    links: [
      {
        label: c("Reddit-opslag med download", "Reddit post with download"),
        href: "https://www.reddit.com/r/BoomerangFu/comments/1urnyqs/boomerang_fu_online_multiplayer_mod_second/",
      },
    ],
    source: "closed",
    sourceNote: c(
      "Der er ingen offentlig kildekode i det, vi har fundet.",
      "There is no public source code in what we found.",
    ),
    rank: 5,
  },
  {
    id: "online-github",
    name: c("Boomerang Fu Online", "Boomerang Fu Online"),
    authors: same("fraustiz"),
    version: same("2.4.1"),
    released: "2026-11-07",
    releasedLabel: c("7. november 2026", "7 November 2026"),
    updated: "2026-11-07",
    updatedLabel: c("7. november 2026", "7 November 2026"),
    status: "udgivet",
    categories: ["online", "spillere"],
    summary: c(
      "En færdig BepInEx-pakke med vært og klient over Steam eller direkte IP. Én spiller pr. computer og højst fire i alt. Zippen har BepInEx med.",
      "A finished BepInEx pack with host and client play over Steam or direct IP. One player per computer and four at most. The zip includes BepInEx.",
    ),
    features: [
      c(
        "Steam som Spacewar som standard, så invitationer virker, også med et lån fra familiebiblioteket. Steam viser Spacewar, og spilletiden tæller ikke på Boomerang Fu. Det kan slås fra i config-filen.",
        "Steam as Spacewar by default, so invites work, including with a family-library loan. Steam shows Spacewar, and playtime does not count on Boomerang Fu. It can be turned off in the config file.",
      ),
      c(
        "Direkte IP på UDP-port 7777. UPnP åbner porten. Hvis boksen nægter, viser menuen, at porten skal åbnes.",
        "Direct IP on UDP port 7777. UPnP opens the port. If the router refuses, the menu says the port has to be opened.",
      ),
      c(
        "Værten styrer bevægelse, slag, død og boomeranger. De andre ser den samme kamp, med ping plus omkring 0,1 sekund.",
        "The host controls movement, hits, deaths, and boomerangs. The others see the same match, with ping plus about 0.1 seconds.",
      ),
      c(
        "Man kan joine midt i en kamp og kommer ind, når runden slutter. Taber man forbindelsen, kan man joine igen og få sin figur tilbage.",
        "You can join during a match and enter when the round ends. If the connection drops, you can join again and get your character back.",
      ),
      c(
        "Ledige pladser kan være bots. Escape to gange forlader sessionen. Spillet pauser ikke, når vinduet mister fokus.",
        "Free slots can be bots. Escape twice leaves the session. The game does not pause when the window loses focus.",
      ),
      c(
        "Synkroniserer bevægelige vægge, gulve og døre, og de andre kan se rikochetter, når nogen griber en boomerang, parader, afvæbninger, dash og skærmrystelser. Hovedmenuens billede ligger bag online-skærmen.",
        "Synchronises moving walls, floors, and doors, and the others can see ricochets, catches, parries, disarms, dashes, and screen shake. The main menu illustration sits behind the online screen.",
      ),
    ],
    install: [
      c(
        "Hent zippen fra den nyeste udgivelse. Den indeholder BepInEx 5, modden og Spacewar-patcheren.",
        "Download the zip from the newest release. It contains BepInEx 5, the mod, and the Spacewar patcher.",
      ),
      c(
        "Pak hele indholdet ud ved siden af Boomerang Fu.exe, så winhttp.dll og mappen BepInEx ligger der. Overskriv filerne, hvis en ældre udgave allerede ligger der.",
        "Extract the entire contents next to Boomerang Fu.exe, so winhttp.dll and the BepInEx folder sit there. Overwrite the files if an older copy is already there.",
      ),
      c(
        "Start spillet fra Steam. Online-punktet hedder EN LIGNE og ligger under Jouer i hovedmenuen.",
        "Start the game from Steam. The online item is called EN LIGNE and sits under Jouer on the main menu.",
      ),
      c(
        "Alle skal bruge den nyeste udgave.",
        "Everyone needs the newest release.",
      ),
    ],
    conflicts: c(
      "Patcheren sætter spillet til Steam-appen Spacewar, AppID 480. Kør den ikke sammen med Reddit-prototyperne. Den lægger ikke BoomerangFoo.dll ind, og den er ikke testet sammen med Chaos-familien.",
      "The patcher presents the game to Steam as Spacewar, AppID 480. Do not run it with the Reddit prototypes. It does not install BoomerangFoo.dll, and it has not been tested with the Chaos family.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/fraustiz/boomerang-fu-online" },
      {
        label: same("Download 2.4.1"),
        href: "https://github.com/fraustiz/boomerang-fu-online/releases/download/v2.4.1/BoomerangFuOnline-v2.4.1.zip",
      },
      {
        label: same("Releases"),
        href: "https://github.com/fraustiz/boomerang-fu-online/releases",
      },
    ],
    source: "available",
    sourceNote: c(
      "Kildekoden ligger offentligt på GitHub, men repoet har ingen licens. Den er derfor source available, ikke open source: man kan se koden, men ikke bruge den frit.",
      "The source is public on GitHub, but the repo has no license. It is therefore source available, not open source: you can read the code, but not reuse it freely.",
    ),
    rank: 4,
  },
  {
    id: "remix",
    name: same("Boomerang Foo Remix"),
    authors: c("alialyami90, fork af Jeffjewett27", "alialyami90, fork of Jeffjewett27"),
    version: c("Kildekode", "Source"),
    released: "2026-11-13",
    releasedLabel: c("13. november 2026", "13 November 2026"),
    updated: "2026-12-18",
    updatedLabel: c("18. december 2026", "18 December 2026"),
    status: "kildekode",
    categories: ["powerups", "indstillinger", "spiltilstand", "spillere"],
    summary: c(
      "Chaos Mod med egne powerup-regler, Russian Roulette og rettelser, så kampe med syv eller flere figurer kan starte og nå afslutningsskærmen. Der er ingen færdig zip.",
      "Chaos Mod with its own powerup rules, Russian Roulette, and fixes so matches with seven or more figures can start and reach the results screen. There is no finished zip.",
    ),
    features: [
      c(
        "Start-powerups er delt i et gitter til mennesker og et til bots.",
        "Starting powerups are split into a grid for humans and one for bots.",
      ),
      c(
        "Hver side kan have sin egen pulje af powerups fra bøger på banen.",
        "Each side can have its own pool of powerups from books on the map.",
      ),
      c(
        "Hver powerup har en spawn-vægt: Off, Rare, Low, Normal, High eller Very High.",
        "Each powerup has a spawn weight: Off, Rare, Low, Normal, High, or Very High.",
      ),
      c(
        "Russian Roulette: hver runde får alle et tilfældigt sæt powerups, som standard tre, og der spawner ingen flere på banen.",
        "Russian Roulette: every round everyone gets a random set of powerups, three by default, and no more spawn on the map.",
      ),
      c(
        "Powerup-display: menneskers aktuelle powerups vises i hvert sit hjørne. Det kan slås fra i modifier-menuen.",
        "Powerup display: each human's current powerups are shown in their own corner. It can be turned off in the modifier menu.",
      ),
      c(
        "Kampstatistik efter hver runde og på vinder-skærmen. Tabellen fader sammen med replayet, når man trykker R2.",
        "Match stats after every round and on the winner screen. The table fades out with the replay when you press R2.",
      ),
      c(
        "Smid den nyeste powerup med Q eller d-pad ned. De øvrige gives igen, og et skjold beholder de hit, det har tilbage.",
        "Discard the newest powerup with Q or d-pad down. The others are given back, and a shield keeps the hits it has left.",
      ),
      c(
        "Lås sine powerups med E eller d-pad højre. Så bliver nye liggende på banen, ingen kan skubbe en ud, og hver runde starter med det låste sæt. LOCKED vises i hjørnet.",
        "Lock your powerups with E or d-pad right. New ones stay on the map, nothing can push one out, and each round starts with the locked set. LOCKED shows in the corner.",
      ),
      c(
        "Syv eller flere figurer: livbarer og præmiekort bliver oprettet forbi de seks, så runden kan starte og afslutningsskærmen ikke låser. Bots flyttes væk fra menneskers spawn.",
        "Seven or more figures: life bars and award cards are created past the first six, so the round can start and the results screen does not lock. Bots are moved away from human spawns.",
      ),
      c(
        "Resten er den Chaos Mod, forken er taget fra, inklusive de ældre spiltilstande og modifier-menuen.",
        "The rest is the Chaos Mod the fork was taken from, including the older game modes and the modifier menu.",
      ),
    ],
    install: [
      c(
        "Der er ingen GitHub-release. Installér .NET SDK 8 eller nyere én gang.",
        "There is no GitHub release. Install the .NET SDK 8 or newer once.",
      ),
      c(
        "Hent Install-BoomerangFoo.bat fra repoet og dobbeltklik på den. Den henter master, finder spillet via Steam, bygger modden og lægger den ind.",
        "Download Install-BoomerangFoo.bat from the repo and double-click it. It fetches master, finds the game through Steam, builds the mod, and installs it.",
      ),
      c(
        "Første kørsel tager nogle minutter. Loggen havner i %TEMP%\\BoomerangFooRemix-install.log, hvis noget fejler.",
        "The first run takes a few minutes. The log lands in %TEMP%\\BoomerangFooRemix-install.log if something fails.",
      ),
    ],
    conflicts: c(
      "Den lægger sin egen BoomerangFoo.dll ind og erstatter derfor Chaos Mod, stack-forken og Slaughter House.",
      "It installs its own BoomerangFoo.dll and therefore replaces Chaos Mod, the stack fork, and Slaughter House.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/alialyami90/BoomerangFooRemix" },
      {
        label: same("Install-BoomerangFoo.bat"),
        href: "https://github.com/alialyami90/BoomerangFooRemix/blob/master/Install-BoomerangFoo.bat",
      },
      {
        label: c("Seneste commit", "Latest commit"),
        href: "https://github.com/alialyami90/BoomerangFooRemix/commit/a62566a6",
      },
    ],
    source: "open",
    sourceNote: c(
      "Forken af BoomerangFoo ligger på GitHub under MIT-licens.",
      "The fork of BoomerangFoo is on GitHub under the MIT license.",
    ),
    rank: 7,
  },
  {
    id: "gravity",
    name: same("Boomerang Mods"),
    authors: c(
      "acaburaz, oven på Jeffjewett27 og william-spongberg",
      "acaburaz, on top of Jeffjewett27 and william-spongberg",
    ),
    version: c("Kildekode", "Source"),
    released: "2026-11-13",
    releasedLabel: c("13. november 2026", "13 November 2026"),
    updated: "2026-11-13",
    updatedLabel: c("13. november 2026", "13 November 2026"),
    status: "kildekode",
    categories: ["spiltilstand", "powerups", "spillere"],
    summary: c(
      "En ny pakke fra 13. november 2026 med Chaos-tilstandene, Slaughter House, powerup’en Gravity Well og et loft på otte spillere. Readme’en nævner en zip, men der er ingen release.",
      "A new pack from 13 November 2026 with the Chaos modes, Slaughter House, the Gravity Well powerup, and a cap of eight players. The readme mentions a zip, but there is no release.",
    ),
    features: [
      c(
        "Gravity Well: en eksplosion efterlader et lilla felt, der trækker de andre ind mod midten. Varighed, radius og trækstyrke kan sættes i menuen.",
        "Gravity Well: an explosion leaves a purple field that pulls the others toward the centre. Duration, radius, and pull strength can be set in the menu.",
      ),
      c(
        "Slaughter House fra william-spongbergs fork, med liv og respawn-forsinkelse.",
        "Slaughter House from william-spongberg's fork, with lives and a respawn delay.",
      ),
      c(
        "Power Drain, Juggernaut, Survive 'Till Dawn og Team Golden følger med, sammen med de kendte powerup-modifiers.",
        "Power Drain, Juggernaut, Survive 'Till Dawn, and Team Golden come along, together with the familiar powerup modifiers.",
      ),
      c(
        "Loftet er otte spillere i alt, mennesker og bots tilsammen. Spillets eget loft er seks.",
        "The cap is eight players in total, humans and bots together. The game's own cap is six.",
      ),
      c(
        "F1 åbner spillets debug. F2 giver alle levende spillere alle powerups.",
        "F1 opens the game's debug. F2 gives every living player every powerup.",
      ),
    ],
    install: [
      c(
        "Der er ingen release, selv om readme’en skriver, at man skal hente en zip.",
        "There is no release, even though the readme says to download a zip.",
      ),
      c(
        "Klon repoet. Sæt GamePath i src/BoomerangFoo.csproj til spilmappen.",
        "Clone the repo. Set GamePath in src/BoomerangFoo.csproj to the game folder.",
      ),
      c(
        "Byg med dotnet build -c Debug fra mappen src. Buildet kopierer BoomerangFoo.dll ind i BepInEx\\plugins\\BoomerangFoo.",
        "Build with dotnet build -c Debug from the src folder. The build copies BoomerangFoo.dll into BepInEx\\plugins\\BoomerangFoo.",
      ),
    ],
    conflicts: c(
      "Den lægger sin egen BoomerangFoo.dll ind og erstatter Chaos Mod, stack-forken, Remix, Slaughter House og 8 Player Mod.",
      "It installs its own BoomerangFoo.dll and replaces Chaos Mod, the stack fork, Remix, Slaughter House, and 8 Player Mod.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/acaburaz/boomerang-mods" },
    ],
    source: "open",
    sourceNote: c(
      "Kildekoden ligger på GitHub under MIT-licens.",
      "The source is on GitHub under the MIT license.",
    ),
    rank: 8,
  },
  {
    id: "slaughter",
    name: same("Slaughter House"),
    authors: c(
      "william-spongberg, fork af Jeffjewett27",
      "william-spongberg, fork of Jeffjewett27",
    ),
    version: same("0.4.1"),
    released: "2025-03-02",
    releasedLabel: c("2. marts 2025", "2 March 2025"),
    updated: "2025-03-02",
    updatedLabel: c("2. marts 2025", "2 March 2025"),
    status: "foraeldet",
    categories: ["spiltilstand"],
    summary: c(
      "En ældre Chaos-fork, hvis eneste egne tilføjelse er spiltilstanden Slaughter House: holdkamp, hvor man selv sætter antal liv.",
      "An older Chaos fork whose only original addition is the Slaughter House game mode: a team match where you set the number of lives.",
    ),
    features: [
      c(
        "Slaughter House: vælg antal liv. Uendelige liv betyder, at man spiller til kill-grænsen.",
        "Slaughter House: choose the number of lives. Infinite lives means you play until the kill limit.",
      ),
      c(
        "Mindst to liv. Selvmord tæller, og liv nulstilles mellem runder.",
        "At least two lives. Suicide counts, and lives reset between rounds.",
      ),
      c(
        "De ældre Chaos-tilstande fra 0.4.1 følger med: Power Drain, Juggernaut, Survive 'Till Dawn og Team Golden.",
        "The older Chaos modes from 0.4.1 come along: Power Drain, Juggernaut, Survive 'Till Dawn, and Team Golden.",
      ),
      c(
        "Mangler alt, der kom i Chaos Mod efter marts 2025, herunder spilhastighed, tolv bots og 1.3.5-banekortet.",
        "It lacks everything added to Chaos Mod after March 2025, including game speed, twelve bots, and the 1.3.5 map list.",
      ),
    ],
    install: [
      c(
        "Hent zippen fra udgivelsen, og pak den ud ved siden af Boomerang Fu.exe, samme måde som Chaos Mod.",
        "Download the zip from the release and extract it next to Boomerang Fu.exe, the same way as Chaos Mod.",
      ),
      c(
        "Eller læg den vedlagte BoomerangFoo.dll i BepInEx\\plugins\\BoomerangFoo, hvis BepInEx allerede er installeret.",
        "Or put the included BoomerangFoo.dll in BepInEx\\plugins\\BoomerangFoo if BepInEx is already installed.",
      ),
    ],
    conflicts: c(
      "Erstatter BoomerangFoo.dll. Brug den ikke oven i en nyere Chaos-udgivelse.",
      "It replaces BoomerangFoo.dll. Do not use it on top of a newer Chaos release.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/william-spongberg/BoomerangFooMod" },
      {
        label: same("Download 0.4.1"),
        href: "https://github.com/william-spongberg/BoomerangFooMod/releases/download/Release/BoomerangFoo_v0.4.1.zip",
      },
    ],
    source: "open",
    sourceNote: c(
      "Forken af BoomerangFoo ligger på GitHub under MIT-licens.",
      "The fork of BoomerangFoo is on GitHub under the MIT license.",
    ),
    rank: 12,
  },
  {
    id: "online-1",
    name: same("Online Multiplayer, proof of concept"),
    authors: c("Noob_Kid på Reddit", "Noob_Kid on Reddit"),
    version: c("Første prototype", "First prototype"),
    released: "2026-06-14",
    releasedLabel: c("14. juni 2026", "14 June 2026"),
    updated: "2026-06-14",
    updatedLabel: c("14. juni 2026", "14 June 2026"),
    status: "foraeldet",
    categories: ["online"],
    summary: c(
      "Det første offentlige udkast til online-modden. Spilbart ved omkring 100 ms, men visuelle elementer og rotation kunne gå ud af sync, og klienter hang fast på én bane.",
      "The first public draft of the online mod. Playable at about 100 ms, but visual elements and rotation could fall out of sync, and clients stayed stuck on one map.",
    ),
    features: [
      c(
        "Værts-/klient-spil over nettet på Steam-udgaven.",
        "Host and client play over the network on the Steam version.",
      ),
      c(
        "Testet af forfatteren ved cirka 100 ms latenstid.",
        "Tested by the author at about 100 ms of latency.",
      ),
      c(
        "Visuelle effekter og figurens rotation blev ikke altid synkroniseret.",
        "Visual effects and the character's rotation were not always synchronised.",
      ),
      c(
        "Hvis værten valgte en anden bane, blev klienterne på den første, og kampen desyncede.",
        "If the host picked another map, clients stayed on the first one and the match desynced.",
      ),
    ],
    install: [
      c(
        "Samme BepInEx-trin som det andet prototype: installér BepInEx, start spillet én gang, læg filen i BepInEx\\plugins.",
        "The same BepInEx steps as the second prototype: install BepInEx, start the game once, put the file in BepInEx\\plugins.",
      ),
      c(
        "Download-linket står i Reddit-opslaget. Brug det nyere opslag, medmindre du bevidst vil prøve det første udkast.",
        "The download link is in the Reddit post. Use the newer post unless you deliberately want to try the first draft.",
      ),
    ],
    compatibility: c(
      "Afløst af prototypen fra 9. juli 2026. Samme usikkerhed over for spilversion 1.4.0 og 1.4.1.",
      "Superseded by the prototype from 9 July 2026. The same uncertainty about game versions 1.4.0 and 1.4.1.",
    ),
    conflicts: c(
      "Læg ikke begge online-prototyper eller Boomerang Fu Online i plugins-mappen på én gang.",
      "Do not put both online prototypes, or Boomerang Fu Online, in the plugins folder at once.",
    ),
    links: [
      {
        label: c("Reddit-opslag", "Reddit post"),
        href: "https://www.reddit.com/r/BoomerangFu/comments/1u5emr1/boomerang_fu_proof_of_concept_online_multiplayer/",
      },
      {
        label: c("Nyere prototype", "Newer prototype"),
        href: "https://www.reddit.com/r/BoomerangFu/comments/1urnyqs/boomerang_fu_online_multiplayer_mod_second/",
      },
    ],
    source: "closed",
    sourceNote: c(
      "Der er ingen offentlig kildekode i det, vi har fundet.",
      "There is no public source code in what we found.",
    ),
    rank: 13,
  },
  {
    id: "hats",
    name: same("Hat Loader"),
    authors: same("exp111"),
    version: same("1.0.0"),
    released: "2022-12-23",
    releasedLabel: c("23. december 2022", "23 December 2022"),
    updated: "2022-12-23",
    updatedLabel: c("23. december 2022", "23 December 2022"),
    status: "foraeldet",
    categories: ["kosmetik"],
    summary: c(
      "Den ældste offentlige Windows-mod. Den loader egne hatte fra asset bundles: en kube, en cowboyhat og en heksehat fulgte med udgivelsen.",
      "The oldest public Windows mod. It loads custom hats from asset bundles: a cube, a cowboy hat, and a witch hat shipped with the release.",
    ),
    features: [
      c(
        "Egne hatte via en meta.xml og et Unity asset bundle i BepInEx\\plugins\\…\\HatLoader.",
        "Custom hats via a meta.xml and a Unity asset bundle in BepInEx\\plugins\\…\\HatLoader.",
      ),
      c(
        "Hver hat kan skjule hår, sidde på hoved eller ansigt og udelukke figurer.",
        "Each hat can hide hair, sit on the head or the face, and exclude characters.",
      ),
      c(
        "Udgivelsen exp111-Hats.zip indeholder Square, Cowboy og Witch. Witch-modellen er krediteret til et Sketchfab-asset.",
        "The exp111-Hats.zip release contains Square, Cowboy, and Witch. The Witch model is credited to a Sketchfab asset.",
      ),
      c(
        "Selve loader-pluginen ligger som kildekode i repoet. Zippen er hattepakken.",
        "The loader plugin itself is source code in the repo. The zip is the hat pack.",
      ),
    ],
    install: [
      c(
        "Byg HatLoader fra kildekoden mod den BepInEx-version, spillet brugte i 2022, og læg dll’en i BepInEx\\plugins.",
        "Build HatLoader from source against the BepInEx version the game used in 2022, and put the dll in BepInEx\\plugins.",
      ),
      c(
        "Læg hattepakken, så der findes en HatLoader-mappe med meta.xml og bundlerne ved siden af.",
        "Install the hat pack so there is a HatLoader folder with meta.xml and the bundles beside it.",
      ),
      c(
        "Forvent at skulle tilpasse projektet. Spillet er ikke længere den Unity 2019-build, readme’en beskriver.",
        "Expect to adapt the project. The game is no longer the Unity 2019 build the readme describes.",
      ),
    ],
    conflicts: c(
      "Et selvstændigt plugin. Det deler ikke dll-navn med Chaos Mod, men en gammel BepInEx fra 2022 kan ikke blandes med de nye pakker.",
      "A standalone plugin. It does not share a dll name with Chaos Mod, but an old BepInEx from 2022 cannot be mixed with the new packs.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/exp111/BoomerangFuStuff" },
      {
        label: c("Hattepakke 1.0.0", "Hat pack 1.0.0"),
        href: "https://github.com/exp111/BoomerangFuStuff/releases/download/1.0.0/exp111-Hats.zip",
      },
    ],
    source: "available",
    sourceNote: c(
      "Kildekoden ligger offentligt på GitHub, men repoet har ingen licens. Den er derfor source available, ikke open source: man kan se koden, men ikke bruge den frit.",
      "The source is public on GitHub, but the repo has no license. It is therefore source available, not open source: you can read the code, but not reuse it freely.",
    ),
    rank: 14,
  },
  {
    id: "team-mint",
    name: same("Team Mint"),
    authors: c("Nørdic (Scorch), GitHub Nordic-maker", "Nørdic (Scorch), GitHub Nordic-maker"),
    version: same("1.3.46"),
    released: "2026-11-28",
    releasedLabel: c("28. november 2026", "28 November 2026"),
    updated: "2026-11-28",
    updatedLabel: c("28. november 2026", "28 November 2026"),
    status: "udgivet",
    categories: ["spiltilstand"],
    summary: c(
      "Et BepInEx-plugin, der lægger Team Mint ind som et tredje hold ved siden af Spicey og Chill. Repoet har kun README. Selve modden ligger i zippen.",
      "A BepInEx plugin that adds Team Mint as a third team beside Spicey and Chill. The repo only has a README. The mod itself is in the zip.",
    ),
    features: [
      c(
        "Et holdområde på Pick Teams. Controlleren går ned for at vælge Mint og op for at komme tilbage. Venstre og højre vælger stadig Spicey og Chill.",
        "A team area on Pick Teams. The controller moves down to choose Mint and up to go back. Left and right still choose Spicey and Chill.",
      ),
      c(
        "En kamp kan bruge to af holdene eller alle tre. Den kan starte, når alle klar-spillere og bots har et hold, og mindst to hold er i brug.",
        "A match can use two of the teams or all three. It can start when every ready player and bot has a team, and at least two teams are in use.",
      ),
      c(
        "Y skifter mellem fire bot-tilstande: Bots Join Both Teams, Bots Join Chill, Bots Join Spicey og Bots Join Mint.",
        "Y cycles four bot modes: Bots Join Both Teams, Bots Join Chill, Bots Join Spicey, and Bots Join Mint.",
      ),
      c(
        "Egne farver, et banner og et trekantet point-ikon. Den automatiske botfordeling fordeler bots på Spicy, Chill og Mint, og stopper med at flytte dem rundt i lobbyen.",
        "Its own colors, a banner, and a triangle score icon. Automatic bot balancing spreads bots across Spicy, Chill, and Mint, and stops them from shuffling around the lobby.",
      ),
    ],
    install: [
      c(
        "Installér BepInEx, hvis det ikke allerede er i spillets mappe, og start spillet én gang.",
        "Install BepInEx if it is not already in the game folder, and start the game once.",
      ),
      c(
        "Hent zippen fra den nyeste udgivelse, og pak den ud. Kopiér mappen Team Mint fra Plugins ind i BepInEx\\plugins, så stien bliver BepInEx\\plugins\\Team Mint\\.",
        "Download the zip from the newest release and extract it. Copy the Team Mint folder from Plugins into BepInEx\\plugins, so the path becomes BepInEx\\plugins\\Team Mint\\.",
      ),
      c(
        "Mappen skal indeholde BoomerangFuThirdTeam-dll’en, TeamMintBanner.png, MintTriangleFlag.png, info.json og preview.png. Fjern en ældre Team Mint- eller Third Team-dll først.",
        "The folder must contain the BoomerangFuThirdTeam dll, TeamMintBanner.png, MintTriangleFlag.png, info.json, and preview.png. Remove an older Team Mint or Third Team dll first.",
      ),
    ],
    conflicts: c(
      "Dll’en hedder ikke BoomerangFoo.dll, så den erstatter ikke Chaos-familien. Fjern en ældre Team Mint- eller Third Team-dll. info.json peger på preview.png, men filen i zippen hedder prevew.png.",
      "The dll is not named BoomerangFoo.dll, so it does not replace the Chaos family. Remove an older Team Mint or Third Team dll. info.json points at preview.png, but the file in the zip is named prevew.png.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/Nordic-maker/Boomerang-Fu-Team-Mint" },
      {
        label: c("Hent 1.3.46", "Download 1.3.46"),
        href: "https://github.com/Nordic-maker/Boomerang-Fu-Team-Mint/releases/download/v1.3.46/Team.Mint.Public.v1.3.46.zip",
      },
    ],
    source: "closed",
    sourceNote: c(
      "Repoet har ingen offentlig kildekode.",
      "The repo has no public source code.",
    ),
    rank: 6,
  },
  {
    id: "manager",
    name: same("Mod Manager"),
    authors: same("Vulcan5757"),
    version: same("1.0.0"),
    released: "2026-11-25",
    releasedLabel: c("25. november 2026", "25 November 2026"),
    updated: "2026-11-25",
    updatedLabel: c("25. november 2026", "25 November 2026"),
    status: "udgivet",
    categories: ["vaerktoej"],
    summary: c(
      "Et BepInEx-plugin, der tænder og slukker andre mods inde i spillet, genstarter spillet, så ændringen træder i kraft, og kan vise forhåndsvisning og beskrivelse. Det har controller-styring.",
      "A BepInEx plugin that turns other mods on and off inside the game, restarts the game so the change takes effect, and can show a preview and a description. It has controller support.",
    ),
    features: [
      c(
        "Hver mod skal ligge i sin egen mappe med en info.json. En forhåndsvisning skal hedde det, info.json peger på.",
        "Each mod has to sit in its own folder with an info.json. A preview has to use the name info.json points at.",
      ),
      c(
        "Readme’en nævner en senere online-katalog og opdateringstjek. Det er ikke med endnu.",
        "The readme mentions a later online catalog and update check. That is not in it yet.",
      ),
    ],
    install: [
      c(
        "Installér BepInEx, hvis det ikke allerede er i spillets mappe, og start spillet én gang.",
        "Install BepInEx if it is not already in the game folder, and start the game once.",
      ),
      c(
        "Hent mappen fra repoet med B-Fu Mod Manager.dll, info.json og preview.png, og læg den i BepInEx\\plugins.",
        "Download the folder from the repo with B-Fu Mod Manager.dll, info.json, and preview.png, and place it in BepInEx\\plugins.",
      ),
    ],
    conflicts: c(
      "Filen hedder ikke BoomerangFoo.dll, så den erstatter ikke Chaos-familien. Den er lavet til at ligge ved siden af andre plugins og slå dem til og fra.",
      "The file is not named BoomerangFoo.dll, so it does not replace the Chaos family. It is made to sit beside other plugins and turn them on and off.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/Vulcan5757/B-Fu-Mod-Manager" },
      {
        label: c("Nyeste udgivelse", "Newest release"),
        href: "https://github.com/Vulcan5757/B-Fu-Mod-Manager/releases/latest",
      },
    ],
    source: "closed",
    sourceNote: c(
      "Repoet har ingen offentlig kildekode. Der ligger en DLL, info.json og en forhåndsvisning.",
      "The repo has no public source code. It holds a DLL, info.json and a preview image.",
    ),
    rank: 10,
  },
  {
    id: "speedrun",
    name: c("Speedrun Timer", "Speedrun Timer"),
    authors: same("Vulcan5757"),
    version: same("1.1.0"),
    released: "2026-11-25",
    releasedLabel: c("25. november 2026", "25 November 2026"),
    updated: "2026-11-25",
    updatedLabel: c("25. november 2026", "25 November 2026"),
    status: "udgivet",
    categories: ["vaerktoej"],
    summary: c(
      "Et lille BepInEx-plugin til speedrunnere. Det starter og stopper automatisk spillets timer ud fra speedrun.com-reglerne og har hurtig reset.",
      "A small BepInEx plugin for speedrunners. It starts and stops an in-game timer automatically according to speedrun.com rules and includes fast reset.",
    ),
    features: [
      c(
        "Timeren starter og stopper automatisk efter reglerne på speedrun.com-siden.",
        "The timer starts and stops automatically according to the rules on the speedrun.com page.",
      ),
      c(
        "Tryk + på controller for at gå tilbage til karaktervalget.",
        "Press + on a controller to reset quickly to character selection.",
      ),
      c(
        "I Any% går reset til en sejerskærm fra den aktuelle session, så man kan trykke REMATCH. Det virker først, når man har gennemført ét helt Any%-run i sessionen.",
        "In Any%, reset goes to a win screen from the current session so you can press REMATCH. That only works after one full Any% run in the session.",
      ),
      c(
        "Timeren kan være få frames forkert; den er ikke et uafhængigt automatiseret speedrun-verifikationsværktøj.",
        "The timer can be a few frames off; it is not an independent automated speedrun verification tool.",
      ),
    ],
    install: [
      c(
        "Installér BepInEx, hvis det ikke allerede er i spillets mappe.",
        "Install BepInEx if it is not already in the game folder.",
      ),
      c(
        "Hent mappen fra repoet med Speedrunning Mod.dll, info.json og preview.png, og læg den i BepInEx\\plugins.",
        "Download the folder from the repo with Speedrunning Mod.dll, info.json, and preview.png, and place it in BepInEx\\plugins.",
      ),
      c(
        "info.json og preview.png er til Mod Manager. Omdøb dll’en til .disabled for at deaktivere den.",
        "info.json and preview.png are for Mod Manager. Rename the dll to .disabled to disable it.",
      ),
    ],
    conflicts: c(
      "Et selvstændigt plugin. Filen hedder ikke BoomerangFoo.dll, så den erstatter ikke Chaos-familien.",
      "A standalone plugin. The file is not named BoomerangFoo.dll, so it does not replace the Chaos family.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/Vulcan5757/B-Fu-Speedrunning-Mod" },
      {
        label: c("Nyeste udgivelse", "Newest release"),
        href: "https://github.com/Vulcan5757/B-Fu-Speedrunning-Mod/releases/latest",
      },
      {
        label: c("Speedrun.com", "Speedrun.com"),
        href: "https://www.speedrun.com/boomerang_fu",
      },
    ],
    source: "closed",
    sourceNote: c(
      "Repoet har ingen offentlig kildekode. Der ligger en DLL, info.json og en forhåndsvisning.",
      "The repo has no public source code. It holds a DLL, info.json and a preview image.",
    ),
    rank: 9,
  },
  {
    id: "always-storm",
    name: same("Always Storm"),
    authors: c("Nørdic (Scorch), GitHub Nordic-maker", "Nørdic (Scorch), GitHub Nordic-maker"),
    version: same("1.0.0"),
    released: "2026-12-01",
    releasedLabel: c("1. december 2026", "1 December 2026"),
    updated: "2026-12-01",
    updatedLabel: c("1. december 2026", "1 December 2026"),
    status: "udgivet",
    categories: ["kosmetik"],
    summary: c(
      "Et BepInEx-plugin, der giver stormvejr på alle baner i Boomerang Fu. Der findes også en valgfri Rain Only-version med regn uden torden og lyn.",
      "A BepInEx plugin that adds storm weather to every level in Boomerang Fu. There is also an optional Rain Only version with rain but no thunder or lightning.",
    ),
    features: [
      c(
        "Regn, mørk himmel, torden og lyn på alle baner i hovedudgaven.",
        "Rain, dark skies, thunder, and lightning on every level in the main version.",
      ),
      c(
        "Rain Only giver regn på alle baner uden torden, lyn eller den fulde stormstemning.",
        "Rain Only adds rain to every level without thunder, lightning, or the full storm atmosphere.",
      ),
      c(
        "Readme’en siger, at Rain Only skaber en vejrtilstand, som ikke normalt forekommer i spillet.",
        "The readme says Rain Only creates a weather state that does not normally occur in the game.",
      ),
    ],
    install: [
      c(
        "Installér BepInEx 5, og start spillet én gang.",
        "Install BepInEx 5 and start the game once.",
      ),
      c(
        "Hent Always Storm-zippen til hovedudgaven, eller Rain Only-zippen til Rain Only, under Assets på den nyeste udgivelse.",
        "Download the Always Storm zip for the main version, or the Rain Only zip for Rain Only, from Assets on the newest release.",
      ),
      c(
        "Læg den ene DLL fra zippen i Boomerang Fu\\BepInEx\\plugins: B-FuAlwaysStorm.dll eller B-FuAlwaysRainONLY.dll.",
        "Place one DLL from the zip in Boomerang Fu\\BepInEx\\plugins: B-FuAlwaysStorm.dll or B-FuAlwaysRainONLY.dll.",
      ),
    ],
    conflicts: c(
      "Installér kun én af de to vejr-DLL’er ad gangen. Readme’en siger, at de ikke må ligge i plugins-mappen sammen.",
      "Install only one of the two weather DLLs at a time. The readme says they must not sit together in the plugins folder.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/Nordic-maker/Boomerang-Fu-Always-Storm" },
      {
        label: c("Hent Always Storm 1.0.0", "Download Always Storm 1.0.0"),
        href: "https://github.com/Nordic-maker/Boomerang-Fu-Always-Storm/releases/download/v1.0.0/B-Fu-Always-Storm-v1.0.0.zip",
      },
      {
        label: c("Hent Rain Only 1.0.0", "Download Rain Only 1.0.0"),
        href: "https://github.com/Nordic-maker/Boomerang-Fu-Always-Storm/releases/download/v1.0.0/B-Fu-Rain-Only-v1.0.0.zip",
      },
    ],
    source: "closed",
    sourceNote: c(
      "Repoet har ingen offentlig kildekode. Der er kun en readme, og DLL’erne ligger i releasen.",
      "The repo has no public source code. It has only a readme, and the DLLs are in the release.",
    ),
    rank: 11,
  },
  {
    id: "players8",
    name: same("Players8"),
    authors: same("blbl25522-design"),
    version: same("1.1.0"),
    released: "2026-12-06",
    releasedLabel: c("6. december 2026", "6 December 2026"),
    updated: "2026-12-06",
    updatedLabel: c("6. december 2026", "6 December 2026"),
    status: "udgivet",
    categories: ["spillere"],
    summary: c(
      "Hæver lokalt flerspiller fra 6 til 8 spillere: lobby, HUD, pointskærme og spawn-punkter på banerne. Zippen har BepInEx med.",
      "Raises local multiplayer from 6 to 8 players: lobby, HUD, score screens, and spawn points on the maps. The zip includes BepInEx.",
    ),
    features: [
      c(
        "Op til 8 controllere. Tastaturet tæller som én spiller.",
        "Up to 8 controllers. The keyboard counts as one player.",
      ),
      c(
        "Ekstra spawn-punkter lægges på sikkert underlag på baner lavet til 6, inden for banen og inden for rækkevidde af de oprindelige spawns. Readme’en siger, at det er tjekket på alle 78 baner.",
        "Extra spawn points are placed on safe ground on maps made for 6, inside the map and within reach of the original spawns. The readme says this was checked on all 78 maps.",
      ),
      c(
        "MaxPlayers i BepInEx\\config\\com.local.boomerangfu.players8.cfg kan sættes fra 6 til 8.",
        "MaxPlayers in BepInEx\\config\\com.local.boomerangfu.players8.cfg can be set from 6 to 8.",
      ),
    ],
    install: [
      c(
        "Hent Players8-zippen fra den nyeste udgivelse.",
        "Download the Players8 zip from the newest release.",
      ),
      c(
        "Pak hele indholdet ud i spilmappen, så BepInEx ligger ved siden af Boomerang Fu.exe.",
        "Extract the entire contents into the game folder, so BepInEx sits next to Boomerang Fu.exe.",
      ),
      c(
        "Start spillet og tilslut op til 8 controllere.",
        "Start the game and connect up to 8 controllers.",
      ),
    ],
    conflicts: c(
      "Kør den ikke sammen med 8 Player Mod. Begge hæver antallet af lokale spillere. Afinstallation sletter winhttp.dll, doorstop_config.ini og hele BepInEx-mappen, også andre plugins der ligger der.",
      "Do not run it with 8 Player Mod. Both raise the local player count. Uninstalling deletes winhttp.dll, doorstop_config.ini, and the whole BepInEx folder, including other plugins that sit there.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/blbl25522-design/BoomerangFu-Mods" },
      {
        label: same("Download Players8_MOD_v1.1.0.zip"),
        href: "https://github.com/blbl25522-design/BoomerangFu-Mods/releases/download/v1.2.0/Players8_MOD_v1.1.0.zip",
      },
    ],
    source: "open",
    sourceNote: c(
      "Kildekoden ligger i repoet under MIT-licens.",
      "The source is in the repo under the MIT license.",
    ),
    rank: 16,
  },
  {
    id: "hideseek",
    name: same("HideSeekPlus"),
    authors: same("blbl25522-design"),
    version: same("1.3.1"),
    released: "2026-12-06",
    releasedLabel: c("6. december 2026", "6 December 2026"),
    updated: "2026-12-06",
    updatedLabel: c("6. december 2026", "6 December 2026"),
    status: "udgivet",
    categories: ["spiltilstand"],
    summary: c(
      "Udbygning af gemmeleg for dem, der gemmer sig: en fløjt der ryster forklædningen, bonuspoint for risiko, lidt mere flugtfart og et kort sprint. I almindelige kampe kan cirkel-knappen forvandle en til en genstand.",
      "Hide and Seek upgrades for hiders: a whistle that shakes the disguise, risk bonus points, a bit more escape speed, and a short sprint. In ordinary matches the circle button can turn you into an object.",
    ),
    features: [
      c(
        "Fløjt med Circle, B eller Q. Lyden er retningsbestemt, forklædningen ryster lidt, og der er 3 sekunders pause.",
        "Whistle with Circle, B, or Q. The sound is positional, the disguise shakes a little, and there is a 3 second cooldown.",
      ),
      c(
        "Risikobonus på +1, hvis den der gemmer sig overlever runden: fløjtet 3 gange, eller skiftet til en anden genstand mens søgeren jagter.",
        "A risk bonus of +1 if the hider survives the round: whistled 3 times, or changed into another object while the seeker hunts.",
      ),
      c(
        "Flugtfart 38 % af normal, mod spillets 33 %. Sprint holder Dash inde i søgefasen: omkring 80 % fart, 1,2 sekunders stamina, fyldes op på 8 sekunder.",
        "Escape speed is 38% of normal, against the game's 33%. Sprint holds Dash during the seeking phase: about 80% speed, 1.2 seconds of stamina, refilling in 8 seconds.",
      ),
      c(
        "I free-for-all og holdkampe forvandler Circle, B eller Q figuren til en genstand. Tryk igen, bevæg dig hurtigt, eller angrib for at komme ud.",
        "In free-for-all and team matches, Circle, B, or Q turns the figure into an object. Press again, move fast, or attack to come out.",
      ),
    ],
    install: [
      c(
        "Kræver BepInEx 5. Players8 har den med, ellers skal den installeres først.",
        "Requires BepInEx 5. Players8 includes it, otherwise install that first.",
      ),
      c(
        "Hent HideSeekPlus-zippen fra den nyeste udgivelse. Den ligger samme sted som Players8.",
        "Download the HideSeekPlus zip from the newest release. It is in the same place as Players8.",
      ),
      c(
        "Pak den ud i spilmappen, oven i den mappe Players8 allerede ligger i.",
        "Extract it into the game folder, on top of the folder Players8 is already in.",
      ),
    ],
    conflicts: c(
      "Den lægger ikke BoomerangFoo.dll ind. Filen hedder HideSeekPlus og kan ligge ved siden af andre plugins. Afinstallation af Players8 sletter hele BepInEx-mappen og dermed også denne.",
      "It does not install BoomerangFoo.dll. The file is named HideSeekPlus and can sit next to other plugins. Uninstalling Players8 deletes the whole BepInEx folder and this mod with it.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/blbl25522-design/BoomerangFu-Mods" },
      {
        label: same("Download HideSeekPlus_v1.3.1.zip"),
        href: "https://github.com/blbl25522-design/BoomerangFu-Mods/releases/download/v1.2.0/HideSeekPlus_v1.3.1.zip",
      },
    ],
    source: "open",
    sourceNote: c(
      "Kildekoden ligger i samme repo som Players8, under MIT-licens.",
      "The source is in the same repo as Players8, under the MIT license.",
    ),
    rank: 17,
  },
  {
    id: "arabic",
    name: c("Arabisk oversættelse", "Arabic translation"),
    authors: same("blbl25522-design"),
    version: same("1.0.0"),
    released: "2026-12-06",
    releasedLabel: c("6. december 2026", "6 December 2026"),
    updated: "2026-12-06",
    updatedLabel: c("6. december 2026", "6 December 2026"),
    status: "udgivet",
    categories: ["sprog"],
    summary: c(
      "Tilføjer arabisk som sprog i Steam-udgaven. Menu, indstillinger, spiltilstande, figurer, evner og kamptekster er oversat. Navnene i credits bliver på engelsk.",
      "Adds Arabic as a language in the Steam version. The menu, settings, game modes, characters, abilities, and match texts are translated. The names in the credits stay in English.",
    ),
    features: [
      c(
        "432 tekster, heraf 382 oversat. Skriften går fra højre mod venstre med sammensatte bogstaver, og lange tekster deles over to linjer.",
        "432 texts, of which 382 are translated. The script runs right to left with joined letters, and long texts split across two lines.",
      ),
      c(
        "Skrifttypen er Segoe UI Bold, som følger med Windows, så der ikke skal hentes en skrifttype.",
        "The font is Segoe UI Bold, which comes with Windows, so no font download is needed.",
      ),
      c(
        "Oversættelsen ligger i ar.tsv og kan rettes i en teksteditor. Gem som UTF-8 og start spillet igen.",
        "The translation lives in ar.tsv and can be edited in a text editor. Save as UTF-8 and start the game again.",
      ),
    ],
    install: [
      c(
        "Kræver BepInEx 5. Players8 har den med, ellers hentes BepInEx 5.4 x64 og pakkes ud i spilmappen.",
        "Requires BepInEx 5. Players8 includes it, otherwise download BepInEx 5.4 x64 and extract it into the game folder.",
      ),
      c(
        "Hent ArabicBF-zippen fra den nyeste udgivelse, og pak den ud i spilmappen.",
        "Download the ArabicBF zip from the newest release and extract it into the game folder.",
      ),
      c(
        "Start spillet og vælg Options, Language, العربية.",
        "Start the game and choose Options, Language, العربية.",
      ),
    ],
    conflicts: c(
      "Den lægger ikke BoomerangFoo.dll ind. Mappen er BepInEx\\plugins\\ArabicBF, og modden fjernes ved at slette den mappe.",
      "It does not install BoomerangFoo.dll. The folder is BepInEx\\plugins\\ArabicBF, and the mod is removed by deleting that folder.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/blbl25522-design/BoomerangFu-Mods" },
      {
        label: same("Download ArabicBF_v1.0.0.zip"),
        href: "https://github.com/blbl25522-design/BoomerangFu-Mods/releases/download/v1.2.0/ArabicBF_v1.0.0.zip",
      },
    ],
    source: "open",
    sourceNote: c(
      "Kildekoden ligger på GitHub under MIT-licens.",
      "The source is on GitHub under the MIT license.",
    ),
    rank: 18,
  },
  {
    id: "halloween",
    name: same("Halloween Hide & Seek"),
    authors: same("IcecreamlolFu"),
    version: c("Ukendt version", "Unknown version"),
    released: "2026-11-25",
    releasedLabel: c("25. november 2026", "25 November 2026"),
    updated: "2026-12-13",
    updatedLabel: c("13. december 2026", "13 December 2026"),
    source: "closed",
    sourceNote: c(
      "Repoet har ingen offentlig kildekode. Der er kun Halloween.dll, ingen readme og ingen release.",
      "The repo has no public source code. It has only Halloween.dll, no readme, and no release.",
    ),
    status: "udgivet",
    categories: ["spiltilstand"],
    summary: c(
      "Et BepInEx-plugin med en Halloween-tilstand til gemmeleg. Den tilføjer en Halloween-knap i spiltilstandsmenuen, Halloween-stemning med tåge og slik, der kan samles op under runden. Repoet har ingen readme, så beskrivelsen bygger på filen.",
      "A BepInEx plugin with a Halloween hide and seek mode. It adds a Halloween button to the game mode menu, Halloween mood with fog, and candy that can be collected during the round. The repo has no readme, so this description is based on the file.",
    ),
    features: [
      c(
        "Halloween-knap i spiltilstandsmenuen. Når den vælges, slås Halloween-tilstanden til, og en anden spiltilstand slår den fra igen.",
        "A Halloween button in the game mode menu. Choosing it turns on Halloween mode, and choosing another game mode turns it off again.",
      ),
      c(
        "Halloween-stemning med 3D-tåge, der sættes op, når en Halloween-runde starter.",
        "Halloween mood with 3D fog, set up when a Halloween round starts.",
      ),
      c(
        "Slik kan dukke op og samles op under runden.",
        "Candy can appear and be collected during the round.",
      ),
    ],
    install: [
      c(
        "Kræver BepInEx 5 x64. Installer det selv, og start spillet én gang, før plugin-filen lægges i BepInEx\\plugins.",
        "Requires BepInEx 5 x64. Install it yourself and start the game once before the plugin file goes in BepInEx\\plugins.",
      ),
      c(
        "Hent Halloween.dll fra repoet og læg den i BepInEx\\plugins.",
        "Download Halloween.dll from the repo and put it in BepInEx\\plugins.",
      ),
      c(
        "Start spillet igen. Halloween-knappen findes i spiltilstandsmenuen.",
        "Start the game again. The Halloween button is in the game mode menu.",
      ),
    ],
    conflicts: c(
      "Den lægger ikke BoomerangFoo.dll ind. Den patcher menuen og rundeovergangene med Harmony, så den kan give fejl sammen med andre mods, der ændrer de samme metoder. Prøv den alene første gang.",
      "It does not install BoomerangFoo.dll. It patches the menu and round transitions with Harmony, so it can cause errors with other mods that change the same methods. Try it alone the first time.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/IcecreamlolFu/Boomerang-Fu-Halloween-mod" },
      {
        label: same("Download Halloween.dll"),
        href: "https://github.com/IcecreamlolFu/Boomerang-Fu-Halloween-mod/raw/main/Halloween.dll",
      },
    ],
    rank: 19,
  },
  {
    id: "alldisguises",
    name: same("AllDisguises"),
    authors: same("blbl25522-design"),
    version: same("1.0.0"),
    released: "2026-12-14",
    releasedLabel: c("14. december 2026", "14 December 2026"),
    updated: "2026-12-14",
    updatedLabel: c("14. december 2026", "14 December 2026"),
    source: "open",
    sourceNote: c(
      "Kildekoden ligger i samme repo som Players8, under MIT-licens.",
      "The source is in the same repo as Players8, under the MIT license.",
    ),
    status: "udgivet",
    categories: ["spiltilstand"],
    summary: c(
      "Et BepInEx-plugin til Hide and Seek. Når en skjult spiller skifter forklædning, kan den vælge en af spillets 26 objektformer og ikke kun dem, der findes på banen.",
      "A BepInEx plugin for Hide and Seek. When a hider changes disguise, it can pick any of the game's 26 object shapes, not only the ones on the current map.",
    ),
    features: [
      c(
        "Skift af forklædning cykler gennem alle 26 objektformer, også dem der ikke findes på den aktuelle bane.",
        "Changing disguise cycles through all 26 object shapes, including ones that are not on the current map.",
      ),
      c(
        "Den første forklædning passer stadig til banen, så den skjulte spiller falder ind. Med indstillingen AnyShapeAtStart bliver den første også tilfældig.",
        "The first disguise still matches the map, so the hider blends in. With the AnyShapeAtStart setting, the first one is random too.",
      ),
    ],
    install: [
      c(
        "Kræver BepInEx 5. Players8 har den med, ellers skal den installeres først.",
        "Requires BepInEx 5. Players8 includes it, otherwise install that first.",
      ),
      c(
        "Hent AllDisguises-zippen fra den nyeste udgivelse, og pak den ud i spilmappen. Filen ligger i BepInEx\\plugins\\AllDisguises\\AllDisguises.dll.",
        "Download the AllDisguises zip from the newest release and extract it into the game folder. The file goes in BepInEx\\plugins\\AllDisguises\\AllDisguises.dll.",
      ),
    ],
    conflicts: c(
      "Den lægger ikke BoomerangFoo.dll ind, så den erstatter ikke Chaos-familien. Den er ikke testet sammen med HideSeekPlus, selvom begge er lavet til Hide and Seek.",
      "It does not install BoomerangFoo.dll, so it does not replace the Chaos family. It has not been tested together with HideSeekPlus, even though both are made for Hide and Seek.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/blbl25522-design/BoomerangFu-Mods" },
      {
        label: same("Download AllDisguises_v1.0.0.zip"),
        href: "https://github.com/blbl25522-design/BoomerangFu-Mods/releases/download/v1.2.0/AllDisguises_v1.0.0.zip",
      },
    ],
    rank: 20,
  },
  {
    id: "online-zd",
    name: same("Boomerang Fu Online (ZDStudios)"),
    authors: same("ZDStudios"),
    version: same("0.4.0"),
    released: "2026-12-21",
    releasedLabel: c("21. december 2026", "21 December 2026"),
    updated: "2026-12-21",
    updatedLabel: c("21. december 2026", "21 December 2026"),
    status: "udgivet",
    categories: ["online", "spillere"],
    summary: c(
      "Online-multiplayer bygget ind i spillets egne menuer under Start, Online Multiplayer. Quick Play giver en kode uden server, eller man kan køre sin egen relay-server med lobbyer. Op til 8 i alt med én spiller pr. computer.",
      "Online multiplayer built into the game's own menus under Start, Online Multiplayer. Quick Play gives a code with no server, or you can host your own relay server with lobbies. Up to 8 in total, one player per computer.",
    ),
    features: [
      c(
        "Quick Play: værten får en kode med PIN, som vennerne indsætter. Modden henter Cloudflares program cloudflared, ca. 55 MB, første gang. Alt lukker, når værten går.",
        "Quick Play: the host gets a code with a PIN that friends paste in. The mod downloads Cloudflare's cloudflared helper, about 55 MB, the first time. Everything closes when the host leaves.",
      ),
      c(
        "Egen dedikeret server i Go eller Docker med offentlige og private lobbyer, som man joiner med en kode på fire bogstaver.",
        "Your own dedicated server in Go or Docker with public and private lobbies, joined with a four-letter code.",
      ),
      c(
        "Spillets egen figurskærm med hatte, kostumer og DLC-figurer. Værten vælger bane med forhåndsvisning og kan tilføje bots.",
        "The game's own character screen with hats, costumes, and DLC characters. The host picks the map with a preview and can add bots.",
      ),
      c(
        "Kun Death Match, alene eller i hold. Powerups er slået fra, og Golden Boomerang og Hide and Seek virker ikke endnu.",
        "Death Match only, solo or teams. Powerups are off, and Golden Boomerang and Hide and Seek do not work yet.",
      ),
    ],
    install: [
      c(
        "Hent zippen fra den nyeste udgivelse, pak den ud og dobbeltklik på BoomerangFuOnline-Setup.exe. Den finder spillet og har BepInEx med.",
        "Download the zip from the newest release, extract it, and double-click BoomerangFuOnline-Setup.exe. It finds the game and includes BepInEx.",
      ),
      c(
        "Start spillet og vælg Start, Online Multiplayer. Brug Quick Play eller Dedicated server.",
        "Start the game and choose Start, Online Multiplayer. Use Quick Play or Dedicated server.",
      ),
      c(
        "Kør setup igen og tryk Uninstall for at fjerne det hele.",
        "Run the setup again and press Uninstall to remove everything.",
      ),
    ],
    conflicts: c(
      "Kør kun én online-mod ad gangen. Den lægger ikke BoomerangFoo.dll ind, og den er ikke testet sammen med Chaos-familien. Spiltrafikken er ikke krypteret.",
      "Run only one online mod at a time. It does not install BoomerangFoo.dll, and it has not been tested with the Chaos family. Game traffic is not encrypted.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/ZDStudios/boomerang-fu-online" },
      {
        label: same("Download BoomerangFuOnline-v0.4.0.zip"),
        href: "https://github.com/ZDStudios/boomerang-fu-online/releases/download/v0.4.0/BoomerangFuOnline-v0.4.0.zip",
      },
    ],
    source: "available",
    sourceNote: c(
      "Kildekoden ligger offentligt på GitHub, men repoet har ingen licens. Den er derfor source available, ikke open source: man kan se koden, men ikke bruge den frit.",
      "The source is public on GitHub, but the repo has no license. It is therefore source available, not open source: you can read the code, but not reuse it freely.",
    ),
    rank: 21,
  },
  {
    id: "online-coop",
    name: same("BoomerangFu-coop"),
    authors: same("Kagarinokirie1"),
    version: same("5.2.0"),
    released: "2026-12-21",
    releasedLabel: c("21. december 2026", "21 December 2026"),
    updated: "2026-12-21",
    updatedLabel: c("21. december 2026", "21 December 2026"),
    status: "udgivet",
    categories: ["online", "spillere"],
    summary: c(
      "Online-mod med et F1-panel, hvor værten opretter rummet, sætter reglerne og styrer kampen. Op til 6 pladser med mennesker og CPU-spillere, og hver computer kan have flere lokale spillere. Panelet og readme'en er på kinesisk.",
      "An online mod with an F1 panel where the host creates the room, sets the rules, and runs the match. Up to 6 seats for humans and CPU players, and each computer can have several local players. The panel and readme are in Chinese.",
    ),
    features: [
      c(
        "Free-for-all, hold, gemmeleg og Golden Boomerang. Værten tilføjer CPU-spillere med let, middel eller svær.",
        "Free-for-all, teams, hide and seek, and Golden Boomerang. The host adds CPU players on easy, medium, or hard.",
      ),
      c(
        "Forbindelse via lokalnet, direkte IP på UDP-port 27111, en tunnel som SakuraFrp eller Steam P2P mellem venner, også blandet.",
        "Connect over LAN, direct IP on UDP port 27111, a tunnel such as SakuraFrp, or Steam P2P between friends, also mixed.",
      ),
      c(
        "Kun baner, som alle i rummet ejer, kan spilles. DLC-hatte vises kun, hvis alle har pakken.",
        "Only maps that everyone in the room owns can be played. DLC hats show only when everyone has the pack.",
      ),
    ],
    install: [
      c(
        "Første gang: hent Full-zippen fra den nyeste udgivelse og pak den ud i spilmappen. Den har BepInEx 5 med.",
        "First time: download the Full zip from the newest release and extract it into the game folder. It includes BepInEx 5.",
      ),
      c(
        "Har du allerede BepInEx 5, så hent Update-zippen og læg dens BepInEx-mappe oven i spilmappen.",
        "If you already have BepInEx 5, download the Update zip and merge its BepInEx folder into the game folder.",
      ),
      c(
        "Start spillet og tryk F1 i hovedmenuen. Alle i rummet skal bruge samme version.",
        "Start the game and press F1 on the main menu. Everyone in the room needs the same version.",
      ),
    ],
    conflicts: c(
      "Filen hedder BoomerangFuOnline.dll og ikke BoomerangFoo.dll. Kør kun én online-mod ad gangen. UDP-indgangen tjekker ikke Steam-venner, så del ikke din IP offentligt.",
      "The file is BoomerangFuOnline.dll, not BoomerangFoo.dll. Run only one online mod at a time. The UDP entry does not check Steam friends, so do not share your IP publicly.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/Kagarinokirie1/BoomerangFu-coop" },
      {
        label: same("Download BoomerangFuOnline-5.2.0-Full.zip"),
        href: "https://github.com/Kagarinokirie1/BoomerangFu-coop/releases/download/v5.2.0/BoomerangFuOnline-5.2.0-Full.zip",
      },
      {
        label: same("Download BoomerangFuOnline-5.2.0-Update.zip"),
        href: "https://github.com/Kagarinokirie1/BoomerangFu-coop/releases/download/v5.2.0/BoomerangFuOnline-5.2.0-Update.zip",
      },
    ],
    source: "available",
    sourceNote: c(
      "Kildekoden ligger offentligt på GitHub, men repoet har ingen licens. Den er derfor source available, ikke open source: man kan se koden, men ikke bruge den frit.",
      "The source is public on GitHub, but the repo has no license. It is therefore source available, not open source: you can read the code, but not reuse it freely.",
    ),
    rank: 22,
  },
  {
    id: "smile",
    name: same("Smile"),
    authors: same("FreshMag"),
    version: same("1.4.0"),
    released: "2026-12-22",
    releasedLabel: c("22. december 2026", "22 December 2026"),
    updated: "2026-12-22",
    updatedLabel: c("22. december 2026", "22 December 2026"),
    status: "udgivet",
    categories: ["vaerktoej"],
    summary: c(
      "En mod-motor, der lægger et Mods-punkt i hovedmenuen, og programmet SmileModManager, som installerer den og styrer mods i .smile-filer. Spillets originale filer ændres ikke.",
      "A mod engine that adds a Mods item to the main menu, plus SmileModManager, which installs it and manages mods in .smile files. The game's original files are not changed.",
    ),
    features: [
      c(
        "Træk .smile-filer ind i SmileModManager, slå dem til og fra og bestem rækkefølgen. I spillet har hver mod sine egne indstillinger og taster.",
        "Drag .smile files into SmileModManager, turn them on and off, and set the load order. In the game, each mod has its own settings and keys.",
      ),
      c(
        "Medfølgende mods: Sprint, Unlock Everything og Examples til mod-udviklere.",
        "Included mods: Sprint, Unlock Everything, and Examples for mod makers.",
      ),
      c(
        "Kan opdatere sig selv fra GitHub og tjekker filerne mod deres hash. Remove Smile fjerner det hele igen.",
        "Can update itself from GitHub and checks files against their hash. Remove Smile takes it all out again.",
      ),
    ],
    install: [
      c(
        "Hent SmileModManager.exe fra den nyeste udgivelse, luk spillet og åbn programmet. Tryk Install Smile.",
        "Download SmileModManager.exe from the newest release, close the game, and open the program. Press Install Smile.",
      ),
      c(
        "Programmet er ikke signeret. Advarer Windows, så vælg Flere oplysninger og Kør alligevel, eller sammenlign filens hash med SHA256SUMS.txt først.",
        "The program is not signed. If Windows warns you, choose More info, then Run anyway, or compare the file's hash with SHA256SUMS.txt first.",
      ),
      c(
        "Hent de .smile-mods, du vil have, træk dem ind i vinduet og tryk Play.",
        "Download the .smile mods you want, drag them into the window, and press Play.",
      ),
    ],
    conflicts: c(
      "Smile bruger BepInEx og lægger sine mods i mappen Mods. Readme'en nævner ikke, om den kan køre sammen med andre BepInEx-mods. Mods er programmer, så importér kun dem, du stoler på.",
      "Smile uses BepInEx and keeps its mods in a Mods folder. The readme does not say whether it runs alongside other BepInEx mods. Mods are programs, so import only ones you trust.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/FreshMag/Smile" },
      {
        label: same("Download SmileModManager.exe"),
        href: "https://github.com/FreshMag/Smile/releases/download/v1.4.0/SmileModManager.exe",
      },
    ],
    source: "open",
    sourceNote: c(
      "Kildekoden ligger på GitHub under Apache 2.0-licens.",
      "The source is on GitHub under the Apache 2.0 license.",
    ),
    rank: 23,
  },
  {
    id: "boomerogue",
    name: same("Boomerogue"),
    authors: same("FreshMag"),
    version: same("2.1.1"),
    released: "2026-12-20",
    releasedLabel: c("20. december 2026", "20 December 2026"),
    updated: "2026-12-20",
    updatedLabel: c("20. december 2026", "20 December 2026"),
    status: "udgivet",
    categories: ["spiltilstand"],
    summary: c(
      "En samarbejds-roguelike for 1 til 4 spillere, lavet til Smile. Skimmel har taget køkkenet, og man kæmper sig gennem rum efter rum med monstre, vælger vejen videre og køber hos købmanden.",
      "A co-op roguelike for 1 to 4 players, made for Smile. Mold has taken over the kitchen, and you fight through room after room of monsters, choose where to go next, and shop with the Merchant.",
    ),
    features: [
      c(
        "Hub med opgraderinger, rum med monstre, fælder og kister, og en Mold King før hver anden købmand.",
        "A hub with upgrades, rooms with monsters, loot, and chests, and a Mold King before every second Merchant.",
      ),
      c(
        "Syv besværgelser i fem niveauer, to ad gangen, og talenter fra Mold King.",
        "Seven spells with five levels, two at a time, and talents from the Mold King.",
      ),
      c(
        "Tre gemte spil med fremgang pr. figur, tre sværhedsgrader og engelsk eller italiensk tekst. Bots er ikke med.",
        "Three saves with progress per character, three difficulties, and English or Italian text. Bots stay out.",
      ),
    ],
    install: [
      c(
        "Kræver Boomerang Fu 1.4.2 på Windows og Smile 1.3.0 eller nyere. Se Smile på listen.",
        "Requires Boomerang Fu 1.4.2 on Windows and Smile 1.3.0 or later. See Smile in the list.",
      ),
      c(
        "Hent .smile-filen fra den nyeste udgivelse, træk den ind i SmileModManager og slå modden til.",
        "Download the .smile file from the newest release, drag it into SmileModManager, and turn the mod on.",
      ),
      c(
        "Vælg Boomerogue i hovedmenuen.",
        "Choose Boomerogue in the main menu.",
      ),
    ],
    conflicts: c(
      "Når Boomerogue er slået til, kaster RB og LB besværgelser i stedet for at dashe. Den kræver Smile.",
      "While Boomerogue is on, RB and LB cast spells instead of dashing. It requires Smile.",
    ),
    links: [
      { label: same("GitHub"), href: "https://github.com/FreshMag/Boomerogue" },
      {
        label: same("Download Boomerogue-2.1.1.smile"),
        href: "https://github.com/FreshMag/Boomerogue/releases/download/v2.1.1/Boomerogue-2.1.1.smile",
      },
    ],
    source: "open",
    sourceNote: c(
      "Kildekoden ligger på GitHub under Apache 2.0-licens.",
      "The source is on GitHub under the Apache 2.0 license.",
    ),
    rank: 24,
  },
  {
    id: "lucky-book",
    name: same("Lucky Book"),
    authors: same("JonesJugHead"),
    version: same("1.0.0"),
    released: "2027-01-02",
    releasedLabel: c("2. januar 2027", "2 January 2027"),
    updated: "2027-01-02",
    updatedLabel: c("2. januar 2027", "2 January 2027"),
    status: "udgivet",
    categories: ["powerups"],
    summary: c("Gule bøger med spørgsmålstegn dukker op på banen. Går man ind i en, kaster den en af 15 tilfældige besværgelser, gode eller dårlige.", "Yellow question mark books appear on the map. Walk into one and it casts one of 15 random spells, good or bad."),
    features: [
      c("To spillere bytter plads, meteorregn, tyk tåge, istid, omvendt styring og en bog, der genopliver alle.", "Two players swap places, meteor showers, thick fog, an ice age, reversed controls, and a book that brings everyone back."),
      c("Vælg i kampindstillingerne, hvilke bøger der må dukke op: ingen, alle eller din egen liste.", "Choose which books can appear in the match settings: none, all, or your own list."),
      c("Bøgerne dukker ikke op i gemmeleg.", "Books don't appear in hide and seek."),
    ],
    install: [
      c("Installér Smile 1.1.0 eller nyere. Se Smile på listen.", "Install Smile 1.1.0 or later. See Smile in the list."),
      c("Hent .smile-filen, og træk den ind i SmileModManager.", "Download the .smile file and drag it into SmileModManager."),
    ],
    compatibility: c("Lavet til Boomerang Fu 1.4.2.", "Made for Boomerang Fu 1.4.2."),
    conflicts: c("Kræver Smile. Readme'en nævner ingen konflikter med andre mods.", "Requires Smile. The readme names no conflicts with other mods."),
    links: [
      { label: same("GitHub"), href: "https://github.com/JonesJugHead/boomerang-fu-lucky-book" },
      { label: same("Download LuckyBook-1.0.0.smile"), href: "https://github.com/JonesJugHead/boomerang-fu-lucky-book/releases/download/v1.0.0/LuckyBook-1.0.0.smile" },
    ],
    source: "open",
    sourceNote: c("Kildekoden ligger på GitHub under MIT-licens.", "The source is on GitHub under the MIT license."),
    rank: 25,
  },
  {
    id: "wardrobe",
    name: same("Wardrobe"),
    authors: same("JonesJugHead"),
    version: same("1.2.2"),
    released: "2027-01-02",
    releasedLabel: c("2. januar 2027", "2 January 2027"),
    updated: "2027-01-02",
    updatedLabel: c("2. januar 2027", "2 January 2027"),
    status: "udgivet",
    categories: ["kosmetik"],
    summary: c("Gør det lettere at vælge figur og hat. Alle 24 udseender har deres egen plads, og hattene vises i et gitter i 3D.", "Makes picking a character and a hat easier. All 24 looks have their own slot, and hats are shown in a 3D grid."),
    features: [
      c("Hvert udseende har sin egen plads, så én spiller kan tage brødet, mens en anden tager burgeren.", "Every look has its own slot, so one player can take the bread while another takes the burger."),
      c("LT/RT åbner et gitter med de hatte, figuren har låst op. Hver spiller har sit eget gitter.", "LT/RT opens a grid of the hats the character has unlocked. Each player has their own grid."),
      c("Pladsen viser, hvor mange hatte figuren har. Hver del kan slås fra.", "The slot shows how many hats the character has. Each feature can be turned off."),
    ],
    install: [
      c("Installér Smile 1.1.0 eller nyere. Se Smile på listen.", "Install Smile 1.1.0 or later. See Smile in the list."),
      c("Hent .smile-filen, og træk den ind i SmileModManager.", "Download the .smile file and drag it into SmileModManager."),
    ],
    compatibility: c("Lavet til Boomerang Fu 1.4.2.", "Made for Boomerang Fu 1.4.2."),
    conflicts: c("Kræver Smile. Readme'en nævner ingen konflikter med andre mods.", "Requires Smile. The readme names no conflicts with other mods."),
    links: [
      { label: same("GitHub"), href: "https://github.com/JonesJugHead/boomerang-fu-wardrobe" },
      { label: same("Download Wardrobe-1.2.2.smile"), href: "https://github.com/JonesJugHead/boomerang-fu-wardrobe/releases/download/v1.2.2/Wardrobe-1.2.2.smile" },
    ],
    source: "open",
    sourceNote: c("Kildekoden ligger på GitHub under MIT-licens.", "The source is on GitHub under the MIT license."),
    rank: 26,
  },
  {
    id: "hideseek-additions",
    name: same("Hide and Seek Additions"),
    authors: same("JonesJugHead"),
    version: same("1.0.0"),
    released: "2027-01-02",
    releasedLabel: c("2. januar 2027", "2 January 2027"),
    updated: "2027-01-02",
    updatedLabel: c("2. januar 2027", "2 January 2027"),
    status: "udgivet",
    categories: ["spiltilstand"],
    summary: c("To ekstra valg til gemmeleg: gå rundt uden at miste forklædningen, og rigtige ting, der flytter sig af sig selv.", "Two extra options for hide and seek: walk without losing your disguise, and real props that move by themselves."),
    features: [
      c("Walking props: man forbliver forklædt, mens man går. Et dash afslører stadig.", "Walking props: you stay disguised while walking. Dashing still breaks the disguise."),
      c("Restless props: cirka hvert femte sekund glider eller drejer en rigtig ting.", "Restless props: about every 5 seconds, a real prop slides or turns."),
      c("Begge slås til og fra i kampindstillingerne.", "Both are turned on and off in the match settings."),
    ],
    install: [
      c("Installér Smile 1.1.0 eller nyere. Se Smile på listen.", "Install Smile 1.1.0 or later. See Smile in the list."),
      c("Hent .smile-filen, og træk den ind i SmileModManager.", "Download the .smile file and drag it into SmileModManager."),
    ],
    compatibility: c("Lavet til Boomerang Fu 1.4.2.", "Made for Boomerang Fu 1.4.2."),
    conflicts: c("Kræver Smile. Readme'en nævner ingen konflikter med andre mods.", "Requires Smile. The readme names no conflicts with other mods."),
    links: [
      { label: same("GitHub"), href: "https://github.com/JonesJugHead/boomerang-fu-hide-and-seek-additions" },
      { label: same("Download HideAndSeekAdditions-1.0.0.smile"), href: "https://github.com/JonesJugHead/boomerang-fu-hide-and-seek-additions/releases/download/v1.0.0/HideAndSeekAdditions-1.0.0.smile" },
    ],
    source: "open",
    sourceNote: c("Kildekoden ligger på GitHub under MIT-licens.", "The source is on GitHub under the MIT license."),
    rank: 27,
  },
  {
    id: "ps-buttons",
    name: same("PlayStation Buttons"),
    authors: same("JonesJugHead"),
    version: same("1.0.0"),
    released: "2027-01-02",
    releasedLabel: c("2. januar 2027", "2 January 2027"),
    updated: "2027-01-02",
    updatedLabel: c("2. januar 2027", "2 January 2027"),
    status: "udgivet",
    categories: ["kosmetik"],
    summary: c("Viser PlayStation-knapper, når Steam præsenterer controlleren som en Xbox-controller.", "Shows PlayStation button icons when Steam presents your controller as an Xbox one."),
    features: [
      c("Kun ikonerne skiftes, aldrig styringen.", "Only the icons change, never the controls."),
      c("Spillet kan ikke kende en rigtig Xbox-controller fra en emuleret, så alle Xbox-ikoner skiftes.", "The game can't tell a real Xbox controller from an emulated one, so every Xbox icon is replaced."),
    ],
    install: [
      c("Installér Smile 1.1.0 eller nyere. Se Smile på listen.", "Install Smile 1.1.0 or later. See Smile in the list."),
      c("Hent .smile-filen, og træk den ind i SmileModManager.", "Download the .smile file and drag it into SmileModManager."),
    ],
    compatibility: c("Lavet til Boomerang Fu 1.4.2.", "Made for Boomerang Fu 1.4.2."),
    conflicts: c("Kræver Smile. Readme'en nævner ingen konflikter med andre mods.", "Requires Smile. The readme names no conflicts with other mods."),
    links: [
      { label: same("GitHub"), href: "https://github.com/JonesJugHead/boomerang-fu-playstation-buttons" },
      { label: same("Download PSButtons-1.0.0.smile"), href: "https://github.com/JonesJugHead/boomerang-fu-playstation-buttons/releases/download/v1.0.0/PSButtons-1.0.0.smile" },
    ],
    source: "open",
    sourceNote: c("Kildekoden ligger på GitHub under MIT-licens.", "The source is on GitHub under the MIT license."),
    rank: 28,
  },
  {
    id: "original",
    name: c("Oprindelig Chaos-mod", "Original Chaos mod"),
    authors: c(
      "wq13 på Reddit, Discord-navn ws13sk",
      "wq13 on Reddit, Discord name ws13sk",
    ),
    version: c("Opdateret til 1.3.5", "Updated for 1.3.5"),
    released: "2024-09-16",
    releasedLabel: c("16. september 2024", "16 September 2024"),
    updated: "2025-03-30",
    updatedLabel: c("30. marts 2025", "30 March 2025"),
    status: "discord",
    categories: ["spiltilstand", "indstillinger", "powerups"],
    summary: c(
      "Modden, som Boomerang Foo er en BepInEx-udgave af. Den blev delt i den officielle Discord, ikke som et offentligt repo. En kommentar 30. marts 2025 sagde, at en build til spilversion 1.3.5 lå i videoen eller på Discord.",
      "The mod that Boomerang Foo is a BepInEx edition of. It was shared in the official Discord, not as a public repo. A comment on 30 March 2025 said a build for game version 1.3.5 was in the video or on Discord.",
    ),
    features: [
      c(
        "Banekort, tre nye spiltilstande, kampindstillinger, power-modifiers og kamera-modifiers.",
        "A map list, three new game modes, match settings, power modifiers, and camera modifiers.",
      ),
      c("Kun pc, ifølge opslaget.", "PC only, according to the post."),
      c(
        "Jeff Jewett skrev senere, at hans udgivelse var den første, der lagde indstillingerne ind i spillets egne menuer.",
        "Jeff Jewett later wrote that his release was the first to put the settings into the game's own menus.",
      ),
    ],
    install: [
      c(
        "Der er ikke et offentligt download-link uden for Discord og den video, opslaget henviser til.",
        "There is no public download link outside Discord and the video the post points to.",
      ),
      c(
        "Til almindeligt brug er Chaos Mod eller stack-forken den fil, man kan hente.",
        "For ordinary use, Chaos Mod or the stack fork is the file you can download.",
      ),
    ],
    compatibility: c(
      "Den omtalte opdatering ramte 1.3.5. Den er ikke vedligeholdt offentligt siden, og 1.4.1 ligger flere versioner senere.",
      "The update that was mentioned targeted 1.3.5. It has not been maintained in public since, and 1.4.1 is several versions later.",
    ),
    conflicts: c(
      "Forløberen til BoomerangFoo. Installér den ikke oven i en BepInEx-udgave af samme mod.",
      "The predecessor of BoomerangFoo. Do not install it on top of a BepInEx edition of the same mod.",
    ),
    links: [
      {
        label: c("Reddit-opslag", "Reddit post"),
        href: "https://www.reddit.com/r/BoomerangFu/comments/1fiffbs/boomerang_fu_mod_your_game/",
      },
      {
        label: c("BepInEx-udgaven", "BepInEx edition"),
        href: "https://github.com/Jeffjewett27/BoomerangFoo",
      },
    ],
    source: "closed",
    sourceNote: c(
      "Den blev delt på Discord, og der er ingen offentlig kildekode.",
      "It was shared on Discord, and there is no public source code.",
    ),
    rank: 15,
  },
];

export const omitted = [
  {
    title: same("Boomerang-Fu-Gun-mod"),
    body: c(
      "IcecreamlolFu/Boomerang-Fu-Gun-mod fra 16. december 2026 er tomt. Repoet har ingen filer, ingen readme og ingen release, så det er ikke taget med.",
      "IcecreamlolFu/Boomerang-Fu-Gun-mod from 16 December 2026 is empty. The repo has no files, no readme, and no release, so it is not included.",
    ),
  },
  {
    title: same("First Person Perspective"),
    body: c(
      "IcecreamlolFu/Boomerang-Fu-First-Person-Perspective har to dll-filer, men ingen readme og ingen release. Den kommer med på listen, når der er en readme.",
      "IcecreamlolFu/Boomerang-Fu-First-Person-Perspective has two dll files, but no readme and no release. It will be added to the list once there is a readme.",
    ),
  },
  {
    title: c(
      "Steam Workshop, ModDB, Nexus Mods og Thunderstore",
      "Steam Workshop, ModDB, Nexus Mods, and Thunderstore",
    ),
    body: c(
      "Spillet har ikke Steam Workshop. ModDB’s side for Boomerang Fu viser nul mods. Søgninger på Nexus Mods og Thunderstore gav ingen Boomerang Fu-mods.",
      "The game has no Steam Workshop. ModDB's page for Boomerang Fu shows zero mods. Searches on Nexus Mods and Thunderstore found no Boomerang Fu mods.",
    ),
  },
  {
    title: c("Uændret GitHub-mirror", "Unchanged GitHub mirror"),
    body: c(
      "tomkimberlin/BoomerangFoo er en fork uden egne commits. Den er den samme kode som Jeffjewett27 og tæller ikke som en selvstændig mod.",
      "tomkimberlin/BoomerangFoo is a fork with no commits of its own. It is the same code as Jeffjewett27 and does not count as a separate mod.",
    ),
  },
  {
    title: same("ORDER"),
    body: c(
      "Repoet raverhong3300-png/ORDER-BoomerangFu fra 16. november 2026 indeholder kun en kort readme. Releasen v1.0.0 lægger zippen ORDER-2.0.0-.zip op uden kildekode ved siden af, og teksten siger, at installationen kommer senere. Den er ikke taget med, og zippen bør ikke hentes.",
      "The repo raverhong3300-png/ORDER-BoomerangFu from 16 November 2026 contains only a short readme. Release v1.0.0 uploads the zip ORDER-2.0.0-.zip with no source beside it, and the text says the install instructions come later. It is not included, and the zip should not be downloaded.",
    ),
  },
  {
    title: c("Discord-eksperiment uden fil", "Discord experiment with no file"),
    body: c(
      "Brugeren SirusDoma skrev 17. juni 2026, at de også arbejdede på netværk med Unity NGO og havde lagt klip i den officielle Discord. Der er ingen offentlig release at linke til.",
      "The user SirusDoma wrote on 17 June 2026 that they were also working on networking with Unity NGO and had posted clips in the official Discord. There is no public release to link to.",
    ),
  },
  {
    title: c("Officielt indhold og andre spil", "Official content and other games"),
    body: c(
      "Fresh Flavors, Just Desserts og Street Food er DLC fra Cranky Watermelon, ikke mods. En boomerang-evne på Thunderstore hører til Bopl Battle. boomerang-fu-web og Bumerang-Duell VR er egne spil, ikke mods til Steam-udgaven.",
      "Fresh Flavors, Just Desserts, and Street Food are DLC from Cranky Watermelon, not mods. A boomerang ability on Thunderstore belongs to Bopl Battle. boomerang-fu-web and Bumerang-Duell VR are their own games, not mods for the Steam version.",
    ),
  },
];
