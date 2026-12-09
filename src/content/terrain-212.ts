import type { SoueastView } from "./soueast-models";

type Text = { mn: string; en: string };
type Fact = { label: Text; value: string };

export type Model212Finish = { name: Text; color: string; frames: readonly string[] };
export type Model212Photo = { src: string; width: number; height: number; caption: Text; body: Text };
export type Model212GalleryPhoto = { src: string; width: number; height: number; alt: Text };
export type Model212 = {
  slug: string;
  name: string;
  summary: Text;
  hero: SoueastView;
  heroFocus?: string;
  /** Muted film shown in its own section below the exterior. */
  film?: { src: string; poster: string; title: Text };
  facts: readonly Fact[];
  specs: readonly Fact[];
  exterior?: readonly Model212Finish[];
  /** Official cabin photography, each with a short note on what it shows. */
  interior?: readonly Model212Photo[];
  /** Transparent side profile shown beside the specification table. */
  specPhoto?: { src: string; width: number; height: number };
  /** Official studio set in the supplied order: full-car angles first, then details. */
  gallery?: readonly Model212GalleryPhoto[];
  /** Gallery columns on wide screens, so each set of photos fills its own row. */
  galleryColumns?: number;
};

const text = (mn: string, en: string): Text => ({ mn, en });
const fact = (mn: string, en: string, value: string): Fact => ({ label: text(mn, en), value });
const torque = (value: number) => fact("Мушгих хүч", "Torque", value + " N·m");
const wading = (value: number) => fact("Ус туулах гүн", "Wading depth", value + " mm");
const clearance = (value: number) => fact("Газраас туулах зай", "Ground clearance", value + " mm");
const angles = (value: string) => fact("Орох / гарах өнцөг", "Approach / departure", value);
const engine = (value: string) => fact("Хөдөлгүүр", "Engine", value);
const gearbox = (value: string) => fact("Хурдны хайрцаг", "Transmission", value);
const size = (value: string) => fact("Урт × өргөн × өндөр", "Length × width × height", value + " mm");
const wheelbase = (value: number) => fact("Тэнхлэг хоорондын зай", "Wheelbase", value + " mm");
const tyres = (value: string) => fact("Дугуй", "Tyres", value);
const drive = fact("Хөтлөгч", "Drivetrain", "4WD");
const power = (value: number) => fact("Морины хүч", "Power", value + " hp");

function photo(file: string, width: number, height: number, mn: string, en: string): SoueastView {
  const name = text(mn, en);
  return { name, image: { src: "/212-models/" + file + ".webp", width, height, alt: name } };
}

/** Studio angles for one paint. `lead` puts the three-quarter cutout first, so the viewer opens on it. */
function finish(model: "pickup", key: string, mn: string, en: string, color: string, angles: number, lead = false): Model212Finish {
  const studio = Array.from({ length: angles }, (_, index) =>
    `/212-models/${model}-${key}-${String(index + 1).padStart(2, "0")}.webp`);
  return { name: text(mn, en), color, frames: lead ? [`/212-models/${model}-${key}-hero.webp`, ...studio] : studio };
}

/** One clean three-quarter cutout per paint. */
const paint = (file: string, mn: string, en: string, color: string): Model212Finish =>
  ({ name: text(mn, en), color, frames: [`/212-models/${file}.webp`] });

const cabin = (key: string, width: number, height: number, caption: Text, body: Text): Model212Photo =>
  ({ src: `/212-models/adventurer-interior-${key}.webp`, width, height, caption, body });

const galleryPhoto = (model: "longwind" | "adventurer" | "highland", index: number, height: number, mn: string, en: string): Model212GalleryPhoto =>
  ({ src: `/212-models/${model}-gallery-${String(index).padStart(2, "0")}.webp`, width: 1800, height, alt: text(mn, en) });

