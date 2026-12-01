import Link from "next/link";
import type { GuideComparisonItem } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { contentHref } from "@/lib/routes";
import { Icon } from "./Icon";
import { Picture } from "./Picture";

export function GuideComparison({ items, locale }: { items: GuideComparisonItem[]; locale: Locale }) {
  const label = locale === "mn" ? "Загвартай танилцах" : "Explore model";
  return <ul className="news-guide-comparison" role="list" data-columns={items.length === 3 ? "three" : undefined}>
    {items.map(item => <li className="news-guide-model" key={item.title[locale]}>
      {item.photo && <div className="news-guide-model__media">
        <Picture photo={item.photo} locale={locale} sizes="(min-width: 85rem) 565px, (min-width: 44rem) 43vw, 85vw" />
      </div>}
      <div className="news-guide-model__body">
        <h3>{item.title[locale]}</h3>
        <dl>{item.facts.map(fact => <div key={fact.label[locale]}>
          <dt>{fact.label[locale]}</dt>
          <dd>{fact.value[locale]}</dd>
        </div>)}</dl>
        {item.href && <Link href={contentHref(locale, item.href)} prefetch={false} className="news-guide-model__link">
          {label}<span className="sr-only"> · {item.title[locale]}</span><Icon name="arrowUpRight" size={17} />
        </Link>}
      </div>
    </li>)}
  </ul>;
}
