import Link from "next/link";
import type { NewsArticle } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { newsDate, newsCategoryLabels } from "@/lib/news";
import { newsHref } from "@/lib/routes";
import { Picture } from "./Picture";
import { Icon } from "./Icon";
import "./news-system.css";
import "./guide-list.css";

export function NewsList({ articles, locale, headingLevel = "h3", showCategory = true }: { articles: NewsArticle[]; locale: Locale; headingLevel?: "h2" | "h3"; showCategory?: boolean }) {
  const Heading = headingLevel;
  const leadGuide = articles.find(article => article.category === "guide");
  const readGuide = locale === "mn" ? "Унших" : "Read guide";

  return <div className="news-list news-system-grid">{articles.map(article => {
    const guide = article.category === "guide";
    return <article key={article.id} data-news-type={article.category} data-guide-lead={article === leadGuide || undefined} data-status={article.status === "draft" ? "draft" : undefined}>
      <Link href={newsHref(locale, article.id)} prefetch={false} className="news-card" aria-label={guide ? article.title[locale] : undefined}>
        <div className="news-card__media">
          {article.publication?.image
            ? <img src={article.publication.image} alt="" loading="lazy" decoding="async" />
            : <Picture photo={article.cardCover ?? article.cover} locale={locale} sizes={guide ? "(min-width: 64rem) 44vw, (min-width: 48rem) 50vw, 90vw" : "(min-width: 64rem) 28vw, (min-width: 48rem) 44vw, 90vw"} />}
          {showCategory && <span className="news-card__category">{newsCategoryLabels[article.category][locale]}</span>}
        </div>
        <div className="news-card__body">
          <Heading>{article.title[locale]}</Heading>
          {article.date && <time className="news-card__date" dateTime={article.date.value}>{newsDate(article,locale)}</time>}
          {(guide || article.publication?.description?.[locale]) && article.summary?.[locale] && <p className={guide ? "guide-card__summary" : undefined}>{article.summary[locale]}</p>}
          {guide && <span className="guide-card__read">{readGuide}<Icon name="arrowUpRight" size={16} /></span>}
        </div>
      </Link>
    </article>;
  })}</div>;
}
