import type { Localized } from "@/lib/i18n";
import media from "./generated/bestune-t77-media.json";

export const t77FilmSrc = "/bestune-t77/film.mp4";
export const t77Intro = { mn: "Хотын хэрэглээнд зориулсан компакт SUV.", en: "A compact SUV for everyday city driving." };
export const t77Poster = { src: "/bestune-t77/poster.webp", width: 900, height: 550 };

type T77Image = { src: string; width: number; height: number };
export const t77Images: Record<string, T77Image> = {
  ...media,
  grille: { src: "/bestune-t77/grille.webp", width: 863, height: 575 },
  cabin: { src: "/bestune-t77/cabin.webp", width: 863, height: 575 },
};

export const t77Colors = [
  { image: "black", name: "Phantom Black", hex: "#222328" },
  { image: "white", name: "Pearl White", hex: "#ecebea" },
  { image: "red", name: "Quantum Red", hex: "#a32931" },
  { image: "silver", name: "Fuller Silver", hex: "#a8aaad" },
] as const;

type Feature = { image: string; title: Localized; body: Localized };

export const t77Exterior: readonly Feature[] = [
  {
    image: "headlights",
    title: { mn: "LED урд гэрэл", en: "LED headlights" },
    body: { mn: "Нарийн гэрлийн хэлбэр нь урд нүүрний өнцөглөг шугамыг тодруулна.", en: "Slim LED headlights emphasise the angular front end." },
  },
  {
    image: "taillights",
    title: { mn: "Арын гэрлийн хийц", en: "Rear lighting" },
    body: { mn: "Арын гэрлийн хөндлөн шугам кузовын хоёр талыг харагдах байдлаар холбодог.", en: "The rear lamps extend the body lines across the tailgate." },
  },
  {
    image: "grille",
    title: { mn: "Хээтэй урд сараалж", en: "Patterned grille" },
    body: { mn: "Өргөн, хээтэй сараалжийг нарийн урд гэрэлтэй хослуулсан.", en: "A wide patterned grille sits between the slim front lamps." },
  },
];

export const t77Interior: readonly Feature[] = [
  {
    image: "seats",
    title: { mn: "Урд суудлын хийц", en: "Front seats" },
    body: { mn: "Бие түшсэн хэлбэртэй суудал, эмх цэгцтэй салон нь өдөр тутмын зорчилтод тохирно.", en: "Contoured seats and a tidy cabin suit everyday driving." },
  },
  {
    image: "rearSeats",
    title: { mn: "Арын суудлын зай", en: "Rear passenger space" },
    body: { mn: "Арын суудлын зайг өдөр тутмын зорчилт, холын аяллын аль алинд зориулсан.", en: "The rear cabin provides passenger room for city trips and longer journeys." },
  },
  {
    image: "transmission",
    title: { mn: "Автомат хурдны хайрцаг", en: "Automatic transmission" },
    body: { mn: "1.5 TGDI хөдөлгүүрийг 7 шатлалт хос авцуулах хурдны хайрцагтай хослуулсан.", en: "A 1.5 TGDI engine is paired with a seven-speed dual-clutch gearbox." },
  },
  {
    image: "cabin",
    title: { mn: "Жолоочийн дэлгэц", en: "Driver display" },
    body: { mn: "Дижитал мэдээллийн самбар, мультимедиа дэлгэцийг зэрэгцүүлэн байрлуулсан.", en: "The digital instrument panel and multimedia screen sit alongside one another." },
  },
  {
    image: "soundInsulation",
    title: { mn: "Салоны дуу тусгаарлалт", en: "Cabin sound insulation" },
    body: { mn: "Гаднах дуу чимээг багасгахад чиглэсэн салоны хийцтэй.", en: "The cabin is designed to reduce the sound entering from outside." },
  },
  {
    image: "boot",
    title: { mn: "Ачааны хэсэг", en: "Luggage space" },
    body: { mn: "Арын суудлыг эвхэж, том оврын ачаанд илүү зай гаргаж болно.", en: "Folding the rear seats frees up room for larger items." },
  },
];

export const t77Gallery: readonly Localized[] = [
  { mn: "Зам дээр явж буй T77", en: "T77 on the road" },
  { mn: "Урд суудлууд", en: "Front seats" },
  { mn: "Хотын орчин дахь T77", en: "T77 in the city" },
  { mn: "Арын ташуу харагдац", en: "Rear three-quarter view" },
  { mn: "Жолооны хүрд ба удирдлага", en: "Steering wheel and controls" },
  { mn: "Хажуугийн харагдац", en: "Side profile" },
  { mn: "Арын гэрэл, кузовын харагдац", en: "Rear lights and bodywork" },
  { mn: "Арын суудлууд", en: "Rear seats" },
  { mn: "Төв консол", en: "Centre console" },
  { mn: "Ой доторх T77-ийн урд харагдац", en: "Front view of the T77 in a forest" },
  { mn: "Ой доторх T77-ийн ташуу харагдац", en: "Three-quarter view of the T77 in a forest" },
  { mn: "Ой доторх T77-ийн гадна хийц", en: "T77 exterior in a forest setting" },
];
