import type { ReactNode } from "react";
import { contact, getBrands, getLocations } from "@/content";
import { resolveBrandContact } from "@/lib/enquiries";
import type { Locale } from "@/lib/i18n";
import { locationMapForBrand } from "@/lib/locations";
import { EnquiryContact } from "./EnquiryContact";

export function ContactJourney({ locale, children }: { locale: Locale; children: ReactNode }) {
  const locations = getLocations();
  const showrooms = locations.filter(place => place.kind === "showroom").map(place => ({
    id: place.id, label: `${place.name[locale]} — ${place.city[locale]}`,
  }));
  const publicRoute = ({ phone, location }: ReturnType<typeof resolveBrandContact>, brand: string) => ({
    phone, location: location ? { id: location.id, name: location.name, map: { url: locationMapForBrand(location, brand).url } } : undefined,
  });
  const options = getBrands().map(brand => ({
    slug: brand.slug,
    name: brand.name,
    sales: publicRoute(resolveBrandContact(brand, "sales", locations), brand.slug),
    service: publicRoute(resolveBrandContact(brand, "service", locations), brand.slug),
  }));
  return <EnquiryContact locale={locale} options={options} general={contact} showrooms={showrooms}>{children}</EnquiryContact>;
}
