import type { AitoFeature, AitoFeatureGroup, AitoPhoto, AitoSpecification } from "./aito";

function photo(file: string, width: number, height: number, mn: string, en: string): AitoPhoto {
  return { src: `/aito-9/${file}.webp`, width, height, alt: { mn, en } };
}

export const aito9Hero = photo("hero", 1600, 900, "Бүрэнхийд хотын өмнө зогсох цэнхэр AITO 9", "Blue AITO 9 against a city skyline at dusk");
export const aito9Film = { src: "/aito-9/film.mp4", poster: aito9Hero.src, width: 1280, height: 720 };

export const aito9Exterior: readonly AitoFeature[] = [
  { title: { mn: "Хос өнгийн сансрын хөх", en: "Cosmos Blue, two-tone" }, swatch: "#364c63",
    photo: photo("exterior-blue", 1536, 717, "Цайвар дээвэртэй хөх AITO 9", "Blue AITO 9 with a light roof") },
  { title: { mn: "Шөнийн хар", en: "Midnight Black" }, swatch: "#26292b",
    photo: photo("exterior-black", 1536, 717, "Шөнийн хар AITO 9", "Midnight Black AITO 9") },
  { title: { mn: "Гүн ногоон", en: "Deep Green" }, swatch: "#384a41",
    photo: photo("exterior-green", 1536, 717, "Гүн ногоон AITO 9", "Deep Green AITO 9") },
  { title: { mn: "Хос өнгийн шөнийн хар", en: "Midnight Black, two-tone" }, swatch: "#666b6f",
    photo: photo("exterior-black-two-tone", 1536, 716, "Цайвар дээвэртэй хар AITO 9", "Black AITO 9 with a light roof") },
  { title: { mn: "Нар жаргах үеийн улаан", en: "Sunset Glow" }, swatch: "#b74d36",
    photo: photo("exterior-sunset", 1536, 717, "Хос өнгийн улбар улаан AITO 9", "Red-orange two-tone AITO 9") },
];

const upholstery = [
  { file: "ochre", mn: "Зэс хүрэн", en: "Ochre", swatch: "#b36945" },
  { file: "sand", mn: "Элсэн шаргал", en: "Sand", swatch: "#d8c8af" },
  { file: "camel", mn: "Бор шаргал", en: "Camel", swatch: "#a3886e" },
];

function cabin(seats: 5 | 6): AitoFeatureGroup {
  return {
    title: { mn: `${seats} суудалтай`, en: `${seats} seats` },
    features: upholstery.map(({ file, mn, en, swatch }) => ({
      title: { mn, en },
      swatch,
      photo: photo(`cabin-${seats}-${file}`, 1440, 690,
        `${mn} бүрээстэй ${seats} суудлын AITO 9-ын салон`,
        `${seats}-seat AITO 9 cabin with ${en} upholstery`),
    })),
  };
}

export const aito9Seating = [cabin(6), cabin(5)] as const;

export const aito9Design: readonly AitoFeature[] = [
  { title: { mn: "Урд гэрлийн хийц", en: "Headlight design" },
    photo: photo("headlights", 586, 478, "Хөх AITO 9-ийн урд гэрэл", "Headlight on a blue AITO 9") },
  { title: { mn: "Үргэлжилсэн арын гэрэл", en: "Full-width rear lighting" },
    photo: photo("taillights", 586, 478, "AITO 9-ийн арын улаан гэрэл", "Illuminated rear light bar of the AITO 9") },
  { title: { mn: "Тохируулгатай холын гэрэл", en: "Adaptive driving beam" },
    photo: photo("adaptive-light", 790, 507, "AITO 9-ийн урд гэрлийн тусгагчийн хийц", "Close-up of the AITO 9 adaptive headlight") },
  { title: { mn: "Угтах гэрэлтүүлэг", en: "Welcome lighting" },
    photo: photo("welcome-light", 790, 507, "AITO 9-ийн хажууд газарт тусах угтах гэрэл", "Welcome lighting projected beside the AITO 9") },
];

export const aito9Cockpit = photo("zero-gravity", 960, 476, "Жолооч, төв болон урд зорчигчийн гурван дэлгэц", "Three displays spanning the AITO 9 dashboard");

export const aito9Comfort: readonly AitoFeature[] = [
  { title: { mn: "Гурван эгнээтэй салон", en: "Three rows of seating" },
    photo: photo("three-rows", 960, 514, "AITO 9-ийн цайвар бүрээстэй хойд суудлууд", "Light upholstered rear seats in the AITO 9") },
  { title: { mn: "Урд зорчигчийн дэлгэц", en: "Front passenger display" },
    photo: photo("cockpit", 651, 582, "AITO 9-ийн дэлгэцүүд, жолооны хүрд", "Dashboard displays and steering wheel of the AITO 9") },
  { title: { mn: "Арын эгнээний проекц", en: "Rear projection screen" },
    photo: photo("projection", 652, 583, "Арын эгнээний проекцын дэлгэц ашиглаж буй зорчигч", "Passenger watching the rear projection screen") },
  { title: { mn: "Цайвар модон өнгөлгөө", en: "Light wood trim" },
    photo: photo("wood-trim", 390, 478, "Салоны хаалганы модон өнгөлгөө, чанга яригч", "Wood trim and speakers in the door panel") },
];

