import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { type Locale, legalLocale, legalLocales } from "@/i18n/config";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export const SITE_URL = "https://mangolabs.com.br";

/** `og:locale` values expect the `language_TERRITORY` format. */
const OG_LOCALES: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  pt: "pt_BR",
  de: "de_DE",
  fr: "fr_FR",
  it: "it_IT",
  ja: "ja_JP",
  ko: "ko_KR",
  "zh-Hans": "zh_CN",
  "zh-Hant": "zh_TW",
  id: "id_ID",
  tr: "tr_TR",
  hi: "hi_IN",
};

export const ogLocale = (locale: Locale) => OG_LOCALES[locale];

/** Absolute URL for an internal href in the given locale. */
export const absoluteUrl = (locale: Locale, href: string) =>
  SITE_URL + getPathname({ locale, href: href as "/" });

/**
 * Builds `canonical` + `hreflang` alternates for a page. Paths are relative;
 * Next resolves them against `metadataBase` (set in the root layout). The
 * `as-needed` prefix strategy means the default locale has no prefix, which
 * `getPathname` handles for us.
 *
 * `available` narrows the hreflang set for pages that only exist in some
 * locales (legal pages); `locale` should then be one of them.
 */
export function alternates(
  locale: Locale,
  href: string,
  available: readonly Locale[] = routing.locales,
): Metadata["alternates"] {
  const path = (l: Locale) => getPathname({ locale: l, href: href as "/" });

  return {
    canonical: path(locale),
    languages: {
      ...Object.fromEntries(available.map((l) => [l, path(l)])),
      "x-default": path(routing.defaultLocale),
    },
    // RSS autodiscovery, pointing at the locale's own feed.
    types: {
      "application/rss+xml": getPathname({
        locale,
        href: "/feed.xml" as "/",
      }),
    },
  };
}

type LegalKind = "privacy" | "terms";

/** App names that title-casing the slug gets wrong. */
const LEGAL_APP_NAMES: Record<string, string> = {
  "gta-vi-locations": "GTA VI Locations",
};

/** Title + alternates for an app's privacy/terms page. */
export async function legalMetadata(
  locale: Locale,
  slug: string,
  kind: LegalKind,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "appDetail" });
  const appName =
    LEGAL_APP_NAMES[slug] ??
    slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  const label = kind === "privacy" ? t("privacyPolicy") : t("termsOfUse");

  return {
    title: `${appName} — ${label}`,
    // Legal copy is only translated for `legalLocales`; elsewhere the page
    // shows the English text, so it canonicalizes to the English URL.
    alternates: alternates(
      legalLocale(locale),
      `/apps/${slug}/${kind}`,
      legalLocales,
    ),
  };
}
