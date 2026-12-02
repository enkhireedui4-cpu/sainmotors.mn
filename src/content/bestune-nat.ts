import type { BestuneMeasure, BestunePhoto, BestuneSuvData } from "./bestune-suv";

// Local specification: /brochures/bestune-nat/brochure.pdf, pp. 1–2.
// On-road model photography: https://www.uzamobility.com/vehicles/faw-bestune-bestune-nat-2023
function photo(index: number, mn: string, en: string): BestunePhoto {
  return { src: `/bestune-nat/photo-${index}.webp`, width: 1080, height: 810, alt: { mn, en } };
}

const frontSide = photo(1, "Цагаан BESTUNE NAT PRO-ийн урд хажуу төрх", "White BESTUNE NAT PRO from the front three-quarter angle");
const front = photo(2, "BESTUNE NAT PRO-ийн урд төрх", "Front view of the BESTUNE NAT PRO");
const rearSeats = photo(3, "Гүйдэг хаалгаар харагдах NAT PRO-ийн арын суудал", "NAT PRO rear seats viewed through the sliding door");
const cockpit = photo(4, "NAT PRO-ийн жолоочийн хэсэг ба урд суудал", "NAT PRO cockpit and front seats");
const luggage = photo(5, "NAT PRO-ийн нээлттэй тээшний хэсэг", "NAT PRO with the tailgate open");

export const bestuneNatBattery = [{ mn: "Батарейн багтаамж", en: "Battery capacity" }, "54", "kwh"] satisfies BestuneMeasure;
const range = [{ mn: "Туулах зай (CLTC)", en: "Range (CLTC)" }, "425", "km"] satisfies BestuneMeasure;
const motor = [{ mn: "Моторын хүчин чадал", en: "Motor output" }, "120", "kw"] satisfies BestuneMeasure;
const dcCharge = [{ mn: "DC цэнэглэлт (20–80%)", en: "DC charging (20–80%)" }, "30", "min"] satisfies BestuneMeasure;
const acCharge = [{ mn: "AC бүрэн цэнэглэлт", en: "AC full charge" }, "8.4", "h"] satisfies BestuneMeasure;

