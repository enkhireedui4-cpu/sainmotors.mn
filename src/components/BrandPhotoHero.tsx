import type { ComponentProps, CSSProperties } from "react";
import Link from "next/link";
import type { getPhoto } from "@/content";
import { Icon } from "./Icon";
import { ModelHeroFilm } from "./ModelHeroFilm";
import styles from "./brand-photo-hero.module.css";

type HeroLink = { href: string; label: string };

type Props = {
  id: string;
  brandName: string;
  headline: string | readonly string[];
  intro: string;
  photo: ReturnType<typeof getPhoto>;
  photoAlt: string;
  photoPosition?: string;
  strongShade?: boolean;
  film?: Pick<ComponentProps<typeof ModelHeroFilm>, "locale" | "src" | "mobileSrc" | "poster" | "width" | "height">;
  modelLink: HeroLink;
  showroom: HeroLink;
  featured?: HeroLink & { accessibleLabel?: string };
};

export function BrandPhotoHero({ id, brandName, headline, intro, photo, photoAlt, photoPosition, strongShade, film, modelLink, showroom, featured }: Props) {
  const photoStyle = photoPosition ? { "--brand-photo-position": photoPosition } as CSSProperties : undefined;

  return (
    <section className={styles.hero} aria-labelledby={id} style={photoStyle} data-strong-shade={strongShade || undefined}
      data-film={film ? true : undefined}>
      <div className={styles.visual}>
        {film
          ? <ModelHeroFilm {...film} className={styles.film} label={brandName} autoplayOnMobile />
          : <img src={photo.srcset.find(([width]) => width === 1440)?.[1] ?? photo.srcset[0][1]}
              srcSet={photo.srcset.map(([width, src]) => `${src} ${width}w`).join(", ")}
              sizes="(width < 800px) 100vw, 78vw" width={photo.width} height={photo.height}
              alt={photoAlt} decoding="async" fetchPriority="high" />}
        {featured && <Link className={styles.feature} href={featured.href} aria-label={featured.accessibleLabel} prefetch={false}>
          <strong translate="no">{featured.label}</strong><Icon name="arrowUpRight" size={17} />
        </Link>}
      </div>
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroCopy}>
          <h1 id={id}>
            <span className="sr-only" translate="no">{brandName} </span>
            {typeof headline === "string" ? headline : headline.map(line => <span className={styles.headlineLine} key={line}>{line}</span>)}
          </h1>
          <p>{intro}</p>
          <div className={styles.actions}>
            <a className="button button--primary" href={modelLink.href}>{modelLink.label}<Icon name="arrowRight" size={17} /></a>
            <Link className="button button--outline" href={showroom.href} prefetch={false}>
              {showroom.label}<Icon name="arrowUpRight" size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
