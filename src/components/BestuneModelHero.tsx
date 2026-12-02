import Image from "next/image";
import Link from "next/link";
import type { Brand } from "@/content/types";
import { localePath, type Locale } from "@/lib/i18n";
import { BestuneModelFilm } from "./BestuneModelFilm";
import { BrandMark } from "./BrandMark";
import { Icon } from "./Icon";
import shared from "./bestune-t77.module.css";
import styles from "./bestune-suv.module.css";

type ModelImage = { src: string; width: number; height: number };
type Props = {
  brand: Brand;
  modelName: string;
  slug: string;
  locale: Locale;
  description: string;
  specsId: string;
  cover: ModelImage & { alt: string };
  film?: ModelImage & { label: string };
  wordmark?: ModelImage;
  testDriveHref?: string;
  highlights: readonly { label: string; number: string; unit?: string }[];
};

export function BestuneModelHero({ brand, modelName, slug, locale, description, specsId, cover, film, wordmark, testDriveHref, highlights }: Props) {
  const mn = locale === "mn";
  const titleId = slug + "-title";
  return <section className={styles.stage} aria-labelledby={titleId}>
    <div className={styles.hero}>
      <div className={styles.heroCopy}>
        <Link href={localePath(locale, "brands/bestune")} className={shared.back} prefetch={false}>
          <Icon name="arrowLeft" size={16} />{mn ? "BESTUNE загварууд" : "BESTUNE models"}
        </Link>
        <div className={styles.heroIdentity}>
          <h1 id={titleId} translate="no">
            <span className="sr-only">{brand.name} {modelName}</span>
            {wordmark ? <Image {...wordmark} className={styles.wordmark} alt="" />
              : <span className={styles.modelSignature} aria-hidden="true">
                <BrandMark brand={brand} locale={locale} decorative lazy={false} />
                <span className={styles.modelCode}>{modelName}</span>
              </span>}
          </h1>
          <p>{description}</p>
        </div>
        <div className={shared.actions}>
          <a href={testDriveHref ?? `#${slug}-enquiry`} className="button button--primary">
            {mn ? "Туршилтын жолоодлого" : "Request a test drive"}<Icon name="arrowRight" size={17} />
          </a>
          <a href={"#" + specsId} className={`${shared.specLink} ${styles.heroSpecs}`}>
            {mn ? "Техникийн үзүүлэлт" : "Specifications"}<Icon name="arrowRight" size={16} />
          </a>
        </div>
      </div>
      {film ? <BestuneModelFilm {...film} poster={cover.src} locale={locale} className={`${shared.film} ${styles.modelFilm}`} />
        : <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} className={styles.cover} fetchPriority="high" />}
      <dl className={styles.highlight}>
        {highlights.map(({ label, number, unit }) =>
          <div key={label}><dt>{label}</dt><dd>{number}{unit && <> <span>{unit}</span></>}</dd></div>)}
      </dl>
    </div>
  </section>;
}
