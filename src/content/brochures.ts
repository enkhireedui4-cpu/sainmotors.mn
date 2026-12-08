import { bydModels } from "./byd";
import { bestuneNatBattery } from "./bestune-nat";
import { bestuneMeasure } from "./bestune-suv";
import media from "./generated/media.json";
import documents from "./generated/brochure-documents.json";
import galleries from "./generated/brochure-galleries.json";
import photographs from "./generated/brochure-vehicles.json";
import { officialBrandSite } from "@/lib/brand-sites";
import { enquiryHref } from "@/lib/enquiries";
import type { Locale, Localized } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { workspaceEntry } from "@/lib/workspace-content";

export type CatalogPhoto = {
  src: string;
  width: number;
  height: number;
  layout: "cutout" | "photo";
  view?: "front-left";
};

export type CatalogModel = {
  id: string;
  brand: string;
  name: string;
  trim?: string;
  details?: string;
  hasModelProfile?: true;
  officialModel?: string;
  overview?: Localized;
  specifications?: Partial<Record<"engine" | "drive", string>>;
};

// The QR catalogue supplies the named trims. The lineup supplements it with
// models listed in our brand records, brand sites and supplied brochures.
export const catalogModels: readonly CatalogModel[] = [
  ...bydModels.map(({ id, name, details }) => ({ id: "byd-" + id, brand: "byd", name, details })),
  {
    id: "chery-tiggo-4", brand: "chery", name: "TIGGO 4", trim: "Luxury", officialModel: "tiggo-4",
  },
  {
    id: "chery-tiggo-7", brand: "chery", name: "TIGGO 7", trim: "Luxury", officialModel: "tiggo-7",
  },
  { id: "jetour-t2", brand: "jetour", name: "T2", trim: "Luxury", officialModel: "t2" },
  { id: "jetour-t1", brand: "jetour", name: "T1", trim: "Comfort", officialModel: "t1" },
  { id: "jetour-x50", brand: "jetour", name: "X50", trim: "Comfort", officialModel: "x50" },
  { id: "jetour-t1-phev", brand: "jetour", name: "T1 PHEV", officialModel: "t1-phev" },
  { id: "jetour-t2-phev", brand: "jetour", name: "T2 PHEV", officialModel: "t2-phev" },
  { id: "jetour-g700", brand: "jetour", name: "G700", officialModel: "g700" },
  { id: "jetour-x70-plus", brand: "jetour", name: "X70 Plus", officialModel: "x70-plus" },
  { id: "jetour-x1", brand: "jetour", name: "X1", officialModel: "x1" },
  { id: "rely-r8", brand: "rely", name: "R8", details: "brands/rely" },
  // Engine and drivetrain figures come from Sain Motors' supplied sales sheet.
  { id: "soueast-s06", brand: "soueast", name: "S06", specifications: { engine: "1.5T", drive: "FWD" } },
  { id: "soueast-s07", brand: "soueast", name: "S07", specifications: { engine: "1.6T", drive: "FWD" } },
  { id: "soueast-s08", brand: "soueast", name: "S08" },
  {
    id: "riddara-rd6-2wd", brand: "riddara", name: "RD6", trim: "2WD",
    overview: { mn: "Бүрэн цахилгаан пикап. Дөлгөөн нуурын шоурумд танилцаж болно.", en: "An all-electric pickup on display at the Dolgoon Nuur showroom." },
  },
  { id: "riddara-rd6-4wd", brand: "riddara", name: "RD6", trim: "4WD" },
  { id: "riddara-rd6-econ", brand: "riddara", name: "RD6", trim: "Econ" },
  { id: "aito-m5", brand: "aito", name: "AITO 5", hasModelProfile: true },
  { id: "aito-m7", brand: "aito", name: "AITO 7", hasModelProfile: true },
  { id: "aito-m9", brand: "aito", name: "AITO 9", hasModelProfile: true },
  { id: "212-standard", brand: "212", name: "212", trim: "Longwind Standard", specifications: { engine: "2.0T", drive: "4WD" } },
  { id: "212-full", brand: "212", name: "212", trim: "Longwind Full", specifications: { engine: "2.0T", drive: "4WD" } },
  { id: "212-adventurer", brand: "212", name: "Adventurer" },
  { id: "212-t01-diesel", brand: "212", name: "T01", trim: "Diesel", specifications: { engine: "2.3T", drive: "4WD" } },
  { id: "212-pickup-diesel", brand: "212", name: "Pickup", trim: "Diesel", specifications: { engine: "2.3T", drive: "4WD" } },
  {
    id: "212-highland", brand: "212", name: "Highland", specifications: { engine: "2.0T", drive: "4WD" },
    overview: { mn: "Дөлгөөн нуурын шоурумд танилцуулдаг бартаат замын загвар.", en: "An off-road model on display at the Dolgoon Nuur showroom." },
  },
  { id: "bestune-t77", brand: "bestune", name: "T77", trim: "Luxury", hasModelProfile: true, specifications: { engine: "1.5T", drive: "2WD" } },
  { id: "bestune-t90", brand: "bestune", name: "T90", hasModelProfile: true, specifications: { engine: "2.0T", drive: "FWD" } },
  { id: "bestune-t99", brand: "bestune", name: "T99", hasModelProfile: true, specifications: { engine: "2.0T", drive: "FWD" } },
  { id: "bestune-b70", brand: "bestune", name: "B70", hasModelProfile: true, specifications: { engine: "1.5T", drive: "FWD" } },
  { id: "bestune-nat", brand: "bestune", name: "NAT PRO", hasModelProfile: true, specifications: { drive: "FWD" } },
  { id: "maxus-s80", brand: "maxus", name: "S80", specifications: { engine: "1,598 cm³", drive: "RWD" } },
  { id: "maxus-s100-28d5", brand: "maxus", name: "S100-28D5", specifications: { engine: "1,798 cm³", drive: "RWD" } },
  { id: "maxus-s100", brand: "maxus", name: "S100", specifications: { engine: "1,798 cm³", drive: "RWD" } },
  { id: "maxus-c100", brand: "maxus", name: "C100", specifications: { engine: "2,778 cm³", drive: "RWD" } },
  { id: "maxus-c300", brand: "maxus", name: "C300", specifications: { engine: "2,778 cm³", drive: "RWD" } },
];

