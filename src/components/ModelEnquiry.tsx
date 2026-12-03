"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Phone } from "@/content/types";
import { submitFeedback, validateFeedback } from "@/lib/feedback";
import { localePath, type Locale } from "@/lib/i18n";
import styles from "./bestune-t77.module.css";

const copy = {
  mn: {
    title: (name: string) => `${name}-ийн талаар лавлах`,
    intro: "Үнэ, бэлэн байдал, тоноглол эсвэл туршилтын жолоодлогын талаар хүсэлт үлдээгээрэй.",
    sales: (brand: string) => `${brand} борлуулалт`,
    topics: "Юу лавлах вэ?",
    name: "Нэр",
    phone: "Утасны дугаар",
    message: "Нэмэлт мэдээлэл (заавал биш)",
    consent: "Энэ хүсэлтийг шийдвэрлэх зорилгоор миний өгсөн мэдээллийг ашиглахыг зөвшөөрч байна.",
    privacy: "Нууцлалын бодлого",
    submit: "Хүсэлт илгээх",
    pending: "Илгээж байна…",
    done: "Таны хүсэлтийг хүлээн авлаа. Борлуулалтын зөвлөх тантай холбогдоно.",
    choose: "Дор хаяж нэг төрлийн хүсэлт сонгоно уу.",
    invalid: "Нэр болон Монголын 8 оронтой утасны дугаараа шалгана уу.",
    failed: "Хүсэлтийг илгээж чадсангүй. Дахин оролдох эсвэл борлуулалтын дугаар руу залгаарай.",
  },
  en: {
    title: (name: string) => `Enquire about the ${name}`,
    intro: "Ask about pricing, stock, equipment or arranging a test drive.",
    sales: (brand: string) => `${brand} sales`,
    topics: "How can we help?",
    name: "Name",
    phone: "Phone number",
    message: "Additional details (optional)",
    consent: "I agree to Sain Motors using these details to respond to this enquiry.",
    privacy: "Privacy policy",
    submit: "Send enquiry",
    pending: "Sending…",
    done: "We’ve received your enquiry. A sales advisor will contact you.",
    choose: "Select at least one type of enquiry.",
    invalid: "Check your name and eight-digit Mongolian phone number.",
    failed: "We couldn’t send your enquiry. Please try again or call the sales team.",
  },
};

const topics = [
  { id: "quote", mn: "Үнийн санал", en: "Get a quote" },
  { id: "test-drive", mn: "Туршилтын жолоодлого", en: "Test drive" },
  { id: "information", mn: "Нэмэлт мэдээлэл", en: "More information" },
] as const;

type TopicId = (typeof topics)[number]["id"];

