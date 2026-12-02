import Image from "next/image";
import { t77Exterior, t77Images, t77Interior } from "@/content/bestune-t77";
import { brandCatalogueModels, catalogModelHref, catalogVehiclePhoto } from "@/content/brochures";
import { enquiryHref } from "@/lib/enquiries";
import type { Locale } from "@/lib/i18n";
import { BrochureModelAction } from "./BrochureModelAction";
import { Icon } from "./Icon";
import styles from "./bestune-t77.module.css";

export function BestuneT77FeatureSections({ locale }: { locale: Locale }) {
  const mn = locale === "mn";
  return <>
    {([
      { id: "exterior", heading: mn ? "Гадна хийц" : "Exterior design", features: t77Exterior },
      { id: "interior", heading: mn ? "Салон ба тав тух" : "Cabin and comfort", features: t77Interior },
    ]).map(section => <section key={section.id} id={"t77-" + section.id}
      className={section.id === "interior" ? styles.cabinStage : undefined} aria-labelledby={`t77-${section.id}-heading`}>
      <div className={`container ${styles.section}`}>
        <h2 id={`t77-${section.id}-heading`}>{section.heading}</h2>
        <div className={styles.features}>
          {section.features.map(item => <figure key={item.image}>
            <Image {...t77Images[item.image]} alt={`BESTUNE T77 · ${item.title[locale]}`} loading="lazy" />
            <figcaption><h3>{item.title[locale]}</h3><p>{item.body[locale]}</p></figcaption>
          </figure>)}
        </div>
      </div>
    </section>)}
    <section id="t77-technology" className={styles.technology} aria-labelledby="t77-technology-heading">
      <div className={`container ${styles.featureSplit}`}>
        <Image {...t77Images.technology} alt={mn ? "BESTUNE T77-ийн салон ба дэлгэц" : "BESTUNE T77 cabin and display"} loading="lazy" />
        <div>
          <h2 id="t77-technology-heading">{mn ? "Жолоодлогын технологи" : "Driving technology"}</h2>
          <p>{mn
            ? "Аюулгүй байдал, жолоочид туслах системийн мэдээллийг техникийн үзүүлэлтээс үзнэ үү."
            : "See the specifications for safety and driver-assistance details."}</p>
          <a className="text-link" href="#t77-specifications">{mn ? "Техникийн мэдээлэл" : "Technical details"}<Icon name="arrowRight" size={17} /></a>
        </div>
      </div>
    </section>
  </>;
}

export function BestuneT77Support({ locale, showroom, brochure, phoneHref }: {
  locale: Locale; showroom: string; brochure: string; phoneHref: string;
}) {
  const mn = locale === "mn";
  const relatedIds = ["bestune-t90", "bestune-t99", "bestune-b70"];
  const related = brandCatalogueModels("bestune").filter(model => relatedIds.includes(model.id));
  const support = [
    { href: showroom, title: mn ? "Сансар шоурум" : "Sansar showroom", body: mn ? "BESTUNE загваруудыг биечлэн үзэх." : "See the BESTUNE range in person." },
    { href: enquiryHref(locale, "service", "bestune"), title: mn ? "Засвар ба үйлчилгээ" : "Servicing and aftersales", body: mn ? "Үйлчилгээ, засварын талаар мэдээлэл авах." : "Get help with maintenance and servicing." },
    { href: brochure, title: mn ? "Брошур ба баримт бичиг" : "Brochures and documentation", body: mn ? "T77-ийн танилцуулгыг PDF-ээр унших." : "Open the T77 brochure as a PDF." },
  ];
  return <>
    <section id="t77-related" className={`container ${styles.section}`} aria-labelledby="t77-related-heading">
      <h2 id="t77-related-heading">{mn ? "Бусад BESTUNE загвар" : "More BESTUNE models"}</h2>
      <div className={styles.features}>
        {related.map(model => {
          const photo = catalogVehiclePhoto(model.id) ?? (model.id === "bestune-b70" ? t77Images.b70 : undefined);
          const specs = [model.specifications?.engine, model.specifications?.drive].filter(Boolean).join(" · ");
          const href = catalogModelHref(locale, model);
          const content = <>
            {photo && <Image src={photo.src} width={photo.width} height={photo.height} alt={`BESTUNE ${model.name}`} loading="lazy" />}
            <div><h3 translate="no">{model.name}</h3>{specs && <p>{specs}</p>}
              {href && <Icon name="arrowRight" size={17} />}
            </div>
          </>;
          return href
            ? <a key={model.id} className={styles.relatedCard} href={href}>{content}</a>
            : <div key={model.id} className={styles.relatedCard}>
              {content}
              <div><BrochureModelAction model={model.name} className="button button--outline" locale={locale} /></div>
            </div>;
        })}
      </div>
    </section>
    <section id="t77-support" className={`container ${styles.section}`} aria-labelledby="t77-support-heading">
      <h2 id="t77-support-heading">{mn ? "Шоурум ба үйлчилгээ" : "Showroom and support"}</h2>
      <ul className={styles.support} role="list">
        {support.map(item => <li key={item.href}><a href={item.href}
          target={item.href === brochure ? "_blank" : undefined} rel={item.href === brochure ? "noopener" : undefined}>
          <span><strong>{item.title}</strong><span>{item.body}</span></span><Icon name="arrowUpRight" size={18} />
        </a></li>)}
      </ul>
    </section>
    <section className={styles.technology} aria-labelledby="t77-drive-heading">
      <div className={`container ${styles.featureSplit}`}>
        <Image {...t77Images.testDrive} alt="BESTUNE T77" loading="lazy" />
        <div>
          <h2 id="t77-drive-heading">{mn ? "T77-г жолоодож үзэх" : "Take the T77 for a drive"}</h2>
          <p>{mn ? "Сансар шоурумын зөвлөхтэй холбогдож туршилтын жолоодлогын цаг тохироорой." : "Contact the Sansar showroom team to arrange a test drive."}</p>
          <div className="actions">
            <a href="#t77-enquiry-test-drive" className="button button--primary">{mn ? "Хүсэлт илгээх" : "Request a test drive"}<Icon name="arrowRight" size={17} /></a>
            <a href={phoneHref} className="text-link">{mn ? "Утсаар лавлах" : "Call the showroom"}<Icon name="phone" size={17} /></a>
          </div>
        </div>
      </div>
    </section>
  </>;
}
