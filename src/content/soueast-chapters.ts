import type { Localized } from "@/lib/i18n";
import type { SoueastModel, SoueastView } from "./soueast-models";

type Chapter = {
  key: string;
  title: Localized;
  photos: readonly SoueastView[];
};

type Chapters = {
  exterior: readonly SoueastView[];
  designCover?: SoueastView;
  cabinCover?: SoueastView;
  cabin?: readonly SoueastView[];
  cabinGroups?: readonly Chapter[];
  cabinHighlights?: readonly SoueastView[];
  rearCabin?: SoueastView;
};

export function soueastChapters(model: SoueastModel): Chapters {
  if (model.name === "S07") {
    return { exterior: model.exterior, cabin: model.interior.slice(0, -1), rearCabin: model.interior.at(-1) };
  }

  const [cabinCover, ...cabin] = model.interior;
  const chapter = (key: string, mn: string, en: string, start: number, end: number): Chapter => ({
    key, title: { mn, en }, photos: cabin.slice(start, end),
  });

  if (model.name === "S06") {
    const [designCover, ...exterior] = model.exterior;
    return {
      designCover, exterior, cabinCover,
      cabinGroups: [
        chapter("comfort", "Тав тух", "Comfort", 0, 4),
        chapter("technology", "Салоны технологи", "Cabin technology", 4, 8),
      ],
      cabinHighlights: cabin.slice(8),
    };
  }

  return {
    exterior: model.exterior, cabinCover,
    cabinGroups: [
      chapter("cockpit", "Жолоочийн хэсэг", "Cockpit", 0, 5),
      chapter("front-seats", "Урд эгнээний тав тух", "Front-row comfort", 5, 9),
      chapter("rear-seats", "Арын эгнээ", "Rear seating", 9, 13),
      chapter("adjustments", "Суудлын тохируулга", "Seat adjustments", 13, 16),
      chapter("presets", "Суудлын горим", "Seat modes", 16, 17),
      chapter("layouts", "Салоны зохион байгуулалт", "Cabin layouts", 17, 21),
    ],
  };
}
