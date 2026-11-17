// Verifies that every messages/<locale>.json shares the key tree of en.json.
// Locales without translated legal pages (anything outside LEGAL_LOCALES — see
// `legalLocales` in i18n/config.ts) must omit the `apps` namespace entirely.
// Usage: node scripts/check-messages.mjs
import { readdirSync, readFileSync } from "node:fs";

const BASE = "en";
const LEGAL_LOCALES = ["en", "es", "pt"];

const locales = readdirSync("messages")
  .filter((file) => file.endsWith(".json"))
  .map((file) => file.replace(/\.json$/, ""))
  .sort((a, b) => (a === BASE ? -1 : b === BASE ? 1 : a.localeCompare(b)));

const flatten = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([key, value]) =>
    value !== null && typeof value === "object"
      ? flatten(value, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  );

const keySets = Object.fromEntries(
  locales.map((locale) => [
    locale,
    new Set(
      flatten(JSON.parse(readFileSync(`messages/${locale}.json`, "utf8"))),
    ),
  ]),
);

let ok = true;
for (const locale of locales.filter((l) => l !== BASE)) {
  const hasLegal = LEGAL_LOCALES.includes(locale);
  const expected = [...keySets[BASE]].filter(
    (k) => hasLegal || !k.startsWith("apps."),
  );
  const expectedSet = new Set(expected);
  const missing = expected.filter((k) => !keySets[locale].has(k));
  const extra = [...keySets[locale]].filter((k) => !expectedSet.has(k));
  for (const key of missing) {
    ok = false;
    console.error(`missing in ${locale}: ${key}`);
  }
  for (const key of extra) {
    ok = false;
    console.error(`extra in ${locale}: ${key}`);
  }
}

if (ok) {
  console.log(
    `OK: ${locales.join(", ")} match ${BASE} (${keySets[BASE].size} keys; apps.* only in ${LEGAL_LOCALES.join(", ")})`,
  );
} else {
  process.exit(1);
}
