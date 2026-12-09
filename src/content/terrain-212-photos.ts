import type { Model212GalleryPhoto, Model212Photo } from "./terrain-212";

function photo(file: string, width: number, height: number, mn: string, en: string): Model212GalleryPhoto {
  return { src: `/212-models/${file}.webp`, width, height, alt: { mn, en } };
}

export const terrain212Photos = {
  "highland-exterior": photo("highland-gallery-02", 1800, 982, "Алтлаг Highland-ийг урд талаас харсан байдал", "Gold Highland from the front three-quarter angle"),
  "highland-cabin-front": photo("highland-cabin-front", 1800, 1200, "Highland-ийн урд суудал, урд самбар, шилэн дээвэр", "Highland front seats, dashboard and panoramic roof"),
  "highland-cabin-side": photo("highland-cabin-side", 1800, 1200, "Highland-ийн хүрэн арьсан урд суудал", "Highland tan leather front seats"),
  "highland-cabin-controls": photo("highland-cabin-controls", 1800, 1200, "Highland-ийн төв дэлгэц, товчлуурт удирдлага", "Highland centre screen and physical controls"),
  "highland-cabin-snow": photo("highland-cabin-snow-mode", 1800, 1200, "Цасны горимыг харуулсан Highland-ийн төв дэлгэц", "Highland centre display showing Snow mode"),
  "highland-cabin-door": photo("highland-cabin-door", 1800, 1200, "Highland-ийн хүрэн, хар хосолсон хаалганы доторлогоо", "Highland door trim in tan and black"),
  "highland-off-road": photo("highland-off-road", 1264, 711, "Highland-ийн хажуугийн дүрс ба бартаат замын өнцөг", "Highland side profile and off-road geometry"),
  "highland-frame": photo("highland-gallery-12", 1800, 1200, "Highland-ийн ATLAS амортизатор", "An ATLAS off-road damper on the Highland"),
  "highland-safety": photo("highland-safety", 1200, 675, "Highland-ийн рам, зорчигчийн бүхээгийн бүтэц", "Highland frame and passenger cell structure"),
  "highland-rear": photo("highland-rear", 1152, 648, "Highland-ийн арын хаалга, нөөц дугуй", "Highland rear door and spare wheel"),
  "highland-roof": photo("highland-roof", 1168, 657, "Highland-ийн дээврийн ачааны тавцан, кузов", "Highland roof platform and bodywork"),
  "pickup-exterior": photo("p01-front-rear", 1500, 844, "P01 Pickup-ийн урд ба арын харагдац", "Front and rear views of the P01 Pickup"),
  "pickup-rear": photo("p01-exterior", 1500, 870, "P01 Pickup-ийг арын талаас харсан байдал", "Rear three-quarter view of the P01 Pickup"),
  "pickup-cabin": photo("p01-cabin", 1500, 870, "P01 Pickup-ийн хар салон, урд самбар", "Black P01 Pickup cabin and dashboard"),
  "pickup-powertrain": photo("p01-powertrain", 1500, 1404, "P01-ийн 2.3 турбо дизель хөдөлгүүр", "P01 2.3-litre turbo diesel engine"),
  "pickup-transmission": photo("p01-transmission", 1500, 1404, "ZF найман шатлалт автомат хурдны хайрцаг", "ZF eight-speed automatic gearbox"),
  "pickup-transfer-case": photo("p01-transfer-case", 1500, 1404, "BorgWarner хуваарилах хайрцаг", "BorgWarner transfer case"),
  "pickup-wheel": photo("p01-off-road", 1500, 676, "P01-ийн дугуй, хажуугийн гишгүүр", "P01 Pickup wheel and side step"),
  "pickup-safety": photo("p01-safety", 1500, 844, "P01 Pickup-ийн рам, бүхээгийн бэхэлгээний дүрслэл", "Diagram of the P01 frame and cab reinforcements"),
  "pickup-bed": photo("p01-bed", 1500, 827, "P01 Pickup-ийн доторлогоотой ачааны тэвш", "Lined cargo bed of the P01 Pickup"),
  "pickup-studio-grey": photo("p01-studio-grey", 1500, 640, "Саарал өнгийн P01 студийн зураг", "Grey P01 Pickup in the studio"),
  "pickup-studio-gold": photo("p01-studio-gold", 1500, 620, "Алтлаг шаргал өнгийн P01 студийн зураг", "Gold P01 Pickup in the studio"),
  "pickup-studio-white": photo("p01-studio-white", 1500, 620, "Цагаан өнгийн P01 студийн зураг", "White P01 Pickup in the studio"),
  "pickup-studio-red": photo("p01-studio-red", 1500, 621, "Хүрэн улаан өнгийн P01 студийн зураг", "Dark red P01 Pickup in the studio"),
  "pickup-brown-interior": photo("p01-brown-interior", 1500, 806, "Хүрэн, хар хосолсон P01 салоны өнгө", "Brown and black P01 interior finish"),
  "pickup-cargo": photo("p01-cargo", 1500, 854, "P01 Pickup-ийн нээлттэй ачааны тэвш, шат", "P01 Pickup with the tailgate and bed step open"),
};

export const highlandCabinPhotos: readonly Model212Photo[] = [
  {
    ...terrain212Photos["highland-cabin-front"],
    caption: { mn: "Салоны тойм", en: "Cabin overview" },
    body: { mn: "Хар, хүрэн хосолсон салон, шилэн дээвэр болон 10.25 инчийн хянах самбар.", en: "Black and tan trim, a panoramic roof and a 10.25-inch instrument cluster." },
  },
  {
    ...terrain212Photos["highland-cabin-side"],
    caption: { mn: "Урд суудал", en: "Front seats" },
    body: { mn: "Урд суудлууд халаалт, агааржуулалттай. Жолоочийн суудал массажны горимтой.", en: "Both front seats are heated and ventilated. The driver's seat adds massage." },
  },
  {
    ...terrain212Photos["highland-cabin-controls"],
    caption: { mn: "Төв самбар", en: "Centre console" },
    body: { mn: "12.3 инчийн төв дэлгэц, товчлуурт удирдлага, 50 Вт-ын утасгүй цэнэглэгч.", en: "A 12.3-inch touchscreen, physical controls and 50 W wireless charging." },
  },
  {
    ...terrain212Photos["highland-cabin-snow"],
    caption: { mn: "Цасны горим", en: "Snow mode" },
    body: { mn: "Сонгосон жолоодлогын горимыг төв дэлгэц 3D дүрслэлээр харуулна.", en: "The centre display shows the selected driving mode in a 3D vehicle view." },
  },
  {
    ...terrain212Photos["highland-cabin-door"],
    caption: { mn: "Хаалганы доторлогоо", en: "Door trim" },
    body: { mn: "Хүрэн түшлэг, хээтэй хар доторлогоо, төмөр өнгөлгөөтэй бариул.", en: "A tan armrest, patterned black trim and a metallic-finish handle." },
  },
];
