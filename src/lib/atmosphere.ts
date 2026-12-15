/**
 * Per-chapter atmospheric configuration.
 *
 * Each chapter in the exhibition gets its own cinematic plate, directional
 * light and scrim so the visitor always feels they have walked into a
 * different room. Every scrim is tuned to keep on-plate text at >= 4.5:1.
 *
 * Plates are served from /public/atmosphere and are applied as CSS
 * background layers only — never as <img> elements — which keeps the
 * exhibition free of inline photographic markup.
 */

/**
 * Optional parchment overlay, layered above the plate and scrim to give a
 * chapter the tactile feel of aged stationery.
 */
export interface AtmosphereOverlay {
  /** Public path of the texture. */
  src: string;
  /** Base opacity of the overlay. */
  opacity: number;
  /** CSS blend mode used to marry the texture to the plate beneath. */
  blend: string;
}

export interface AtmosphereConfig {
  /** Public path of the cinematic plate — omitted for rooms that fall back
   *  to the warm gradient wash alone. */
  plate?: string;
  /** background-position for the plate (keeps the subject clear of copy). */
  focal?: string;
  /** Contrast scrim painted over the plate. */
  scrim: string;
  /** Warm directional light painted above the scrim. */
  light: string;
  /** Parallax travel distance in px. */
  depth: number;
  /** Base opacity of the plate. */
  opacity?: number;
  /** Parchment overlay, when the room is built from stationery. */
  overlay?: AtmosphereOverlay;
}

const CHARCOAL = "oklch(0.13 0.006 248)";
const GOLD = "oklch(0.713 0.088 79.5)";
const BURGUNDY = "oklch(0.365 0.102 12.5)";

/** Shared parchment overlay — used by the two stationery rooms (III and V). */
const PARCHMENT: AtmosphereOverlay = {
  src: "/atmosphere/paper-texture.webp",
  opacity: 0.14,
  blend: "soft-light",
};

const ENTRANCE: AtmosphereConfig = {
  plate: "/atmosphere/entrance-hall.webp",
  focal: "62% 50%",
  scrim:
    `linear-gradient(100deg, ${CHARCOAL} / 0.94 0%, ${CHARCOAL} / 0.74 34%, ` +
    `${CHARCOAL} / 0.34 64%, ${CHARCOAL} / 0.58 100%)`,
  light:
    `radial-gradient(ellipse 60% 45% at 62% 16%, ${GOLD} / 0.22 0%, transparent 66%), ` +
    `radial-gradient(ellipse 42% 32% at 18% 86%, ${BURGUNDY} / 0.18 0%, transparent 70%)`,
  depth: 26,
  opacity: 0.92,
};

const REGISTRY: AtmosphereConfig = {
  plate: "/atmosphere/registry-room.webp",
  focal: "center",
  scrim:
    `radial-gradient(ellipse 78% 66% at 50% 52%, ${CHARCOAL} / 0.34 0%, ` +
    `${CHARCOAL} / 0.78 56%, oklch(0.11 0.005 248) / 0.94 100%)`,
  light: `radial-gradient(ellipse 36% 30% at 50% 40%, ${GOLD} / 0.20 0%, transparent 70%)`,
  depth: 18,
  opacity: 0.9,
};

const VELVET: AtmosphereConfig = {
  // No plate: no single-scene asset was supplied for the apology room, so it
  // runs on the gradient wash, scrim and light alone (never a contact sheet).
  scrim:
    `linear-gradient(180deg, ${CHARCOAL} / 0.82 0%, ${CHARCOAL} / 0.44 46%, ` +
    `oklch(0.12 0.005 248) / 0.88 100%)`,
  light:
    `radial-gradient(ellipse 55% 45% at 28% 22%, ${GOLD} / 0.18 0%, transparent 66%), ` +
    `radial-gradient(ellipse 46% 40% at 82% 82%, ${BURGUNDY} / 0.22 0%, transparent 70%)`,
  depth: 20,
  overlay: PARCHMENT,
};

const GALLERY: AtmosphereConfig = {
  plate: "/atmosphere/gallery-hall.webp",
  focal: "center 45%",
  scrim:
    `linear-gradient(180deg, oklch(0.12 0.005 248) / 0.72 0%, ${CHARCOAL} / 0.40 42%, ` +
    `oklch(0.11 0.005 248) / 0.92 100%)`,
  light: `radial-gradient(ellipse 72% 52% at 50% 8%, ${GOLD} / 0.20 0%, transparent 66%)`,
  depth: 24,
  opacity: 0.9,
};

const CHAMBER: AtmosphereConfig = {
  plate: "/atmosphere/envelope-desk.webp",
  focal: "center",
  scrim:
    `radial-gradient(ellipse 72% 62% at 50% 50%, ${CHARCOAL} / 0.38 0%, ` +
    `${CHARCOAL} / 0.80 60%, oklch(0.10 0.005 248) / 0.95 100%)`,
  light: `radial-gradient(ellipse 52% 46% at 24% 34%, ${GOLD} / 0.22 0%, transparent 68%)`,
  depth: 16,
  opacity: 0.9,
  overlay: PARCHMENT,
};

/**
 * Chapters I–V are in scope for this milestone. Chapters VI–VIII are not yet
 * built, so they fall back to the entrance plate rather than an empty frame.
 */
const CONFIGS: readonly AtmosphereConfig[] = [
  ENTRANCE, // I   Welcome
  REGISTRY, // II  Birthday
  VELVET, // III Apology
  GALLERY, // IV  Promise
  CHAMBER, // V   Letter
  ENTRANCE, // VI  Museum    (out of scope)
  ENTRANCE, // VII Questions (out of scope)
  ENTRANCE, // VIII Finale   (out of scope)
];

export function getAtmosphere(chapterIndex: number): AtmosphereConfig {
  return CONFIGS[chapterIndex] ?? ENTRANCE;
}
