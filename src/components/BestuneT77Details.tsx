import Image from "next/image";
import { t77Exterior, t77Images, t77Interior, t77Reference, t77SpainFacts, t77SpainVersions } from "@/content/bestune-t77";
import { brandCatalogueModels, catalogModelHref, catalogVehiclePhoto } from "@/content/brochures";
import { enquiryHref } from "@/lib/enquiries";
import type { Locale } from "@/lib/i18n";
import { BrochureModelAction } from "./BrochureModelAction";
import { Icon } from "./Icon";
import styles from "./bestune-t77.module.css";

export function BestuneT77PriceReference({ locale }: { locale: Locale }) {
  const mn = locale === "mn";
  const euros = new Intl.NumberFormat(locale === "mn" ? "mn-MN" : "en", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  return <><details className={`container ${styles.priceReference}`}>
    <summary>{mn ? "Испани дахь үнэ ба нөхцөл · Kngloo" : "Spain pricing and terms · Kngloo"}<Icon name="plus" size={18} /></summary>
    <dl>
      {t77SpainVersions.map(version => <div key={version.id}>
        <dt>{version.name[locale]}</dt><dd>{mn ? "Эхлэх үнэ" : "From"} {euros.format(version.price)}</dd>
      </div>)}
    </dl>
    <p>{mn
      ? "НӨАТ багтсан. Бүртгэл, бэлтгэл, тээвэр болон нэмэлт тоноглолын төлбөрийг тусад нь тооцно. Kngloo-ийн мэдээллээр 2026 оны 12-р сарын 31 хүртэл хүчинтэй."
      : "VAT is included. Registration, preparation, transport and selected options are charged separately. Kngloo lists these prices as valid through 31 December 2026."}</p>
    <a href={t77Reference + "#precios"} className="text-link" target="_blank" rel="noopener">
      {mn ? "Испанийн үнийн эх сурвалж" : "Source for Spain pricing"}<Icon name="arrowUpRight" size={16} />
    </a>
  </details>
  <section className={`container ${styles.spainSnapshot}`} aria-labelledby="t77-spain-snapshot">
    <h2 id="t77-spain-snapshot">{mn ? "Premium · Испанийн үзүүлэлт" : "Premium · Spain specifications"}</h2>
    <dl className={styles.facts}>
      {t77SpainFacts.slice(0, 3).map(item => <div key={item.label.en}><dt>{item.label[locale]}</dt><dd>{item.value}</dd></div>)}
    </dl>
  </section></>;
}

export function BestuneT77FeatureSections({ locale }: { locale: Locale }) {
  const mn = locale === "mn";
  return <>
    {([
      { id: "exterior", heading: mn ? "Гадна хийц" : "Exterior design", features: t77Exterior },
      { id: "interior", heading: mn ? "Салон ба тав тух" : "Cabin and comfort", features: t77Interior },
    ]).map(section => <section key={section.id} id={"t77-" + section.id}
      className={`container ${styles.section}`} aria-labelledby={`t77-${section.id}-heading`}>
      <h2 id={`t77-${section.id}-heading`}>{section.heading}</h2>
      <div className={styles.features}>
        {section.features.map(item => <figure key={item.image}>
          <Image {...t77Images[item.image]} alt={`BESTUNE T77 · ${item.title[locale]}`} loading="lazy" />
          <figcaption><h3>{item.title[locale]}</h3><p>{item.body[locale]}</p></figcaption>
        </figure>)}
      </div>
    </section>)}
    <section id="t77-technology" className={styles.technology} aria-labelledby="t77-technology-heading">
      <div className={`container ${styles.featureSplit}`}>
        <Image {...t77Images.technology} alt={mn ? "BESTUNE T77-ийн салон ба дэлгэц" : "BESTUNE T77 cabin and display"} loading="lazy" />
        <div>
          <h2 id="t77-technology-heading">{mn ? "Жолоодлогын технологи" : "Driving technology"}</h2>
          <p>{mn
            ? "Испанийн Premium хувилбар 12.3 инчийн дэлгэц, автомат хурдны хайрцагтай. Аюулгүй байдал, жолоочид туслах системийн бүрэн жагсаалтыг техникийн хуудсаас үзнэ үү."
            : "The Spanish Premium features a 12.3-inch display and an automatic transmission. Its specification sheet lists the safety and driver-assistance equipment."}</p>
          <a className="text-link" href="#t77-spain-specifications">{mn ? "Техникийн мэдээлэл" : "Technical details"}<Icon name="arrowRight" size={17} /></a>
        </div>
      </div>
    </section>
  </>;
}

export function BestuneT77MarketSpecifications({ locale }: { locale: Locale }) {
  const mn = locale === "mn";
  const [petrol, lpg] = t77SpainVersions;
  const rows = [
    { name: mn ? "Түлш" : "Fuel type", values: [petrol.fuel[locale], lpg.fuel[locale]] },
    { name: mn ? "Бензиний зарцуулалт · WLTC" : "Petrol consumption · WLTC", values: [petrol.consumption, "—"] },
    { name: mn ? "LPG зарцуулалт · NEDC" : "LPG consumption · NEDC", values: ["—", lpg.consumption] },
    { name: mn ? "Түлшний сав" : "Tank capacity", values: [petrol.tank, lpg.tank] },
    { name: mn ? "Өөрийн жин" : "Kerb weight", values: [petrol.weight, lpg.weight] },
  ];
  return <>
    <section id="t77-versions" className={`container ${styles.section}`} aria-labelledby="t77-versions-heading">
      <h2 id="t77-versions-heading">{mn ? "Испанийн Premium хувилбарууд" : "Premium versions in Spain"}</h2>
      <p className={styles.sectionIntro}>{mn
        ? "Kngloo-ийн бензин болон бензин / LPG хувилбарууд 1.5 TGDI хөдөлгүүр, 7 шатлалт автомат хурдны хайрцагтай."
        : "Kngloo offers petrol and dual-fuel petrol/LPG versions. Both pair a 1.5 TGDI engine with a seven-speed automatic transmission."}</p>
      <div className={styles.versions}>
        {t77SpainVersions.map(version => <article key={version.id}>
          <h3>{version.name[locale]}</h3>
          <dl>
            <div><dt>{mn ? "Хүчин чадал" : "Power"}</dt><dd>160 CV / 118 kW</dd></div>
            <div><dt>{mn ? "Хурдны хайрцаг" : "Transmission"}</dt><dd>7DCT</dd></div>
            <div><dt>{mn ? "Түлшний зарцуулалт" : "Fuel consumption"} · {version.cycle}</dt><dd>{version.consumption}</dd></div>
          </dl>
          <a className="text-link" href={version.pdf} target="_blank" rel="noopener">
            {mn ? "Үзүүлэлт үзэх · Испани PDF" : "View specifications · Spanish PDF"}<Icon name="arrowUpRight" size={17} />
          </a>
        </article>)}
      </div>
    </section>
    <section id="t77-spain-specifications" className={`container ${styles.section}`} aria-labelledby="t77-spain-heading">
      <h2 id="t77-spain-heading">{mn ? "Дэлгэрэнгүй үзүүлэлт · Испани" : "Detailed specifications · Spain"}</h2>
      <dl className={styles.sharedSpecs}>
        {t77SpainFacts.map(item => <div key={item.label.en}><dt>{item.label[locale]}</dt><dd>{item.value}</dd></div>)}
      </dl>
      <div className={styles.tableWrap}>
        <table>
          <caption>{mn ? "Бензин болон LPG хувилбарын харьцуулалт" : "Petrol and LPG comparison"}</caption>
          <thead><tr><th scope="col">{mn ? "Үзүүлэлт" : "Specification"}</th>
            {t77SpainVersions.map(version => <th key={version.id} scope="col">{version.name[locale]}</th>)}
          </tr></thead>
          <tbody>{rows.map(row => <tr key={row.name}><th scope="row">{row.name}</th>
            {row.values.map((value, index) => <td key={t77SpainVersions[index].id}>{value}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
      <p className={styles.muted}>{mn
        ? "Зарцуулалтыг тухайн түлш, туршилтын горимоор хэмжсэн. Бодит хэрэглээ жолоодлогын нөхцөлөөс хамаарна."
        : "Consumption figures use the test cycle and fuel specified for each version. Actual consumption varies with driving conditions."}</p>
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
            <a href="#t77-enquiry" className="button button--primary">{mn ? "Хүсэлт илгээх" : "Request a test drive"}<Icon name="arrowRight" size={17} /></a>
            <a href={phoneHref} className="text-link">{mn ? "Утсаар лавлах" : "Call the showroom"}<Icon name="phone" size={17} /></a>
          </div>
        </div>
      </div>
    </section>
  </>;
}
