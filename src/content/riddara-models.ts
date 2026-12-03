import type { SoueastView } from "./soueast-models";
import type { Model212Finish } from "./terrain-212";

type Text = { mn: string; en: string };
type Metric = { label: Text; value: string; unit?: Text };
type Spec = { label: Text; values: readonly string[]; unit?: Text };
type Film = { src: string; poster: SoueastView };

export const riddaraModelIds = ["riddara-rd6-2wd", "riddara-rd6-4wd", "riddara-rd6-econ"] as const;

export type RiddaraModel = {
  name: string;
  intro: Text;
  hero: SoueastView;
  film?: Film;
  feature: { title: Text; description: Text; photo: SoueastView; film?: Film };
  finishes: readonly Model212Finish[];
  photos: readonly SoueastView[];
  metrics: readonly Metric[];
  trims: readonly Text[];
  specs: readonly Spec[];
};

const text = (mn: string, en: string): Text => ({ mn, en });
const path = (file: string) => `/riddara-models/${file}`;
const photo = (file: string, width: number, height: number, mn: string, en: string): SoueastView => {
  const name = text(mn, en);
  return { name, image: { src: path(`${file}.webp`), width, height, alt: name } };
};
const paint = (name: Text, color: string, ...files: string[]): Model212Finish => ({
  name, color, frames: files.map(file => path(`${file}.webp`)),
});
const angleSet = (key: string, name: Text, color: string) =>
  paint(name, color, ...[1, 2, 3, 4].map(angle => `2wd-${key}-${angle}`));

const white = text("Цагаан", "White");
const silver = text("Мөнгөлөг", "Silver");
const green = text("Ногоон", "Green");
const battery = text("Батарейн багтаамж", "Battery capacity");
const range = text("Туулах зай", "Driving range");
const torque = text("Мушгих хүч", "Torque");
const drivetrain = text("Хөтлөгч", "Drivetrain");
const wading = text("Ус туулах гүн", "Wading depth");
const acceleration = text("0–100 км/ц", "0–100 km/h");
const km = text("км", "km");
const mm = text("мм", "mm");
const kwh = text("кВт·ц", "kWh");
const nm = text("Н·м", "N·m");
const seconds = text("сек", "s");
const metric = (label: Text, value: string, unit?: Text): Metric => ({ label, value, unit });
const spec = (label: Text, values: string[], unit?: Text): Spec => ({ label, values, unit });

const twoBed = photo("2wd-exterior", 756, 346, "RD6 2WD-ийн тэвш", "RD6 2WD load bed");
const fourHero = photo("4wd-hero", 1920, 1080, "Далайн эрэг дээрх RD6 4WD", "RD6 4WD on the coast");
const fourExterior = photo("4wd-exterior", 1280, 720, "Чулуурхаг зам дээрх RD6 4WD", "RD6 4WD on rocky terrain");
const econHero = photo("econ-exterior", 1380, 776, "Шороон зам дээрх RD6 Econ", "RD6 Econ on a dirt road");
const econWork = photo("econ-work", 1380, 776, "Ажлын талбай дээрх RD6 Econ", "RD6 Econ at a work site");