const longwind: Model212 = {
  slug: "longwind",
  name: "212 Longwind",
  summary: text(
    "Шат хэлбэрийн рам, залгаж салгадаг 4WD хөтлөгч, 2.0 турбо хөдөлгүүртэй бартаат замын SUV.",
    "A body-on-frame off-roader with part-time 4WD and a 2.0-litre turbo engine.",
  ),
  hero: photo("longwind-hero", 2160, 1206, "Уулын зам дээрх 212 Longwind", "212 Longwind on a mountain track"),
  facts: [torque(410), wading(910), angles("43° / 39°"), clearance(256)],
  specs: [
    engine("2.0T"), power(252), torque(410), wading(910), angles("43° / 39°"), clearance(256),
    gearbox("8AT"), fact("Хөтлөгч", "Drivetrain", "Part-time 4WD"),
    tyres("285/70 R17 LT"), size("4749 × 1945 × 1999"),
  ],
  specPhoto: { src: "/212-models/longwind-blue.webp", width: 1450, height: 760 },
  exterior: [
    { name: text("Хар", "Black"), color: "#242725", frames: ["/212-models/longwind-black.webp"] },
    { name: text("Ногоон", "Green"), color: "#596044", frames: ["/212-models/longwind-green.webp"] },
    { name: text("Цэнхэр", "Blue"), color: "#5091b7", frames: ["/212-models/longwind-blue.webp"] },
  ],
  galleryColumns: 6,
  gallery: [
    galleryPhoto("longwind", 1, 947, "Урд тал", "Front view"),
    galleryPhoto("longwind", 2, 1075, "Зүүн урд талаас", "Front left three-quarter view"),
    galleryPhoto("longwind", 3, 849, "Баруун урд талаас", "Front right three-quarter view"),
    galleryPhoto("longwind", 4, 899, "Хажуу тал", "Side profile"),
    galleryPhoto("longwind", 5, 947, "Арын талаас хажуу", "Rear three-quarter view"),
    galleryPhoto("longwind", 6, 947, "Ар тал", "Rear view"),
    galleryPhoto("longwind", 7, 1199, "Урд сараалж, дугуй гэрэл", "Front grille and round headlamps"),
    galleryPhoto("longwind", 8, 1199, "Урд бампер, манангийн гэрэл", "Front bumper and fog lamps"),
    galleryPhoto("longwind", 9, 1199, "Капотын агаарын нээлхий", "Bonnet air vent"),
    galleryPhoto("longwind", 10, 1199, "Шноркель", "Snorkel"),
    galleryPhoto("longwind", 11, 1199, "Урд дугуй, обуд", "Front tyre and wheel"),
    galleryPhoto("longwind", 12, 1199, "Капот дээрх нэмэлт гэрэл", "Bonnet-mounted auxiliary lamp"),
  ],
};

