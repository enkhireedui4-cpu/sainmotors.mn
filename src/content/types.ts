import type { Locale, Localized } from "@/lib/i18n";
import type media from "./generated/media.json";
import type { WorkspaceEntry } from "@/lib/workspace-content-schema";

/**
 * Where a piece of content stands. The content team (Dashnyam) owns the move
 * to "approved"; the web team never sets it on its own.
 *
 *  approved — confirmed for publication on sainmotors.mn.
 *  sourced  — real information from Sain Motors itself: the brand teams'
 *             Drive sheets (2026-10-16) or jetour.mn. Received, not yet
 *             approved for this site. Sources: docs/content-sources.md.
 *  draft    — written or translated by the web team. A release build
 *             refuses to ship it.
 */
export type ContentStatus = "approved" | "sourced" | "draft";

export interface Block<T = string> {
  status: ContentStatus;
  /** Where the content came from, for the review checklist. */
  source?: string;
  value: Localized<T>;
}

export type PhotoKey = keyof typeof media.photos;

export interface Photo {
  key: PhotoKey;
  alt: Localized;
  status: ContentStatus;
  /** Exact supplied file, official URL or source inventory reference, when recorded. */
  source?: string;
  note?: string;
  /** CSS object-position for frames that crop the image, e.g. "60% 55%". */
  focus?: string;
  /** Visible caption, e.g. a model name. */
  caption?: string;
  /** Camera view, shown after the caption where a gallery repeats a model. */
  view?: Localized;
  /** Short visible label on a photo card, e.g. "Showroom". */
  label?: Localized;
}

export interface Link {
  label: Localized;
  /** Internal page key path such as "brands" or an absolute https URL. */
  href: string;
}

/** Corporate statement with a supporting decorative ribbon, shared by MN/EN. */
export interface Hero {
  /** Short line above the heading. */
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
  /** Rendered only when the destination was reachable at the last check. */
  live: boolean;
  checked: string;
}

export type LocationId = "dolgoon-nuur" | "sansar" | "byd-4s" | "chery-narny" | "jetour-c1" | "darkhan" | "erdenet" | "service-centre";

interface BrandListing {
  slug: string;
  /** Review of the non-copy facts: channels, phone, showroom, models and year. */
  factsReview?: { status: ContentStatus; source: string };
  /** The brand's own spelling, used for alt text and captions. */
  name: string;
  /** Unpublished brands are left out of every listing, route and sitemap. */
  published: boolean;
  order: number;
  /** Listing imagery; external brands have no local detail-page content. */
  cardPhoto?: Photo;
  /** A short introduction for the brand directory when there is no local teaser. */
  directoryIntro?: Block;
  links: BrandLink[];
  location?: LocationId;
  phone?: Phone;
}

export interface InternalBrand extends BrandListing {
  kind?: "internal";
  /**
   * Accent for the brand's own page only. A design choice, never presented
   * as an official colour.
   */
  accent: string;
  summary: Block;
  /** 25–45 words for the home page carousel, condensed from the brand sheet. */
  teaser: Block;
  /** Short, customer-facing copy for homepage vehicle cards. */
  cardCopy?: Block;
  /** Sain Motors' relationship to the brand, as the brand team worded it. */
  statement?: Block;
  /** Year Sain Motors began selling the brand under official rights, per the brand sheet. */
  since?: number;
  /** The brand's own headline from its sheet. */
  headline?: Block;
  /** Models the brand sheet says Sain Motors sells. */
  models?: string[];
  photo?: Photo;
  /** Further supplied brand imagery, captioned with the source's model name. */
  gallery?: Photo[];
}

/** Listing identity and Sain Motors contact coverage, with no duplicate brand page. */
export interface ExternalBrand extends BrandListing {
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

export interface OpeningHours {
  days: Localized;
  time: Localized;
}

export type LocationMap = { url: string; precision: "pin" | "search"; coordinates?: [latitude: number, longitude: number] };

export interface Location {
  id: LocationId;
  kind: "showroom" | "service";
  name: Localized;
  city: Localized;
  address: Localized;
  landmark?: Localized;
  /** Only where confirmed; otherwise visitors are asked to call. */
  hours?: OpeningHours[];
  /** The location's own line. Showrooms without one list each brand's sales line. */
  phone?: Phone;
  email?: string;
  /** `pin`: a verified map point. `search`: a map search for the landmark. */
  map: LocationMap;
  /** Verified brand entrances can have their own pin at a shared showroom. */
  brandMaps?: Partial<Record<string, LocationMap>>;
  /** Brands serviced here. Showroom brands come from each brand's `location`. */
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
  /** Brands the sources confirm for this service. */
  brands: string[];
  /** Where it is delivered; omitted when it is each brand's own showroom. */
  locations?: LocationId[];
  status: ContentStatus;
  source: string;
}

/**
 * A MEGA TEST DRIVE edition. Days are calendar dates in Asia/Ulaanbaatar
 * (UTC+8, no daylight saving); an event is over once its last day has ended
 * there (src/lib/events.ts). A registration link is shown only while an event
 * is still ahead and the content team has supplied a verified URL.
 */
export interface DriveEvent {
  /** Withdrawn reports remain in the source archive but have no public news page. */
  published?: boolean;
  category?: "news" | "media" | "csr";
  id: string;
  edition: number;
  /** Edition subtitle, e.g. "Off-road edition". */
  title?: Localized;
  /** First and last day, "YYYY-MM-DD". */
  days: [string, string];
  /** Opening hours as published, e.g. "11:00–19:00". */
  hours?: string;
  venue: Localized;
  status: ContentStatus;
  source: string;
  registrationUrl?: string;
  /** The news article's heading as written, e.g. "MEGA TEST DRIVE 8 Дархан хотод". */
  headline?: Block;
  /** The news article's text; paragraphs are separated by blank lines. */
  story?: Block;
  /** User-supplied photo report; keep pictures attached to their actual event. */
  cover?: Photo;
  gallery?: { afterParagraph: number; photo: Photo }[];
  /** Self-hosted film under /public/video: the full cut and, for the homepage feature, a short muted loop. */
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
  /** The author's full article in each language it was supplied in; replaces the adapted sections on that page. */
  originals?: Partial<Record<Locale, OriginalGuide>>;
  /** Exact publication time, when the source gives one. */
  publishedAt?: string;
  /** Display only the precision supplied by the source; never invent a publication day. */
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
