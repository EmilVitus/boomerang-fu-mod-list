# Boomerang Fu Mod List
The mods for Boomerang Fu where scattered across GitHub repos and old posts, so I got an AI to put them in one place.

It's all AI-generated, so take it with a big grain of salt. I mostly made it for myself because I couldn't find an overview, but maybe it'll be useful for someone else too. But if a detail bugs you too much, feel free to open a pull request and fix it :)

Reddit post: https://www.reddit.com/r/BoomerangFu/s/cRVwPwvgmJ

Site: https://boomerang-fu-mod-list.vercel.app/

# English

A catalog of the public mods for the PC version of *Boomerang Fu* (Steam, Windows). The front page lists every mod with a picture, a short description, its download count and a download button, and can be searched, sorted and filtered. Each mod has its own page with pictures, installation, compatibility and links. The Compare page holds the lineage tree and the tables. The lineage tree shows which mod is built on top of which: the Chaos family, the two online prototypes plus Boomerang Fu Online, and 8 Player Mod, Team Mint, Hat Loader, the speedrun timer and Mod Manager. One table compares the Chaos family's features across Slaughter House, Chaos Mod, the stack fork, Remix and Boomerang Mods. A table below separates extra people, bots and online play.

The catalog is independent of Cranky Watermelon and contains no files from the game.

## Run locally

Requires Node.js 22.

```bash
npm install
npm run dev
```

The development server listens on port 3847. Open [http://localhost:3847](http://localhost:3847).

```bash
npm run lint
npm run build
```

## What the list covers

Each card shows when the mod was last updated publicly. The “Game was on” column is not stored as a fixed version: the server reads Steam’s patch titles and the public build, reads the latest GitHub push for each mod that has a repo, and keeps that answer for up to six hours. A build without patch notes stays in the timeline when its build id is recorded. Build 26934991, which replaced 1.4.1 on 26 November 2026, is recorded as 1.4.2. The confirmed-version column stays as written in the source. Team Mint 1.0.0 is a third-team zip from 26 November 2026. Mod Manager 1.0.0 and Speedrun Timer 1.1.0 were published on 25 November 2026; those release tags have no zip, so the files are in the repos. BepInEx 5.4.23.6, which the 5.x line of mods uses, was released on 24 October 2026.

Data lives in `data/mods.ts`. Pictures are listed in `data/media.ts` and load from each mod's own GitHub page; a mod without one gets a coloured tile.

---

# Dansk

Et katalog over de offentlige mods til pc-udgaven af *Boomerang Fu* (Steam, Windows). Forsiden viser hver mod med billede, kort beskrivelse, antal downloads og en knap til at hente den, og listen kan søges, sorteres og filtreres. Hver mod har sin egen side med billeder, installation, kompatibilitet og links. Siden Sammenlign har stamtræet og tabellerne. Stamtræet viser, hvilken mod der er bygget oven på hvilken: Chaos-familien, de to online-prototyper plus Boomerang Fu Online, og 8 Player Mod, Team Mint, Hat Loader, speedrun-timeren og Mod Manager. En tabel sammenligner Chaos-familiens funktioner på tværs af Slaughter House, Chaos Mod, stack-forken, Remix og Boomerang Mods. En tabel under den skiller ekstra mennesker, bots og spil over nettet ad. Remix blev opdateret 13. november 2026, og samme dag kom kildepakken Boomerang Mods med Gravity Well. Boomerang Fu Online 2.4.1 er en færdig zip fra 7. november 2026. Speedrun Timer 1.1.0 og Mod Manager 1.0.0 er plugins fra 25. november 2026. Team Mint 1.0.0 er et tredje hold fra 26. november 2026.

Kataloget er uafhængigt af Cranky Watermelon og indeholder ingen filer fra spillet.

## Kør det lokalt

Kræver Node.js 22.

```bash
npm install
npm run dev
```

Udviklingsserveren lytter på port 3847. Åbn [http://localhost:3847](http://localhost:3847).

```bash
npm run lint
npm run build
```

## Hvad listen dækker

Hvert kort viser, hvornår modden sidst blev opdateret offentligt. Kolonnen «Spillet var på» ligger ikke som et fast versionsnummer: serveren læser Steams patch-titler og den offentlige build, læser seneste GitHub-push for hver mod med et repo, og gemmer svaret i op til seks timer. En build uden patch notes bliver i tidslinjen, når dens build-id er noteret. Build 26934991, som afløste 1.4.1 den 26. november 2026, er noteret som 1.4.2. Kolonnen med bekræftet version bliver stående, som kilden skrev den. Team Mint 1.0.0 er en zip med et tredje hold fra 26. november 2026. Mod Manager 1.0.0 og Speedrun Timer 1.1.0 blev lagt op 25. november 2026. De to release-tags har ingen zip, så filerne ligger i repoerne. BepInEx 5.4.23.6, som modsene i 5.x-linjen bruger, blev udgivet 24. oktober 2026.

Data ligger i `data/mods.ts`. Billederne står i `data/media.ts` og hentes fra hver mods egen GitHub-side. En mod uden billede får en farvet flade.
