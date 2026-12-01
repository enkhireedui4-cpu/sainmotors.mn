import type { GuideComparisonItem } from "./types";

const labels = [
  "Урт (мм)", "Өргөн (мм)", "Өндөр (мм)", "Тэнхлэг хоорондын зай (мм)", "Бүх жин (кг)",
  "Орох / гарах өнцөг", "Рампын өнцөг", "Газрын чөлөө (мм)", "Өгсөх чадвар",
  "Хажуугийн налуу (дээд хэмжээ)", "Туулах усны гүн (мм)",
];

const models = [
  { title: "BAW 212 (T01)", values: ["4,705", "1,895", "1,936", "2,860", "Ойролцоогоор 2,150", "40° / 36°", "26°", "235", "100% (45°)", "35°–40° орчим", "650–690"] },
  { title: "Jeep Wrangler JLU (Rubicon)", values: ["4,882", "1,894", "1,848–1,901", "3,008", "2,100–2,400 (хөдөлгүүрээс хамаарна)", "43.9° / 37.0°", "22.6°", "252–274", "100% (45°)", "30°–35° орчим", "760"] },
  { title: "Ineos Grenadier", values: ["4,896 (нөөц дугуйтай)", "1,930 (тольгүй)", "2,036", "2,922", "2,700–2,800", "35.5° / 36.1°", "28.2°", "264", "100% (45°)", "45°", "800"] },
];

/** Values transcribed from the Mongolian source figure, for the source-language guide. */
export const offRoadReference: GuideComparisonItem[] = models.map(({ title, values }) => ({
  title: { mn: title, en: title },
  facts: labels.map((label, index) => ({ label: { mn: label, en: label }, value: { mn: values[index], en: values[index] } })),
}));
