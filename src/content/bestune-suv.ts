import type { Locale, Localized } from "@/lib/i18n";

const units = {
  mn: { nm: "Н·м", s: "сек", kph: "км/ц", l: "л", mm: "мм", m: "м", kg: "кг", hp: "м.х.",
    kw: "кВт", kwh: "кВт·ц", km: "км", min: "мин", h: "цаг" },
  en: { nm: "Nm", s: "s", kph: "km/h", l: "L", mm: "mm", m: "m", kg: "kg", hp: "hp",
    kw: "kW", kwh: "kWh", km: "km", min: "min", h: "h" },
};

type Unit = keyof (typeof units)["en"];
export type BestuneMeasure = readonly [Localized, string, Unit?];
export type BestunePhoto = { src: string; width: number; height: number; alt: Localized };
export type BestuneColour = { name: Localized; hex: string; photo?: BestunePhoto };

type Story = {
  overviewTitle: string;
  overviewText: string;
  exteriorTitle: string;
  exteriorText: string;
  interiorTitle: string;
  interiorText: string;
  performanceTitle: string;
  performanceText: string;
  safetyTitle: string;
  safetyText: string;
  safetyExtra: string;
};

export type BestuneEquipmentValue = boolean | Localized;
export type BestuneEquipmentRow = readonly [Localized, ...BestuneEquipmentValue[]];

export type BestuneSuvData = {
  slug: string;
  description: Localized;
  wordmark?: Pick<BestunePhoto, "src" | "width" | "height">;
  film?: { src: string; label: Localized; width: number; height: number };
  story: Record<Locale, Story>;
  photos: {
    hero: BestunePhoto;
    profile: BestunePhoto;
    exterior: BestunePhoto;
    cabin: readonly [BestunePhoto, BestunePhoto, BestunePhoto];
    road: BestunePhoto;
    gallery: readonly BestunePhoto[];
  };
  colours: readonly BestuneColour[];
  highlights: readonly BestuneMeasure[];
  drivingFacts: readonly BestuneMeasure[];
  dimensions: readonly BestuneMeasure[];
  performance: readonly BestuneMeasure[];
  equipment: { title: Localized; columns: readonly string[]; rows: readonly BestuneEquipmentRow[] };
  reference?: { name: string; url: string; title: Localized; summary: Localized; credit: Localized };
  related: readonly string[];
};

export function bestuneMeasure([label, number, unit]: BestuneMeasure, locale: Locale) {
  return { label: label[locale], number, unit: unit && units[locale][unit] };
}
