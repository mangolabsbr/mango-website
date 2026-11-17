import { getTranslations, setRequestLocale } from "next-intl/server";
import { appsArticleRichTags } from "@/app/[locale]/apps/article-rich-tags";
import { type Locale, legalLocale } from "@/i18n/config";
import { legalMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return legalMetadata(locale as Locale, "word-search-infinity", "privacy");
}

export default async function WordSearchInfinityPrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({
    locale: legalLocale(locale),
    namespace: "apps.wordSearchInfinity.privacy",
  });

  return (
    <main className="page-layout pt-20 pb-20">
      <article className="max-w-4xl mx-auto" lang={legalLocale(locale)}>
        <div className="prose prose-lg max-w-none text-black space-y-6">
          {t.rich("content", appsArticleRichTags)}
        </div>
      </article>
    </main>
  );
}
