import Image from "next/image";
import type { ReactNode } from "react";
import { pickupCargoDimensions, type Model212GalleryPhoto } from "@/content/terrain-212";
import { pickupDriveModes, terrain212Equipment, terrain212TechnicalDetails, type EquipmentItem } from "@/content/terrain-212-equipment";
import { highlandCabinPhotos, terrain212Photos } from "@/content/terrain-212-photos";
import type { Locale } from "@/lib/i18n";
import { Model212ImageSwitcher } from "./Model212ImageSwitcher";
import { Model212Interior } from "./Model212Interior";
import styles from "./model-212-story.module.css";

const highland = terrain212Equipment.highland;
const pickup = terrain212Equipment["pickup-diesel"];

const highlandDetails = [
  ["highland-gallery-11", "Хажуугийн гишгүүр", "Side step"],
  ["highland-gallery-10", "Хаалганы бариул", "Door handle"],
  ["highland-gallery-09", "Шноркел", "Snorkel"],
  ["highland-gallery-08", "Урд гэрлийн хамгаалалт", "Headlamp guard"],
] as const;

const pickupDrivetrain = [
  { photo: "pickup-powertrain", title: { mn: "2.3 турбо дизель", en: "2.3-litre turbo diesel" }, detail: { mn: "140 кВт · 500 Н·м", en: "140 kW · 500 N·m" } },
  { photo: "pickup-transmission", title: { mn: "ZF 8AT", en: "ZF 8AT" }, detail: { mn: "8 шатлалт автомат", en: "Eight-speed automatic" } },
  { photo: "pickup-transfer-case", title: { mn: "BorgWarner", en: "BorgWarner" }, detail: { mn: "Хуваарилах хайрцаг · 2.64:1", en: "Transfer case · 2.64:1 low range" } },
] as const;

export const equipmentLabel = { mn: "Загварын онцлог", en: "Model highlights" };

function Photo({ photo, locale }: { photo: Model212GalleryPhoto; locale: Locale }) {
  return <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt[locale]} loading="lazy" />;
}

function Chapter({ id, item, locale, wide = false, dark = false, children }: {
  id: string; item: EquipmentItem; locale: Locale; wide?: boolean; dark?: boolean; children?: ReactNode;
}) {
  return <section id={id} data-model-chapter className={`${styles.chapter}${dark ? ` ${styles.dark}` : ""}`} aria-labelledby={`${id}-title`}>
    <div className="container">
      <div className={wide ? styles.wide : styles.split}>
        <div className={styles.chapterCopy}>
          <p className={styles.topic}>{item.label[locale]}</p>
          <h2 id={`${id}-title`}>{item.title[locale]}</h2>
          <p>{item.body[locale]}</p>
        </div>
        <div className={styles.chapterPhoto}><Photo photo={terrain212Photos[item.photo]} locale={locale} /></div>
      </div>
      {children}
    </div>
  </section>;
}

