import type { Localized } from "@/lib/i18n";
import media from "./generated/soueast-media.json";

export type SoueastImage = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
};

export type SoueastView = {
  name: Localized;
  image: SoueastImage;
};

export type SoueastFilm = { src: string; poster: string; name: Localized };
type Detail = { label: Localized; value: Localized };

type SoueastMedia = {
  hero: SoueastImage;
  logo: SoueastImage | null;
  dimensionViews: readonly SoueastView[];
  exterior: readonly SoueastView[];
  interior: readonly SoueastView[];
  performancePhotos: readonly SoueastView[];
  safetyPhotos: readonly SoueastView[];
  gallery: readonly SoueastView[];
  films: readonly SoueastFilm[];
  configurator: string | null;
};

export type SoueastModel = SoueastMedia & {
  name: string;
  trim: string;
  intro: Localized;
  design: Localized;
  cabin: Localized;
  dimensions: readonly [length: number, width: number, height: number, wheelbase: number];
  performance: readonly Detail[];
  safety: readonly Detail[];
  specifications: readonly Detail[];
};

const words = (mn: string, en = mn): Localized => ({ mn, en });

const detail = (mn: string, en: string, value: string, englishValue = value): Detail => ({
  label: words(mn, en), value: words(value, englishValue),
});
const frontDrive = detail("Хөтлөгч", "Drivetrain", "Урд дугуйн хөтлөгч", "Front-wheel drive");
const speed = detail("Дээд хурд", "Top speed", "180 км/ц", "180 km/h");
const fuel = (litres: number) => detail("Түлшний сав", "Fuel tank", `${litres} л`, `${litres} L`);
const tyres = (size: string) => detail("Дугуйн хэмжээ", "Tyres", size);
const power = (output: number) => detail("Хүчин чадал", "Power", `${output} м.х.`, `${output} PS`);
const torque = (output: number) => detail("Мушгих хүч", "Torque", `${output} Н·м`, `${output} Nm`);
const acceleration = (seconds: number) => detail("0–100 км/ц", "0–100 km/h", `${seconds} сек`, `${seconds} s`);
const seating = (count: number) => detail("Суудлын тоо", "Seats", String(count));