export const brochureDocuments: Partial<Record<string, string>> = documents;
export const catalogGalleries: Partial<Record<string, readonly { src: string; width: number; height: number }[]>> = galleries;
export const catalogPhotographs: Partial<Record<string, CatalogPhoto>> =
  photographs as Record<string, CatalogPhoto>;

export function catalogVehiclePhoto(id: string) {
  const photo = catalogPhotographs[id];
  return photo?.view === "front-left" && photo.layout === "cutout" ? photo : undefined;
}

function verifiedCataloguePhoto(model: CatalogModel): CatalogPhoto | undefined {
  const cutout = catalogVehiclePhoto(model.id);
  if (cutout) return cutout;
  const modelPhoto = catalogPhotographs[model.id];
  if (modelPhoto?.layout === "photo") return modelPhoto;
  if (model.id === "bestune-b70") {
    return { src: "/bestune-t77/reference/b70.webp", width: 640, height: 427, layout: "cutout" };
  }
  if (model.id === "212-t01-diesel") {
    return { src: "/212-models/diesel-card.webp", width: 2050, height: 1031, layout: "cutout" };
  }
  const photo = catalogGalleries[model.id]?.[0];
  if (photo) return { src: photo.src, width: photo.width, height: photo.height, layout: "photo" };
}

export function catalogueModelPhoto(model: CatalogModel): CatalogPhoto | undefined {
  const photo = verifiedCataloguePhoto(model);
  if (photo) return photo;
  if (model.brand === "riddara" && model.name === "RD6") {
    const photo = media.photos["brand-riddara-rd6"];
    const [width, src] = photo.srcset.filter(([size]) => Number(size) <= 960).at(-1) ?? photo.srcset[0];
    return { src: String(src), width: Number(width), height: Math.round(Number(width) * photo.height / photo.width), layout: "photo" };
  }
}

export const brochurePath = (id: string) => "brochures/" + id;
export function catalogModelPath(id: string) {
  if (id === "aito-m5") return "brands/aito/5";
  if (id === "aito-m7") return "brands/aito/7";
  if (id === "aito-m9") return "brands/aito/9";
  if (id.startsWith("bestune-")) return "brands/bestune/" + id.slice("bestune-".length);
  if (id.startsWith("soueast-")) return "brands/soueast/" + id.slice("soueast-".length);
  if (id.startsWith("riddara-rd6-")) return "brands/riddara/" + id.slice("riddara-".length);
  if (id === "212-standard" || id === "212-full") return "brands/212/longwind";
  if (id.startsWith("212-")) return "brands/212/" + id.slice("212-".length);
  return "brochures/models/" + id;
}