export const bestuneNatProfile: BestuneSuvData = {
  slug: "nat",
  description: { mn: "Гүйдэг хаалгатай, таван суудлын бүрэн цахилгаан MPV.", en: "A five-seat electric MPV with a sliding rear passenger door." },
  story: {
    mn: {
      overviewTitle: "Хотын өдөр тутмын цахилгаан унаа",
      overviewText: "Таван суудал, 2,850 мм тэнхлэг хоорондын зай, 454 литрийн тээшний хэсэгтэй. Хот доторх өдөр тутмын зорчих хөдөлгөөн болон зорчигч тээвэрт тохирно.",
      exteriorTitle: "Гүйдэг хаалга, ашиглахад эвтэйхэн кузов",
      exteriorText: "Арын зорчигчийн гүйдэг хаалга нь зогсоолын давчуу зайд сууж, буухад дөхөм. Арын өргөгддөг хаалга 454 литрийн тээшний хэсгийг нээнэ.",
      interiorTitle: "Таван суудалтай салон",
      interiorText: "Жолоочийн хэсэгт 10 инчийн мультимедиа дэлгэц, олон үйлдэлт жолооны хүрдтэй. Урд болон арын эгнээнд тус бүр хоёр USB оролттой.",
      performanceTitle: "54 кВт·ц батарей, урд хөтлөгч",
      performanceText: "Урд тэнхлэгийн цахилгаан мотор 155 Н·м эргүүлэх хүчтэй. Бүрэн цэнэгээр туулах зай нь CLTC хэмжилтээр 425 км. Бодит зай болон цэнэглэх хугацаа нөхцөлөөс хамаарна.",
      safetyTitle: "Аюулгүй байдал ба жолоочийн туслах систем",
      safetyText: "Дөрвөн аюулгүйн дэр, ухрах камер, өгсүүрт хөдөлгөөн эхлэхэд туслах системтэй.",
      safetyExtra: "Auto Hold болон цахилгаан зогсоолын тоормостой.",
    },
    en: {
      overviewTitle: "Electric mobility for everyday trips",
      overviewText: "Five seats, a 2,850 mm wheelbase and a 454-litre boot make the NAT PRO suitable for city trips and passenger transport.",
      exteriorTitle: "A sliding door for tighter spaces",
      exteriorText: "The sliding rear passenger door makes getting in and out easier in tight parking spaces. A lift-up tailgate gives access to the 454-litre boot.",
      interiorTitle: "A cabin for five",
      interiorText: "The driver has a 10-inch multimedia display and a multifunction steering wheel. Each row has two USB ports.",
      performanceTitle: "54 kWh battery and front-wheel drive",
      performanceText: "The front-mounted motor delivers 155 Nm of torque. The published range from a full charge is 425 km on the CLTC cycle. Real-world range and charging times vary with conditions.",
      safetyTitle: "Safety and driver assistance",
      safetyText: "The NAT PRO has four airbags, a reversing camera and hill-start assistance.",
      safetyExtra: "Auto Hold and an electronic parking brake are included.",
    },
  },
  photos: {
    hero: frontSide,
    profile: { src: "/brochure-galleries/bestune-nat/001.webp", width: 1440, height: 804,
      alt: { mn: "Сайн Моторсын брошур дахь цагаан NAT PRO", en: "White NAT PRO from the Sain Motors brochure" } },
    exterior: front,
    cabin: [cockpit, rearSeats, luggage],
    road: { src: "/brochure-galleries/bestune-nat/002.webp", width: 1440, height: 885,
      alt: { mn: "Өвлийн зам дээрх цагаан NAT PRO", en: "White NAT PRO on a winter road" } },
    gallery: [frontSide, front, rearSeats, cockpit, luggage],
  },
  colours: [],
  highlights: [bestuneNatBattery, range, motor],
  drivingFacts: [dcCharge, acCharge, [{ mn: "Хөтлөгч", en: "Drivetrain" }, "FWD"]],
  dimensions: [
    [{ mn: "Урт × өргөн × өндөр", en: "Length × width × height" }, "4,450 × 1,840 × 1,680", "mm"],
    [{ mn: "Тэнхлэг хоорондын зай", en: "Wheelbase" }, "2,850", "mm"],
    [{ mn: "Газраас тэнхлэг хүртэлх зай", en: "Ground clearance" }, "140", "mm"],
    [{ mn: "Эргэлтийн хамгийн бага радиус", en: "Minimum turning radius" }, "6", "m"],
    [{ mn: "Суудлын тоо", en: "Seats" }, "5"],
    [{ mn: "Тээшний багтаамж", en: "Luggage capacity" }, "454", "l"],
    [{ mn: "Машины цэвэр жин", en: "Curb weight" }, "1,700", "kg"],
    [{ mn: "Даац", en: "Payload" }, "375", "kg"],
  ],
  performance: [
    motor,
    [{ mn: "Эргүүлэх хүч", en: "Peak torque" }, "155", "nm"],
    bestuneNatBattery,
    range,
    dcCharge,
    acCharge,
    [{ mn: "0–100 км/ц", en: "0–100 km/h" }, "10.2", "s"],
    [{ mn: "Дээд хурд", en: "Maximum speed" }, "160", "kph"],
    [{ mn: "Дугуйн хэмжээ", en: "Tyre size" }, "215/55 R17"],
  ],
  equipment: {
    title: { mn: "NAT PRO тоноглол", en: "NAT PRO equipment" },
    columns: ["NAT PRO"],
    rows: [
      [{ mn: "Төвийн мультимедиа дэлгэц", en: "Multimedia display" }, { mn: "10 инч", en: "10 inches" }],
      [{ mn: "USB оролт", en: "USB ports" }, { mn: "Урд 2 / ард 2", en: "2 front / 2 rear" }],
      [{ mn: "Нөхөн цэнэглэх тоормос", en: "Regenerative braking" }, true],
      [{ mn: "Автоматаар эвхэгддэг толь", en: "Power-folding mirrors" }, true],
      [{ mn: "Ухрах камер", en: "Reversing camera" }, true],
      [{ mn: "Аюулгүйн дэр", en: "Airbags" }, { mn: "4", en: "4" }],
      [{ mn: "Өгсүүрт хөдөлгөөн эхлэх туслах", en: "Hill-start assistance" }, true],
      [{ mn: "Цахилгаан зогсоолын тоормоз, Auto Hold", en: "Electronic parking brake and Auto Hold" }, true],
    ],
  },
  related: ["T77", "T90", "T99", "B70"],
};
