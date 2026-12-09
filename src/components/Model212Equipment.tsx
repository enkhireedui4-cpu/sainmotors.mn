import Image from "next/image";
import { terrain212Equipment } from "@/content/terrain-212-equipment";
import { terrain212Photos } from "@/content/terrain-212-photos";
import type { Locale } from "@/lib/i18n";
import { LongwindFeatureSwitch } from "./LongwindFeatureSwitch";
import panels from "./longwind-2026.module.css";
import styles from "./terrain-212.module.css";

export const equipmentLabel = { mn: "Тоноглол", en: "Equipment" };

export function Model212Equipment({ slug, locale }: { slug: keyof typeof terrain212Equipment; locale: Locale }) {
  const id = `${slug}-equipment`;
  const title = equipmentLabel[locale];

  return <section id={id} className={`${panels.section} ${panels.pale} ${styles.equipment}`} aria-labelledby={`${id}-title`}>
    <div className="container">
      <h2 id={`${id}-title`}>{title}</h2>
      <LongwindFeatureSwitch id={id} label={title} panels={terrain212Equipment[slug].map(item => {
        const photo = terrain212Photos[item.photo];
        return {
          label: item.label[locale],
          content: <div className={`${panels.split} ${styles.equipmentPanel}`}>
            <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt[locale]} loading="lazy" />
            <div>
              <h3>{item.title[locale]}</h3>
              <p>{item.body[locale]}</p>
            </div>
          </div>,
        };
      })} />
    </div>
  </section>;
}
