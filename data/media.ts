export type ModImage = { src: string; alt: string };

const raw = (path: string) => `https://raw.githubusercontent.com/${path}`;
const attachment = (id: string) => `https://github.com/user-attachments/assets/${id}`;

export const modImages: Record<string, ModImage[]> = {
  "chaos": [
    { src: raw("Jeffjewett27/BoomerangFoo/master/media/logo.png"), alt: "Boomerang Foo Chaos Mod artwork" },
  ],
  "gravity": [
    { src: raw("acaburaz/boomerang-mods/main/src/Assets/gravity_well_icon_art.png"), alt: "The Gravity Well power-up icon" },
  ],
  "manager": [
    { src: raw("Vulcan5757/B-Fu-Mod-Manager/main/preview.png"), alt: "The in-game mod menu with on and off switches" },
  ],
  "speedrun": [
    { src: raw("Vulcan5757/B-Fu-Speedrunning-Mod/main/preview.png"), alt: "Results screen with the timer in the corner" },
  ],
  "players8": [
    { src: raw("blbl25522-design/BoomerangFu-Mods/main/docs/screenshot_lobby_8_players.webp"), alt: "Character screen with eight players" },
  ],
  "arabic": [
    { src: raw("blbl25522-design/BoomerangFu-Mods/main/docs/matchsettings_ar.webp"), alt: "Game modes in Arabic" },
    { src: raw("blbl25522-design/BoomerangFu-Mods/main/docs/options_ar.webp"), alt: "Options in Arabic" },
    { src: raw("blbl25522-design/BoomerangFu-Mods/main/docs/lobby_ar.webp"), alt: "Character screen in Arabic" },
  ],
  "online-zd": [
    { src: raw("ZDStudios/boomerang-fu-online/main/docs/images/07-match.jpg"), alt: "A match in progress" },
    { src: raw("ZDStudios/boomerang-fu-online/main/docs/images/01-choose-mode.jpg"), alt: "Choosing local or online multiplayer" },
    { src: raw("ZDStudios/boomerang-fu-online/main/docs/images/03-lobbies.jpg"), alt: "Public lobbies" },
    { src: raw("ZDStudios/boomerang-fu-online/main/docs/images/04-character-screen.jpg"), alt: "Character screen" },
    { src: raw("ZDStudios/boomerang-fu-online/main/docs/images/05-map-picker.jpg"), alt: "Map picker" },
    { src: raw("ZDStudios/boomerang-fu-online/main/docs/images/06-lobby.jpg"), alt: "Inside a lobby" },
  ],
  "smile": [
    { src: raw("FreshMag/Smile/main/docs/images/smilemodmanager.png"), alt: "The SmileModManager window" },
    { src: raw("FreshMag/Smile/main/docs/images/settings.png"), alt: "A mod's settings page in the game" },
  ],
  "boomerogue": [
    { src: raw("FreshMag/Boomerogue/main/preview.png"), alt: "Boomerogue artwork" },
    { src: raw("FreshMag/Boomerogue/main/screenshots/1-hub.png"), alt: "The Hub" },
    { src: raw("FreshMag/Boomerogue/main/screenshots/3-exits.png"), alt: "Choosing an exit" },
    { src: raw("FreshMag/Boomerogue/main/screenshots/4-treasure.png"), alt: "A Treasure room" },
    { src: raw("FreshMag/Boomerogue/main/screenshots/6-mold-king.png"), alt: "The Mold King" },
    { src: raw("FreshMag/Boomerogue/main/screenshots/5-merchant.png"), alt: "The Merchant" },
  ],
  "lucky-book": [
    { src: attachment("42744439-7bcc-4408-9aec-0e246fa66ad0"), alt: "A meteor shower" },
    { src: attachment("9effa6ba-2c4a-437c-8639-80bcaf5b58dd"), alt: "Fog over the map" },
    { src: attachment("ba7acaeb-25f2-467c-87a9-6cb3adc60caf"), alt: "A lucky book on the map" },
    { src: attachment("c9fbd41a-619d-4efc-94a4-f40204ca7ce6"), alt: "Choosing the available books" },
  ],
  "wardrobe": [
    { src: attachment("08034ebd-bf08-45ee-8e34-bf99ae101948"), alt: "The hat grid" },
    { src: attachment("f0e82308-4ebc-4522-a3fd-41dc3ed82cdc"), alt: "Every skin in its own slot" },
    { src: attachment("b075f027-864a-4eb4-9ef2-d083ec5a6623"), alt: "Six players choosing at once" },
  ],
  "hideseek-additions": [
    { src: attachment("19ce96e5-45b1-4a73-8c0a-8787a19497c2"), alt: "Props moving while the seeker walks around" },
    { src: attachment("42aa3dad-fe51-4639-8f0a-cce375fc5a13"), alt: "The two match options" },
  ],
  "ps-buttons": [
    { src: attachment("3fde4eb9-6525-40b2-8123-e3c891968c36"), alt: "PlayStation icons on the character screen" },
  ],
};
