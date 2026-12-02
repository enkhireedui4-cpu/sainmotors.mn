import type { AitoFeature, AitoPhoto, AitoSpecification } from "./aito";

function photo(file: string, width: number, height: number, mn: string, en: string, mobile?: string): AitoPhoto {
  return {
    src: `/aito-5/${file}.webp`, width, height, alt: { mn, en },
    ...(mobile && { mobile: `/aito-5/${mobile}.webp` }),
  };
}

export const aito5Hero = photo("hero", 2048, 1536, "Зам дээр явж буй цагаан AITO 5", "White AITO 5 on the road", "hero-small");
export const aito5Film = { src: "/aito-5/film.mp4", poster: "/aito-5/film-poster.webp", width: 1280, height: 720 };

export const aito5Exterior: readonly AitoFeature[] = [
  { title: { mn: "Сүүн цагаан", en: "Alpine White" }, swatch: "#eeede7",
    photo: photo("exterior-white", 2048, 956, "Сүүн цагаан AITO 5", "AITO 5 in Alpine White") },
  { title: { mn: "Тас хар", en: "Midnight Black" }, swatch: "#2b2c2e",
    photo: photo("exterior-black", 2048, 956, "Тас хар AITO 5", "AITO 5 in Midnight Black") },
  { title: { mn: "Мөнгөлөг саарал", en: "Tahiti Grey" }, swatch: "#98a1ae",
    photo: photo("exterior-grey", 2048, 956, "Мөнгөлөг саарал AITO 5", "AITO 5 in Tahiti Grey") },
  { title: { mn: "Хөх ягаан", en: "Twilight Purple" }, swatch: "#786782",
    photo: photo("exterior-purple", 2048, 956, "Хөх ягаан AITO 5", "AITO 5 in Twilight Purple") },
];

export const aito5Interior: readonly AitoFeature[] = [
  { title: { mn: "Дарсны улаан", en: "Burgundy" }, swatch: "#733e46",
    photo: photo("interior-burgundy", 2048, 1259, "Дарсны улаан суудалтай AITO 5-ын салон", "AITO 5 cabin with burgundy upholstery") },
  { title: { mn: "Элсэн шаргал", en: "Beige" }, swatch: "#ddc8b0",
    photo: photo("interior-beige", 2048, 1259, "Элсэн шаргал суудалтай AITO 5-ын салон", "AITO 5 cabin with beige upholstery") },
  { title: { mn: "Зэс хүрэн", en: "Ochre" }, swatch: "#a75e37",
    photo: photo("interior-ochre", 2048, 1259, "Зэс хүрэн суудалтай AITO 5-ын салон", "AITO 5 cabin with ochre upholstery") },
];

export const aito5Technology: readonly AitoFeature[] = [
  {
    title: { mn: "Цахилгаан хөтлөгч", en: "Electric drive" },
    description: {
      mn: "Дугуйг цахилгаан мотор хөдөлгөнө. Аяллын үед 1.5T бензин хөдөлгүүр генератороор ажиллаж, зай хураагуурыг цэнэглэнэ.",
      en: "Electric motors drive the wheels. On longer journeys the 1.5T petrol engine can generate electricity for the battery.",
    },
    photo: photo("range", 2048, 1347, "Эргийн замаар явж буй AITO 5", "AITO 5 travelling along a coastal road", "range-mobile"),
  },
  {
    title: { mn: "Хос мотор, AWD", en: "Dual-motor AWD" },
    description: {
      mn: "AWD хувилбарын хоёр мотор урд, хойд тэнхлэгт хүч өгнө. Нийлбэр хүчин чадал 496 м.х, мушгих хүч 675 Нм.",
      en: "The AWD version powers both axles with two motors rated at a combined 496 hp and 675 Nm.",
    },
    photo: photo("dual-motor", 1536, 848, "AITO 5-ын хөтлөгчийн танилцуулга", "AITO 5 drivetrain illustration"),
  },
  {
    title: { mn: "Явах эд анги", en: "Chassis" },
    description: {
      mn: "Хөнгөн цагаан хайлшин явах эд анги, урд хос хөндлөн гар, хойд олон холбоостой түдгэлзүүлэлт нь жолоодлогын тогтвортой байдлыг дэмжинэ.",
      en: "An aluminium-alloy chassis pairs with front double-wishbone and rear multi-link suspension for controlled handling.",
    },
    photo: photo("suspension", 1921, 1281, "AITO 5-ын явах эд ангийн танилцуулга", "AITO 5 suspension illustration"),
  },
  {
    title: { mn: "Спорт обуд", en: "Sport wheels" },
    description: {
      mn: "Спорт хувилбарын 20 инчийн обуд, улаан тоормосны хавчаар нь кузовын хийцийг тодотгоно.",
      en: "The sport configuration pairs 20-inch wheels with red brake calipers.",
    },
    photo: photo("wheel-detail", 1921, 1265, "AITO 5-ын спорт обудны танилцуулга", "AITO 5 sport wheel illustration"),
  },
  {
    title: { mn: "40 кВт·ц батарей", en: "40 kWh battery" },
    description: {
      mn: "40 кВт·ц батарейтай RWD хувилбар WLTP хэмжилтээр цэвэр цахилгаанаар 215 км, AWD нь 200 км зам туулна.",
      en: "The 40 kWh battery is rated for 215 km of electric range in the RWD version and 200 km in the AWD version on WLTP.",
    },
    photo: photo("electric-range", 1921, 1276, "AITO 5-ын батарей, явах эд ангийн дүрслэл", "Illustration of the AITO 5 battery and rolling chassis"),
  },
];

