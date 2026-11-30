"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { catalogCopy } from "@/content/brochure-copy";
import type { Locale } from "@/lib/i18n";

export function BrochureModelAction({ locale, href, model, className, label, children, statusClassName, current }: {
  locale: Locale;
  href?: string;
  model?: string;
  className: string;
  label?: string;
  children?: ReactNode;
  statusClassName?: string;
  current?: "page";
}) {
  const [showComing, setShowComing] = useState(false);
  const copy = catalogCopy[locale];
  const text = label ?? copy.viewModel;
  const accessibleName = model ? text + " · " + model : undefined;

  if (href) {
    return <Link className={className} href={href} prefetch={false} aria-label={accessibleName} aria-current={current}>{text}{children}</Link>;
  }

  return (
    <>
      <button type="button" className={className} onClick={() => setShowComing(true)} aria-label={accessibleName}>
        {text}{children}
      </button>
      <span className={showComing ? statusClassName ?? "brochure-model-status" : "sr-only"} role="status">
        {showComing ? copy.modelComing : ""}
      </span>
    </>
  );
}
