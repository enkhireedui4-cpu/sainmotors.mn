import { notFound } from "next/navigation";
import { AitoModelProfile, type AitoModel } from "@/components/AitoModelProfile";
import { getInternalBrand } from "@/content";
import {
  aito7Cockpit, aito7Exterior, aito7Film, aito7Hero, aito7Interior, aito7Safety, aito7Showroom,
  aito7SpecPhoto, aito7Specifications, aito7Technology,
} from "@/content/aito-7";
import { catalogModelPath } from "@/content/brochures";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: Locale }> };

const aito7: AitoModel = {
  number: "7",
  brochureId: "aito-m7",
  hero: aito7Hero,
  exterior: aito7Exterior,
  interior: { features: aito7Interior },
  cockpit: aito7Cockpit,
  technology: aito7Technology,
  safety: aito7Safety,
  specifications: aito7Specifications,
  specPhotos: [aito7SpecPhoto],
  film: aito7Film,
  heroFilm: true,
  showroom: aito7Showroom,
  copy: {
    mn: {
      title: "AITO 7",
      category: "Цэнэглэдэг хайбрид SUV",
      intro: "Тав болон зургаан суудлын сонголттой, цахилгаан хөтлөгчтэй SUV.",
      drive: "Туршилтын жолоодлого", information: "Мэдээлэл авах", showroom: "Шоурум",
      appearance: "Гадна өнгө", interior: "Салоны өнгө", technology: "Технологи", specs: "Үзүүлэлт",
      colourIntro: "Таван өнгийг харьцуулж үзээрэй. Бэлэн өнгийг шоурумаас лавлана уу.",
      interiorIntro: "Дөрвөн өнгийн салоныг харьцуулж үзээрэй. AWD хувилбар тав болон зургаан суудлын сонголттой.",
      safety: "Аюулгүй байдал",
      cockpit: "Жолоочийн мэдээлэл нэг дор",
      cockpitBody: "HarmonyOS 4 системтэй салонд 10.25 инчийн жолоочийн самбар, 15.6 инчийн төв дэлгэц байрлана.",
      techIntro: "Цахилгаан хөтлөгч болон салоны тоноглолыг дэлгэрүүлж үзээрэй.",
      specificationIntro: "Сайн Моторсын брошур дахь хойд болон бүх дугуйн хөтлөгчтэй хувилбарууд.",
      specificationNote: "Туулах зайг WLTP туршилтаар хэмжсэн. Бодит туулах зай нь зам, цаг агаар болон жолоодлогоос хамаарна. Тоноглол, бэлэн байдлыг борлуулалтын багаас лавлана уу.",
      brochure: "PDF брошур үзэх",
      range: "Нийлбэр туулах зай · RWD WLTP", rangeValue: "1,150 км",
      acceleration: "0–100 км/ц · AWD", accelerationValue: "4.8 сек",
      thirdMetric: { label: "Дээд хүчин чадал · AWD", value: "442 м.х" },
      film: "AITO 7-ын танилцуулга видео",
      visit: "AITO 7-ыг жолоодож үзээрэй",
    },
    en: {
      title: "AITO 7",
      category: "Range-extended electric SUV",
      intro: "An electric-drive SUV with five- and six-seat configurations.",
      drive: "Book a test drive", information: "Request information", showroom: "Showroom",
      appearance: "Exterior colours", interior: "Interior colours", technology: "Technology", specs: "Specifications",
      colourIntro: "Compare five exterior colours. Check current colour availability with the showroom.",
      interiorIntro: "Compare four cabin colours. The AWD version is offered with five or six seats.",
      safety: "Safety",
      cockpit: "Driver information at a glance",
      cockpitBody: "HarmonyOS 4 brings together a 10.25-inch driver display and a 15.6-inch centre display.",
      techIntro: "Explore the electric drive system and cabin equipment.",
      specificationIntro: "Rear-wheel-drive and all-wheel-drive configurations from the Sain Motors brochure.",
      specificationNote: "Range is measured on the WLTP test cycle. Actual range depends on road conditions, weather and driving. Ask the sales team about equipment and availability.",
      brochure: "View PDF brochure",
      range: "Combined range · RWD WLTP", rangeValue: "1,150 km",
      acceleration: "0–100 km/h · AWD", accelerationValue: "4.8 sec",
      thirdMetric: { label: "Peak output · AWD", value: "442 hp" },
      film: "AITO 7 vehicle film",
      visit: "Take the AITO 7 for a drive",
    },
  },
};

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  return pageMetadata({
    locale: lang,
    path: catalogModelPath(aito7.brochureId),
    title: aito7.copy[lang].title,
    description: aito7.copy[lang].intro,
    image: { src: aito7.hero.src, width: aito7.hero.width, height: aito7.hero.height, alt: aito7.hero.alt[lang] },
  });
}

export default async function Aito7Page({ params }: Props) {
  const { lang } = await params;
  const brand = getInternalBrand("aito");
  if (!brand) notFound();
  return <AitoModelProfile brand={brand} locale={lang} model={aito7} />;
}
