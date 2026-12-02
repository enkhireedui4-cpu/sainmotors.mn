import type { AitoFeature, AitoPhoto, AitoSpecification } from "./aito";

function photo(file: string, width: number, height: number, mn: string, en: string, mobile?: string): AitoPhoto {
  return {
    src: `/aito-7/${file}.webp`, width, height, alt: { mn, en },
    ...(mobile && { mobile: `/aito-7/${mobile}.webp` }),
  };
}

export const aito7Hero = photo("hero", 1920, 946, "Бүрэнхийд урдаас харагдах AITO 7", "Front view of the AITO 7 at dusk", "hero-mobile");
export const aito7Film = { src: "/aito-7/film.mp4", poster: "/aito-7/film-poster.webp", width: 1280, height: 720 };

export const aito7Exterior: readonly AitoFeature[] = [
  { title: { mn: "Лазурь цэнхэр", en: "Azure Blue" }, swatch: "#a1acc1",
    photo: photo("exterior-blue", 1200, 572, "Лазурь цэнхэр AITO 7", "AITO 7 in Azure Blue") },
  { title: { mn: "Керамик цагаан", en: "Ceramic White" }, swatch: "#e6e6e6",
    photo: photo("exterior-white", 1200, 572, "Керамик цагаан AITO 7", "AITO 7 in Ceramic White") },
  { title: { mn: "Сансрын саарал", en: "Space Grey" }, swatch: "#64747b",
    photo: photo("exterior-grey", 1200, 572, "Сансрын саарал AITO 7", "AITO 7 in Space Grey") },
  { title: { mn: "Алтан шаргал", en: "Mist Gold" }, swatch: "#ebd6bb",
    photo: photo("exterior-gold", 1200, 572, "Алтан шаргал AITO 7", "AITO 7 in Mist Gold") },
  { title: { mn: "Хар", en: "Black" }, swatch: "#1e2021",
    photo: photo("exterior-black", 1200, 572, "Хар AITO 7", "AITO 7 in Black") },
];

export const aito7Interior: readonly AitoFeature[] = [
  { title: { mn: "Хув хүрэн", en: "Amber Brown" }, swatch: "#a27b61",
    photo: photo("interior-brown", 1440, 688, "Хүрэн суудалтай AITO 7-ын салон", "AITO 7 cabin with amber-brown upholstery") },
  { title: { mn: "Зааны ясан цагаан", en: "Ivory" }, swatch: "#f3eadf",
    photo: photo("interior-ivory", 1440, 688, "Цагаан суудалтай AITO 7-ын салон", "AITO 7 cabin with ivory upholstery") },
  { title: { mn: "Хар", en: "Black" }, swatch: "#24282d",
    photo: photo("interior-black", 1440, 688, "Хар суудалтай AITO 7-ын салон", "AITO 7 cabin with black upholstery") },
  { title: { mn: "Гүйлсэн шаргал", en: "Apricot" }, swatch: "#e4cbb1",
    photo: photo("interior-apricot", 1440, 688, "Шаргал суудалтай AITO 7-ын салон", "AITO 7 cabin with apricot upholstery") },
];

export const aito7Technology: readonly AitoFeature[] = [
  {
    title: { mn: "Цахилгаан хөтлөгч", en: "Electric drive" },
    description: {
      mn: "Дугуйг цахилгаан мотор хөдөлгөнө. 1.5T бензин хөдөлгүүр генератороор ажиллаж, батарейг цэнэглэнэ.",
      en: "Electric motors drive the wheels. The 1.5T petrol engine serves as a generator to charge the battery.",
    },
    photo: photo("electric-drive", 1440, 621, "AITO 7-ын хойд болон хажуу тал", "Rear three-quarter view of the AITO 7"),
  },
  {
    title: { mn: "Салоны технологи", en: "Cabin technology" },
    description: {
      mn: "Утасгүй цэнэглэгч, гурван бүсийн автомат агааржуулалт, 1,000 Вт-ын 15 чанга яригчтай аудио системтэй.",
      en: "The cabin includes wireless phone charging, three-zone automatic climate control and a 1,000 W, 15-speaker audio system.",
    },
    photo: photo("cabin-tech", 1440, 621, "AITO 7-ын жолооны хүрд, төв дэлгэцтэй шаргал салон", "Light-coloured AITO 7 cockpit with its steering wheel and centre display", "cabin-tech-mobile"),
  },
];

export const aito7Cockpit = photo("cockpit", 1680, 725, "AITO 7-ын жолоочийн самбар ба 15.6 инчийн төв дэлгэц", "AITO 7 instrument panel and 15.6-inch centre display", "cockpit-mobile");
export const aito7Showroom = photo("showroom", 1280, 720, "Нуурын эрэгт явж буй цагаан AITO 7", "White AITO 7 beside a lake");
export const aito7SpecPhoto: AitoPhoto = {
  src: "/media/brand-aito-m7-1080.webp", width: 1080, height: 760,
  alt: { mn: "Нар жаргах үеэрх цэнхэр AITO 7", en: "Blue AITO 7 at sunset" },
};

export const aito7Safety: readonly AitoFeature[] = [{
  title: { mn: "Жолоочийн туслах систем", en: "Driver assistance" },
  description: {
    mn: "AITO 7 нь эгнээний төвд чиглүүлэх, сохор бүс илрүүлэх, зай барих хурдны удирдлага, автомат тоормос, 540° орчны камер болон зогсоолын туслах системтэй.",
    en: "Driver assistance includes lane centring, blind-spot detection, adaptive cruise control, emergency braking, a 540° surround-view camera and parking assistance.",
  },
  photo: photo("safety", 1440, 621, "Уулсын дэргэдэх AITO 7", "AITO 7 alongside a mountain landscape", "safety-mobile"),
}];

export const aito7Specifications: readonly AitoSpecification[] = [
  { label: { mn: "Нийлбэр туулах зай · WLTP, км", en: "Combined range · WLTP, km" }, values: ["1,150", "1,050"] },
  { label: { mn: "Цэвэр цахилгаанаар · WLTP, км", en: "Electric range · WLTP, km" }, values: ["200", "175"] },
  { label: { mn: "Дээд хүчин чадал · м.х", en: "Peak output · hp" }, values: ["268", "442"] },
  { label: { mn: "Мушгих хүч · Нм", en: "Torque · Nm" }, values: ["360", "675"] },
  { label: { mn: "0–100 км/ц · секунд", en: "0–100 km/h · seconds" }, values: ["7.8", "4.8"] },
  { label: { mn: "Дээд хурд · км/ц", en: "Top speed · km/h" }, values: ["190", "190"] },
  { label: { mn: "Батарейн багтаамж · кВт·ц", en: "Battery capacity · kWh" }, values: ["42", "42"] },
  { label: { mn: "Тэнхлэг хоорондын зай · мм", en: "Wheelbase · mm" }, values: ["2,880", "2,880"] },
  { label: { mn: "Суудлын тоо", en: "Seats" }, values: ["5", "5 / 6"] },
  { label: { mn: "Генераторын хөдөлгүүр", en: "Range extender" }, values: ["1.5T", "1.5T"] },
  { label: { mn: "Түлшний сав · л", en: "Fuel tank · L" }, values: ["60", "60"] },
];
