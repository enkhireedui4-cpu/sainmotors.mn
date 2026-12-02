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

export type AitoSpecification = { label: Localized; rwd: string; awd: string };

export type AitoFilm = { src: string; poster: string; width: number; height: number };
