"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { catalogCopy } from "@/content/brochure-copy";
import type { Locale } from "@/lib/i18n";
import { changeQuery } from "@/lib/use-query";
import { BrochureModelGrid, type BrochureGroup } from "./BrochureModelGrid";

const changeEvent = "sain:query-change";

function subscribe(callback: () => void) {
  const events = ["popstate", "hashchange", changeEvent];
  events.forEach(event => window.addEventListener(event, callback));
  return () => events.forEach(event => window.removeEventListener(event, callback));
}

function locationSnapshot() {
  return window.location.search + window.location.hash;
}

// Model names use Latin letters. Match the equivalent shapes typed on a Mongolian keyboard.
const latinLookalikes: Readonly<Record<string, string>> = {
  а: "a", в: "b", е: "e", к: "k", м: "m", н: "h", о: "o", р: "p", с: "c", т: "t", у: "y", х: "x",
};
const searchKey = (value: string) => value.normalize("NFKC").toLowerCase()
  .replace(/[авекмнорстух]/g, letter => latinLookalikes[letter])
  .replace(/[^\p{L}\p{N}]+/gu, "");

export function BrochureCatalog({ groups, locale }: { groups: BrochureGroup[]; locale: Locale }) {
  const copy = catalogCopy[locale];
  const location = useSyncExternalStore(subscribe, locationSnapshot, () => null);
  const [search, hash = ""] = (location ?? "").split("#", 2);
  const faqActive = hash === "faq";
  const params = new URLSearchParams(search);
  const urlBrand = params.get("brand") ?? hash.match(/^brand-([a-z0-9-]+)$/)?.[1] ?? "";
  const brandId = urlBrand === "baw" ? "212" : urlBrand;
  const selectedGroup = groups.find(group => group.id === brandId);
  const query = params.get("q") ?? "";
  const modelKey = searchKey(query);
  const brandGroups = selectedGroup ? [selectedGroup] : groups;
  const results = modelKey ? brandGroups.map(group => ({
    ...group,
    models: group.models.filter(model => searchKey(`${group.name} ${model.name} ${model.title ?? ""} ${model.trim ?? ""}`).includes(modelKey)),
  })).filter(group => group.models.length) : brandGroups;
  const modelCount = results.reduce((count, group) => count + group.models.length, 0);

  function updateLocation(next: URL) {
    window.history.pushState(null, "", next);
    window.dispatchEvent(new Event(changeEvent));
  }

  function selectBrand(id: string) {
    if (id === (selectedGroup?.id ?? "")) return;
    const next = new URL(window.location.href);
    if (id) next.searchParams.set("brand", id);
    else next.searchParams.delete("brand");
    if (next.hash.startsWith("#brand-")) next.hash = "";
    updateLocation(next);
  }

  function resetFilters() {
    const next = new URL(window.location.href);
    next.searchParams.delete("q");
    next.searchParams.delete("brand");
    if (next.hash.startsWith("#brand-")) next.hash = "";
    updateLocation(next);
    document.getElementById("brochure-search")?.focus();
  }

  function selectSection(event: MouseEvent<HTMLAnchorElement>, section: "catalog" | "faq") {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if ((section === "faq") === faqActive) return;
    const next = new URL(window.location.href);
    if (hash.startsWith("brand-") && selectedGroup) next.searchParams.set("brand", selectedGroup.id);
    next.hash = section === "faq" ? "faq" : "";
    updateLocation(next);
  }

  return (
    <div className="brochure-directory">
      <nav className="brochure-section-menu" aria-label={copy.sections}>
        <div className="container">
          <a href="#catalog" aria-current={!faqActive ? "location" : undefined} onClick={event => selectSection(event, "catalog")}>{copy.models}</a>
          <a href="#faq" aria-current={faqActive ? "location" : undefined} onClick={event => selectSection(event, "faq")}>{copy.faqTitle}</a>
        </div>
      </nav>
      <section id="catalog" hidden={faqActive} aria-labelledby="brochure-models-heading">
        <div className="brochure-toolbar">
          <div className="container brochure-search" role="search" aria-label={copy.search}>
            <label htmlFor="brochure-search">{copy.search}</label>
            <input type="search" id="brochure-search" name="q" value={query} placeholder={copy.searchExample}
              maxLength={80} disabled={location === null} onChange={event => changeQuery({ q: event.target.value }, true)} />
          </div>
          <fieldset className="container brochure-filters" disabled={location === null}>
            <legend className="sr-only">{copy.filters}</legend>
            <div className="brochure-filters__options">
              <button type="button" aria-pressed={!selectedGroup} onClick={() => selectBrand("")}>{copy.all}</button>
              {groups.map(group => (
                <button key={group.id} type="button" aria-pressed={selectedGroup?.id === group.id} onClick={() => selectBrand(group.id)}>
                  {group.name}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="container brochure-catalog">
          <div className="brochure-catalog__heading">
            <h2 id="brochure-models-heading">{copy.models}</h2>
            <p className="brochure-count" role="status">{copy.count(modelCount)}</p>
          </div>
          {results.length === 0 && <div className="brochure-empty">
            <h3>{copy.noResults}</h3>
            <p>{copy.noResultsHelp}</p>
            <button className="button button--outline" type="button" onClick={resetFilters}>{copy.resetSearch}</button>
          </div>}
          {results.map(group => (
            <section className="brochure-group" key={group.id} aria-labelledby={`catalog-${group.id}`}>
              <h3 id={`catalog-${group.id}`} translate="no">{group.name}</h3>
              <BrochureModelGrid group={group} locale={locale} />
            </section>
          ))}
        </div>
      </section>
      <section className="container brochure-faq" id="faq" hidden={location !== null && !faqActive} aria-labelledby="brochure-faq-title">
        <h2 id="brochure-faq-title">{copy.faqTitle}</h2>
        {copy.faq.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
