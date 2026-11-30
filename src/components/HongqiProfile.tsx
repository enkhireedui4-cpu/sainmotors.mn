import Image from "next/image";
import Link from "next/link";
import { brandPhone, getLocation, liveLinks, socials, ui } from "@/content";
import type { InternalBrand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { pageHref } from "@/lib/routes";
import { breadcrumbGraph } from "@/lib/structured-data";
import { BrandMark } from "./BrandMark";
import { Icon } from "./Icon";
import { JsonLd } from "./JsonLd";
import styles from "./hongqi-profile.module.css";

// Banner photograph from the Hongqi page at Eurokars Group, supplied as the design reference.
export const hongqiHero = {
  src: "/hongqi/e-hs9-tunnel.webp",
  width: 1425,
  height: 499,
  alt: {
    mn: "Хонгилоор явж буй хоёр цагаан HONGQI E-HS9",
    en: "Two white Hongqi E-HS9 SUVs driving through a tunnel",
  },
};

const copy = {
  mn: {
    about: "Брэндийн тухай",
    directions: "Газрын зургаас харах",
    social: "Сошиал хаягууд",
  },
  en: {
    about: "About the brand",
    directions: "View on map",
    social: "Social media",
  },
};

export function HongqiProfile({ brand, locale }: { brand: InternalBrand; locale: Locale }) {
  const labels = copy[locale];
  const directory = pageHref(locale, "brands");
  const facebook = liveLinks(brand).find(link => link.kind === "facebook");
  const instagram = socials.find(link => link.id === "instagram");
  const phone = brandPhone(brand);
  const showroom = brand.location ? getLocation(brand.location) : undefined;

  return <article data-hongqi-profile>
    <JsonLd data={breadcrumbGraph([
      { name: "Sain Motors", path: pageHref(locale, "home") },
      { name: ui.nav.brands[locale], path: directory },
      { name: brand.name, path: localePath(locale, `brands/${brand.slug}`) },
    ])} />
    <section className={styles.hero} aria-labelledby="hongqi-title">
      <div className="container">
        <Link href={directory} className={styles.back} prefetch={false}>
          <Icon name="arrowLeft" size={17} />{ui.nav.brands[locale]}
        </Link>
        <div className={styles.banner}>
          <Image src={hongqiHero.src} width={hongqiHero.width} height={hongqiHero.height}
            alt={hongqiHero.alt[locale]} loading="eager" fetchPriority="high" />
          <div className={styles.heading}>
            <h1 id="hongqi-title" translate="no">HONGQI</h1>
            <nav className={styles.social} aria-label={labels.social}>
              {instagram && <a href={instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Sain Motors Instagram">
                <Icon name="instagram" size={19} />
              </a>}
              {facebook && <a href={facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Hongqi Mongolia Facebook">
                <Icon name="facebook" size={19} />
              </a>}
            </nav>
          </div>
        </div>
        <div className={styles.signature}>
          <BrandMark brand={brand} locale={locale} decorative lazy={false} onDark />
          <a href="#hongqi-about">{labels.about}<Icon name="arrowRight" size={16} /></a>
        </div>
      </div>
    </section>
    <section className={styles.about} aria-labelledby="hongqi-about">
      <div className={`container ${styles.editorial}`}>
        <div className={styles.identity}>
          <h2 id="hongqi-about">{labels.about}</h2>
        </div>
        <div className={styles.story}>
          <p>{brand.summary.value[locale]}</p>
          {brand.statement && <p>{brand.statement.value[locale]}</p>}
        </div>
      </div>
      {showroom && <div className={`container ${styles.showroom}`}>
        <div>
          <h3>{showroom.name[locale]}</h3>
          <p>{showroom.address[locale]}</p>
          {showroom.landmark && <p>{showroom.landmark[locale]}</p>}
        </div>
        <div className={styles.contacts}>
          <a href={phone.href} aria-label={`${ui.brand.sales[locale]} ${phone.display}`}>
            <Icon name="phone" size={18} />{phone.display}
          </a>
          <a href={showroom.map.url} target="_blank" rel="noopener noreferrer">
            {labels.directions}<Icon name="arrowUpRight" size={16} />
          </a>
        </div>
      </div>}
    </section>
  </article>;
}