export function ModelEnquiry({ id, modelName, locale, phone, showroom, brandName, requestName, topicIds, compact }: {
  id: string; modelName: string; locale: Locale; phone: Phone; showroom?: string;
  brandName: string; requestName?: string; topicIds?: readonly TopicId[]; compact?: boolean;
}) {
  const labels = copy[locale];
  const form = useRef<HTMLFormElement>(null);
  const automaticTopic = useRef<HTMLInputElement>(null);
  const inFlight = useRef(false);
  const [state, setState] = useState<"idle" | "pending" | "success">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const enquiryForm = form.current;
    if (!enquiryForm) return;
    function selectLinkedTopic() {
      const topic = topics.find(topic => window.location.hash === `#${id}-${topic.id}`);
      if (topic && topicIds && !topicIds.includes(topic.id)) return;
      if (!topic || inFlight.current) return;
      const input = enquiryForm?.querySelector<HTMLInputElement>(`input[name="topic"][value="${topic.id}"]`);
      if (!input) return;
      const previous = automaticTopic.current;
      if (previous && previous !== input) previous.checked = false;
      automaticTopic.current = !input.checked || previous === input ? input : null;
      input.checked = true;
    }
    function reselectTopic(event: MouseEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (event.target instanceof Element && event.target.closest("a")?.getAttribute("href") === window.location.hash) selectLinkedTopic();
    }
    function trackManualChange(event: Event) {
      if (event.target === automaticTopic.current) automaticTopic.current = null;
    }
    selectLinkedTopic();
    enquiryForm.addEventListener("change", trackManualChange);
    window.addEventListener("hashchange", selectLinkedTopic);
    window.addEventListener("click", reselectTopic);
    return () => {
      window.removeEventListener("hashchange", selectLinkedTopic);
      window.removeEventListener("click", reselectTopic);
      enquiryForm.removeEventListener("change", trackManualChange);
    };
  }, [id, topicIds]);

  const availableTopics = topicIds ? topics.filter(topic => topicIds.includes(topic.id)) : topics;

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || state === "success") return;
    const data = new FormData(event.currentTarget);
    const values = (key: string) => String(data.get(key) ?? "").trim();
    const selected = availableTopics.filter(topic => data.getAll("topic").includes(topic.id));
    if (!selected.length) {
      setError(labels.choose);
      event.currentTarget.querySelector<HTMLInputElement>('input[name="topic"]')?.focus();
      return;
    }
    const result = validateFeedback({
      name: values("name"),
      phone: values("phone"),
      audience: "client",
      showroom,
      consent: data.get("consent") === "yes",
      locale,
      website: values("website"),
      message: [
        requestName ?? `${brandName} ${modelName}`,
        selected.map(topic => topic.en).join(", "),
        values("message"),
      ].filter(Boolean).join("\n"),
    });
    if (!result.ok) {
      setError(labels.invalid);
      return;
    }
    inFlight.current = true;
    setError("");
    setState("pending");
    try {
      await submitFeedback(result.data);
      setState("success");
    } catch {
      setState("idle");
      setError(labels.failed);
    } finally {
      inFlight.current = false;
    }
  }

  return <section id={id} className={`${styles.enquiry}${compact ? ` ${styles.compactEnquiry}` : ""}`} aria-labelledby={id + "-heading"}>
    {compact && availableTopics.map(topic => (
      <span key={topic.id} id={`${id}-${topic.id}`} className={styles.topicAnchor} aria-hidden="true" />
    ))}
    <div className={`container ${styles.enquiryLayout}`}>
      <div>
        <h2 id={id + "-heading"}>{labels.title(modelName)}</h2>
        <p className={styles.enquiryIntro}>{labels.intro}</p>
        <div className={styles.salesContact}>
          <p>{labels.sales(brandName)}</p><a href={phone.href}>{phone.display}</a>
        </div>
      </div>
      <form ref={form} className={styles.form} method="post" onSubmit={send} aria-busy={state === "pending"}>
        {state === "success" ? <p role="status">{labels.done}</p> : <>
          <fieldset disabled={state === "pending"}>
            <legend>{labels.topics}</legend>
            <div className={styles.formTopics}>
              {availableTopics.map(topic => <label key={topic.id} id={compact ? undefined : `${id}-${topic.id}`} tabIndex={compact ? undefined : -1}>
                <input type="checkbox" name="topic" value={topic.id} />{topic[locale]}
              </label>)}
            </div>
            <div className={styles.formFields}>
              <label>{labels.name}<input name="name" autoComplete="name" required minLength={2} maxLength={80} /></label>
              <label>{labels.phone}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={24} /></label>
              <label>{labels.message}<textarea name="message" maxLength={1200} rows={2} /></label>
              <label className="sr-only" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <label className={styles.consent}><input name="consent" type="checkbox" value="yes" required />{labels.consent}</label>
            <a className={styles.formPrivacy} href={localePath(locale, "privacy")}>{labels.privacy}</a>
          </fieldset>
          {error && <p role="alert" className={styles.formError}>{error}</p>}
          <button className={`button button--primary ${styles.formSubmit}`} type="submit" disabled={state === "pending"}>
            {state === "pending" ? labels.pending : labels.submit}
          </button>
        </>}
      </form>
    </div>
  </section>;
}
