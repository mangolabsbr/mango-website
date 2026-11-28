import {
  ArrowLeftRight,
  Banknote,
  Bell,
  Bookmark,
  BookOpen,
  Braces,
  Calculator,
  Car,
  Coins,
  Copy,
  Divide,
  Eye,
  Gauge,
  Grid3x3,
  InfinityIcon,
  KeyRound,
  Landmark,
  Languages,
  Layers,
  LayoutGrid,
  type LucideIcon,
  Palette,
  PencilLine,
  QrCode,
  Receipt,
  RefreshCw,
  Route,
  ScanLine,
  Sigma,
  Spade,
  Sparkles,
  Trophy,
  Users,
  WifiOff,
  Zap,
} from "lucide-react";

/** Ordered by prominence — the home page showcases the first few. */
export const showcasedAppSlugs = [
  "xchanger",
  "sunrouter",
  "sudoku",
  "menoodo",
  "splitte",
  "mathdoku",
  "words-infinity",
  "word-search-infinity",
  "blackjack",
  "sudoku-colors",
  "xchanger-api",
  "proportion",
] as const;

export type ShowcasedAppSlug = (typeof showcasedAppSlugs)[number];

export type Platform = "ios" | "android" | "web";

export type ShowcasedApp = {
  slug: ShowcasedAppSlug;
  kind: "mobile" | "web";
  icon: string;
  screenshot?: string;
  featureIcons: LucideIcon[];
  appStoreUrl?: string;
  playStoreUrl?: string;
  websiteUrl?: string;
  hasLegalPages: boolean;
};

/** Platform badges an app is listed under, derived from where it ships. */
export const appPlatforms = (app: ShowcasedApp): Platform[] =>
  [
    app.appStoreUrl && "ios",
    app.playStoreUrl && "android",
    app.websiteUrl && "web",
  ].filter(Boolean) as Platform[];

export const showcasedApps: Record<ShowcasedAppSlug, ShowcasedApp> = {
  xchanger: {
    slug: "xchanger",
    kind: "mobile",
    icon: "/apps/xchanger/icon.png",
    screenshot: "/apps/xchanger/xchanger.png",
    featureIcons: [Coins, RefreshCw, Bell, Sparkles],
    appStoreUrl: "https://apps.apple.com/app/id6757408534",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mangolabs.xchanger",
    hasLegalPages: true,
  },
  sunrouter: {
    slug: "sunrouter",
    kind: "mobile",
    icon: "/apps/sunrouter/icon.png",
    screenshot: "/apps/sunrouter/sunrouter-screenshot.png",
    featureIcons: [Route, Car, Gauge, Bookmark],
    appStoreUrl: "https://apps.apple.com/app/id6758227443",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mangolabs.sunrouter",
    hasLegalPages: true,
  },
  splitte: {
    slug: "splitte",
    kind: "mobile",
    icon: "/apps/splitte/icon.png",
    screenshot: "/apps/splitte/splitte-screenshot.png",
    featureIcons: [Receipt, ScanLine, Sigma, Users],
    appStoreUrl: "https://apps.apple.com/app/id6760258397",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mangolabs.splitte",
    hasLegalPages: true,
  },
  menoodo: {
    slug: "menoodo",
    kind: "web",
    icon: "/apps/menoodo/icon.png",
    featureIcons: [Sparkles, Languages, QrCode, Palette],
    websiteUrl: "https://www.menoodo.com/",
    hasLegalPages: false,
  },
  sudoku: {
    slug: "sudoku",
    kind: "mobile",
    icon: "/apps/sudoku/icon.png",
    featureIcons: [Grid3x3, Layers, PencilLine, WifiOff],
    appStoreUrl: "https://apps.apple.com/app/id6815376814",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mangolabs.sudoku",
    hasLegalPages: true,
    screenshot: "/apps/sudoku/sudoku-screenshot.png",
  },
  mathdoku: {
    slug: "mathdoku",
    kind: "mobile",
    icon: "/apps/mathdoku/icon.png",
    screenshot: "/apps/mathdoku/mathdoku-screenshot.png",
    featureIcons: [LayoutGrid, Calculator, PencilLine, WifiOff],
    appStoreUrl: "https://apps.apple.com/app/id6818647148",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mangolabs.mathdoku",
    hasLegalPages: true,
  },
  "words-infinity": {
    slug: "words-infinity",
    kind: "mobile",
    icon: "/apps/words-infinity/icon.png",
    screenshot: "/apps/words-infinity/app-screenshot.png",
    featureIcons: [InfinityIcon, Trophy, Languages, WifiOff],
    appStoreUrl: "https://apps.apple.com/app/id6819404698",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mangolabs.wordsinfinity",
    hasLegalPages: true,
  },
  "word-search-infinity": {
    slug: "word-search-infinity",
    kind: "mobile",
    icon: "/apps/word-search-infinity/icon.png",
    featureIcons: [InfinityIcon, Layers, BookOpen, WifiOff],
    appStoreUrl: "https://apps.apple.com/app/id6821736206",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mangolabs.wordsearchinfinity",
    hasLegalPages: true,
  },
  blackjack: {
    slug: "blackjack",
    kind: "mobile",
    icon: "/apps/blackjack/icon.png",
    screenshot: "/apps/blackjack/blackjack-screenshot.jpeg",
    featureIcons: [Spade, Landmark, Coins, WifiOff],
    appStoreUrl:
      "https://apps.apple.com/us/app/blackjack-world-offline-21/id6832391949",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mangolabs.blackjack",
    hasLegalPages: true,
  },
  "sudoku-colors": {
    slug: "sudoku-colors",
    kind: "mobile",
    icon: "/apps/sudoku-colors/icon.png",
    screenshot: "/apps/sudoku-colors/sudoku-colors-screenshot.png",
    featureIcons: [Palette, Layers, PencilLine, Eye],
    appStoreUrl: "https://apps.apple.com/app/id6815864434",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mangolabs.sudokucolors",
    hasLegalPages: true,
  },
  proportion: {
    slug: "proportion",
    kind: "mobile",
    icon: "/apps/proportion/icon.png",
    featureIcons: [Divide, ArrowLeftRight, Copy, Languages],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mangolabs.proportion",
    hasLegalPages: true,
  },
  "xchanger-api": {
    slug: "xchanger-api",
    kind: "web",
    icon: "/apps/xchanger-api/icon.png",
    featureIcons: [Zap, Banknote, Braces, KeyRound],
    websiteUrl: "https://www.xchangerapi.com/",
    hasLegalPages: false,
  },
};

export const showcasedAppList = showcasedAppSlugs.map(
  (slug) => showcasedApps[slug],
);

/** The home page showcase grid is laid out for exactly four cards. */
export const homeShowcaseAppList = showcasedAppList.slice(0, 4);
