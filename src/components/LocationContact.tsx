import Link from "next/link";
import type { LogoAsset } from "@/content";
import type { Brand, Location, Phone } from "@/content/types";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { getLocationBrands } from "@/lib/locations";
import { Icon } from "./Icon";
import { WorkspaceGallery } from "./WorkspaceGallery";
import { WorkspaceVideo } from "./WorkspaceVideo";

export type DirectoryBrand = Pick<Brand, "slug" | "name" | "published" | "location" | "phone"> & { href: string; logo?: LogoAsset };

export function LocationContact({ location, brands, locale, companyPhone, activeBrand }: { location: Location; brands: DirectoryBrand[]; locale: Locale; companyPhone: Phone; activeBrand?: string }) {
  const members = getLocationBrands(location, brands);
  const selectedBrand = members.find(brand => brand.slug === activeBrand);
  const locationBrands = selectedBrand ? [selectedBrand] : members;
  const locationPhone = location.phone ?? selectedBrand?.phone;
  const mapLabel = location.map.precision === "pin" ? ui.location.directions[locale] : locale === "mn" ? "Газрын зургаас хайх" : "Search map";
  const description = location.publication?.description?.[locale] ?? location.landmark?.[locale];
  return (
    <>
      <address>{location.address[locale]}{description && <small>{description}</small>}</address>
      {location.publication?.image && <img src={location.publication.image} alt={location.name[locale]} className="my-3 aspect-video w-full object-cover" loading="lazy" decoding="async" />}
      <WorkspaceGallery images={location.publication?.gallery} title={location.name[locale]} />
      <WorkspaceVideo src={location.publication?.video} title={location.name[locale]} poster={location.publication?.image} />
      <div className="location-directory__contacts">
        {locationPhone ? (
          <>
            <div className="location-directory__brand-links">{locationBrands.map(brand => <Link key={brand.slug} href={brand.href} prefetch={false} translate="no">{brand.name}</Link>)}</div>
            <a className="location-directory__phone" href={locationPhone.href}><Icon name="phone" size={17} /><span className="sr-only">{ui.location.call[locale]}: </span>{locationPhone.display}</a>
          </>
        ) : (
          <dl className="location-directory__brand-lines">{locationBrands.map(brand => {
            const phone = brand.phone ?? companyPhone;
            return <div key={brand.slug}><dt><Link href={brand.href} prefetch={false} translate="no">{brand.name}</Link></dt><dd><a className="location-directory__phone" href={phone.href}><span className="sr-only">{ui.location.call[locale]}: </span>{phone.display}</a></dd></div>;
          })}</dl>
        )}
        {!locationPhone && locationBrands.length === 0 && <a className="location-directory__phone" href={companyPhone.href}><Icon name="phone" size={17} /><span className="sr-only">{ui.location.call[locale]}: </span>{companyPhone.display}</a>}
        {location.email && <a className="location-directory__email" href={`mailto:${location.email}`}>{location.email}</a>}
      </div>
      <div className="location-directory__hours">
        {location.hours?.length ? <dl aria-label={ui.location.hours[locale]}>{location.hours.map(row => <div key={row.days.en}><dt>{row.days[locale]}</dt><dd>{row.time[locale]}</dd></div>)}</dl> : <p>{ui.location.callForHours[locale]}</p>}
      </div>
      <a className="location-directory__map" href={location.map.url} rel="noopener"><Icon name="directions" size={18} />{mapLabel}<span className="sr-only"> {ui.external[locale]}</span><Icon name="arrowUpRight" size={16} /></a>
    </>
  );
}
