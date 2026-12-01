import type { BestunePhoto, BestuneSuvData } from "./bestune-suv";

// YX and ZX specifications come from Sain Motors' local B70 brochure.
// Model media comes from https://kngloo.eu/es/en/brands/bestune/b70/.
function photo(name: string, width: number, height: number, mn: string, en: string): BestunePhoto {
  return { src: `/bestune-b70/${name}.webp`, width, height, alt: { mn, en } };
}

const hero = photo("hero", 900, 550, "Нар жаргах үеэр зам дээр яваа BESTUNE B70", "BESTUNE B70 on the road at sunset");
const front = photo("exterior", 1800, 1200, "BESTUNE B70-ийн урд хажуу талаас", "Front three-quarter view of the BESTUNE B70");
const rear = photo("rear", 1800, 1200, "BESTUNE B70-ийн арын хажуу талаас", "Rear three-quarter view of the BESTUNE B70");
const road = photo("road", 1740, 600, "Хотын шөнийн зам дээрх BESTUNE B70", "BESTUNE B70 on a city road at night");
const dashboard = photo("dashboard", 1800, 1200, "BESTUNE B70-ийн жолооны хүрд ба дэлгэцүүд", "BESTUNE B70 steering wheel and dashboard displays");
const interior = photo("interior", 1800, 1200, "BESTUNE B70-ийн арын суудал", "BESTUNE B70 rear seats");
const console = photo("console", 1800, 1200, "BESTUNE B70-ийн төв консол ба аяганы суурь", "BESTUNE B70 centre console and cupholders");
const white = photo("colour-white", 1800, 1200, "Сувдан цагаан BESTUNE B70", "Pearl White BESTUNE B70");

