import type { Localized } from "@/lib/i18n";
import type { BestuneEquipmentRow, BestuneMeasure, BestuneSuvData } from "./bestune-suv";
import media from "./generated/bestune-t99-media.json";

// Measurements and equipment from the Sain Motors T99 brochure.
const dimensions: readonly BestuneMeasure[] = [
  [{ mn: "Урт", en: "Length" }, "4,800", "mm"],
  [{ mn: "Өргөн", en: "Width" }, "1,915", "mm"],
  [{ mn: "Өндөр", en: "Height" }, "1,685", "mm"],
  [{ mn: "Тэнхлэг хоорондын зай", en: "Wheelbase" }, "2,870", "mm"],
  [{ mn: "Газрын зай", en: "Ground clearance" }, "192", "mm"],
  [{ mn: "Эргэлтийн хамгийн бага радиус", en: "Minimum turning radius" }, "5.35", "m"],
  [{ mn: "Суудлын тоо", en: "Seats" }, "5"],
  [{ mn: "Цэвэр жин", en: "Kerb weight" }, "1,775", "kg"],
  [{ mn: "Даац", en: "Payload" }, "450", "kg"],
  [{ mn: "Тээшний багтаамж", en: "Luggage capacity" }, "560", "l"],
];

const performance: readonly BestuneMeasure[] = [
  [{ mn: "Хөдөлгүүр", en: "Engine" }, "2.0T"],
  [{ mn: "Хүчин чадал", en: "Power" }, "221", "hp"],
  [{ mn: "Мушгих хүч", en: "Peak torque" }, "340", "nm"],
  [{ mn: "Хурдны хайрцаг", en: "Transmission" }, "6 AT"],
  [{ mn: "Хөтлөгч", en: "Drivetrain" }, "FWD"],
  [{ mn: "0–100 км/ц", en: "0–100 km/h" }, "7.9", "s"],
  [{ mn: "Дээд хурд", en: "Top speed" }, "210", "kph"],
  [{ mn: "Шатахууны сав", en: "Fuel tank" }, "60", "l"],
  [{ mn: "Дугуйн хэмжээ", en: "Tyre size" }, "245/50 R20"],
];

const equipment: readonly BestuneEquipmentRow[] = [
  [{ mn: "Урд болон хойд LED гэрэл", en: "Front and rear LED lights" }, true],
  [{ mn: "Тээшний цахилгаан хаалга", en: "Powered tailgate" }, true],
  [{ mn: "Жолоочийн хянах самбар", en: "Driver display" }, { mn: "12 инч", en: "12 inches" }],
  [{ mn: "Мультимедиа дэлгэц", en: "Multimedia screen" }, { mn: "12 инч", en: "12 inches" }],
  [{ mn: "Шилэн дээвэр", en: "Glass roof" }, true],
  [{ mn: "Халаалттай, цахилгаан тохируулгатай урд суудал", en: "Heated, power-adjustable front seats" }, true],
  [{ mn: "Түлхүүргүй нэвтрэх, асаах систем", en: "Keyless entry and start" }, true],
  [{ mn: "Аюулгүйн дэр", en: "Airbags" }, { mn: "4", en: "4" }],
  [{ mn: "360° тойрон харах камер", en: "360° surround-view camera" }, true],
  [{ mn: "Автоматаар зогсоолд байрлуулах систем", en: "Automatic parking assistance" }, true],
  [{ mn: "Жолоочийн анхаарал сарнихад сануулах систем", en: "Driver attention warning" }, true],
  [{ mn: "Эгнээ солиход туслах систем", en: "Lane-change assistance" }, true],
];

const gallery: [keyof typeof media, Localized][] = [
  ["front-quarter", { mn: "Мөнгөлөг T99-ийн урд ба хажуу төрх", en: "Front three-quarter view of the silver T99" }],
  ["rear-quarter", { mn: "T99-ийн хойд гэрэл болон кузов", en: "T99 rear lights and bodywork" }],
  ["side", { mn: "T99-ийн хажуу төрх", en: "T99 side profile" }],
  ["front", { mn: "T99-ийн урд талаас харсан төрх", en: "T99 straight-on front view" }],
  ["wheel", { mn: "Цэнхэр T99-ийн урд дугуй ба гэрэл", en: "Front wheel and headlight on the blue T99" }],
  ["blue-rear", { mn: "Цэнхэр T99-ийн хойд ба хажуу төрх", en: "Rear three-quarter view of the blue T99" }],
  ["cargo", { mn: "Арын хаалга онгорхой үеийн тээшний хэсэг", en: "Luggage area with the tailgate open" }],
  ["rear-seats", { mn: "T99-ийн арын суудал", en: "T99 rear seats" }],
];