export const riddaraModels: Readonly<Partial<Record<string, RiddaraModel>>> = {
  "riddara-rd6-2wd": {
    name: "RIDDARA RD6 2WD",
    intro: text("Хойд хөтлөгчтэй бүрэн цахилгаан пикап. 63 ба 86 кВт·ц батарейтай хувилбартай.",
      "An all-electric, rear-wheel-drive pickup with 63 and 86 kWh battery options."),
    hero: photo("2wd-hero", 1512, 552, "Уулын зам дээрх цагаан RD6 2WD", "White RD6 2WD on a mountain road"),
    feature: {
      title: text("Өдөр тутмын ачаанд бэлэн", "Room for everyday loads"),
      description: text("1,525 × 1,450 мм хэмжээтэй тэвш нь ажил, аяллын хэрэгслийг багтаана.",
        "The 1,525 × 1,450 mm bed carries equipment for work and weekends."),
      photo: twoBed,
    },
    finishes: [angleSet("white", white, "#e8e8e4"), angleSet("silver", silver, "#a4a9ac"), angleSet("green", green, "#9ca887")],
    photos: [
      photo("2wd-photo-2", 756, 346, "Жолоочийн хэсэг", "Driver’s cockpit"),
      photo("2wd-photo-4", 756, 346, "Урд суудал", "Front seats"),
      photo("2wd-photo-3", 756, 346, "Төв консол", "Centre console"),
      photo("2wd-photo-1", 756, 346, "Салоны гэрэл", "Cabin lighting"),
      photo("2wd-detail", 756, 346, "Цэнэглэх оролт", "Charging port"),
    ],
    metrics: [metric(range, "373–503", km), metric(torque, "385", nm), metric(battery, "63 / 86", kwh), metric(drivetrain, "2WD")],
    trims: [text("63 кВт·ц", "63 kWh"), text("86 кВт·ц", "86 kWh")],
    specs: [
      spec(drivetrain, ["2WD", "2WD"]), spec(battery, ["63", "86"], kwh), spec(range, ["373", "503"], km),
      spec(torque, ["385", "385"], nm), spec(acceleration, ["7.3", "7.3"], seconds), spec(wading, ["815", "815"], mm),
    ],
  },
  "riddara-rd6-4wd": {
    name: "RIDDARA RD6 4WD",
    intro: text("Хос цахилгаан мотортой, бүх дугуйгаар хөтөлдөг пикап.",
      "An all-electric pickup with dual motors and four-wheel drive."),
    hero: fourHero,
    film: { src: path("4wd-drive.mp4"), poster: fourHero },
    feature: {
      title: text("Бүх дугуйн хөтлөгч", "Four-wheel drive"),
      description: text("595 Н·м мушгих хүч, долоон жолоодлогын горимтай.",
        "Dual electric motors deliver 595 N·m of torque, with seven driving modes."),
      photo: fourExterior,
    },
    finishes: [
      paint(silver, "#85888a", "4wd-white"),
      paint(white, "#efeee8", "4wd-green"),
      paint(text("Хар хөх", "Dark blue"), "#20272b", "4wd-blue"),
    ],
    photos: [
      photo("4wd-screen", 1280, 720, "RD6 4WD-ийн гадна төрх", "RD6 4WD exterior"),
      fourExterior,
      photo("4wd-detail", 1280, 720, "RD6 4WD аялалд", "RD6 4WD at an overnight camp"),
    ],
    metrics: [metric(range, "424", km), metric(torque, "595", nm), metric(acceleration, "4.5", seconds), metric(wading, "815", mm)],
    trims: [text("RD6 4WD", "RD6 4WD")],
    specs: [spec(drivetrain, ["4WD"]), spec(battery, ["73"], kwh), spec(range, ["424"], km),
      spec(torque, ["595"], nm), spec(acceleration, ["4.5"], seconds), spec(wading, ["815"], mm)],
  },
  "riddara-rd6-econ": {
    name: "RIDDARA RD6 Econ",
    intro: text("Ажил, өдөр тутмын хэрэглээнд зориулсан бүрэн цахилгаан пикап. 2WD болон 4WD сонголттой.",
      "An all-electric pickup for work and daily use, available with two- or four-wheel drive."),
    hero: econHero,
    feature: {
      title: text("Ажлын талбайд", "On the job"),
      description: text("Таван суудал, 1,450 мм өргөн тэвштэй.", "A five-seat cabin and a 1,450 mm-wide load bed."),
      photo: econWork,
      film: { src: path("econ-work-film.mp4"), poster: econWork },
    },
    finishes: [paint(silver, "#a0a3a4", "econ-grey"), paint(white, "#ebe9e4", "econ-white"),
      paint(text("Хар", "Black"), "#222425", "econ-black")],
    photos: [
      photo("econ-cabin", 1380, 776, "RD6 Econ-ийн салон", "RD6 Econ cabin"),
      photo("econ-bed", 1380, 776, "Агуулахын талбай дээрх RD6 Econ", "RD6 Econ in a loading yard"),
      econWork,
    ],
    metrics: [metric(range, "375–424", km), metric(battery, "63 / 73", kwh), metric(torque, "309 / 485", nm), metric(drivetrain, "2WD / 4WD")],
    trims: [text("Econ 2WD", "Econ 2WD"), text("Econ 4WD", "Econ 4WD")],
    specs: [spec(battery, ["63", "73"], kwh), spec(range, ["375", "424"], km), spec(torque, ["309", "485"], nm),
      spec(acceleration, ["8.1", "5.7"], seconds), spec(wading, ["815", "815"], mm)],
  },
};
