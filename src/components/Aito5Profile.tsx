import {
  aito5Cockpit, aito5Comfort, aito5Design, aito5Exterior, aito5Film, aito5Hero, aito5Interior,
  aito5Performance, aito5Safety, aito5Showroom, aito5Specifications, aito5Technology, aito5Twilight,
} from "@/content/aito-5";
import type { InternalBrand } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { AitoModelProfile, type AitoModel, type AitoModelCopy } from "./AitoModelProfile";

const copy: Record<Locale, AitoModelCopy> = {
  mn: {
    title: "AITO 5", category: "Цэнэглэдэг хайбрид SUV", intro: "Өдөр тутам цахилгаанаар. Холын замд генераторын дэмжлэгтэй.",
    drive: "Туршилтын жолоодлого", information: "Мэдээлэл авах", showroom: "Шоурум",
    appearance: "Гадна өнгө", interior: "Салоны өнгө", technology: "Технологи", specs: "Үзүүлэлт",
    colourIntro: "AITO 5-ын кузовыг дөрвөн өнгөөр харна уу.",
    interiorIntro: "Суудлын бүрээс, салоны өнгөний хослолыг сонгон харьцуулаарай.",
    exteriorDetail: "Кузовын хийц", comfort: "Салоны тав тух", safety: "Зорчигчийн хамгаалалт",
    cockpit: "Жолоочийн мэдээлэл нэг дор",
    cockpitBody: "10.25 инчийн жолоочийн самбар, 15.6 инчийн төв дэлгэц, HarmonyOS 4 системтэй.",
    techIntro: "Хөтлөгч, түдгэлзүүлэлт болон обудны хийцийг тус бүрээр нь үзээрэй.",
    specificationIntro: "Сайн Моторсын брошур дахь хойд болон бүх дугуйн хөтлөгчтэй хувилбарууд.",
    specificationNote: "Туулах зайг WLTP туршилтаар хэмжсэн. Бодит үр дүн зам, цаг агаар, ашиглалтаас хамаарна. Тоноглол, бэлэн байдлыг борлуулалтын багаас лавлана уу.",
    brochure: "PDF брошур үзэх", range: "Нийлбэр туулах зай · RWD WLTP", acceleration: "0–100 км/ц · AWD",
    thirdMetric: { label: "Тэнхлэг хоорондын зай", value: "2,880 мм" },
    rangeValue: "1,210 км", accelerationValue: "4.3 сек", film: "AITO 5-ын танилцуулга видео",
    visit: "AITO 5-ыг жолоодож үзээрэй",
  },
  en: {
    title: "AITO 5", category: "Range-extended electric SUV", intro: "Electric drive for the everyday, with an onboard generator for longer journeys.",
    drive: "Book a test drive", information: "Request information", showroom: "Showroom",
    appearance: "Exterior colours", interior: "Interior colours", technology: "Technology", specs: "Specifications",
    colourIntro: "Explore the AITO 5 in four exterior finishes.",
    interiorIntro: "Compare the cabin and upholstery colour combinations.",
    exteriorDetail: "Exterior details", comfort: "Cabin comfort", safety: "Occupant protection",
    cockpit: "A clear view of the essentials",
    cockpitBody: "The cabin pairs a 10.25-inch driver display and a 15.6-inch centre display with HarmonyOS 4.",
    techIntro: "Explore the drive system, suspension and wheel design.",
    specificationIntro: "Rear-wheel-drive and all-wheel-drive configurations from the Sain Motors brochure.",
    specificationNote: "Range is measured on the WLTP test cycle. Actual results depend on conditions and use. Ask the sales team about equipment and availability.",
    brochure: "View PDF brochure", range: "Combined range · RWD WLTP", acceleration: "0–100 km/h · AWD",
    thirdMetric: { label: "Wheelbase", value: "2,880 mm" },
    rangeValue: "1,210 km", accelerationValue: "4.3 sec", film: "AITO 5 vehicle film",
    visit: "Take the AITO 5 for a drive",
  },
};

const aito5: AitoModel = {
  number: "5", brochureId: "aito-m5", copy,
  hero: aito5Hero, exterior: aito5Exterior, design: aito5Design, interior: { features: aito5Interior }, cockpit: aito5Cockpit,
  comfort: aito5Comfort, technology: aito5Technology, safety: aito5Safety, specifications: aito5Specifications,
  specPhotos: [aito5Twilight, aito5Performance], film: aito5Film, showroom: aito5Showroom,
};

export function aito5Description(locale: Locale) {
  return copy[locale].intro;
}

export function Aito5Profile({ brand, locale }: { brand: InternalBrand; locale: Locale }) {
  return <AitoModelProfile brand={brand} locale={locale} model={aito5} />;
}