export const aito5Design: readonly AitoFeature[] = [
  { title: { mn: "LED их гэрэл", en: "Adaptive LED headlights" },
    photo: photo("headlight", 586, 578, "AITO 5-ын LED их гэрэл", "Detail of the AITO 5 LED headlight", "headlight-mobile") },
  { title: { mn: "Үргэлжилсэн арын гэрэл", en: "Full-width rear lighting" },
    photo: photo("tail-light", 680, 799, "AITO 5-ын ассан арын гэрэл", "Illuminated AITO 5 rear light bar") },
  { title: { mn: "Агаарын урсгалын суваг", en: "Front air intakes" },
    photo: photo("air-intake", 1360, 1598, "AITO 5-ын урд бампер ба агаарын суваг", "Front bumper and air intake of the AITO 5") },
  { title: { mn: "Кузовын спорт хийц", en: "Sport exterior trim" },
    photo: photo("sport-trim", 1360, 1009, "Студид байгаа цагаан AITO 5", "White AITO 5 in a studio") },
  { title: { mn: "Обудны хийц", en: "Wheel design" },
    photo: photo("wheel", 1360, 1211, "Спорт обуд, улаан тоормосны хавчаар", "Sport wheel with a red brake caliper") },
];

export const aito5Comfort: readonly AitoFeature[] = [
  { title: { mn: "Тохируулгатай суудал", en: "Adjustable seating" },
    photo: photo("seats", 2048, 1366, "AITO 5-ын шаргал арын суудлууд", "Beige rear seats inside the AITO 5") },
  { title: { mn: "Салоны зөөлөн гэрэлтүүлэг", en: "Cabin ambient lighting" },
    photo: photo("ambient", 1040, 693, "AITO 5-ын арын салон", "Rear cabin of the AITO 5") },
  { title: { mn: "Панорам дээвэр", en: "Panoramic roof" },
    photo: photo("panoramic-roof", 2048, 1366, "Шилэн дээвэртэй AITO 5-ын салон", "Glass panoramic roof inside the AITO 5") },
  { title: { mn: "1000 Вт-ын 15 чанга яригч", en: "1,000 W, 15-speaker audio" },
    photo: photo("sound", 2048, 1366, "Гэрэлтүүлэгтэй AITO 5-ын урд салон", "AITO 5 dashboard at night") },
  { title: { mn: "Хянах самбарын төв чанга яригч", en: "Dashboard centre speaker" },
    photo: photo("speaker", 2048, 1366, "AITO 5-ын төв чанга яригч", "Close-up of the AITO 5 centre speaker") },
];

export const aito5Cockpit = photo("cockpit", 1400, 720, "Жолооны хүрд, тоон самбар, 15.6 инчийн төв дэлгэц", "Steering wheel, digital instruments and 15.6-inch central display", "cockpit-mobile");
export const aito5Twilight = photo("twilight", 2048, 1366, "Бүрэнхийд зогсох AITO 5", "AITO 5 at dusk", "twilight-mobile");
export const aito5Showroom = photo("showroom", 1532, 873, "Нар жаргах үеэр зам дээрх AITO 5", "AITO 5 on a coastal road at sunset", "showroom-mobile");
export const aito5Performance = photo("performance", 2048, 1366, "Уулын замаар явж буй AITO 5", "AITO 5 driving on a mountain road");

export const aito5Safety: readonly AitoFeature[] = [
  {
    title: { mn: "Кузовын хамгаалалт", en: "Reinforced safety cage" },
    description: { mn: "Өндөр бат бэх ган хийц нь зорчигчдын тасалгааг хүрээлэн хамгаална.", en: "A reinforced passenger cell uses high-strength steel around the cabin." },
    photo: photo("chassis", 1361, 831, "Зорчигчийн бүхээгийн металл хүрээ", "Metal frame around the passenger cell", "chassis-mobile"),
  },
  {
    title: { mn: "Зургаан аюулгүйн дэр", en: "Six airbags" },
    description: { mn: "Зургаан аюулгүйн дэр болон идэвхтэй бүс нь зорчигчийн хамгаалалтын системд багтана.", en: "Six airbags and active seat belts form part of the occupant protection system." },
    photo: photo("airbags", 1360, 831, "Урд суудалд суусан AITO 5-ын зорчигч", "A passenger in the front seat of an AITO 5"),
  },
];

export const aito5Specifications: readonly AitoSpecification[] = [
  { label: { mn: "Нийлбэр туулах зай · WLTP, км", en: "Combined range · WLTP, km" }, values: ["1,210", "1,130"] },
  { label: { mn: "Цэвэр цахилгаанаар · WLTP, км", en: "Electric range · WLTP, km" }, values: ["215", "200"] },
  { label: { mn: "Дээд хүчин чадал · м.х", en: "Peak output · hp" }, values: ["271", "496"] },
  { label: { mn: "Мушгих хүч · Нм", en: "Torque · Nm" }, values: ["360", "675"] },
  { label: { mn: "0–100 км/ц · секунд", en: "0–100 km/h · seconds" }, values: ["7.1", "4.3"] },
  { label: { mn: "Дээд хурд · км/ц", en: "Top speed · km/h" }, values: ["200", "210"] },
  { label: { mn: "Батарейн багтаамж · кВт·ц", en: "Battery capacity · kWh" }, values: ["40", "40"] },
  { label: { mn: "Урт × өргөн × өндөр · мм", en: "Length × width × height · mm" }, values: ["4,785 × 1,930 × 1,625", "4,785 × 1,930 × 1,625"] },
  { label: { mn: "Тэнхлэг хоорондын зай · мм", en: "Wheelbase · mm" }, values: ["2,880", "2,880"] },
  { label: { mn: "Генераторын хөдөлгүүр", en: "Range extender" }, values: ["1.5T", "1.5T"] },
  { label: { mn: "Түлшний сав · л", en: "Fuel tank · L" }, values: ["56", "56"] },
];
