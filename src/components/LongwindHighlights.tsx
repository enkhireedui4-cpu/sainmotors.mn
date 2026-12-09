import Image from "next/image";
import {
  longwindCabin, longwindChassis, longwindDesign, longwindOffRoad,
  longwindPowertrain, longwindSafety, longwindSections, type LongwindImage,
} from "@/content/longwind-2026";
import type { Locale } from "@/lib/i18n";
import { LongwindFeatureSwitch } from "./LongwindFeatureSwitch";
import styles from "./longwind-2026.module.css";

function Photo({ image, locale }: { image: LongwindImage; locale: Locale }) {
  return <Image src={image.src} width={image.width} height={image.height} alt={image.alt[locale]} loading="lazy" />;
}

export function LongwindHighlights({ locale }: { locale: Locale }) {
  return <>
    <section id="longwind-powertrain" className={styles.section} aria-labelledby="longwind-powertrain-title">
      <div className="container">
        <h2 id="longwind-powertrain-title">{longwindSections.powertrain[locale]}</h2>
        <ul role="list" className={styles.powertrain}>
          {longwindPowertrain.map(part => <li key={part.image.src}>
            <Photo image={part.image} locale={locale} />
            <h3>{part.title[locale]}</h3>
            <p className={styles.detail}>{part.detail[locale]}</p>
            <p>{part.body[locale]}</p>
          </li>)}
        </ul>
      </div>
    </section>

    <section id="longwind-interior" className={`${styles.section} ${styles.dark}`} aria-labelledby="longwind-interior-title">
      <div className="container">
        <h2 id="longwind-interior-title">{longwindCabin.title[locale]}</h2>
        <LongwindFeatureSwitch id="longwind-interior" label={longwindCabin.title[locale]} panels={longwindCabin.panels.map(panel => ({
          label: panel.label[locale],
          content: <div className={`${styles.split} ${styles.cabin}`}>
            <Photo image={panel.image} locale={locale} />
            <div>
              <h3>{panel.title[locale]}</h3>
              <p>{panel.body[locale]}</p>
            </div>
          </div>,
        }))} />
      </div>
    </section>

    <section id="longwind-safety" className={`${styles.section} ${styles.pale}`} aria-labelledby="longwind-safety-title">
      <div className="container">
        <h2 id="longwind-safety-title">{longwindSections.safety[locale]}</h2>
        <LongwindFeatureSwitch id="longwind-safety" label={longwindSections.safety[locale]} panels={longwindSafety.map(panel => ({
          label: panel.label[locale],
          content: <div className={`${styles.split} ${styles.structure}`}>
            <Photo image={panel.image} locale={locale} />
            <div>
              <h3>{panel.title[locale]}</h3>
              <p>{panel.body[locale]}</p>
            </div>
          </div>,
        }))} />
      </div>
    </section>

    <section id="longwind-chassis" className={styles.section} aria-labelledby="longwind-chassis-title">
      <div className="container">
        <h2 id="longwind-chassis-title">{longwindSections.chassis[locale]}</h2>
        <ul role="list" className={styles.chassis}>
          {longwindChassis.map(part => <li key={part.image.src}>
            <Photo image={part.image} locale={locale} />
            <h3>{part.title[locale]}</h3>
            <p>{part.body[locale]}</p>
          </li>)}
        </ul>
      </div>
    </section>

    <section id="longwind-off-road" className={`${styles.section} ${styles.dark}`} aria-labelledby="longwind-off-road-title">
      <div className={`container ${styles.offRoad}`}>
        <div>
          <h2 id="longwind-off-road-title">{longwindOffRoad.title[locale]}</h2>
          <p>{longwindOffRoad.body[locale]}</p>
          <dl>
            {longwindOffRoad.facts.map(fact => <div key={fact.label.en}>
              <dt>{fact.label[locale]}</dt><dd>{fact.value[locale]}</dd>
            </div>)}
          </dl>
        </div>
        <Photo image={longwindOffRoad.image} locale={locale} />
      </div>
    </section>

    <section id="longwind-design" className={styles.section} aria-labelledby="longwind-design-title">
      <div className={`container ${styles.design}`}>
        <h2 id="longwind-design-title">{longwindSections.design[locale]}</h2>
        <div className={styles.split}>
          <Photo image={longwindDesign.image} locale={locale} />
          <ul role="list">
            {longwindDesign.features.map(feature => <li key={feature.title.en}>
              <h3>{feature.title[locale]}</h3>
              <p>{feature.body[locale]}</p>
            </li>)}
          </ul>
        </div>
      </div>
    </section>
  </>;
}

