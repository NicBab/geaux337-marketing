import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

// The Lovable export contains asset pointers, not the original photographs.
// Use the exact filenames once the owner supplies them; no fabricated images.
function localImage(filename: string) {
  return existsSync(path.join(process.cwd(), "public", "marketing", filename))
    ? "/marketing/" + filename
    : undefined;
}
export const img = {
  logo: localImage("acadiana-transparent-logo.png") ?? "/favicon.png",
  hero: localImage("hero.jpg"),
  music: localImage("music.jpg"),
  food: localImage("food.jpg"),
  festival: localImage("festival.jpg"),
  nightlife: localImage("nightlife.jpg"),
  family: localImage("family.jpg"),
  outdoor: localImage("outdoor.jpg"),
  merch: localImage("merch.jpg"),
  market: localImage("lake-martin-hiacynth-0ct2026.png"),
};

export const heroImages = {
  home: "/images/heroes/downtown-rising-dumpstaphunk-sept2026.webp",
  events: "/images/heroes/festival-main-stage.webp",
  organizers: "/images/heroes/village-beats-oct2026.webp",
  partners: "/images/heroes/festival-acadien-2026.webp",
  about: "/images/heroes/lake-martin-cypress-sunset-oct2026.webp",
  contact: "/images/heroes/luna-bird-keys.png",
};
