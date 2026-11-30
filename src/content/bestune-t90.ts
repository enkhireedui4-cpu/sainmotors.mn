import type { Localized } from "@/lib/i18n";
import type { BestuneEquipmentRow, BestuneMeasure, BestuneSuvData } from "./bestune-suv";

import media from "./generated/bestune-t90-media.json";

const t90Source = "https://www.fawcar.it/modelli/bestune-t90/";

export const t90Description: Localized = {
  mn: "Таван суудалтай, 2.0 литрийн турбо хөдөлгүүртэй, урд хөтлөгчтэй SUV.",
  en: "A five-seat SUV with a 2.0-litre turbo engine and front-wheel drive.",
};

// Figures and trim equipment from the Sain Motors T90 brochure.
export const t90Performance: readonly BestuneMeasure[] = [
  [{ mn: "Хөдөлгүүр", en: "Engine" }, "2.0T"],
  [{ mn: "Мушгих хүч", en: "Peak torque" }, "380", "nm"],
  [{ mn: "Хурдны хайрцаг", en: "Transmission" }, "8 AT"],
  [{ mn: "Хөтлөгч", en: "Drivetrain" }, "FWD"],
  [{ mn: "0–100 км/ц", en: "0–100 km/h" }, "7.5", "s"],
  [{ mn: "Дээд хурд", en: "Top speed" }, "220", "kph"],
  [{ mn: "Шатахууны сав", en: "Fuel tank" }, "60", "l"],
  [{ mn: "Дугуйн хэмжээ", en: "Tyre size" }, "225/60 R18"],
];

export const t90Dimensions: readonly BestuneMeasure[] = [
  [{ mn: "Урт", en: "Length" }, "4,718", "mm"],
  [{ mn: "Өргөн", en: "Width" }, "1,880", "mm"],
  [{ mn: "Өндөр", en: "Height" }, "1,710", "mm"],
  [{ mn: "Тэнхлэг хоорондын зай", en: "Wheelbase" }, "2,772", "mm"],
  [{ mn: "Газраас доод цэг хүртэлх зай", en: "Ground clearance" }, "170", "mm"],
  [{ mn: "Ачааны хэсэг", en: "Luggage capacity" }, "560", "l"],
  [{ mn: "Суудал", en: "Seats" }, "5"],
];

export const t90Equipment: readonly BestuneEquipmentRow[] = [
  [{ mn: "Дууны систем", en: "Audio system" }, { mn: "4 чанга яригч", en: "4 speakers" }, { mn: "6 чанга яригч", en: "6 speakers" }],
  [{ mn: "Урд суудлын халаалт", en: "Heated front seats" }, true, true],
  [{ mn: "Урд суудлын цахилгаан тохируулга", en: "Power-adjustable front seats" }, false, true],
  [{ mn: "Халаалттай жолооны хүрд", en: "Heated steering wheel" }, true, true],
  [{ mn: "540° тойрон харах камер", en: "540° surround-view camera" }, true, true],
  [{ mn: "Сохор бүс мэдрэгч", en: "Blind-spot monitoring" }, false, true],
  [{ mn: "Эгнээ солиход туслах систем", en: "Lane-change assistance" }, false, true],
  [{ mn: "Жолоочийн ядралт хянах систем", en: "Driver fatigue monitoring" }, false, true],
];

export const t90Colours: readonly { name: Localized; hex: string }[] = [
  { name: { mn: "Сувдан цагаан", en: "Pearl White" }, hex: "#eeebe1" },
  { name: { mn: "Мөнгөлөг", en: "Rich Silver" }, hex: "#9a9b99" },
  { name: { mn: "Улаан", en: "Quantum Red" }, hex: "#9d182a" },
  { name: { mn: "Хар", en: "Phantom Black" }, hex: "#202124" },
  { name: { mn: "Цэнхэр", en: "Emperor Blue" }, hex: "#487caa" },
];