// The model brochures supply the local specifications. The source-page media is kept separately.
export const soueastModels: Readonly<Partial<Record<string, SoueastModel>>> = {
  "soueast-s06": {
    ...media.s06,
    name: "S06",
    trim: "1.5T · 6DCT Pro",
    intro: words("Хотын өдөр тутмын хэрэглээнд зориулсан таван суудалтай SUV.", "A five-seat SUV for everyday city driving."),
    design: words(
      "Урд болон хойд LED гэрэл, 18 инчийн обуд, панорам шилэн дээвэртэй.",
      "LED front and rear lighting, 18-inch wheels and a panoramic glass roof.",
    ),
    cabin: words(
      "15.6 инчийн төв дэлгэц, урд суудлын халаалт, утасгүй цэнэглэгчтэй.",
      "A 15.6-inch centre display, heated front seats and wireless phone charging.",
    ),
    dimensions: [4616, 1910, 1690, 2720],
    performance: [power(156), torque(230), acceleration(9.5)],
    safety: [
      detail("360° HD камер", "360° HD camera", "Зогсоолд байрлуулах үед машины эргэн тойрныг харуулна.", "Shows the area around the vehicle when parking."),
      detail("Аюулгүйн дэр", "Airbags", "4 аюулгүйн дэр", "4 airbags"),
      detail("ISOFIX", "ISOFIX", "Хүүхдийн суудлын бэхэлгээ", "Child-seat anchor points"),
    ],
    specifications: [
      detail("Хөдөлгүүр", "Engine", "1.5T турбо бензин", "1.5T turbo petrol"),
      detail("Хурдны хайрцаг", "Transmission", "6DCT"),
      frontDrive, speed, seating(5), fuel(57), tyres("235/60 R18"),
      detail("Тээшний багтаамж", "Luggage capacity", "486 л · 977 л (арын суудал эвхсэн)", "486 L · 977 L (rear seats folded)"),
    ],
  },
  "soueast-s07": {
    ...media.s07,
    name: "S07",
    trim: "1.6T · 7DCT",
    intro: words("Өдөр тутмын хэрэглээ, гэр бүлийн аялалд зориулсан турбо хөдөлгүүртэй SUV.", "A turbocharged SUV for everyday use and family trips."),
    design: words(
      "20 инчийн обуд, LED гэрэл, панорам шилэн дээвэр болон халаалттай хажуугийн тольтой.",
      "20-inch wheels, LED lighting, a panoramic glass roof and heated side mirrors.",
    ),
    cabin: words(
      "Хос 12.3 инчийн дэлгэц, урд болон хоёрдугаар эгнээний суудлын халаалттай.",
      "Two 12.3-inch displays and heated seats in the front and second rows.",
    ),
    dimensions: [4724, 1900, 1720, 2720],
    performance: [power(197), torque(290), acceleration(11.5)],
    safety: [
      detail("540° HD камер", "540° HD camera", "Машины эргэн тойрон болон доод хэсгийн дүрсийг харуулна.", "Shows the surroundings and the area beneath the vehicle."),
      detail("Сохор бүсийн мэдрэгч", "Blind-spot detection", "Хажуугийн харагдахгүй бүсэд байгаа тээврийн хэрэгслийг мэдэгдэнэ.", "Alerts the driver to vehicles in adjacent blind spots."),
      detail("Аюулгүйн дэр", "Airbags", "6 аюулгүйн дэр", "6 airbags"),
    ],
    specifications: [
      detail("Хөдөлгүүр", "Engine", "1.6T турбо бензин", "1.6T turbo petrol"),
      detail("Хурдны хайрцаг", "Transmission", "7DCT"),
      frontDrive, speed, fuel(57), tyres("255/45 R20"),
      detail("Төв дэлгэц", "Centre display", "12.3 инч", "12.3 inches"),
      detail("Дууны систем", "Audio system", "8 чанга яригч", "8 speakers"),
    ],
  },
  "soueast-s08": {
    ...media.s08,
    name: "S08",
    trim: "1.5TD · 1DHT",
    intro: words("Долоон суудалтай, залгаж цэнэглэдэг хайбрид гэр бүлийн SUV.", "A seven-seat plug-in hybrid SUV for family travel."),
    design: words(
      "20 инчийн обуд, LED их гэрэл, панорам шилэн дээвэртэй.",
      "20-inch wheels, LED headlights and a panoramic glass roof.",
    ),
    cabin: words(
      "Урд суудал халаалт, агааржуулалт, массажтай. 15.6 инчийн төв дэлгэц Apple CarPlay болон Android Auto дэмжинэ.",
      "Heated, ventilated and massaging front seats. The 15.6-inch centre display supports Apple CarPlay and Android Auto.",
    ),
    dimensions: [4810, 1930, 1705, 2820],
    performance: [
      detail("Дан цахилгаанаар туулах зай", "Electric-only range", "85 км", "85 km"),
      detail("Батерейн багтаамж", "Battery capacity", "18.4 кВт.ц", "18.4 kWh"),
      detail("Гадагш цахилгаан өгөх (V2L)", "Vehicle-to-load (V2L)", "3.3 кВт", "3.3 kW"),
    ],
    safety: [
      detail("360° HD камер", "360° HD camera", "Машины эргэн тойрны дүрс, урд болон хойд зогсоолын мэдрэгчтэй.", "Surround view with front and rear parking sensors."),
      detail("Эгнээ барих туслах (LKA)", "Lane-keeping assist (LKA)", "Тэмдэглэсэн эгнээнд явахад жолоочид тусална.", "Helps the driver stay in a marked lane."),
      detail("Ухрах үеийн хөндлөн хөдөлгөөний дохио (RCTA)", "Rear cross-traffic alert (RCTA)", "Ухрах үед араар хөндлөн ирж буй тээврийн хэрэгслийг мэдэгдэнэ.", "Alerts the driver to traffic crossing behind the vehicle while reversing."),
    ],
    specifications: [
      detail("Хөдөлгүүрийн төрөл", "Powertrain", "1.5TD · Залгаж цэнэглэдэг хайбрид (PHEV)", "1.5TD · Plug-in hybrid (PHEV)"),
      detail("Хурдны хайрцаг", "Transmission", "1DHT"),
      frontDrive, speed, seating(7), fuel(70), tyres("235/50 R20"),
      detail("Батерей", "Battery", "Лити-төмөр-фосфат (LFP)", "Lithium iron phosphate (LFP)"),
      detail("Цэнэглэх порт", "Charging port", "CCS2"),
    ],
  },
};
