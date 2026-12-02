import { notFound } from "next/navigation";
import { AitoModelProfile, type AitoModel } from "@/components/AitoModelProfile";
import { getInternalBrand } from "@/content";
import {
  aito9Cockpit, aito9Comfort, aito9Design, aito9Exterior, aito9Film, aito9Hero, aito9Safety,
  aito9Seating, aito9Showroom, aito9SpecPhoto, aito9Specifications, aito9Technology,
} from "@/content/aito-9";
import { catalogModelPath } from "@/content/brochures";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: Locale }> };

const aito9: AitoModel = {
  number: "9",
  brochureId: "aito-m9",
  hero: aito9Hero,
  exterior: aito9Exterior,
  design: aito9Design,
  interior: { seating: aito9Seating },
  cockpit: aito9Cockpit,
  comfort: aito9Comfort,
  technology: aito9Technology,
  safety: aito9Safety,
  specifications: aito9Specifications,
  specificationColumns: ["REEV"],
  specPhotos: [aito9SpecPhoto],
  film: aito9Film,
  heroFilm: true,
  showroom: aito9Showroom,
  copy: {
    mn: {
      title: "AITO 9",
      category: "Цэнэглэдэг хайбрид SUV",
      intro: "Цахилгаан хөтлөгчтэй дээд ангиллын SUV.",
      drive: "Туршилтын жолоодлого", information: "Мэдээлэл авах", showroom: "Шоурум",
      appearance: "Гадна өнгө", interior: "Салоны өнгө", technology: "Технологи", specs: "Үзүүлэлт",
      colourIntro: "Кузовын таван өнгийг харьцуулж үзээрэй. Бэлэн өнгийг шоурумаас лавлана уу.",
      interiorIntro: "Суудлын байрлал, бүрээсний өнгийг сонгож харьцуулаарай.",
      exteriorDetail: "Урд ба арын гэрэл",
      cockpit: "Хянах самбарын гурван дэлгэц",
      cockpitBody: "10.25 инчийн жолоочийн, 15.6 инчийн төв, 16 инчийн урд зорчигчийн дэлгэцтэй. Салоны систем HarmonyOS 4 дээр ажилладаг.",
      comfort: "Салоны тав тух",
      techIntro: "Цахилгаан хөтлөгч, жолоочийн туслах систем болон салоны тоноглолыг үзээрэй.",
      safety: "Аюулгүй байдал",
      specificationIntro: "Сайн Моторсын брошурт буй REEV хувилбарын техникийн үзүүлэлт.",
      specificationNote: "Туулах зайг WLTP туршилтаар хэмжсэн. Бодит туулах зай зам, цаг агаар, жолоодлогоос хамаарна. Суудлын байрлал, тоноглол, бэлэн байдлыг шоурумаас лавлана уу.",
      brochure: "PDF брошур үзэх",
      range: "Нийлбэр туулах зай · WLTP", rangeValue: "1,210 км",
      acceleration: "0–100 км/ц", accelerationValue: "4.9 сек",
      thirdMetric: { label: "Дээд хүчин чадал", value: "496 м.х" },
      film: "AITO 9-ийн танилцуулга видео",
      visit: "AITO 9-ийг жолоодож үзээрэй",
    },
    en: {
      title: "AITO 9",
      category: "Range-extended electric SUV",
      intro: "A flagship electric-drive SUV with five- and six-seat cabin layouts.",
      drive: "Book a test drive", information: "Request information", showroom: "Showroom",
      appearance: "Exterior colours", interior: "Interior colours", technology: "Technology", specs: "Specifications",
      colourIntro: "Compare five paint finishes. Check current colour availability with the showroom.",
      interiorIntro: "Choose a seating layout and compare the upholstery colours.",
      exteriorDetail: "Front and rear lighting",
      cockpit: "Three displays across the dashboard",
      cockpitBody: "HarmonyOS 4 connects a 10.25-inch driver display, a 15.6-inch centre display and a 16-inch front passenger display.",
      comfort: "Cabin comfort",
      techIntro: "Explore the electric drive system, driver assistance and cabin equipment.",
      safety: "Safety",
      specificationIntro: "Specifications for the REEV configuration in the Sain Motors brochure.",
      specificationNote: "Range is measured on the WLTP test cycle. Actual range depends on road conditions, weather and driving. Ask the showroom about seating, equipment and availability.",
      brochure: "View PDF brochure",
      range: "Combined range · WLTP", rangeValue: "1,210 km",
      acceleration: "0–100 km/h", accelerationValue: "4.9 sec",
      thirdMetric: { label: "Peak output", value: "496 hp" },
      film: "AITO 9 vehicle film",
      visit: "Take the AITO 9 for a drive",
    },
  },
};

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return pageMetadata({
    locale: lang,
    path: catalogModelPath(aito9.brochureId),
    title: aito9.copy[lang].title,
    description: aito9.copy[lang].intro,
    image: { src: aito9.hero.src, width: aito9.hero.width, height: aito9.hero.height, alt: aito9.hero.alt[lang] },
  });
}

export default async function Aito9Page({ params }: Props) {
  const { lang } = await params;
  const brand = getInternalBrand("aito");
  if (!brand) notFound();
  return <AitoModelProfile brand={brand} locale={lang} model={aito9} />;
}
