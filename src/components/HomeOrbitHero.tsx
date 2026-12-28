import Link from "next/link";
import { company, contact } from "@/content/company";
import type { Locale } from "@/lib/i18n";
import { pageHref } from "@/lib/routes";
import { CinematicHeroScene } from "./CinematicHeroScene";
import { CinematicWordmark } from "./CinematicWordmark";
import { Icon } from "./Icon";
import "./home-orbit-hero.css";

const copy = {
  mn: {
    motto: "Монгол хүнд шинэ машин",
    catalogue: "Автомашин үзэх",
    showrooms: "Шоурум, ажиллах цаг",
    call: "Лавлах утас",
  },
  en: {
    motto: "A new car for Mongolians",
    catalogue: "Browse cars",
    showrooms: "Showrooms and hours",
    call: "General enquiries",
  },
};

export function HomeOrbitHero({ locale }: { locale: Locale }) {
  const text = copy[locale];
  return (
    <section className="home-orbit-hero" aria-labelledby="home-orbit-title">
      <CinematicHeroScene locale={locale}>
        <div className="home-orbit-hero__foot">
          <div className="home-orbit-hero__identity">
            <h1 id="home-orbit-title" className="home-orbit-hero__title">
              <span className="sr-only">{company.name}</span>
              <CinematicWordmark />
            </h1>
            <p className="home-orbit-hero__motto">{text.motto}</p>
          </div>
          <div className="home-orbit-hero__actions">
            <Link className="home-orbit-hero__discover" href={pageHref(locale, "brochures")} prefetch={false}>
              {text.catalogue}<Icon name="arrowRight" size={18} />
            </Link>
            <div className="home-orbit-hero__support">
              <Link className="home-orbit-hero__showrooms" href={pageHref(locale, "locations") + "#network-directory"} prefetch={false}>
                <Icon name="directions" size={16} />{text.showrooms}
              </Link>
              <a className="home-orbit-hero__phone" href={contact.phone.href}
                aria-label={text.call + " " + contact.phone.display}>
                <Icon name="phone" size={16} />{contact.phone.display}
              </a>
            </div>
          </div>
        </div>
      </CinematicHeroScene>
    </section>
  );
}
