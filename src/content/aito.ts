import type { Localized } from "@/lib/i18n";

export type AitoPhoto = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  mobile?: string;
};

export type AitoFeature = {
  title: Localized;
  photo: AitoPhoto;
  description?: Localized;
  swatch?: string;
};

export type AitoFeatureGroup = { title: Localized; features: readonly AitoFeature[] };

export type AitoFeatureOptions =
  | { features: readonly AitoFeature[]; seating?: never }
  | { features?: never; seating: readonly [AitoFeatureGroup, ...AitoFeatureGroup[]] };

export type AitoSpecification = { label: Localized; values: readonly [string, ...string[]] };

export type AitoFilm = { src: string; poster: string; width: number; height: number };
