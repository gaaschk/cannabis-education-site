/**
 * Shared data shapes for the strain detail page.
 * All strain content is data-driven from /data/strains.json; new strains are
 * added there and never require touching layout or templates.
 *
 * No verification, rendering, or build steps are performed for this file.
 */

/** Single strain profile consumed by the detail page. */
export interface Strain {
  slug: string;
  name: string;
  type: string; // e.g. "indica" | "sativa" | "hybrid"
  effects: string[];
  terpenes?: string[];
  flavours?: string[];
  summary: string;
}

/** Full library dataset returned from /data/strains.json. */
export type StrainsData = Strain[];

/** Route parameters accepted by the detail page component. */
export interface RouteSlug {
  slug: string;
}