export const bestuneB70Profile: BestuneSuvData = {
  slug: "b70",
  wordmark: { src: "/bestune-b70/wordmark.png", width: 1200, height: 129 },
  film: { src: "/bestune-b70/film.mp4", width: 1280, height: 720,
    label: { mn: "BESTUNE B70 танилцуулга видео", en: "BESTUNE B70 model film" } },
  description: {
    mn: "Таван суудалтай лифтбэк седан.",
    en: "A five-seat liftback sedan.",
  },
  story: {
    mn: {
      overviewTitle: "Өдөр тутмын хэрэглээнд тохирсон седан",
      overviewText: "BESTUNE B70 нь 2,800 мм тэнхлэг хоорондын зай, таван суудал, 455 литрийн тээшний хэсэгтэй. YX болон ZX тоноглолын ялгааг доорх хүснэгтээс харна уу.",
      exteriorTitle: "LED гэрэл, өргөн нээгдэх тээшний хаалга",
      exteriorText: "Урд болон арын LED гэрэл, автоматаар эвхэгддэг толь хоёр хувилбарт бий. Цахилгаан тээшний хаалга нь ачаа хийхэд тээшний хэсгийг бүхэлд нь нээнэ.",
      interiorTitle: "Жолоочийн самбар, 12.3 инчийн дэлгэц",
      interiorText: "7 инчийн жолоочийн самбар, 12.3 инчийн мультимедиа дэлгэц, шилэн дээвэр, халаалттай урд суудал хоёр хувилбарт бий. Дууны систем YX-д дөрөв, ZX-д зургаан чанга яригчтай.",
      performanceTitle: "1.5T хөдөлгүүр, 7 шатлалт хос авцуулах хурдны хайрцаг",
      performanceText: "Турбо хөдөлгүүр 258 Н·м эргүүлэх хүч гаргана. Урд дугуйн хөтлөгчтэй, урд Макферсон, ардаа олон холбоост бие даасан түдгэлзүүлэлттэй.",
      safetyTitle: "Аюулгүй байдал ба жолоочийн туслах систем",
      safetyText: "YX болон ZX нь дөрвөн аюулгүйн дэр, урд талын анхааруулга, ухрах мэдрэгч, Auto Hold-той.",
      safetyExtra: "ZX-д 360° камер болон эгнээ барих туслах систем нэмэгдэнэ.",
    },
    en: {
      overviewTitle: "A sedan built for everyday use",
      overviewText: "The BESTUNE B70 combines a 2,800 mm wheelbase, five seats and 455 litres of luggage space. Compare the YX and ZX equipment below.",
      exteriorTitle: "LED lighting and a wide-opening liftback",
      exteriorText: "Both trims have LED front and rear lights and power-folding mirrors. The powered tailgate opens the full width of the luggage area for easier loading.",
      interiorTitle: "Driver display and 12.3-inch touchscreen",
      interiorText: "Both trims have a 7-inch instrument display, a 12.3-inch multimedia screen, a glass roof and heated front seats. The audio system has four speakers in YX and six in ZX.",
      performanceTitle: "1.5T engine with a seven-speed dual-clutch gearbox",
      performanceText: "The turbocharged engine delivers 258 Nm of torque to the front wheels. Suspension is MacPherson at the front and independent multi-link at the rear.",
      safetyTitle: "Safety and driver assistance",
      safetyText: "Both YX and ZX have four airbags, forward warning, reversing sensors and Auto Hold.",
      safetyExtra: "ZX adds a 360° camera and lane-keeping assistance.",
    },
  },
  photos: {
    hero,
    profile: rear,
    exterior: front,
    cabin: [dashboard, interior, console],
    road,
    gallery: [front, rear, dashboard, interior, console, road],
  },
  colours: [
    { name: { mn: "Сувдан цагаан", en: "Pearl White" }, hex: "#edece8", photo: white },
    { name: { mn: "Мөнгөлөг саарал", en: "Rich Silver" }, hex: "#adaca7",
      photo: photo("colour-silver", 1800, 1200, "Мөнгөлөг саарал BESTUNE B70", "Rich Silver BESTUNE B70") },
    { name: { mn: "Улаан", en: "Quantum Red" }, hex: "#9a2026",
      photo: photo("colour-red", 1800, 1200, "Улаан BESTUNE B70", "Quantum Red BESTUNE B70") },
    { name: { mn: "Хар", en: "Phantom Black" }, hex: "#232324",
      photo: photo("colour-black", 1800, 1200, "Хар BESTUNE B70", "Phantom Black BESTUNE B70") },
  ],
  highlights: [
    [{ mn: "Турбо хөдөлгүүр", en: "Turbocharged engine" }, "1.5T"],
    [{ mn: "Эргүүлэх хүч", en: "Peak torque" }, "258", "nm"],
    [{ mn: "Хурдны хайрцаг", en: "Transmission" }, "7DCT"],
  ],
  drivingFacts: [
    [{ mn: "Хөтлөгч", en: "Drivetrain" }, "FWD"],
    [{ mn: "Дугуйн хэмжээ", en: "Tyre size" }, "225/50 R18"],
    [{ mn: "Эргэлтийн хамгийн бага радиус", en: "Minimum turning radius" }, "5.5", "m"],
  ],
  dimensions: [
    [{ mn: "Урт × өргөн × өндөр", en: "Length × width × height" }, "4,855 × 1,840 × 1,455", "mm"],
    [{ mn: "Тэнхлэг хоорондын зай", en: "Wheelbase" }, "2,800", "mm"],
    [{ mn: "Газраас тэнхлэг хүртэлх зай", en: "Ground clearance" }, "140", "mm"],
    [{ mn: "Суудлын тоо", en: "Seats" }, "5"],
    [{ mn: "Тээшний багтаамж", en: "Luggage capacity" }, "455", "l"],
    [{ mn: "Түлшний сав", en: "Fuel tank" }, "50", "l"],
  ],
  performance: [
    [{ mn: "Хөдөлгүүр", en: "Engine" }, "1.5T"],
    [{ mn: "Хурдны хайрцаг", en: "Transmission" }, "7DCT"],
    [{ mn: "Эргүүлэх хүч", en: "Peak torque" }, "258", "nm"],
    [{ mn: "0–100 км/ц", en: "0–100 km/h" }, "7.9", "s"],
    [{ mn: "Дээд хурд", en: "Maximum speed" }, "200", "kph"],
    [{ mn: "Хөтлөгч", en: "Drivetrain" }, "FWD"],
  ],
  equipment: {
    title: { mn: "YX · ZX тоноглолын харьцуулалт", en: "YX and ZX equipment comparison" },
    columns: ["YX", "ZX"],
    rows: [
      [{ mn: "Урд, арын LED гэрэл", en: "Front and rear LED lighting" }, true, true],
      [{ mn: "Цахилгаан тээшний хаалга", en: "Powered tailgate" }, true, true],
      [{ mn: "Шилэн дээвэр", en: "Glass roof" }, true, true],
      [{ mn: "Халаалттай урд суудал", en: "Heated front seats" }, true, true],
      [{ mn: "Чанга яригч", en: "Speakers" }, { mn: "4", en: "4" }, { mn: "6", en: "6" }],
      [{ mn: "Аюулгүйн дэр", en: "Airbags" }, { mn: "4", en: "4" }, { mn: "4", en: "4" }],
      [{ mn: "Ухрах мэдрэгч", en: "Reversing sensors" }, true, true],
      [{ mn: "360° камер", en: "360° camera" }, false, true],
      [{ mn: "Доод орчны камерын дүрслэл", en: "Transparent chassis view" }, false, true],
      [{ mn: "Эгнээ барих туслах", en: "Lane-keeping assistance" }, false, true],
    ],
  },
  related: ["T77", "T90", "T99"],
};
