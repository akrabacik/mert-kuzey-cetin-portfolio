/**
 * GetLayers asset slots.
 *
 * Every immersive visual on the site renders through a named slot, so a
 * GetLayers asset can be swapped in without touching section code.
 *
 *  - "scene": a ported GetLayers 3D scene component (see components/three)
 *  - "video": a GetLayers background clip — download the .mp4 + poster into
 *             /public/getlayers/ and point `src` / `poster` at them
 *             (do not hotlink storage.getlayers.ai in production)
 *  - "image": a still
 *  - "none":  the section's built-in graphic
 */
export type SlotAsset =
  | { kind: "scene"; id: "aether-flux"; source: string }
  | { kind: "video"; src: string; poster?: string; source?: string }
  | { kind: "image"; src: string; alt?: string; source?: string }
  | { kind: "none" };

export const slots = {
  /** Full-bleed hero background. */
  heroBackground: { kind: "scene", id: "aether-flux", source: "https://www.getlayers.ai/?layer=aether-flux" },
  /** "What I'm Building" backdrop. */
  buildingBackground: { kind: "none" },
  /** Contact section backdrop. */
  contactBackground: { kind: "none" },
} satisfies Record<string, SlotAsset>;

export type SlotName = keyof typeof slots;
