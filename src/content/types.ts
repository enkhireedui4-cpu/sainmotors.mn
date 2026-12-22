import type { Locale, Localized } from "@/lib/i18n";
import type media from "./generated/media.json";
import type { WorkspaceEntry } from "@/lib/workspace-content-schema";

export type ContentStatus = "approved" | "sourced" | "draft";

export interface Block<T = string> {
  status: ContentStatus;
  source?: string;
  value: Localized<T>;
}

export type PhotoKey = keyof typeof media.photos;

export interface Photo {
  key: PhotoKey;
  alt: Localized;
  status: ContentStatus;
  source?: string;
  note?: string;
  focus?: string;
  caption?: string;
  view?: Localized;
  label?: Localized;
}

interface Link {
  label: Localized;
  href: string;
}

export interface Hero {
  kicker: Block;
  title: Block;
  text: Block;
  cta: Link;
  secondaryCta: Link;
}

export interface Phone {
  display: string;
  href: string;
}

export interface BrandLink {
  kind: "website" | "facebook";
  url: string;
  live: boolean;
  checked: string;
}

type LocationId = "dolgoon-nuur" | "sansar" | "byd-4s" | "chery-narny" | "jetour-c1" | "darkhan" | "erdenet" | "service-centre";

interface BrandListing {
  slug: string;
  factsReview?: { status: ContentStatus; source: string };
  name: string;
  published: boolean;
  order: number;
  cardPhoto?: Photo;
  directoryIntro?: Block;
  links: BrandLink[];
  location?: LocationId;
  phone?: Phone;
}

export interface InternalBrand extends BrandListing {
  kind?: "internal";
  accent: string;
  summary: Block;
  teaser: Block;
  cardCopy?: Block;
  statement?: Block;
  since?: number;
  headline?: Block;
  models?: string[];
  photo?: Photo;
  gallery?: Photo[];
}

interface ExternalBrand extends BrandListing {
  kind: "external";
  accent?: never;
  summary?: never;
  teaser?: never;
  cardCopy?: never;
  statement?: never;
  since?: never;
  headline?: never;
  models?: never;
  photo?: never;
  gallery?: never;
}

export type Brand = InternalBrand | ExternalBrand;

interface OpeningHours {
  days: Localized;
  time: Localized;
}

type LocationMap = { url: string; precision: "pin" | "search"; coordinates?: [latitude: number, longitude: number] };

export interface Location {
  id: LocationId;
  kind: "showroom" | "service";
  name: Localized;
  city: Localized;
  address: Localized;
  landmark?: Localized;
  hours?: OpeningHours[];
  phone?: Phone;
  email?: string;
  map: LocationMap;
  brandMaps?: Partial<Record<string, LocationMap>>;
  serviceBrands?: string[];
  photo?: Photo;
  publication?: Pick<WorkspaceEntry, "description" | "image" | "gallery" | "video">;
  status: ContentStatus;
  source: string;
}

export interface Service {
  id: "sales" | "financing" | "after-sales" | "repair";
  title: Localized;
  body: Localized;
  brands: string[];
  locations?: LocationId[];
  status: ContentStatus;
  source: string;
}

export interface DriveEvent {
  published?: boolean;
  category?: "news" | "media" | "csr";
  id: string;
  edition: number;
  title?: Localized;
  days: [string, string];
  hours?: string;
  venue: Localized;
  status: ContentStatus;
  source: string;
  registrationUrl?: string;
  headline?: Block;
  story?: Block;
  cover?: Photo;
  gallery?: { afterParagraph: number; photo: Photo }[];
  film?: { poster: Photo; teaser?: string; full: string; duration: string };
}

export interface GuideComparisonItem {
  title: Localized;
  photo?: Photo;
  href?: string;
  facts: { label: Localized; value: Localized }[];
}

export interface OriginalTextRun {
  text: string;
  href?: string;
  strong?: boolean;
  emphasis?: boolean;
}

export type OriginalGuideBlock =
  | { kind: "heading"; text: string; level?: number; runs?: OriginalTextRun[] }
  | { kind: "paragraph" | "quote"; text: string; runs?: OriginalTextRun[] }
  | { kind: "list"; items: string[]; ordered: boolean; itemRuns?: (OriginalTextRun[] | null)[] }
  | { kind: "photo"; key: PhotoKey; caption: string; alt: string; captionHref?: string }
  | { kind: "link"; href: string; text: string }
  | { kind: "comparison"; items?: { title: string; href?: string; facts: { label: string; value: string }[] }[] };

export interface OriginalGuide {
  title: string;
  language: Locale;
  blocks: OriginalGuideBlock[];
}

export interface NewsArticle {
  id: string;
  category: "news" | "media" | "csr" | "guide";
  title: Localized;
  summary?: Localized;
  sourceAuthor?: Localized;
  sourceUrl?: string;
  originals?: Partial<Record<Locale, OriginalGuide>>;
  publishedAt?: string;
  date?: { value: string; precision: "day" | "month" | "year"; end?: string };
  location?: Localized;
  cover: Photo;
  preferArticleCover?: boolean;
  coverNote?: Localized;
  publication?: Pick<WorkspaceEntry, "description" | "image" | "gallery" | "video">;
  sections: {
    heading?: Localized;
    body?: Localized;
    bullets?: Localized<string[]>;
    comparison?: GuideComparisonItem[];
    photos?: (Photo & { captionText?: Localized })[];
    links?: { label: Localized; href: string }[];
  }[];
  film?: DriveEvent["film"];
  source: string;
  status: ContentStatus;
}