export function Model212Equipment({ slug, locale }: { slug: keyof typeof terrain212Equipment; locale: Locale }) {
  const mn = locale === "mn";

  if (slug === "highland") return <>
    <section id="highland-equipment" data-model-chapter className={`${styles.chapter} ${styles.dark} ${styles.highlandDesign}`}
      aria-labelledby="highland-equipment-title">
      <div className="container">
        <div className={styles.designHeading}>
          <p className={styles.topic}>{highland.exterior.label[locale]}</p>
          <h2 id="highland-equipment-title">{highland.exterior.title[locale]}</h2>
        </div>
        <ul className={styles.designHighlights} role="list">
          <li>
            <span className={styles.goldPaint} aria-hidden="true" />
            <p>{mn ? "Алтлаг өнгө" : "Gold paint"}</p>
          </li>
          <li>
            <div className={styles.designPattern}>
              <Image src="/212-models/highland-gallery-10.webp" width={1800} height={1200} alt="" loading="lazy" />
            </div>
            <p>{mn ? "Газрын зурагны хээ" : "Topographic graphics"}</p>
          </li>
          <li>
            <div className={styles.designVehicle}>
              <Photo photo={terrain212Photos[highland.exterior.photo]} locale={locale} />
            </div>
            <p>{mn ? "Бартаат замын хийц" : "Off-road stance"}</p>
          </li>
        </ul>
        <ul className={styles.designDetails} role="list">
          {highlandDetails.map(([file, mongolian, english]) => <li key={file}>
            <Image src={`/212-models/${file}.webp`} width={1800} height={1200} alt="" loading="lazy" />
            <p>{mn ? mongolian : english}</p>
          </li>)}
        </ul>
      </div>
    </section>
    <Chapter id="highland-gear" item={highland.gear} locale={locale} dark />
    <Model212Interior id="highland-cabin" title={mn ? "Салон ба тав тух" : "Cabin and comfort"} model="212 Highland"
      photos={highlandCabinPhotos} locale={locale} />
    <Chapter id="highland-off-road" item={highland.offRoad} locale={locale} dark>
      <div className={styles.supportingFeature}>
        <Photo photo={terrain212Photos[highland.frame.photo]} locale={locale} />
        <div><h3>{highland.frame.title[locale]}</h3><p>{highland.frame.body[locale]}</p></div>
      </div>
    </Chapter>
    <Chapter id="highland-safety" item={highland.safety} locale={locale} />
  </>;

  const comfortTitle = mn ? "Тав тух ба явдал" : "Ride and comfort";
  return <>
    <Chapter id="pickup-diesel-equipment" item={pickup.exterior} locale={locale} wide />
    <section id="pickup-diesel-comfort" data-model-chapter className={`${styles.chapter} ${styles.dark}`} aria-labelledby="pickup-comfort-title">
      <div className="container">
        <h2 id="pickup-comfort-title">{comfortTitle}</h2>
        <Model212ImageSwitcher id="pickup-comfort" label={comfortTitle} locale={locale} autoRotate choices={[
          { photo: terrain212Photos["pickup-rear"], label: mn ? "Явдал" : "Ride", description: pickup.frame.body[locale] },
          { photo: terrain212Photos["pickup-cabin"], label: mn ? "Салон" : "Cabin", description: `${pickup.cabin.title[locale]}. ${pickup.cabin.body[locale]}` },
        ]} />
      </div>
    </section>
    <section id="pickup-diesel-powertrain" data-model-chapter className={styles.chapter} aria-labelledby="pickup-powertrain-title">
      <div className="container">
        <div className={styles.chapterCopy}>
          <h2 id="pickup-powertrain-title">{pickup.powertrain.title[locale]}</h2>
          <p>{pickup.powertrain.body[locale]}</p>
        </div>
        <ul className={styles.powertrain} role="list">
          {pickupDrivetrain.map(part => <li key={part.photo}>
            <Photo photo={terrain212Photos[part.photo]} locale={locale} />
            <h3>{part.title[locale]}</h3><p>{part.detail[locale]}</p>
          </li>)}
        </ul>
      </div>
    </section>
    <Chapter id="pickup-diesel-off-road" item={pickup.offRoad} locale={locale} dark>
      <ul className={styles.modes} role="list" aria-label={mn ? "Жолоодлогын горим" : "Driving modes"}>
        {pickupDriveModes.map(mode => <li key={mode.en}>{mode[locale]}</li>)}
      </ul>
    </Chapter>
    <Chapter id="pickup-diesel-chassis" item={pickup.frame} locale={locale} />
    <Chapter id="pickup-diesel-safety" item={pickup.safety} locale={locale} dark />
    <Chapter id="pickup-diesel-cargo" item={pickup.cargo} locale={locale} wide>
      <div className={styles.supportingFeature}>
        <Photo photo={terrain212Photos["pickup-bed"]} locale={locale} />
        <div>
          <h3>{mn ? "Тэвшний дотор хэмжээ" : "Cargo bed dimensions"}</h3>
          <p>{pickupCargoDimensions} {mn ? "мм" : "mm"}</p>
        </div>
      </div>
    </Chapter>
  </>;
}

export function Pickup212PaintColours({ locale }: { locale: Locale }) {
  const mn = locale === "mn";
  const title = mn ? "Кузовын өнгө" : "Exterior colours";

  return <section id="pickup-diesel-paint" data-model-chapter className={`${styles.chapter} ${styles.paint}`} aria-labelledby="pickup-paint-title">
    <div className="container">
      <h2 id="pickup-paint-title">{title}</h2>
      <Model212ImageSwitcher id="pickup-paint-finish" label={title} locale={locale} choices={[
        { photo: terrain212Photos["pickup-studio-grey"], label: mn ? "Бараан саарал" : "Dark grey", colour: "#646764" },
        { photo: terrain212Photos["pickup-studio-gold"], label: mn ? "Элсэн шаргал" : "Desert gold", colour: "#ba9d66" },
        { photo: terrain212Photos["pickup-studio-white"], label: mn ? "Цагаан" : "White", colour: "#f5f4ed" },
        { photo: terrain212Photos["pickup-studio-red"], label: mn ? "Хүрэн улаан" : "Dark red", colour: "#641d2b" },
      ]} />
    </div>
  </section>;
}

export function Pickup212InteriorColours({ locale }: { locale: Locale }) {
  const mn = locale === "mn";
  const title = mn ? "Салоны өнгө" : "Interior colours";

  return <section id="pickup-diesel-interior-colours" data-model-chapter className={`${styles.chapter} ${styles.dark}`} aria-labelledby="pickup-colours-title">
    <div className="container">
      <h2 id="pickup-colours-title">{title}</h2>
      <Model212ImageSwitcher id="pickup-cabin-finish" label={title} locale={locale} choices={[
        { photo: terrain212Photos["pickup-cabin"], label: mn ? "Хар" : "Black", colour: "#2a2b2c" },
        { photo: terrain212Photos["pickup-brown-interior"], label: mn ? "Хүрэн, хар" : "Brown and black", colour: "#874d2f" },
      ]} />
    </div>
  </section>;
}

export function Model212DetailedSpecs({ slug, locale }: { slug: keyof typeof terrain212Equipment; locale: Locale }) {
  return <details className={styles.specMore}>
    <summary className="button button--outline">
      {locale === "mn" ? "Дэлгэрэнгүй үзүүлэлт" : "Detailed specifications"}
      <span aria-hidden="true" />
    </summary>
    <div className={styles.specGroups}>
      {terrain212TechnicalDetails[slug].map(group => <div key={group.label.en}>
        <h3>{group.label[locale]}</h3>
        <dl>{group.rows.map(row => <div key={row.label.en}>
          <dt>{row.label[locale]}</dt><dd>{row.value[locale]}</dd>
        </div>)}</dl>
      </div>)}
    </div>
  </details>;
}
