import type { MetadataRoute } from "next";
import { type Locale, legalLocales } from "@/i18n/config";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { showcasedAppSlugs } from "@/lib/apps";
import { getArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/seo";

const legalAppSlugs = [
  "blackjack",
  "gta-vi-locations",
  "mathdoku",
  "proportion",
  "splitte",
  "sudoku",
  "sudoku-colors",
  "sunrouter",
  "word-search-infinity",
  "words-infinity",
  "xchanger",
];

type Entry = {
  href: string;
  lastModified?: string;
  /** Locales the page is translated into — defaults to all of them. */
  locales?: readonly Locale[];
};

const entries: Entry[] = [
  { href: "/" },
  { href: "/apps" },
  { href: "/articles" },
  { href: "/contact" },
  ...getArticles(routing.defaultLocale).map(({ slug, date }) => ({
    href: `/articles/${slug}`,
    lastModified: date,
  })),
  ...showcasedAppSlugs.map((slug) => ({ href: `/apps/${slug}` })),
  ...legalAppSlugs.flatMap((slug) => [
    { href: `/apps/${slug}/privacy`, locales: legalLocales },
    { href: `/apps/${slug}/terms`, locales: legalLocales },
  ]),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return entries.map(({ href, lastModified, locales = routing.locales }) => ({
    url:
      SITE_URL +
      getPathname({ locale: routing.defaultLocale, href: href as "/" }),
    ...(lastModified && { lastModified }),
    alternates: {
      languages: Object.fromEntries(
        locales.map((locale) => [
          locale,
          SITE_URL + getPathname({ locale, href: href as "/" }),
        ]),
      ),
    },
  }));
}
