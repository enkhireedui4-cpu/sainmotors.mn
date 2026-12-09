import Link from "next/link";
import { getPhoto } from "@/content";
import type { NewsArticle } from "@/content/types";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { newsCover, newsDate, newsCategoryLabels } from "@/lib/news";
import { contentHref, newsHref, pageHref } from "@/lib/routes";
import { articleGraph } from "@/lib/structured-data";
import { workspaceVideo } from "@/lib/workspace-content";
import { JsonLd } from "./JsonLd";
import { Picture, fallbackSrc } from "./Picture";
import { NewsList } from "./NewsList";
import { GuideComparison } from "./GuideComparison";
import { GuideOriginal, OriginalCaption } from "./GuideOriginal";
import { WorkspaceGallery } from "./WorkspaceGallery";
import "./news-system.css";

export function PhotoNewsArticle({ article, related, locale }: { article: NewsArticle; related: NewsArticle[]; locale: Locale }) {
  const guide = article.category === "guide";
  const original = article.original?.language === locale ? article.original : undefined;
  const image = article.publication?.image;
  const galleryOverride = article.publication?.gallery;
  const video = workspaceVideo(article.publication?.video, article.film?.full);
  const originalCover = !image && original?.blocks[0]?.kind === "photo" ? original.blocks[0] : undefined;
  const coverPhoto = newsCover(article, locale);
  const cover = getPhoto(coverPhoto.key);
  const portraitCover = !image && guide && cover.height > cover.width;
  const sections = original ? article.sections.filter(section => section.comparison) : article.sections;
  const sourceLinks = original ? article.sections.flatMap(section => section.links ?? []) : [];
  const text = locale === "mn"
    ? { credit: "Зураг: Сайн Моторс", film: "Өдөрлөгийн бичлэг", other: "Бусад мэдээ", back: "Бүх мэдээ", author: "Эх нийтлэлийн зохиогч" }
    : { credit: "Photos: Sain Motors", film: "Event film", other: "Other news", back: "All news", author: "Original article by" };
  const standardPhotoSizes = "(min-width: 68rem) 55vw, (min-width: 48rem) 78vw, 90vw";
  const coverSizes = portraitCover ? "(min-width: 32rem) 400px, 90vw"
    : guide ? "(min-width: 85rem) 1168px, 85vw" : standardPhotoSizes;
  const photoSizes = guide ? "(min-width: 85rem) 880px, (min-width: 68rem) 63vw, 90vw" : standardPhotoSizes;
  return <article className={guide ? "news-feature news-feature--guide" : "news-feature"} data-news-id={article.id}>
    {guide && <JsonLd data={articleGraph({
      path: newsHref(locale, article.id), title: article.title[locale], locale, image: image ?? fallbackSrc(coverPhoto.key),
      description: article.summary?.[locale], sourceUrl: article.sourceUrl, author: original ? article.sourceAuthor?.[locale] : undefined,
    })} />}
    <header className="news-feature__header"><div className={portraitCover ? "news-feature__column news-feature__portrait" : "news-feature__column"}>
      <div>
        <nav className="news-feature__crumbs" aria-label={ui.breadcrumb[locale]}><Link href={pageHref(locale,"home")} prefetch={false}>{ui.homeCrumb[locale]}</Link><span aria-hidden="true">/</span><Link href={pageHref(locale,"news")} prefetch={false}>{ui.nav.news[locale]}</Link><span aria-hidden="true">/</span></nav>
        <h1>{article.title[locale]}</h1>
        {article.summary?.[locale] && <p className="news-feature__summary">{article.summary[locale]}</p>}
        {(article.date || article.category !== "news") && <div className="news-feature__meta">
          {article.date && <time dateTime={article.original?.publishedAt ?? article.date.value}>{newsDate(article, locale)}</time>}
          {article.category !== "news" && <span>{newsCategoryLabels[article.category][locale]}</span>}
          {article.sourceAuthor && <p>{text.author} {article.sourceAuthor[locale]}</p>}
        </div>}
      </div>
      <figure className="news-feature__cover" style={!image && guide && !portraitCover && cover.width < 900 ? { maxWidth: cover.width } : undefined}>
        {image ? <img src={image} alt={article.title[locale]} fetchPriority="high" decoding="async" /> : <Picture photo={coverPhoto} locale={locale} sizes={coverSizes} priority />}
        {!image && <figcaption>
          {!guide && <span aria-hidden="true">✳</span>}
          {originalCover?.key === coverPhoto.key
            ? originalCover.caption && <OriginalCaption caption={originalCover.caption} href={originalCover.captionHref} />
            : article.coverNote?.[locale] ?? text.credit}
        </figcaption>}
      </figure>
    </div></header>
    <div className="news-feature__body news-feature__column">
      <div className={guide ? "news-feature__reading" : undefined}>
        {original && <GuideOriginal original={original} sourceUrl={article.sourceUrl} />}
        {sections.map((section, index) => {
          const gallery = guide && (section.photos?.length ?? 0) > 1;
          const sizes = gallery ? "(min-width: 85rem) 420px, (min-width: 68rem) 32vw, (min-width: 38rem) 42vw, 90vw" : photoSizes;
          return <section className="news-feature__section" id={guide ? `guide-section-${index + 1}` : undefined} key={index}>
          {section.heading && <h2>{section.heading[locale]}</h2>}
          {section.body?.[locale].split("\n\n").filter(Boolean).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          {section.bullets && <ul>{section.bullets[locale].map(item => <li key={item}>{item}</li>)}</ul>}
          {section.comparison && <GuideComparison items={section.comparison} locale={locale} />}
          {section.links && <ul className="news-feature__links">{section.links.map(({ href, label }) => (
            <li key={href}><Link href={contentHref(locale, href)} prefetch={false}>{label[locale]}</Link></li>
          ))}</ul>}
          {!galleryOverride && section.photos && <div className={gallery ? "news-feature__gallery" : undefined}>
            {section.photos.map(photo => <figure className="news-feature__photo" key={photo.key}>
              <Picture photo={photo} locale={locale} sizes={sizes} />
              {photo.captionText && <figcaption>{photo.captionText[locale]}</figcaption>}
            </figure>)}
          </div>}
          </section>;
        })}
        <WorkspaceGallery images={galleryOverride} title={article.title[locale]} />
        {sourceLinks.length > 0 && <section className="news-feature__section news-guide-sources" aria-label={locale === "mn" ? "Холбогдох холбоосууд" : "Related links"}>
          <ul className="news-feature__links">{sourceLinks.map(({ href, label }) => (
            <li key={href}><Link href={contentHref(locale, href)} prefetch={false}>{label[locale]}</Link></li>
          ))}</ul>
        </section>}
        {video && <section className="news-feature__film" aria-labelledby="news-film-heading"><h2 id="news-film-heading">{text.film}</h2><video src={video} controls playsInline preload="none" poster={image ?? fallbackSrc(article.film?.poster.key ?? coverPhoto.key)} aria-label={article.title[locale]} /></section>}
        <Link className="news-feature__back" href={pageHref(locale, "news")} prefetch={false}>← {text.back}</Link>
      </div>
    </div>
    {related.length > 0 && <section className="news-related" aria-labelledby="other-news-heading"><div className="news-related__inner"><h2 id="other-news-heading">{guide ? (locale === "mn" ? "Бусад зөвлөгөө" : "More car guides") : text.other}</h2><NewsList articles={related} locale={locale} /></div></section>}
  </article>;
}