export const bestuneT99Profile: BestuneSuvData = {
  slug: "t99",
  description: {
    mn: "2.0 литрийн турбо хөдөлгүүр, 6 шатлалт автомат хурдны хайрцагтай таван суудалтай SUV.",
    en: "A five-seat SUV with a 2.0-litre turbo engine and six-speed automatic transmission.",
  },
  story: {
    mn: {
      overviewTitle: "Уужим салон, 560 литрийн тээшний хэсэг",
      overviewText: "T99 нь 4.8 метр урт, 2,870 мм тэнхлэг хоорондын зайтай. Таван суудалтай салон, цахилгаан хаалгатай тээшний хэсэг нь хотын өдөр тутмын хэрэглээ болон холын замд тохирно.",
      exteriorTitle: "Өргөн урд тор, нарийн LED гэрэл",
      exteriorText: "Урд талын өргөн тор, урдаас хойш үргэлжилсэн кузовын шугам T99-ийн төрхийг тодотгоно. SAIN Motors-ийн брошурт урд, хойд LED гэрэл, автоматаар эвхэгддэг хажуугийн толь, 20 инчийн дугуйг тусгасан.",
      interiorTitle: "Хоёр 12 инчийн дэлгэц, шилэн дээвэр",
      interiorText: "Жолоочийн хянах самбар, мультимедиа дэлгэц тус бүр 12 инч. Урд суудлууд халаалттай, цахилгаан тохируулгатай. Шилэн дээвэр салоныг илүү гэрэлтэй болгоно.",
      performanceTitle: "2.0T хөдөлгүүр, 340 Н·м мушгих хүч",
      performanceText: "221 морины хүчтэй турбо хөдөлгүүрийг 6 шатлалт автомат хурдны хайрцагтай хослуулсан. Урд хөтлөгчтэй T99 урдаа MacPherson, хойноо олон холбоост үл хамаарах түдгэлзүүлэлттэй.",
      safetyTitle: "Зогсоол болон эгнээ солиход туслах тоноглол",
      safetyText: "360° тойрон харах камер, ухрах мэдрэгч, автоматаар зогсоолд байрлуулах систем нь зогсоолын үед орчноо хянахад тусална.",
      safetyExtra: "SAIN Motors-ийн брошурт дөрвөн аюулгүйн дэр, эгнээ солиход туслах систем, жолоочийн анхаарал сарнихад сануулах функц багтсан.",
    },
    en: {
      overviewTitle: "A spacious cabin and 560 litres for luggage",
      overviewText: "The T99 is 4.8 metres long with a 2,870 mm wheelbase. Its five-seat cabin and powered tailgate suit everyday use and longer trips.",
      exteriorTitle: "A wide grille and slim LED lights",
      exteriorText: "A broad grille and a strong body line running from front to back define the T99. The Sain Motors brochure lists front and rear LED lights, power-folding mirrors and 20-inch wheels.",
      interiorTitle: "Two 12-inch displays and a glass roof",
      interiorText: "The driver display and multimedia screen each measure 12 inches. Both front seats are heated and power-adjustable, and the glass roof brings more daylight into the cabin.",
      performanceTitle: "2.0-litre turbo with 340 Nm of torque",
      performanceText: "The 221 hp turbo engine is paired with a six-speed automatic. The front-wheel-drive T99 uses MacPherson front struts and independent multi-link rear suspension.",
      safetyTitle: "Assistance for parking and changing lanes",
      safetyText: "A 360° surround-view camera, reversing sensors and automatic parking assistance help the driver monitor the area around the car.",
      safetyExtra: "The Sain Motors brochure also lists four airbags, lane-change assistance and a driver attention warning.",
    },
  },
  photos: {
    hero: { ...media.hero, alt: { mn: "Хотын дээрх хадархаг газарт зогссон цэнхэр BESTUNE T99", en: "Blue BESTUNE T99 on a rocky overlook above the city" } },
    profile: { ...media.profile, alt: { mn: "Цэнхэр T99-ийн хажуу төрх", en: "Side profile of the blue T99" } },
    exterior: { ...media.grille, alt: { mn: "Цэнхэр T99-ийн урд тор, LED гэрэл", en: "Grille and LED headlight detail on the blue T99" } },
    cabin: [
      { ...media.cabin, alt: { mn: "T99-ийн урд болон арын суудалтай салон", en: "T99 cabin with front and rear seating" } },
      { ...media.console, alt: { mn: "Жолооны хүрд ба T99-ийн дэлгэцүүд", en: "Steering wheel and displays in the T99" } },
      { ...media.roof, alt: { mn: "Арын суудлаас харагдах шилэн дээвэр", en: "Glass roof seen from the rear seats" } },
    ],
    road: { ...media.driving, alt: { mn: "Зам дээр T99 жолоодож буй жолооч", en: "Driver at the wheel of a T99 on the road" } },
    gallery: gallery.map(([key, alt]) => ({ ...media[key], alt })),
  },
  colours: [
    { name: { mn: "Хар", en: "Phantom Black" }, hex: "#202124" },
    { name: { mn: "Сувдан цагаан", en: "Pearl White" }, hex: "#eeebe1" },
    { name: { mn: "Цэнхэр", en: "Emperor Blue" }, hex: "#273c70" },
    { name: { mn: "Мөнгөлөг", en: "Rich Silver" }, hex: "#9a9b99" },
  ],
  highlights: [performance[2], dimensions[3], dimensions[9]],
  drivingFacts: performance.slice(5),
  dimensions,
  performance,
  equipment: {
    title: { mn: "Үндсэн тоноглол", en: "Key equipment" },
    columns: ["2.0T · FWD"],
    rows: equipment,
  },
  reference: {
    url: "https://www.bestune-qatar.com/en/car/t99",
    name: "Bestune Qatar",
    title: { mn: "Катарын хувилбарын мэдээлэл", en: "Qatar-market specifications" },
    summary: {
      mn: "Bestune Qatar нь Deluxe, Premium, Limousine, Flago хувилбаруудыг танилцуулдаг. Тус зах зээлийн техникийн хүснэгтэд 2.0T хөдөлгүүр, 6 шатлалт автомат хурдны хайрцаг, 377 литрийн тээшний багтаамж дурдсан.",
      en: "Bestune Qatar lists Deluxe, Premium, Limousine and Flago trims. Its market specifications show a 2.0-litre turbo, six-speed automatic transmission and 377 litres of luggage capacity.",
    },
    credit: {
      mn: "Зурагт Bestune Qatar-ийн T99 хувилбаруудыг харуулсан.",
      en: "Photography shows T99 models from Bestune Qatar.",
    },
  },
  related: ["T77", "T90", "B70"],
};