export const aito9Technology: readonly AitoFeature[] = [
  { title: { mn: "Цахилгаан хөтлөгч", en: "Electric drive" },
    description: {
      mn: "Дугуйг цахилгаан мотор хөдөлгөнө. 1.5T бензин хөдөлгүүр генератороор ажиллаж, батарейг цэнэглэнэ.",
      en: "Electric motors drive the wheels. A 1.5T petrol engine generates electricity to recharge the battery.",
    },
    photo: photo("chassis", 1500, 844, "AITO 9-ийн батарей, мотор, явах эд ангийн дүрслэл", "Illustration of the AITO 9 battery, motors and chassis") },
  { title: { mn: "Орчны мэдрэгч", en: "Surround sensors" },
    description: {
      mn: "Камер болон мэдрэгчийн мэдээлэл эгнээний туслах, сохор бүсийн дохио, зай баригч хурдны удирдлагыг дэмжинэ.",
      en: "Cameras and sensors support lane assistance, blind-spot alerts and adaptive cruise control.",
    },
    photo: photo("sensors", 1500, 803, "AITO 9-ийн эргэн тойрны мэдрэгчийн хамрах хүрээ", "Illustrated coverage of the AITO 9 surround sensors") },
  { title: { mn: "Зогсоолын туслах", en: "Parking assistance" },
    description: {
      mn: "Орчны камер зогсоолд орох, гарах үеийн харагдах орчныг нэмэгдүүлнэ. Жолооч орчноо үргэлж хянах шаардлагатай.",
      en: "The surround-view camera improves visibility when entering or leaving a parking space. The driver must keep watching the surroundings.",
    },
    photo: photo("parking", 747, 507, "Хотод зогссон цэнхэр AITO 9-ийн хажуу тал", "Side view of a blue AITO 9 parked in the city") },
  { title: { mn: "Салхины шилний дэлгэц", en: "Head-up display" },
    description: {
      mn: "Хурд болон чиглэлийн мэдээллийг жолоочийн харах талбарт харуулна. Тоноглол нь хувилбараас хамаарна.",
      en: "Speed and navigation can appear in the driver’s field of view. Equipment varies by configuration.",
    },
    photo: photo("head-up-display", 1192, 578, "Зам, хурдны мэдээлэл харуулж буй дэлгэцийн дүрслэл", "Illustration of the head-up display showing route and speed") },
  { title: { mn: "2,080 Вт аудио", en: "2,080 W audio" },
    description: {
      mn: "2,080 Вт-ын аудио системд жолоочийн суудлын түшлэг дэх чанга яригч багтана.",
      en: "The 2,080 W audio system includes a speaker in the driver’s seat headrest.",
    },
    photo: photo("audio", 1280, 720, "AITO 9-ийн чанга яригчийн тор", "Detail of the AITO 9 speaker grille") },
];

export const aito9Safety: readonly AitoFeature[] = [
  { title: { mn: "Бүхээгийн бат бөх хийц", en: "Reinforced passenger cell" },
    photo: photo("safety-body", 960, 515, "Бөхөлсөн кузовын бүтцийн дүрслэл", "Illustration of the reinforced vehicle body") },
  { title: { mn: "Кузовын хамгаалалтын хүрээ", en: "Cabin safety structure" },
    photo: photo("safety-structure", 960, 517, "Бүхээгийг хүрээлсэн металл хийц", "Metal frame surrounding the passenger cabin") },
  { title: { mn: "Батарейн хамгаалалт", en: "Battery protection" },
    photo: photo("safety-battery", 960, 517, "Доод хэсэгт байрласан батарейн хамгаалалтын дүрслэл", "Illustration of the protected battery beneath the cabin") },
  { title: { mn: "Аюулгүйн дэр", en: "Occupant airbags" },
    photo: photo("safety-airbags", 960, 517, "Бүхээгийн аюулгүйн дэрний байрлалыг харуулсан дүрслэл", "Illustration showing airbag placement throughout the cabin") },
];

export const aito9SpecPhoto = photo("profile", 1250, 813, "Хөх AITO 9-ийн хажуугийн төрх", "Side profile of the blue AITO 9");
export const aito9Showroom: AitoPhoto = {
  src: "/media/brand-aito-m9-1440.webp", width: 1440, height: 1037,
  alt: { mn: "Гэрэлтсэн барилгын дэргэдэх AITO 9", en: "AITO 9 beside an illuminated building" },
};

export const aito9Specifications: readonly AitoSpecification[] = [
  { label: { mn: "Нийлбэр туулах зай · WLTP, км", en: "Combined range · WLTP, km" }, values: ["1,210"] },
  { label: { mn: "Цэвэр цахилгаанаар · WLTP, км", en: "Electric range · WLTP, km" }, values: ["190"] },
  { label: { mn: "Дээд хүчин чадал · м.х", en: "Peak output · hp" }, values: ["496"] },
  { label: { mn: "Мушгих хүч · Нм", en: "Torque · Nm" }, values: ["675"] },
  { label: { mn: "0–100 км/ц · секунд", en: "0–100 km/h · seconds" }, values: ["4.9"] },
  { label: { mn: "Дээд хурд · км/ц", en: "Top speed · km/h" }, values: ["190"] },
  { label: { mn: "Батарейн багтаамж · кВт·ц", en: "Battery capacity · kWh" }, values: ["42"] },
  { label: { mn: "Урт × өргөн × өндөр · мм", en: "Length × width × height · mm" }, values: ["5,230 × 1,999 × 1,800"] },
  { label: { mn: "Тээшний багтаамж · л", en: "Luggage volume · L" }, values: ["316–1,252"] },
  { label: { mn: "Генераторын хөдөлгүүр", en: "Range extender" }, values: ["1.5T"] },
  { label: { mn: "Түлшний сав · л", en: "Fuel tank · L" }, values: ["65"] },
];
