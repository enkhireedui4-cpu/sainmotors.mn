import { company, contact, getBrands, getLocations, sainLogos, socials } from "@/content";
import type { Locale } from "./i18n";
import { absoluteUrl } from "./site";

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

export function organizationGraph() {
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": absoluteUrl("/#organization"), name: company.name, legalName: company.legalName.value.en,
      url: absoluteUrl("/"), logo: absoluteUrl(sainLogos["sain-color"].src), telephone: contact.phone.href.slice(4), email: contact.email,
      sameAs: socials.map(social => social.url), areaServed: { "@type": "Country", name: "Mongolia" },
      brand: getBrands().map(brand => ({ "@type": "Brand", name: brand.name })),
    },
    { "@type": "WebSite", "@id": absoluteUrl("/#website"), url: absoluteUrl("/"), name: company.name, inLanguage: ["mn", "en"], publisher: { "@id": absoluteUrl("/#organization") } },
  ] };
}

export function locationGraph(locale: Locale, locations = getLocations()) {
  return { "@context": "https://schema.org", "@type": "ItemList", itemListElement: locations.map((location, index) => ({
    "@type": "ListItem", position: index + 1,
    item: { "@type": location.kind === "service" ? "AutoRepair" : "AutoDealer", "@id": absoluteUrl(`/${locale}/locations/#${location.id}`),
      name: location.name[locale], url: absoluteUrl(`/${locale}/locations/#${location.id}`),
      address: { "@type": "PostalAddress", streetAddress: location.address[locale], addressLocality: location.city[locale], addressCountry: "MN" },
      ...(location.phone ? { telephone: location.phone.href.slice(4) } : {}), hasMap: location.map.url,
      ...(location.publication?.description?.[locale] && { description: location.publication.description[locale] }),
      ...(location.publication?.image && { image: absoluteUrl(location.publication.image) }),
      parentOrganization: { "@id": absoluteUrl("/#organization") },
    },
  })) };
}

export function breadcrumbGraph(items: { name: string; path: string }[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.path) })) };
}

export function articleGraph({ path, title, locale, image, description, sourceUrl, author }: {
  path: string; title: string; locale: Locale; image: string; description?: string; sourceUrl?: string; author?: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: title,
    ...(description && { description }),
    ...(sourceUrl && { isBasedOn: sourceUrl }),
    ...(author && { author: { "@type": "Person", name: author } }),
    inLanguage: locale,
    image: absoluteUrl(image),
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}
