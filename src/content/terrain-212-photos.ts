import type { Model212GalleryPhoto } from "./terrain-212";

function photo(file: string, width: number, height: number, mn: string, en: string): Model212GalleryPhoto {
  return { src: `/212-models/${file}.webp`, width, height, alt: { mn, en } };
}

export const terrain212Photos = {
  "highland-exterior": photo("highland-gallery-02", 1800, 982, "Алтлаг Highland-ийг урд талаас харсан байдал", "Gold Highland from the front three-quarter angle"),
  "highland-cabin": photo("highland-cabin", 1650, 928, "Highland-ийн урд самбар, төв дэлгэц", "Highland dashboard and centre display"),
  "highland-powertrain": photo("highland-gallery-07", 1800, 1200, "Highland-ийн капот, урд хамгаалалт", "Highland bonnet and front bumper"),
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

export const terrain212DetailGallery = {
  highland: [
    terrain212Photos["highland-rear"], terrain212Photos["highland-roof"],
    terrain212Photos["highland-cabin"], terrain212Photos["highland-off-road"], terrain212Photos["highland-safety"],
  ],
  "pickup-diesel": [
    terrain212Photos["pickup-exterior"], terrain212Photos["pickup-rear"], terrain212Photos["pickup-wheel"],
    terrain212Photos["pickup-bed"], terrain212Photos["pickup-cargo"], terrain212Photos["pickup-safety"],
    terrain212Photos["pickup-cabin"], terrain212Photos["pickup-brown-interior"], terrain212Photos["pickup-powertrain"],
    terrain212Photos["pickup-transmission"], terrain212Photos["pickup-transfer-case"], terrain212Photos["pickup-studio-grey"],
    terrain212Photos["pickup-studio-gold"], terrain212Photos["pickup-studio-white"], terrain212Photos["pickup-studio-red"],
  ],
};
