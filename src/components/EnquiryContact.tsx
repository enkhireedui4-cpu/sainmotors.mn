"use client";

import { useLayoutEffect, type ReactNode } from "react";
import { experienceCopy } from "@/content/experience";
import type { Phone } from "@/content/types";
import { readEnquirySelection } from "@/lib/enquiries";
import type { Locale } from "@/lib/i18n";
import { useQuery } from "@/lib/use-query";
import { FeedbackForm } from "./FeedbackForm";
import { Icon } from "./Icon";

type Route = { phone: Phone; location?: { id: string; name: Record<Locale, string>; map: { url: string } } };
export type EnquiryOption = { slug: string; name: string; sales: Route; service: Route };

const labelKeys = {
  sales: "sales", "test-drive": "testDrive", finance: "finance", service: "service",
  parts: "parts", partnership: "partnership", careers: "careers", media: "media",
} as const;

export function EnquiryContact({ locale, options, general, showrooms, children }: {
  locale: Locale;
  options: readonly EnquiryOption[];
  general: { phone: Phone; email: string };
  showrooms: { id: string; label: string }[];
  children: ReactNode;
}) {
  const search = useQuery();
  const params = new URLSearchParams(search ?? "");
  const hasRoute = params.has("intent") || params.has("brand");
  const { intent, brand } = readEnquirySelection(search ?? "", options.map(option => option.slug));
  const copy = experienceCopy.value[locale];
  const corporate = intent === "partnership" || intent === "careers" || intent === "media";
  const selected = corporate ? undefined : options.find(option => option.slug === brand);
  const route = selected?.[intent === "service" || intent === "parts" ? "service" : "sales"];
  const phone = route?.phone ?? general.phone;
  const location = route?.location;
  const label = copy[labelKeys[intent]];
  const context = hasRoute ? {
    label: selected ? `${selected.name} · ${label}` : label,
    showroom: showrooms.find(showroom => showroom.id === location?.id)?.id,
  } : undefined;

  useLayoutEffect(() => {
    if (hasRoute && window.location.hash === "#enquiry-heading") {
      const heading = document.getElementById("enquiry-heading");
      heading?.focus({ preventScroll: true });
      heading?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [hasRoute, search]);

  return <>
    {context && <section className="feedback-route" data-enquiry-contact aria-labelledby="enquiry-heading">
      <h2 id="enquiry-heading" tabIndex={-1}>{context.label}</h2>
      <div className="feedback-route__links">
        <a className="feedback-route__phone" href={phone.href}><Icon name="phone" size={16} />{locale === "en" ? "+976 " : ""}{phone.display}</a>
        {location && <a href={location.map.url}><Icon name="directions" size={16} />{location.name[locale]}</a>}
        <a href="#feedback-form"><Icon name="arrowRight" size={16} />{locale === "mn" ? "Хүсэлт бичих" : "Send a message"}</a>
        {corporate && <a href={"mailto:" + general.email + "?subject=" + encodeURIComponent("[Sain Motors] " + label)}>
          <Icon name="mail" size={16} />{copy.email}
        </a>}
      </div>
    </section>}
    {children}
    <FeedbackForm locale={locale} email={general.email} showrooms={showrooms} context={context} ready={search !== null} />
  </>;
}