export const models212: Readonly<Partial<Record<string, Model212>>> = {
  "212-standard": longwind,
  "212-full": longwind,
  "212-adventurer": {
    slug: "adventurer",
    name: "212 Adventurer",
    summary: text(
      "2.0 турбо хөдөлгүүр, 252 морины хүч, part-time 4WD хөтлөгчтэй бартаат замын загвар.",
      "An off-roader with a 2.0-litre turbo engine, 252 hp and part-time 4WD.",
    ),
    hero: photo("adventurer-hero", 1920, 1080, "Хар 212 Adventurer", "Black 212 Adventurer"),
    film: { src: "/video/212-adventurer.mp4", poster: "/video/212-adventurer-poster.webp", title: text("212 Adventurer-ийн танилцуулга видео", "212 Adventurer vehicle film") },
    facts: [power(252), torque(410), wading(850), angles("40.3° / 35.5°")],
    // Ten key rows from the 212 team's Adventurer specification sheet (supplied 2026-12-08), in its order.
    specs: [
      engine("2.0T"), power(252), torque(410), wading(850), angles("40.3° / 35.5°"),
      fact("Газраас тэнхлэг хүртэлх зай", "Ground clearance at the axle", "256 mm"),
      gearbox("8AT"), fact("Хөтлөгч тэнхлэг", "Drivetrain", "Part-time 4WD"),
      fact("Дугуй ба обудны хэмжээ", "Tyres and wheels", "265/70 R17 HT"),
      size("4705 × 1895 × 1936"),
    ],
    exterior: [
      paint("adventure-green", "Ногоон", "Green", "#596044"),
      paint("adventure-white", "Цагаан", "White", "#f1f0e8"),
      paint("adventure-gray", "Саарал", "Grey", "#5f615c"),
      paint("adventure-black", "Хар", "Black", "#242725"),
    ],
    interior: [
      cabin("cabin", 2000, 1330, text("Урд салон", "Front cabin"), text(
        "Хэвтээ хэлбэрийн хяналтын самбар, төвдөө мэдрэгчтэй дэлгэцтэй.",
        "A horizontal dashboard built around a central touchscreen.")),
      cabin("console", 1400, 933, text("Төв консол", "Centre console"), text(
        "Хурдны хайрцгийн бариул, жолоодлогын горимын товчлуурууд жолоочийн гарт ойр байрлана.",
        "The gear selector and drive-mode controls sit within the driver’s reach.")),
      cabin("buttons", 1400, 933, text("Механик товчлуур", "Physical controls"), text(
        "Агааржуулалт болон 2H, 4H, 4L хөтлөгчийн горимыг тусдаа товчлуураар шууд сонгоно.",
        "Climate and the 2H, 4H and 4L drive modes each have their own button.")),
      cabin("front-seats", 1400, 933, text("Урд суудал", "Front seats"), text(
        "Зөгийн сархинаган хээтэй оёдол, 212 тэмдэгтэй толгойн түшлэг.",
        "Honeycomb stitching and 212-embossed headrests.")),
      cabin("rear-seats", 1400, 934, text("Хойд суудал", "Rear seats"), text(
        "Гурван зорчигчийн хойд эгнээ, урд суудалтай ижил оёдолтой.",
        "A three-seat rear bench with the same stitching as the front.")),
      cabin("boot", 1400, 933, text("Ачааны тасалгаа", "Load space"), text(
        "Хойд суудлыг эвхэхэд тэгш шалтай урт ачааны зай гарна.",
        "Fold the rear seats for a long, flat load floor.")),
    ],
    specPhoto: { src: "/212-models/adventurer-side.webp", width: 1600, height: 760 },
    gallery: [
      galleryPhoto("adventurer", 1, 950, "Урд тал", "Front"),
      galleryPhoto("adventurer", 2, 950, "Урд талаас хажуу", "Front three-quarter"),
      galleryPhoto("adventurer", 3, 893, "Хажуу тал", "Side"),
      galleryPhoto("adventurer", 4, 950, "Арын талаас хажуу", "Rear three-quarter"),
      galleryPhoto("adventurer", 5, 934, "Ар тал", "Rear"),
      galleryPhoto("adventurer", 6, 1200, "Урд нүүр", "Front face"),
      galleryPhoto("adventurer", 7, 1200, "Капот", "Bonnet"),
      galleryPhoto("adventurer", 8, 1200, "Гэрэл ба сараалж", "Headlamp and grille"),
      galleryPhoto("adventurer", 9, 1200, "Капот дээрх гэрэл", "Bonnet-mounted lamp"),
      galleryPhoto("adventurer", 10, 1199, "Нөөц дугуй ба арын гэрэл", "Spare wheel and tail lamps"),
    ],
  },
  "212-t01-diesel": {
    slug: "t01-diesel",
    name: "212 T01 Diesel",
    summary: text(
      "2.3 турбо дизель хөдөлгүүр, 4WD хөтлөгчтэй T01.",
      "The T01 pairs a 2.3-litre turbo diesel with 4WD.",
    ),
    hero: photo("diesel-hero", 2000, 1608, "212 T01 Diesel-ийн урд дүрс", "212 T01 Diesel front view"),
    heroFocus: "66% 53%",
    facts: [engine("2.3T"), drive],
    specs: [engine("2.3T"), drive, fact("Түлш", "Fuel", "Diesel")],
  },
  "212-pickup-diesel": {
    slug: "pickup-diesel",
    name: "212 Pickup Diesel",
    summary: text(
      "2.3 турбо дизель хөдөлгүүр, ZF 8AT хурдны хайрцагтай P01. Өнгө бүрийг олон өнцгөөс үзээрэй.",
      "The P01 combines a 2.3-litre turbo diesel with a ZF eight-speed automatic. Explore each colour from every angle.",
    ),
    hero: photo("pickup-hero", 2160, 1273, "Саарал 212 P01 Pickup", "Grey 212 P01 Pickup"),
    facts: [torque(500), wading(800), clearance(254), engine("2.3T")],
    specs: [fact("Чадал", "Power", "140 kW"), gearbox("ZF 8AT"), drive, wheelbase(3488), tyres("LT 285/65 R18 AT"), fact("Түлшний сав", "Fuel tank", "80 L")],
    specPhoto: { src: "/212-models/catalogue-pickup.webp", width: 1200, height: 545 },
    exterior: [
      finish("pickup", "black", "Хар", "Black", "#242725", 7, true),
      finish("pickup", "white", "Цагаан", "White", "#f1f0e8", 7, true),
      finish("pickup", "matt_gray", "Матт саарал", "Matte grey", "#6c6e6a", 4, true),
      finish("pickup", "desert_beige", "Элсэн шаргал", "Desert beige", "#b7a380", 6),
    ],
  },
  "212-highland": {
    slug: "highland",
    name: "212 Highland",
    summary: text(
      "285/70 R17 дугуй, дээврийн ачааны тавцан, нэмэлт гэрэл бүхий 212-ийн бартаат замын тоноглол.",
      "An off-road 212 with 285/70 R17 tyres, a roof platform and auxiliary lighting.",
    ),
    hero: photo("highland-hero", 2160, 1215, "Алтлаг өнгөтэй 212 Highland", "Gold 212 Highland"),
    facts: [torque(410), wading(910), engine("2.0T"), tyres("285/70 R17")],
    specs: [fact("Чадал", "Power", "185 kW"), gearbox("8AT"), drive, clearance(256), angles("42° / 38°"), wheelbase(2860)],
    specPhoto: { src: "/212-models/catalogue-highland.webp", width: 1200, height: 629 },
    // Official Highland studio set (supplied 2026-12-08): six full-vehicle angles, then six details.
    galleryColumns: 6,
    gallery: [
      galleryPhoto("highland", 1, 1120, "Урд тал", "Front"),
      galleryPhoto("highland", 2, 982, "Урд талаас хажуу", "Front three-quarter"),
      galleryPhoto("highland", 3, 1010, "Баруун урдаас, доороос", "Low front three-quarter"),
      galleryPhoto("highland", 4, 983, "Хажуу тал", "Side"),
      galleryPhoto("highland", 5, 1009, "Арын талаас хажуу", "Rear three-quarter"),
      galleryPhoto("highland", 6, 1120, "Ар тал", "Rear"),
      galleryPhoto("highland", 7, 1200, "Урд бампер", "Front bumper"),
      galleryPhoto("highland", 8, 1200, "Гэрэл", "Headlamp"),
      galleryPhoto("highland", 9, 1200, "Шноркел", "Snorkel"),
      galleryPhoto("highland", 10, 1200, "Хаалганы бариул", "Door handle"),
      galleryPhoto("highland", 11, 1200, "Хажуугийн гишгүүр", "Side step"),
      galleryPhoto("highland", 12, 1200, "ATLAS амортизатор", "ATLAS off-road dampers"),
    ],
  },
};

export const model212Routes = {
  longwind: "212-standard",
  adventurer: "212-adventurer",
  "t01-diesel": "212-t01-diesel",
  "pickup-diesel": "212-pickup-diesel",
  highland: "212-highland",
} as const;
