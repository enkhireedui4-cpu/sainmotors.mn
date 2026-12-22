import type { OriginalGuide, OriginalGuideBlock, OriginalTextRun, Photo } from "@/content/types";
import { offRoadReference } from "@/content/guide-212-reference";
import { GuideComparison } from "./GuideComparison";
import { Picture } from "./Picture";

function isHeading(block: OriginalGuideBlock) {
  return block.kind === "heading" || (
    block.kind === "paragraph" && block.text.length <= 105
    && !block.text.includes("\n") && block.runs?.length === 1 && block.runs[0].strong
  );
}

const both = (value: string) => ({ mn: value, en: value });

function originalLink(href: string) {
  return /^https?:\/\//i.test(href) ? href : undefined;
}

function inline(text: string, runs?: OriginalTextRun[] | null) {
  if (!runs) return text;
  return runs.map((run, index) => {
    const href = run.href ? originalLink(run.href) : undefined;
    const emphasis = run.emphasis ? <em>{run.text}</em> : run.text;
    const content = run.strong ? <strong>{emphasis}</strong> : emphasis;
    return href ? <a href={href} key={index}>{content}</a> : <span key={index}>{content}</span>;
  });
}

export function OriginalCaption({ caption, href }: { caption: string; href?: string }) {
  const link = href ? originalLink(href) : undefined;
  return link ? <a href={link}>{caption}</a> : caption;
}

export function GuideOriginal({ original, sourceUrl }: { original: OriginalGuide; sourceUrl?: string }) {
  const levels = original.blocks.flatMap(block => block.kind === "heading" && block.level ? [block.level] : []);
  const topLevel = Math.min(...levels);
  return <div className="news-guide-original" lang={original.language}>
    {original.blocks.map((block, index) => {
      if (index === 0 && block.kind === "photo") return null;
      if ("text" in block && isHeading(block)) {
        const Heading = block.kind === "heading" && (block.level ?? topLevel) > topLevel ? "h3" : "h2";
        return <Heading id={`guide-source-${index + 1}`} key={index}>
          {inline(block.text, "runs" in block ? block.runs : undefined)}
        </Heading>;
      }
      if (block.kind === "paragraph") return <p key={index}>{inline(block.text, block.runs)}</p>;
      if (block.kind === "quote") return <blockquote key={index}>{inline(block.text, block.runs)}</blockquote>;
      if (block.kind === "list") {
        const List = block.ordered ? "ol" : "ul";
        return <List key={index}>{block.items.map((item, i) => <li key={i}>{inline(item, block.itemRuns?.[i])}</li>)}</List>;
      }
      if (block.kind === "photo") {
        const photo: Photo = { key: block.key, alt: { mn: block.alt, en: block.alt }, status: "sourced", source: sourceUrl };
        return <figure className="news-feature__photo" key={index}>
          <Picture photo={photo} locale={original.language} sizes="(min-width: 68rem) 880px, 85vw" />
          {block.caption && <figcaption><OriginalCaption caption={block.caption} href={block.captionHref} /></figcaption>}
        </figure>;
      }
      if (block.kind === "comparison" && block.items) return <div className="news-guide-original__comparison" key={index}>
        <GuideComparison locale={original.language} items={block.items.map(item => ({
          title: both(item.title), href: item.href,
          facts: item.facts.map(fact => ({ label: both(fact.label), value: both(fact.value) })),
        }))} />
      </div>;
      if (block.kind === "comparison") return <div className="news-guide-original__comparison" key={index}>
        <h3>Эх нийтлэл дэх гурван загварын үзүүлэлт</h3>
        <p>Үзүүлэлт нь эх нийтлэлд харьцуулсан хувилбаруудад хамаарна.</p>
        <GuideComparison items={offRoadReference} locale={original.language} />
      </div>;
      if (block.kind === "link") return <p key={index}><a href={originalLink(block.href)}>{block.text}</a></p>;
      return null;
    })}
  </div>;
}
