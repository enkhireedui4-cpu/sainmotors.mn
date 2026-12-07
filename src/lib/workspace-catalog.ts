import { getInternalBrand } from "@/content";
import { aitoIntros } from "@/content/aito";
import { aito5Film, aito5Hero } from "@/content/aito-5";
import { aito7Film, aito7Hero } from "@/content/aito-7";
import { aito9Film, aito9Hero } from "@/content/aito-9";
import { bestuneB70Profile } from "@/content/bestune-b70";
import { bestuneNatProfile } from "@/content/bestune-nat";
import { t77FilmSrc, t77Gallery, t77Images, t77Intro, t77Poster } from "@/content/bestune-t77";
import { bestuneT90Profile } from "@/content/bestune-t90";
import { bestuneT99Profile } from "@/content/bestune-t99";
import type { BestuneSuvData } from "@/content/bestune-suv";
import { brochureDocuments, catalogGalleries, catalogueModelPhoto, type CatalogModel } from "@/content/brochures";
import { sealion } from "@/content/byd";
import { bydProfiles } from "@/content/byd-profiles";
import { r8Content, r8HeroSrc } from "@/content/rely-r8";
import { riddaraModels } from "@/content/riddara-models";
import { soueastModels } from "@/content/soueast-models";
import { models212 } from "@/content/terrain-212";
import type { WorkspaceEntry } from "./workspace-content-schema";

const aito = {
  "aito-m5": { image: aito5Hero.src, video: aito5Film.src, description: aitoIntros["aito-m5"] },
  "aito-m7": { image: aito7Hero.src, video: aito7Film.src, description: aitoIntros["aito-m7"] },
  "aito-m9": { image: aito9Hero.src, video: aito9Film.src, description: aitoIntros["aito-m9"] },
} as Record<string, Pick<WorkspaceEntry, "image" | "video" | "description"> | undefined>;

const bestune: Record<string, BestuneSuvData | undefined> = {
  "bestune-b70": bestuneB70Profile,
  "bestune-nat": bestuneNatProfile,
  "bestune-t90": bestuneT90Profile,
  "bestune-t99": bestuneT99Profile,
};

export function editableGallery(paths: string[]): string[] | undefined {
  const images = [...new Set(paths)].slice(0, 12);
  return images.length ? images : undefined;
}

export function bundledWorkspaceModel(model: CatalogModel): WorkspaceEntry {
  const { id } = model;
  const soueast = soueastModels[id];
  const riddara = riddaraModels[id];
  const bestuneProfile = bestune[id];
  const terrain = models212[id];
  const byd = bydProfiles.find(profile => "byd-" + profile.id === id);
  const isT77 = id === "bestune-t77";
  const isR8 = id === "rely-r8";
  const sourceGallery = catalogGalleries[id]?.map(photo => photo.src) ?? [];
  const t77Photos = isT77 ? t77Gallery.map((_, index) => t77Images[`gallery-${index + 1}`].src) : [];
  const gallery = editableGallery(soueast ? soueast.gallery.map(photo => photo.image.src)
    : riddara ? riddara.photos.map(photo => photo.image.src)
    : bestuneProfile ? bestuneProfile.photos.gallery.map(photo => photo.src) : [...t77Photos, ...sourceGallery]);
  const description = isR8 ? getInternalBrand("rely")?.summary.value
    : (isT77 ? t77Intro : undefined) ?? aito[id]?.description ?? soueast?.intro ?? riddara?.intro ?? bestuneProfile?.description
      ?? terrain?.summary ?? byd?.description ?? (id === "byd-sealion-6" ? sealion.description : model.overview);
  const image = (isR8 ? r8HeroSrc : undefined) ?? (isT77 ? t77Poster.src : undefined) ?? aito[id]?.image ?? soueast?.hero.src ?? riddara?.hero.image.src
    ?? bestuneProfile?.photos.hero.src ?? terrain?.hero.image.src ?? catalogueModelPhoto(model)?.src;
  const video = aito[id]?.video ?? (isT77 ? t77FilmSrc : undefined) ?? bestuneProfile?.film?.src
    ?? riddara?.film?.src ?? riddara?.feature.film?.src ?? (id === "soueast-s08" ? soueast?.films[0]?.src : undefined);
  const name = isR8 ? r8Content.en.label : model.name;
  return { kind: "model", title: { mn: name, en: name }, description, image, gallery, brochure: brochureDocuments[id], video };
}
