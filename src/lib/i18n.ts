export const locales = ["en", "mn"] as const;
export type Locale = (typeof locales)[number];
export type Localized<T = string> = Record<Locale, T>;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localePath(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}

export function switchLocalePath(pathname: string, to: Locale): string {
  const [first, ...rest] = pathname.split("/").filter(Boolean);
  if (!first || !isLocale(first)) return localePath(to);
  return localePath(to, rest.join("/"));
}

export const localeNames: Localized<{ short: string; full: string }> = {
  mn: { short: "MN", full: "Монгол" },
  en: { short: "EN", full: "English" },
};