function hasLocalCatalogueDetails(model: CatalogModel) {
  return !model.details && !officialBrandSite(model.brand) && Boolean(
    brochureDocuments[model.id] || catalogVehiclePhoto(model.id) || model.overview || model.specifications,
  );
}

export function brandCatalogueModels(slug: string) {
  return catalogModels.filter(model => model.brand === slug && hasLocalCatalogueDetails(model));
}

export function hasCatalogModelPage(model: CatalogModel) {
  if (model.brand === "chery") return false;
  return Boolean(catalogGalleries[model.id]?.length) || hasLocalCatalogueDetails(model);
}

export function catalogModelHref(locale: Locale, model: CatalogModel): string | undefined {
  if (model.details) return localePath(locale, model.details);
  if (model.hasModelProfile) return localePath(locale, catalogModelPath(model.id));
  const official = model.officialModel && officialBrandSite(model.brand);
  if (!official) return undefined;
  const prefix = model.brand === "chery" && locale === "en" ? "en/" : "";
  return new URL(prefix + "models/" + model.officialModel, official.url).href;
}

/**
 * The 212 range is sold as four models. Longwind covers the Standard and Full
 * brochures, and the Adventurer covers the T01, so those entries stay off the lists.
 */
const rangeAliases = new Set(["212-standard", "212-t01-diesel"]);
export const listedInRange = (model: CatalogModel) => !rangeAliases.has(model.id);

const range212Photos: Partial<Record<string, CatalogPhoto>> = {
  "212-full": { src: "/212-models/catalogue-longwind.webp", width: 1200, height: 604, layout: "cutout" },
  "212-adventurer": { src: "/212-models/catalogue-adventurer.webp", width: 1200, height: 629, layout: "cutout" },
  "212-pickup-diesel": { src: "/212-models/catalogue-pickup.webp", width: 1200, height: 545, layout: "cutout" },
  "212-highland": { src: "/212-models/catalogue-highland.webp", width: 1200, height: 629, layout: "cutout" },
};

/** A catalogue card as the brand page and the catalogue both list it. */
export function catalogueRangeCard(locale: Locale, model: CatalogModel) {
  const card = catalogCard(locale, model);
  const photo = range212Photos[model.id] ?? card.photo;
  if (model.id === "212-full") return { ...card, photo, name: "Longwind", trim: "Standard / Full", navigationLabel: "Longwind" };
  return { ...card, photo, navigationLabel: undefined as string | undefined };
}

export function catalogCard(locale: Locale, model: CatalogModel) {
  const published = workspaceEntry("model", model.id);
  const modelHref = catalogModelHref(locale, model);
  const hasSummary = hasLocalCatalogueDetails(model) ||
    ((model.overview || model.specifications) && hasCatalogModelPage(model));
  const localSummary = hasSummary ? localePath(locale, catalogModelPath(model.id)) + (model.id === "212-full" ? "?trim=full" : "") : undefined;
  const localHref = modelHref?.startsWith("/") ? modelHref : localSummary;
  const manufacturerHref = modelHref?.startsWith("https://") ? modelHref : undefined;
  const battery = model.id === "bestune-nat" ? bestuneMeasure(bestuneNatBattery, locale) : undefined;
  const power = battery ? [battery.number, battery.unit].filter(Boolean).join(" ") : model.specifications?.engine;
  return {
    id: model.id,
    name: model.name,
    trim: model.trim,
    photo: verifiedCataloguePhoto(model),
    title: published?.title?.[locale],
    description: published?.description?.[locale],
    image: published?.image,
    gallery: published?.gallery,
    video: published?.video,
    priceMnt: published?.priceMnt,
    specification: [power, model.specifications?.drive].filter(Boolean).join(" · "),
    brochureHref: published?.brochure ?? (brochureDocuments[model.id] ? catalogBrochureHref(locale, model.id) : undefined),
    href: localHref ?? manufacturerHref ?? enquiryHref(locale, "sales", model.brand),
    action: localHref ? "model" as const : manufacturerHref ? "manufacturer" as const : "sales" as const,
  };
}

export function catalogBrochureHref(locale: Locale, id: string) {
  return localePath(locale, brochurePath(id));
}