const story = {
  mn: {
    overviewTitle: "Таван суудал, 560 литрийн ачааны хэсэг",
    overviewText: "T90-ийн 2,772 мм тэнхлэг хоорондын зай нь зорчигчдод тав тухтай суух зай гаргадаг. Арын суудлыг 40:60 харьцаагаар эвхэж, урт болон овортой ачаанд тохируулж болно.",
    exteriorTitle: "Өргөн нүүр, цэвэр шугам",
    exteriorText: "Нарийн LED гэрэл, хөндлөн тор болон кузовын урт шугам T90-ийн урд талыг тодотгоно. Урд, хойд LED гэрэл, халаалттай эвхэгддэг хажуугийн толь хоёр хувилбарт бий.",
    interiorTitle: "Уужим салон, гарын дор байрласан удирдлага",
    interiorText: "12.6 инчийн төв дэлгэц, 8 инчийн хянах самбар, утасгүй цэнэглэгчтэй. Шилэн дээвэр, урд суудлын халаалт, PM2.5 шүүлтүүр хоёр хувилбарт бий.",
    performanceTitle: "2.0T хөдөлгүүр, 8 шатлалт автомат",
    performanceText: "2.0 литрийн турбо хөдөлгүүр 380 Н·м мушгих хүч гаргана. Урд хөтлөгчтэй T90 нь урд талдаа MacPherson, хойд талдаа олон холбоост үл хамаарах түдгэлзүүлэлттэй.",
    safetyTitle: "Орчныг харахад туслах тоноглол",
    safetyText: "Хоёр хувилбар 4 аюулгүйн дэр, 540° тойрон харах камер, ухрах мэдрэгч болон Auto Hold системтэй.",
    safetyExtra: "Honorable хувилбарт сохор бүсийн мэдрэгч, эгнээ солиход туслах систем, жолоочийн ядралт хянах функц нэмэгдэнэ.",
  },
  en: {
    overviewTitle: "Five seats and 560 litres of luggage space",
    overviewText: "A 2,772 mm wheelbase gives passengers room to settle in. The 40:60 split rear seats fold to accommodate longer or bulkier items.",
    exteriorTitle: "A wide grille and clean body lines",
    exteriorText: "Slim front lamps, horizontal grille bars and long body lines define the T90. Both trims have front and rear LED lighting and heated folding door mirrors.",
    interiorTitle: "An open cabin with controls within reach",
    interiorText: "A 12.6-inch touchscreen sits alongside an 8-inch driver display and wireless charging. Both trims have a glass roof, heated front seats and a PM2.5 cabin filter.",
    performanceTitle: "2.0-litre turbo and eight-speed automatic",
    performanceText: "The 2.0-litre turbo engine delivers 380 Nm of torque. The front-wheel-drive T90 has MacPherson front struts and independent multi-link rear suspension.",
    safetyTitle: "Equipment that helps you see around the car",
    safetyText: "Both trims have four airbags, a 540° surround-view camera, reversing sensors and Auto Hold.",
    safetyExtra: "Honorable adds blind-spot monitoring, lane-change assistance and driver fatigue monitoring.",
  },
};

const exteriorPhotos: [keyof typeof media, Localized][] = [
  ["exterior-2", { mn: "Ойн зам дээрх T90", en: "T90 on a wooded road" }],
  ["exterior-4", { mn: "T90-ийн хажуу төрх", en: "T90 side profile" }],
  ["exterior-6", { mn: "Далайн эрэг дээрх T90", en: "T90 beside the sea" }],
  ["exterior-7", { mn: "Дээгүүрээс авсан T90-ийн зураг", en: "Overhead view of the T90" }],
  ["exterior-8", { mn: "Хотын гудамж дахь T90", en: "T90 on a city street" }],
  ["exterior-10", { mn: "T90-ийн урд ба хажуу төрх", en: "Front three-quarter view of the T90" }],
  ["exterior-11", { mn: "Гүүрэн дээрх T90", en: "T90 on a bridge" }],
  ["exterior-12", { mn: "Хотын орчин дахь T90-ийн урд хэсэг", en: "T90 front styling in an urban setting" }],
];

export const bestuneT90Profile: BestuneSuvData = {
  slug: "t90",
  description: t90Description,
  story,
  photos: {
    hero: { ...media.hero, alt: { mn: "Далайн эргийн замаар явж буй BESTUNE T90", en: "BESTUNE T90 driving along a coastal road" } },
    profile: { ...media.white, alt: { mn: "Сувдан цагаан T90-ийн хажуу төрх", en: "Side profile of a pearl-white T90" } },
    exterior: { ...media["exterior-10"], alt: exteriorPhotos[5][1] },
    cabin: [
      { ...media.cabin, alt: { mn: "T90-ийн жолооны хүрд, зорчигчийн хэсэг болон төв дэлгэц", en: "T90 dashboard, passenger area and central display" } },
      { ...media.console, alt: { mn: "Жолоочийн хэсэг ба 12.6 инчийн босоо дэлгэц", en: "Driver's seat and the 12.6-inch portrait touchscreen" } },
      { ...media.roof, alt: { mn: "Арын суудлаас харагдах шилэн дээвэр", en: "Glass roof seen from the rear seats" } },
    ],
    road: { ...media["exterior-2"], alt: exteriorPhotos[0][1] },
    gallery: exteriorPhotos.map(([key, alt]) => ({ ...media[key], alt })),
  },
  colours: t90Colours,
  highlights: [t90Performance[1], t90Dimensions[3], t90Dimensions[5]],
  drivingFacts: t90Performance.slice(4),
  dimensions: t90Dimensions,
  performance: t90Performance,
  equipment: {
    title: { mn: "Тоноглолын ялгаа", en: "Equipment by trim" },
    columns: ["Luxury", "Honorable"],
    rows: t90Equipment,
  },
  reference: {
    url: t90Source,
    name: "FAWCAR",
    title: { mn: "Италийн хувилбарын мэдээлэл", en: "Italian-market specifications" },
    summary: { mn: "FAWCAR 1.5T бензин хөдөлгүүр, 7 шатлалт хос авцуулах хурдны хайрцагтай хувилбарыг танилцуулдаг. Тухайн хувилбарын мушгих хүч 258 Н·м, ачааны багтаамж 585 л гэж тус сайтад дурджээ.", en: "FAWCAR presents a 1.5-litre turbo petrol version with a seven-speed dual-clutch transmission. Its listed torque is 258 Nm and luggage capacity is 585 L." },
    credit: { mn: "Зургийг FAWCAR-ийн BESTUNE T90 танилцуулгаас ашиглав.", en: "Photographs are from FAWCAR’s BESTUNE T90 presentation." },
  },
  related: ["T77", "T99", "B70"],
};
