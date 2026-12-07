import type { Localized } from "@/lib/i18n";

export const aitoIntros = {
  "aito-m5": { mn: "Өдөр тутам цахилгаанаар. Холын замд генераторын дэмжлэгтэй.", en: "Electric drive for the everyday, with an onboard generator for longer journeys." },
  "aito-m7": { mn: "Тав болон зургаан суудлын сонголттой, цахилгаан хөтлөгчтэй SUV.", en: "An electric-drive SUV with five- and six-seat configurations." },
  "aito-m9": { mn: "Цахилгаан хөтлөгчтэй дээд ангиллын SUV.", en: "A flagship electric-drive SUV with five- and six-seat cabin layouts." },
} satisfies Record<string, Localized>;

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
