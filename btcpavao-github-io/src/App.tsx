import { ReadingProgress } from "@/components/reading-progress"
import { EssaySectionHeading } from "@/components/essay-section-heading"
import { articleLinkProps, cleanArticleUrl } from "@/article-links"
import { ArticleContents } from "@/components/article-contents"
import { ZoomableImage } from "@/components/zoomable-image"
import { EssayBrowser } from "@/components/essay-browser"
import publishedArticlePaths from "@/published-articles/paths.json"
import {
  DebianImagesNotice,
  DEBIAN_IMAGES_PATH,
} from "@/components/debian-images-notice"
import {
  Fragment,
  lazy,
  Suspense,
  type ReactNode,
  useEffect,
  useState,
} from "react"
import { ArrowUp } from "lucide-react"

import {
  bip39Visuals,
  parseBip39Article,
  renderBip39Inline,
  type Bip39ArticleBlock,
} from "@/bip39-article"
import { ContextualNextSteps } from "@/components/contextual-next-steps"
import { CustodyFragilityCheck } from "@/components/custody-fragility-check"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { TechnicalArticleInfo } from "@/components/technical-article-info"
import { Button } from "@/components/ui/button"
import { contentRegistry, type ContentRegistryEntry } from "@/content-registry"
import { EssayKeyTakeaways, EssayVisualBreak } from "@/essay-enhancements"
import {
  ValueForValueInlineNote,
  ValueForValueReaderBar,
} from "@/components/value-for-value"
import {
  longRoadVisuals,
  parseLongRoadArticle,
  renderLongRoadInline,
  type LongRoadArticleBlock,
} from "@/long-road-article"
import {
  multisigVisuals,
  parseMultisigArticle,
  renderMultisigInline,
  type MultisigArticleBlock,
} from "@/multisig-article"
import multisigArticleSource from "@/multisig-is-not-a-dollar-amount.md?raw"
import {
  BIP39_WRONG_THING_ARTICLE_PATH,
  BITCOIN_CORE_WALLET_GUIDE_PATH,
  DEBIAN_IMAGE_VERIFICATION_PATH,
  EN_BITCOIN_CORE_CURRICULUM_PATH,
  EN_BITCOIN_CORE_ENTROPY_ARTICLE_PATH,
  EN_BITCOIN_CORE_SERIES_PATH,
  LONG_ROAD_BITCOIN_CORE_ARTICLE_PATH,
  MEDIA_PATH,
  MULTISIG_NOT_DOLLAR_AMOUNT_ARTICLE_PATH,
  normalizePath,
  RED_TEAM_PATH,
  START_HERE_PATH,
  WORK_WITH_ME_PATH,
} from "@/routes"
import { SITE_URL } from "@/site-config"
import { SOCIAL_CARD_IMAGES } from "@/social-card-images"

const Homepage = lazy(() =>
  import("@/homepage").then((module) => ({ default: module.Homepage }))
)
const WorkWithMePage = lazy(() =>
  import("@/work-with-me").then((module) => ({ default: module.WorkWithMePage }))
)
const MediaPage = lazy(() =>
  import("@/media").then((module) => ({ default: module.MediaPage }))
)
const NotFoundPage = lazy(() =>
  import("@/not-found").then((module) => ({ default: module.NotFoundPage }))
)
const BitcoinCoreStartPage = lazy(() =>
  import("@/bitcoin-core-start").then((module) => ({
    default: module.BitcoinCoreStartPage,
  }))
)
const BitcoinCoreWalletGuidePage = lazy(() =>
  import("@/bitcoin-core-wallet-guide").then((module) => ({
    default: module.BitcoinCoreWalletGuidePage,
  }))
)
const BitcoinCoreCurriculumEnPage = lazy(() =>
  import("@/bitcoin-core-curriculum-en").then((module) => ({
    default: module.BitcoinCoreCurriculumEnPage,
  }))
)
const BITCOIN_CORE_SERIES_TITLE = "Bitcoin Core"
const BITCOIN_CORE_ARTICLE_DATE = "2026-08-05"
const BITCOIN_CORE_ARTICLE_HERO_IMAGE = "/bitcoin-core-entropija-cover-v2.webp"
const BITCOIN_CORE_ARTICLE_HERO_IMAGE_SMALL =
  "/bitcoin-core-entropija-cover-v2-840.webp"
const EN_BITCOIN_CORE_SERIES_URL = `${SITE_URL}${EN_BITCOIN_CORE_SERIES_PATH}`
const EN_BITCOIN_CORE_SERIES_DESCRIPTION =
  contentRegistry.find((entry) => entry.id === "en-core-hub")!.description
const EN_BITCOIN_CORE_ARTICLE_URL = `${SITE_URL}${EN_BITCOIN_CORE_ENTROPY_ARTICLE_PATH}`
const EN_BITCOIN_CORE_ARTICLE_TITLE =
  "How Bitcoin Core Generates Entropy When You Create a New Wallet"
const EN_BITCOIN_CORE_ARTICLE_SUBTITLE =
  "Why It Matters and Why Bitcoin Core Is So Important"
const EN_BITCOIN_CORE_ARTICLE_DESCRIPTION =
  "How Bitcoin Core gathers and cryptographically mixes entropy, validates a private key, and builds a BIP32 wallet from it."
const EN_BITCOIN_CORE_ARTICLE_DISPLAY_DATE = "August 5, 2026"
const BIP39_WRONG_THING_ARTICLE_URL = `${SITE_URL}${BIP39_WRONG_THING_ARTICLE_PATH}`
const BIP39_WRONG_THING_ARTICLE_TITLE =
  "BIP39 Made the Wrong Thing Human-Readable"
const BIP39_WRONG_THING_ARTICLE_SUBTITLE =
  "Why I no longer think the wallet's root secret should be the thing humans are asked to preserve"
const BIP39_WRONG_THING_ARTICLE_DESCRIPTION =
  "Why a machine-readable Bitcoin Core wallet backup can preserve more recovery context than a mnemonic root secret, while keeping signing authority separate."
const BIP39_WRONG_THING_ARTICLE_DATE = "2026-08-21"
const BIP39_WRONG_THING_ARTICLE_DISPLAY_DATE = "August 21, 2026"
const BIP39_WRONG_THING_ARTICLE_OG_IMAGE = SOCIAL_CARD_IMAGES.bip39
const BIP39_WRONG_THING_ARTICLE_HERO_IMAGE = "/bip39-wrong-thing-cover.webp"
const BIP39_WRONG_THING_ARTICLE_HERO_IMAGE_SMALL =
  "/bip39-wrong-thing-cover-840.webp"
const LONG_ROAD_ARTICLE_URL = `${SITE_URL}${LONG_ROAD_BITCOIN_CORE_ARTICLE_PATH}`
const LONG_ROAD_ARTICLE_TITLE = "The Long Road Back to Bitcoin Core"
const LONG_ROAD_ARTICLE_SUBTITLE =
  "How a hardware-wallet controversy, an entropy rabbit hole, and a few simple restore tests ended my search for the \u201cperfect\u201d Bitcoin wallet"
const LONG_ROAD_ARTICLE_DATE = "2026-08-05"
const LONG_ROAD_ARTICLE_DISPLAY_DATE = "August 5, 2026"
const LONG_ROAD_ARTICLE_OG_IMAGE = SOCIAL_CARD_IMAGES.longRoad
const LONG_ROAD_ARTICLE_HERO_IMAGE = "/long-road-bitcoin-core-cover.webp"
const LONG_ROAD_ARTICLE_HERO_IMAGE_SMALL =
  "/long-road-bitcoin-core-cover-840.webp"
const MULTISIG_ARTICLE_URL = `${SITE_URL}${MULTISIG_NOT_DOLLAR_AMOUNT_ARTICLE_PATH}`
const MULTISIG_ARTICLE_TITLE = "Multisig Is Not a Dollar Amount"
const MULTISIG_ARTICLE_DESCRIPTION =
  "Multisig is not “singlesig, but for more money.” Multisig is a different authorization model."
const MULTISIG_ARTICLE_DATE = "2026-09-01"
const MULTISIG_ARTICLE_DISPLAY_DATE = "September 1, 2026"
const MULTISIG_ARTICLE_OG_IMAGE = SOCIAL_CARD_IMAGES.multisig
const MULTISIG_ARTICLE_HERO_IMAGE = "/multisig-not-dollar-amount-cover.webp"
const MULTISIG_ARTICLE_HERO_IMAGE_SMALL =
  "/multisig-not-dollar-amount-cover-840.webp"

type SeriesPost = {
  category: string
  title: string
  description: string
  href: string
  date: string
}

function formatRegistryDate(entry: ContentRegistryEntry) {
  const value = entry.updatedAt ?? entry.publishedAt

  if (!value) return "Living guide"

  const date = new Date(`${value}T00:00:00Z`)
  const formatted = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)

  if (entry.updatedAt) {
    return `Updated ${formatted}`
  }

  return formatted
}

const practicalRoleLabels: Record<string, string> = {
  "en-core-curriculum": "Main course · 12 milestones",
  "en-core-start": "15–30 min practice",
  "en-core-wallet-guide": "Desktop reference",
  "en-core-debian-images": "Verified OS images",
  "en-core-debian-image-verification": "Audit & verification",
  "en-core-red-team": "Hostile custody audit",
  "debian-images": "Verified OS images",
  "debian-image-verification": "Audit & verification",
}

function registryEntryToSeriesPost(entry: ContentRegistryEntry): SeriesPost {
  return {
    category:
      practicalRoleLabels[entry.id] ??
      (entry.section === "core-practical"
        ? "Practical guide"
        : "Research & essay"),
    title: entry.title.replace(/\s+\|\s+BTC Pavao$/, ""),
    description: entry.description,
    href: entry.path,
    date: formatRegistryDate(entry),
  }
}

function getBitcoinCorePosts(section: "core-practical" | "core-research") {
  return contentRegistry
    .filter(
      (entry) =>
        entry.status === "published" &&
        entry.locale === "en" &&
        entry.section === section
    )
    .sort((a, b) => a.order - b.order)
    .map(registryEntryToSeriesPost)
}

const liftHover =
  "transition-[background-color,color,border-color,box-shadow,transform] duration-300 active:translate-y-px active:scale-[0.96]"

function SectionHeader({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string
  title: string
  copy?: string
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-[11px] font-semibold tracking-[0.24em] text-muted-foreground uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.05em] text-foreground sm:text-4xl">
        {title}
      </h2>
      {copy ? (
        <p className="mt-4 text-base leading-8 text-muted-foreground">{copy}</p>
      ) : null}
    </div>
  )
}

function SkipLink({ label }: { label: string }) {
  return (
    <a className="skip-link" href="#main-content">
      {label}
    </a>
  )
}

function getCurrentPath() {
  if (typeof window === "undefined") {
    return "/"
  }

  return normalizePath(window.location.pathname)
}

function estimateReadingMinutes(parts: string[]) {
  const words = parts.join(" ").trim().split(/\s+/).filter(Boolean).length

  return Math.max(1, Math.ceil(words / 210))
}

function toSectionId(heading: string) {
  return heading
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

type BitcoinCoreArticleBlock =
  | { type: "heading"; text: string; id: string; numbered: boolean }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "visual"; number: number }

const bitcoinCoreVisuals = [
  {
    src: "/bitcoin-core-entropija-01.webp",
    smallSrc: "/bitcoin-core-entropija-01-840.webp",
    alt: "A coin, two dice, a PIN device, and a glowing 32-byte capsule illustrate increasing entropy.",
  },
  {
    src: "/bitcoin-core-entropija-02.webp",
    smallSrc: "/bitcoin-core-entropija-02-840.webp",
    alt: "A click on a laptop starts a flow from randomness sources through a cryptographic core to an HD wallet tree.",
  },
  {
    src: "/bitcoin-core-entropija-03.webp",
    smallSrc: "/bitcoin-core-entropija-03-840.webp",
    alt: "System sources send blue blocks of randomness into a central cryptographic chamber.",
  },
  {
    src: "/bitcoin-core-entropija-04.webp",
    smallSrc: "/bitcoin-core-entropija-04-840.webp",
    alt: "Two similar computer modules produce different outputs because of tiny timing and execution differences.",
  },
  {
    src: "/bitcoin-core-entropija-05.webp",
    smallSrc: "/bitcoin-core-entropija-05-840.webp",
    alt: "Computer components form a unique glowing fingerprint that enters a cryptographic chamber.",
  },
  {
    src: "/bitcoin-core-entropija-06.webp",
    smallSrc: "/bitcoin-core-entropija-06-840.webp",
    alt: "Blue and golden streams mix inside a chamber while part of the output returns as refreshed internal state.",
  },
  {
    src: "/bitcoin-core-entropija-07.webp",
    smallSrc: "/bitcoin-core-entropija-07-840.webp",
    alt: "A random value enters a vast golden field of valid private keys bordered by a very thin red edge.",
  },
  {
    src: "/bitcoin-core-entropija-08.webp",
    smallSrc: "/bitcoin-core-entropija-08-840.webp",
    alt: "A golden seed becomes two connected lines from which a branching BIP32 tree grows.",
  },
  {
    src: "/bitcoin-core-entropija-09.webp",
    smallSrc: "/bitcoin-core-entropija-09-840.webp",
    alt: "A single golden root branches deterministically into many prepared addresses.",
  },
  {
    src: "/bitcoin-core-entropija-10.webp",
    smallSrc: "/bitcoin-core-entropija-10-840.webp",
    alt: "A cryptographic core is protected by concentric layers of operating system, device, and physical security.",
  },
  {
    src: "/bitcoin-core-entropija-11.webp",
    smallSrc: "/bitcoin-core-entropija-11-840.webp",
    alt: "A robust Bitcoin Core module is embedded in the foundation of a system supporting broader Bitcoin infrastructure.",
  },
] as const

const enBitcoinCoreBoldStatements = new Set([
  "How do you create a private key that no one else can guess?",
  "Entropy is a measure of unpredictability.",
  "Bitcoin Core works directly with cryptographic material, without “words” as a user-facing layer.",
  "That is the heart of the whole story.",
  "Hardware randomness is an additional source, not the only foundation.",
  "Core accumulates and maintains its own high-quality RNG state rather than merely “taking a number and calling it done.”",
  "It uses SHA-512 for that.",
  "This is called rejection sampling.",
  "Together, these two parts form the foundation of the HD wallet.",
  "That is the keypool.",
  "A good RNG is necessary, but it is not sufficient for an entire cold storage system.",
  "Bitcoin Core is software that takes Bitcoin’s fundamental security problems seriously.",
  "It is one of the most important technical foundations of the entire Bitcoin system.",
  "Seed",
  "Wallet passphrase",
])

function isBitcoinCoreLead(text: string) {
  return (
    text.endsWith(":") ||
    ["A simple example", "Even simpler", "The simplest explanation:"].includes(
      text
    ) ||
    text === "Why?" ||
    enBitcoinCoreBoldStatements.has(text)
  )
}

function parseBitcoinCoreArticle(source: string) {
  const normalized = source.replace(/\r\n?/g, "\n").trim()
  const [title, subtitle, ...bodyLines] = normalized.split("\n")
  const chunks = bodyLines
    .join("\n")
    .trim()
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)

  const blocks: BitcoinCoreArticleBlock[] = chunks.flatMap(
    (chunk): BitcoinCoreArticleBlock[] => {
      const visualMatch = chunk.match(/^\[\[VIZUAL (\d+)\]\]$/)

      if (visualMatch) {
        return [{ type: "visual", number: Number(visualMatch[1]) }]
      }

      const lines = chunk.split("\n").map((line) => line.trim())
      const isNumberedHeading = /^\d+\.\s/.test(chunk)
      const isHeading = isNumberedHeading || chunk === "Conclusion"

      if (isHeading) {
        return [
          {
            type: "heading",
            text: chunk,
            id: toSectionId(chunk),
            numbered: isNumberedHeading,
          },
        ]
      }

      if (lines[0] === "Even simpler") {
        return [
          { type: "paragraph", text: lines[0] },
          { type: "list", items: lines.slice(1) },
        ]
      }

      if (
        lines[0] === "With private keys, that is exactly what we want:" ||
        lines[0] === "That does not make it less secure."
      ) {
        return lines.map((line) => ({ type: "paragraph", text: line }))
      }

      if (lines.length > 1) {
        return [{ type: "list", items: lines }]
      }

      return [{ type: "paragraph", text: chunk }]
    }
  )

  return { title, subtitle, blocks }
}

function setMetaContent(
  attribute: "name" | "property",
  key: string,
  content: string
) {
  let meta = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  )

  if (!meta) {
    meta = document.createElement("meta")
    meta.setAttribute(attribute, key)
    document.head.append(meta)
  }

  meta.content = content
}

function setCanonicalUrl(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  )

  if (!link) {
    link = document.createElement("link")
    link.rel = "canonical"
    document.head.append(link)
  }

  link.href = href
}

function renderLinkedText(text: string) {
  return text.split(/(https?:\/\/[^\s]+)/g).map((part, index) => {
    if (!part.startsWith("http")) {
      return part
    }

    const trailingMatch = part.match(/[.,;:!?]+$/)
    const trailing = trailingMatch?.[0] ?? ""
    const href = cleanArticleUrl(trailing ? part.slice(0, -trailing.length) : part)
    const label = href.replace(/^https?:\/\//, "").replace(/\/$/, "")

    return (
      <span key={`${href}-${index}`}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground underline decoration-primary/35 underline-offset-4 hover:text-primary"
        >
          {label}
        </a>
        {trailing}
      </span>
    )
  })
}

type MetadataOptions = {
  title: string
  description: string
  ogDescription: string
  url: string
  type?: "website" | "article"
  publishedDate?: string
  articleSection?: string
  image?: string
}

function usePageMetadata({
  title,
  description,
  ogDescription,
  url,
  type = "website",
  publishedDate,
  articleSection = BITCOIN_CORE_SERIES_TITLE,
  image,
}: MetadataOptions) {
  useEffect(() => {
    const entry = contentRegistry.find((item) => item.path === new URL(url).pathname)
    const pageTitle = entry?.title ?? title
    const pageDescription = entry?.description ?? description
    const socialDescription = entry?.description ?? ogDescription
    document.documentElement.lang = "en"
    document.title = pageTitle
    setCanonicalUrl(url)
    setMetaContent("name", "description", pageDescription)
    setMetaContent("property", "og:type", type)
    setMetaContent("property", "og:title", pageTitle)
    setMetaContent("property", "og:description", socialDescription)
    setMetaContent("property", "og:url", url)
    setMetaContent("property", "og:locale", "en_US")
    setMetaContent("name", "twitter:title", pageTitle)
    setMetaContent("name", "twitter:description", socialDescription)

    if (image) {
      setMetaContent("property", "og:image", image)
      setMetaContent("name", "twitter:image", image)
    }

    if (type === "article" && publishedDate) {
      setMetaContent("property", "article:section", articleSection)
      setMetaContent("property", "article:published_time", publishedDate)
      if (entry?.updatedAt) {
        setMetaContent("property", "article:modified_time", entry.updatedAt)
      }
    }
  }, [
    articleSection,
    description,
    image,
    ogDescription,
    publishedDate,
    title,
    type,
    url,
  ])
}

function useBitcoinCoreSeriesMetadata() {
  usePageMetadata({
    title: `${BITCOIN_CORE_SERIES_TITLE} | BTC Pavao`,
    description: EN_BITCOIN_CORE_SERIES_DESCRIPTION,
    ogDescription: EN_BITCOIN_CORE_SERIES_DESCRIPTION,
    url: EN_BITCOIN_CORE_SERIES_URL,
    image: SOCIAL_CARD_IMAGES.bitcoinCore,
  })
}

function useBitcoinCoreArticleMetadata() {
  usePageMetadata({
    title: EN_BITCOIN_CORE_ARTICLE_TITLE,
    description: EN_BITCOIN_CORE_ARTICLE_DESCRIPTION,
    ogDescription:
      "How Bitcoin Core creates a high-quality private root from multiple entropy sources and uses it to build an entire wallet.",
    url: EN_BITCOIN_CORE_ARTICLE_URL,
    type: "article",
    publishedDate: BITCOIN_CORE_ARTICLE_DATE,
    articleSection: BITCOIN_CORE_SERIES_TITLE,
    image: SOCIAL_CARD_IMAGES.bitcoinCore,
  })
}

function useLongRoadArticleMetadata() {
  usePageMetadata({
    title: LONG_ROAD_ARTICLE_TITLE,
    description: LONG_ROAD_ARTICLE_SUBTITLE,
    ogDescription: LONG_ROAD_ARTICLE_SUBTITLE,
    url: LONG_ROAD_ARTICLE_URL,
    type: "article",
    publishedDate: LONG_ROAD_ARTICLE_DATE,
    articleSection: BITCOIN_CORE_SERIES_TITLE,
    image: LONG_ROAD_ARTICLE_OG_IMAGE,
  })
}

function useMultisigArticleMetadata() {
  usePageMetadata({
    title: MULTISIG_ARTICLE_TITLE,
    description: MULTISIG_ARTICLE_DESCRIPTION,
    ogDescription: MULTISIG_ARTICLE_DESCRIPTION,
    url: MULTISIG_ARTICLE_URL,
    type: "article",
    publishedDate: MULTISIG_ARTICLE_DATE,
    articleSection: BITCOIN_CORE_SERIES_TITLE,
    image: MULTISIG_ARTICLE_OG_IMAGE,
  })
}

function useBip39ArticleMetadata() {
  usePageMetadata({
    title: BIP39_WRONG_THING_ARTICLE_TITLE,
    description: BIP39_WRONG_THING_ARTICLE_DESCRIPTION,
    ogDescription: BIP39_WRONG_THING_ARTICLE_SUBTITLE,
    url: BIP39_WRONG_THING_ARTICLE_URL,
    type: "article",
    publishedDate: BIP39_WRONG_THING_ARTICLE_DATE,
    articleSection: BITCOIN_CORE_SERIES_TITLE,
    image: BIP39_WRONG_THING_ARTICLE_OG_IMAGE,
  })
}

function PageChrome({
  children,
}: {
  children: ReactNode
  active?: "home" | "series"
  sectionHref?: string
  sectionLabel?: string
}) {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-background text-foreground">
      <SkipLink label="Skip to content" />
      <div
        aria-hidden="true"
        className="page-atmosphere pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="page-grid pointer-events-none absolute inset-0"
      />
      <SiteHeader />

      {children}
      <SiteFooter />
    </div>
  )
}

function SeriesCard({ post }: { post: SeriesPost }) {
  return (
    <a
      href={post.href}
      className={`glimmer-button grid rounded-[28px] border border-border/70 bg-card/82 p-6 shadow-soft hover:bg-card ${post.href === EN_BITCOIN_CORE_CURRICULUM_PATH ? "md:col-span-2" : ""} ${liftHover}`}
    >
      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        <span className="surface-ring rounded-full bg-background/70 px-3 py-1">
          {post.category}
        </span>
        <span className="surface-ring rounded-full bg-background/70 px-3 py-1">
          {post.date}
        </span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.04em] text-balance text-foreground">
        {post.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-pretty text-muted-foreground">
        {post.description}
      </p>
    </a>
  )
}

function BitcoinCoreSeriesPage() {
  const practicalPosts = getBitcoinCorePosts("core-practical")

  useBitcoinCoreSeriesMetadata()

  return (
    <PageChrome
      sectionHref={EN_BITCOIN_CORE_SERIES_PATH}
      sectionLabel={BITCOIN_CORE_SERIES_TITLE}
    >
      <section className="page-hero-bleed relative isolate overflow-hidden border-b border-border/60">
        <picture className="home-hero-background pointer-events-none absolute inset-0 -z-20">
          <source
            srcSet="/bitcoin-core-hub-hero-840.webp 840w, /bitcoin-core-hub-hero.webp 1600w"
            sizes="100vw"
            type="image/webp"
          />
          <img
            src="/bitcoin-core-hub-hero.webp"
            alt="A transparent glass-and-brass architectural node cube beside study notebooks and an olive branch on a sunlit Adriatic terrace."
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="home-hero-fade pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <div className="home-hero-copy relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <section className="bitcoin-core-series-intro">
            <div>
              <a
                href="/"
                className={`glimmer-button inline-flex min-h-10 items-center rounded-full border border-border/70 bg-background/82 px-4 text-sm font-medium text-muted-foreground backdrop-blur hover:bg-card hover:text-foreground ${liftHover}`}
              >
                Home
              </a>
              <div className="mt-10 flex items-center gap-3">
                <div className="bitcoin-core-series-logo !w-10">
                  <img
                    src="/bitcoin-logo.svg"
                    alt="Bitcoin"
                    width={40}
                    height={40}
                    decoding="async"
                  />
                </div>
                <p className="text-[11px] font-semibold tracking-[0.24em] text-muted-foreground uppercase">
                  Bitcoin
                </p>
              </div>
              <h1 className="mt-4 max-w-[12ch] font-display text-5xl leading-[0.94] font-bold tracking-[-0.06em] text-balance text-foreground sm:text-6xl">
                {BITCOIN_CORE_SERIES_TITLE}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-pretty text-muted-foreground">
                {EN_BITCOIN_CORE_SERIES_DESCRIPTION}
              </p>
            </div>
          </section>
        </div>
      </section>

      <main
        id="main-content"
        className="bitcoin-core-series-page relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <section>
          <SectionHeader
            eyebrow="Practical path"
            title="Start with first principles"
          />
          <p className="mt-5 max-w-3xl text-base leading-8 text-pretty text-muted-foreground">
            Start with the self-custody curriculum if you want the full mental model from threat modeling to offline Vault + online Node signing. Use the 15–30 minute Quick Practice exercise to test Bitcoin Core safely today, or jump straight to the Wallet Guide and verified Debian images.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {practicalPosts.map((post) => (
              <SeriesCard key={post.href} post={post} />
            ))}
          </div>
        </section>

        <DebianImagesNotice />

        <aside
          aria-label="Custody red-team failure analysis"
          className="mt-10 rounded-[26px] border border-border/75 bg-card/85 p-6 shadow-soft sm:p-7"
        >
          <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-primary uppercase">
            Custody Red-Team &amp; Failure Modes
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-foreground">
            Examine threat assumptions before trusting a setup
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
            Run a zero-secret deterministic audit across fire or physical loss,
            targeted supply chains, descriptor lockouts, passphrase bitrot, and
            family continuity, and compare your current model directly against
            Sovereign Vault &amp; Node.
          </p>
          <a
            href={RED_TEAM_PATH}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4 hover:text-foreground"
          >
            Open the Zero-Secret Custody Red-Team &amp; Continuity Analysis →
          </a>
        </aside>

        <section id="essays" className="mt-16 scroll-mt-24 border-t border-border/60 pt-16">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl">Essays</h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
            Ten essays examining the architecture, history, and trade-offs behind Bitcoin Core self-custody, from entropy and BIP39 to hardware wallets, backups, and multisig.
          </p>
          <EssayBrowser />
        </section>

        <ContextualNextSteps variant="custody-and-vault" className="mt-16" />
      </main>
    </PageChrome>
  )
}

function BitcoinCoreArticleVisual({ number }: { number: number }) {
  const visual = bitcoinCoreVisuals[number - 1]

  if (!visual) {
    throw new Error(`Missing Bitcoin Core visual ${number}.`)
  }

  return (
    <figure className="bitcoin-core-article-visual">
      <picture>
        <source
          media="(max-width: 840px)"
          srcSet={visual.smallSrc}
          type="image/webp"
        />
        <ZoomableImage
          src={visual.src}
          srcSet={`${visual.smallSrc} 840w, ${visual.src} 1122w`}
          sizes="(max-width: 840px) calc(100vw - 32px), 832px"
          alt={visual.alt}
          width={1122}
          height={1402}
          loading="lazy"
          decoding="async"
        />
      </picture>
    </figure>
  )
}

function BitcoinCoreParagraph({ text }: { text: string }) {
  const isQuote = /^“.+”$/.test(text)

  return (
    <p
      className={
        isQuote
          ? "bitcoin-core-article-quote"
          : isBitcoinCoreLead(text)
            ? "bitcoin-core-article-lead"
            : undefined
      }
    >
      {isQuote ? (
        <em>{renderLinkedText(text)}</em>
      ) : isBitcoinCoreLead(text) ? (
        <strong>{renderLinkedText(text)}</strong>
      ) : (
        renderLinkedText(text)
      )}
    </p>
  )
}

function BitcoinCoreListItem({ text }: { text: string }) {
  const definitionParts = text.split(" = ")

  if (definitionParts.length === 2) {
    return (
      <>
        <strong>{definitionParts[0]}</strong>
        {` = ${definitionParts[1]}`}
      </>
    )
  }

  return renderLinkedText(text)
}

function BitcoinCoreBackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    function updateVisibility() {
      const footerTop =
        document.querySelector("footer")?.getBoundingClientRect().top ??
        Number.POSITIVE_INFINITY
      const nextStepsTop =
        document
          .querySelector('aside[aria-label="Next steps"]')
          ?.getBoundingClientRect().top ?? Number.POSITIVE_INFINITY
      setIsVisible(
        window.scrollY > 640 &&
          footerTop >= window.innerHeight - 12 &&
          nextStepsTop >= window.innerHeight - 24
      )
    }

    updateVisibility()
    window.addEventListener("scroll", updateVisibility, { passive: true })
    window.addEventListener("resize", updateVisibility, { passive: true })

    return () => {
      window.removeEventListener("scroll", updateVisibility)
      window.removeEventListener("resize", updateVisibility)
    }
  }, [])

  function scrollToTop() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    })
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className={`glimmer-button floating-top-button fixed right-4 bottom-4 z-50 inline-flex size-11 min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-border/70 bg-background/94 p-0 leading-none text-foreground shadow-soft transition-[opacity,transform,background-color,color,border-color,box-shadow] duration-300 ease-out hover:bg-card hover:text-foreground active:scale-[0.96] md:right-6 md:bottom-6 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)" }}
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
    >
      <ArrowUp
        aria-hidden="true"
        className="relative z-10 size-4 shrink-0"
        strokeWidth={2.25}
      />
    </Button>
  )
}

function BitcoinCoreArticlePage({
  initialArticleSource = "",
}: {
  initialArticleSource?: string
}) {
  useBitcoinCoreArticleMetadata()
  const [articleSource, setArticleSource] = useState(initialArticleSource)

  useEffect(() => {
    if (articleSource) {
      return undefined
    }

    let isMounted = true

    import("./bitcoin-core-article-en.txt?raw").then((module) => {
      if (isMounted) {
        setArticleSource(module.default)
      }
    })

    return () => {
      isMounted = false
    }
  }, [articleSource])

  const bitcoinCoreArticle = articleSource
    ? parseBitcoinCoreArticle(articleSource)
    : {
        title: EN_BITCOIN_CORE_ARTICLE_TITLE,
        subtitle: EN_BITCOIN_CORE_ARTICLE_SUBTITLE,
        blocks: [] as BitcoinCoreArticleBlock[],
      }

  if (
    bitcoinCoreArticle.title !== EN_BITCOIN_CORE_ARTICLE_TITLE ||
    bitcoinCoreArticle.subtitle !== EN_BITCOIN_CORE_ARTICLE_SUBTITLE
  ) {
    throw new Error(
      "The Bitcoin Core article title or subtitle does not match its approved copy."
    )
  }

  const bitcoinCoreArticleHeadings = bitcoinCoreArticle.blocks.filter(
    (block): block is Extract<BitcoinCoreArticleBlock, { type: "heading" }> =>
      block.type === "heading" && block.numbered
  )
  const bitcoinCoreArticleReadingMinutes = estimateReadingMinutes([
    bitcoinCoreArticle.title,
    bitcoinCoreArticle.subtitle,
    ...bitcoinCoreArticle.blocks.flatMap((block) => {
      if (block.type === "visual") return []
      if (block.type === "list") return block.items
      return [block.text]
    }),
  ])

  return (
    <PageChrome
      sectionHref={EN_BITCOIN_CORE_SERIES_PATH}
      sectionLabel={BITCOIN_CORE_SERIES_TITLE}
    >
      <ReadingProgress />
      <main id="main-content" className="relative pb-20">
        <article>
          <header className="article-hero-bleed bitcoin-core-article-hero entropy-cover-hero">
            <picture className="article-hero-background">
              <ZoomableImage
                src={BITCOIN_CORE_ARTICLE_HERO_IMAGE}
                srcSet={`${BITCOIN_CORE_ARTICLE_HERO_IMAGE_SMALL} 840w, ${BITCOIN_CORE_ARTICLE_HERO_IMAGE} 1672w`}
                sizes="100vw"
                alt="A click on a laptop starts the creation of a Bitcoin Core wallet from multiple sources of randomness."
                width={1672}
                height={941}
                decoding="async"
                fetchPriority="high"
              />
            </picture>

            <div className="article-hero-content">
              <div className="article-hero-copy">
                <a
                  href={`${EN_BITCOIN_CORE_SERIES_PATH}#essays`}
                  className={`glimmer-button inline-flex min-h-10 items-center rounded-full border border-border/70 bg-background/82 px-4 text-sm font-medium text-muted-foreground backdrop-blur hover:bg-card hover:text-foreground ${liftHover}`}
                >
                  &larr; Bitcoin Core essays
                </a>

                <div className="mt-12 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-muted-foreground uppercase">
                  <span className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur">
                    Bitcoin Core
                  </span>
                  <time
                    className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur"
                    dateTime={BITCOIN_CORE_ARTICLE_DATE}
                  >
                    {EN_BITCOIN_CORE_ARTICLE_DISPLAY_DATE}
                  </time>
                  <span className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur">
                    {bitcoinCoreArticleReadingMinutes} min read
                  </span>
                </div>

                <h1 className="mt-8 max-w-[18ch] font-display text-4xl leading-[0.98] font-bold text-balance text-foreground sm:text-6xl">
                  {bitcoinCoreArticle.title}
                </h1>
                <p className="mt-6 max-w-xl text-xl leading-8 text-pretty text-muted-foreground sm:text-2xl sm:leading-9">
                  {bitcoinCoreArticle.subtitle}
                </p>
                <p className="mt-5 text-sm font-medium text-muted-foreground">
                  By btcpavao
                </p>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <TechnicalArticleInfo
              published="August 5, 2026"
              updated="September 14, 2026"
              coreVersion="31.1"
              sourcePath="src/bitcoin-core-article-en.txt"
              sources={[
                {
                  label: "Bitcoin Core random.h",
                  href: "https://github.com/bitcoin/bitcoin/blob/v31.1/src/random.h",
                },
                {
                  label: "Bitcoin Core key.cpp",
                  href: "https://github.com/bitcoin/bitcoin/blob/v31.1/src/key.cpp",
                },
                {
                  label: "Bitcoin Core wallet source",
                  href: "https://github.com/bitcoin/bitcoin/tree/v31.1/src/wallet",
                },
              ]}
            />
            <aside className="article-shell mt-8 rounded-[24px] border border-border/70 bg-card/78 p-6">
              <h2 className="text-lg font-semibold">
                The same principle applies to a wallet passphrase
              </h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                The reason Bitcoin Core relies on cryptographically secure computer-generated randomness for keys also applies to a wallet-encryption passphrase. On a clean, verified Linux environment, the curriculum uses KeePassXC for independent random word selections. The two applications need not have the same RNG implementation for that reasoning to hold.
              </p>
              <p className="mt-3 text-base leading-7">
                <a className="font-semibold underline underline-offset-4" {...articleLinkProps(`${EN_BITCOIN_CORE_CURRICULUM_PATH}#lesson/generate-passphrase`)}>
                  Follow the reviewed KeePassXC procedure
                </a>{" · "}
                <a className="font-semibold underline underline-offset-4" {...articleLinkProps(`${EN_BITCOIN_CORE_CURRICULUM_PATH}#lesson/passphrase-strength`)}>
                  Compare six and eight random words
                </a>
              </p>
            </aside>
            <ArticleContents className="article-shell mt-10" headings={bitcoinCoreArticleHeadings} />
            <EssayKeyTakeaways essayId="en-core-entropy" className="article-shell mt-8" />

            <div data-reading-content className="article-shell learning-article-body bitcoin-core-article-body essay-prose mt-10">
              {bitcoinCoreArticle.blocks.map((block, index) => {
                if (block.type === "heading") {
                  return (
                    <EssaySectionHeading key={`${block.id}-${index}`} id={block.id} text={block.text} />
                  )
                }

                if (block.type === "list") {
                  return (
                    <ul className="bitcoin-core-list" key={`list-${index}`}>
                      {block.items.map((item, itemIndex) => (
                        <li key={`${item}-${itemIndex}`}>
                          <BitcoinCoreListItem text={item} />
                        </li>
                      ))}
                    </ul>
                  )
                }

                if (block.type === "visual") {
                  return (
                    <Fragment key={`visual-${block.number}`}>
                      <BitcoinCoreArticleVisual number={block.number} />
                      {block.number === 6 ? (
                        <EssayVisualBreak
                          essayId="en-core-entropy"
                          afterHeadingId="visual:6"
                        />
                      ) : null}
                      {block.number === 7 ? <ValueForValueInlineNote /> : null}
                    </Fragment>
                  )
                }

                return (
                  <BitcoinCoreParagraph
                    key={`paragraph-${index}`}
                    text={block.text}
                  />
                )
              })}
              {!articleSource ? <p>Loading article…</p> : null}
            </div>

            <ContextualNextSteps
              variant="custody-and-vault"
              className="article-shell mt-14"
              selfGuidedHeading="Generate and verify keys cleanly on your own."
              selfGuidedCopy="Read the passphrase-strength lesson or work through the Wallet Manual to pair Core key generation with tested encrypted backups."
              guidedEyebrow="Work With Me · Settled in BTC"
              guidedHeading="Want to pair Core keys with clean backups and recovery?"
              guidedCopy="If you are setting up dedicated Linux machines for serious holdings, we can walk through PGP verification, KeePassXC passphrase separation, and a live clean-hardware restore test together."
              guidedPrimary={{
                label: "Private 1-on-1 Vault & Heir Implementation",
                href: "/work-with-me/#private-vault",
              }}
              guidedSecondary={{
                label: "Book a 75-min custody diagnostic →",
                href: "/work-with-me/#diagnostic",
              }}
            />

            <CustodyFragilityCheck className="article-shell mt-14" />

            <section className="article-shell mt-14">
              <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-foreground">
                Keep reading
              </h2>
              <nav
                aria-label="Keep reading"
                className="mt-4 grid gap-3 sm:grid-cols-2"
              >
                <a
                  href={`${EN_BITCOIN_CORE_SERIES_PATH}#essays`}
                  className={`glimmer-button surface-shadow-soft rounded-[24px] bg-card/82 p-5 hover:bg-card sm:p-6 ${liftHover}`}
                >
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    Series
                  </span>
                  <span className="mt-3 block font-display text-xl font-bold tracking-[-0.04em] text-balance text-foreground">
                    All Bitcoin Core essays
                  </span>
                </a>
                <a
                  href={BIP39_WRONG_THING_ARTICLE_PATH}
                  className={`glimmer-button surface-shadow-soft rounded-[24px] bg-card/82 p-5 hover:bg-card sm:p-6 ${liftHover}`}
                >
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    Next essay
                  </span>
                  <span className="mt-3 block font-display text-xl font-bold tracking-[-0.04em] text-balance text-foreground">
                    {BIP39_WRONG_THING_ARTICLE_TITLE}
                  </span>
                </a>
              </nav>
            </section>
          </div>
        </article>
      </main>
      <ValueForValueReaderBar />
      <BitcoinCoreBackToTop />
    </PageChrome>
  )
}

function Bip39ArticleVisual({ number }: { number: number }) {
  const visual = bip39Visuals[number - 1]

  if (!visual) {
    throw new Error(`Missing BIP39 article visual ${number}.`)
  }

  return (
    <figure className="long-road-article-visual bip39-article-visual">
      <picture>
        <source
          media="(max-width: 840px)"
          srcSet={visual.smallSrc}
          type="image/webp"
        />
        <ZoomableImage
          src={visual.src}
          srcSet={`${visual.smallSrc} 840w, ${visual.src} 1920w`}
          sizes="(max-width: 840px) calc(100vw - 32px), 1152px"
          alt={visual.alt}
          width={1920}
          height={1080}
          loading="lazy"
          decoding="async"
        />
      </picture>
      <figcaption>{visual.caption}</figcaption>
    </figure>
  )
}

function Bip39ArticlePage({
  initialArticleSource = "",
}: {
  initialArticleSource?: string
}) {
  useBip39ArticleMetadata()
  const [articleSource, setArticleSource] = useState(initialArticleSource)

  useEffect(() => {
    if (articleSource) return undefined

    let isMounted = true

    import("./bip39-wrong-thing-human-readable.md?raw").then((module) => {
      if (isMounted) setArticleSource(module.default)
    })

    return () => {
      isMounted = false
    }
  }, [articleSource])

  const article = articleSource
    ? parseBip39Article(articleSource)
    : {
        title: BIP39_WRONG_THING_ARTICLE_TITLE,
        subtitle: BIP39_WRONG_THING_ARTICLE_SUBTITLE,
        heroCaption: bip39Visuals[0].caption,
        blocks: [] as Bip39ArticleBlock[],
      }

  if (
    article.title !== BIP39_WRONG_THING_ARTICLE_TITLE ||
    article.subtitle !== BIP39_WRONG_THING_ARTICLE_SUBTITLE
  ) {
    throw new Error(
      "The BIP39 article title or subtitle does not match its approved copy."
    )
  }

  const headings = article.blocks.filter(
    (block): block is Extract<Bip39ArticleBlock, { type: "heading" }> =>
      block.type === "heading"
  )
  const readingMinutes = estimateReadingMinutes([
    article.title,
    article.subtitle,
    ...article.blocks.flatMap((block) => {
      if (block.type === "visual") return []
      if (block.type === "list") return block.items
      return [block.text]
    }),
  ])

  return (
    <PageChrome
      sectionHref={EN_BITCOIN_CORE_SERIES_PATH}
      sectionLabel={BITCOIN_CORE_SERIES_TITLE}
    >
      <ReadingProgress />
      <main id="main-content" className="relative pb-20">
        <article>
          <header className="article-hero-bleed bitcoin-core-article-hero long-road-cover-hero bip39-cover-hero">
            <picture className="article-hero-background">
              <source
                media="(max-width: 840px)"
                srcSet={BIP39_WRONG_THING_ARTICLE_HERO_IMAGE_SMALL}
                type="image/webp"
              />
              <ZoomableImage
                src={BIP39_WRONG_THING_ARTICLE_HERO_IMAGE}
                srcSet={`${BIP39_WRONG_THING_ARTICLE_HERO_IMAGE_SMALL} 840w, ${BIP39_WRONG_THING_ARTICLE_HERO_IMAGE} 1920w`}
                sizes="100vw"
                alt={bip39Visuals[0].alt}
                width={1920}
                height={1080}
                decoding="async"
                fetchPriority="high"
              />
            </picture>

            <div className="article-hero-content">
              <div className="article-hero-copy">
                <a
                  href={`${EN_BITCOIN_CORE_SERIES_PATH}#essays`}
                  className={`glimmer-button inline-flex min-h-10 items-center rounded-full border border-border/70 bg-background/82 px-4 text-sm font-medium text-muted-foreground backdrop-blur hover:bg-card hover:text-foreground ${liftHover}`}
                >
                  &larr; Bitcoin Core essays
                </a>

                <div className="mt-12 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-muted-foreground uppercase">
                  <span className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur">
                    Article 1
                  </span>
                  <time
                    className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur"
                    dateTime={BIP39_WRONG_THING_ARTICLE_DATE}
                  >
                    {BIP39_WRONG_THING_ARTICLE_DISPLAY_DATE}
                  </time>
                  <span className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur">
                    {readingMinutes} min read
                  </span>
                </div>

                <h1 className="mt-8 max-w-[15ch] font-display text-4xl leading-[0.96] font-bold tracking-[-0.055em] text-balance text-foreground sm:text-6xl">
                  {article.title}
                </h1>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-pretty text-muted-foreground sm:text-2xl sm:leading-9">
                  {article.subtitle}
                </p>
                <p className="mt-5 text-sm font-medium text-muted-foreground">
                  By btcpavao
                </p>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <TechnicalArticleInfo
              language="en"
              published="August 21, 2026"
              updated="September 14, 2026 (passphrase guidance)"
              coreVersion="30.0"
              sourcePath="src/bip39-wrong-thing-human-readable.md"
              sources={[
                {
                  label: "BIP39 specification",
                  href: "https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki",
                },
                {
                  label: "BIP32 specification",
                  href: "https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki",
                },
                {
                  label: "Bitcoin Core wallet source",
                  href: "https://github.com/bitcoin/bitcoin/tree/v30.0/src/wallet",
                },
              ]}
            />
            <ArticleContents className="article-shell mt-10" headings={headings} />
            <EssayKeyTakeaways essayId="en-core-bip39-wrong-thing" className="article-shell mt-8" />

            <div data-reading-content className="article-shell learning-article-body bitcoin-core-article-body essay-prose long-road-article-body bip39-article-body mt-10">
              <blockquote className="long-road-article-quote bip39-hero-caption">
                <p>{article.heroCaption}</p>
              </blockquote>

              {article.blocks.map((block, index) => {
                if (block.type === "heading") {
                  const showMidBreaks =
                    block.text === "Eight random words, in the right role"
                  return (
                    <Fragment key={`${block.id}-${index}`}>
                      {showMidBreaks ? (
                        <>
                          <EssayVisualBreak
                            essayId="en-core-bip39-wrong-thing"
                            afterHeadingId="bip39-made-the-wrong-thing-memorable"
                          />
                          <ValueForValueInlineNote />
                        </>
                      ) : null}
                      <EssaySectionHeading id={block.id} text={block.text} />
                    </Fragment>
                  )
                }

                if (block.type === "list") {
                  return (
                    <ul className="bitcoin-core-list" key={`list-${index}`}>
                      {block.items.map((item, itemIndex) => (
                        <li key={`${item}-${itemIndex}`}>
                          {renderBip39Inline(item)}
                        </li>
                      ))}
                    </ul>
                  )
                }

                if (block.type === "quote") {
                  return (
                    <blockquote
                      className="long-road-article-quote"
                      key={`quote-${index}`}
                    >
                      <p>{renderBip39Inline(block.text)}</p>
                    </blockquote>
                  )
                }

                if (block.type === "visual") {
                  return (
                    <Bip39ArticleVisual
                      key={`visual-${block.number}`}
                      number={block.number}
                    />
                  )
                }

                return (
                  <p key={`paragraph-${index}`}>
                    {renderBip39Inline(block.text)}
                  </p>
                )
              })}
              {!articleSource ? <p>Loading article…</p> : null}
            </div>

            <ContextualNextSteps
              variant="custody-and-vault"
              className="article-shell mt-14"
              selfGuidedHeading="Move from seed words to encrypted wallet backups."
              selfGuidedCopy="See the step-by-step Core 32.1 Wallet Manual or inspect the Vault and Node Debian images to run air-gapped recovery yourself."
              guidedEyebrow="Work With Me · Settled in BTC"
              guidedHeading="Want help replacing fragile BIP39 sheets with encrypted backups?"
              guidedCopy="We can map an unhurried migration from your existing hardware-wallet seed to offline Bitcoin Core signing and test a clean-hardware restore for your family."
              guidedPrimary={{
                label: "Private 1-on-1 Vault & Heir Implementation",
                href: "/work-with-me/#private-vault",
              }}
              guidedSecondary={{
                label: "Join the 12-seat Live Cohort Waitlist →",
                href: "/work-with-me/#cohort",
              }}
            />

            <CustodyFragilityCheck className="article-shell mt-14" />

            <section className="article-shell mt-14">
              <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-foreground">
                Keep reading
              </h2>
              <nav
                aria-label="Keep reading"
                className="mt-4 grid gap-3 sm:grid-cols-2"
              >
                <a
                  href={`${EN_BITCOIN_CORE_SERIES_PATH}#essays`}
                  className={`glimmer-button surface-shadow-soft rounded-[24px] bg-card/82 p-5 hover:bg-card sm:p-6 ${liftHover}`}
                >
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    Series
                  </span>
                  <span className="mt-3 block font-display text-xl font-bold tracking-[-0.04em] text-balance text-foreground">
                    All Bitcoin Core essays
                  </span>
                </a>
                <a
                  href={EN_BITCOIN_CORE_ENTROPY_ARTICLE_PATH}
                  className={`glimmer-button surface-shadow-soft rounded-[24px] bg-card/82 p-5 hover:bg-card sm:p-6 ${liftHover}`}
                >
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    Next essay
                  </span>
                  <span className="mt-3 block font-display text-xl font-bold tracking-[-0.04em] text-balance text-foreground">
                    {EN_BITCOIN_CORE_ARTICLE_TITLE}
                  </span>
                </a>
              </nav>
            </section>
          </div>
        </article>
      </main>
      <ValueForValueReaderBar />
      <BitcoinCoreBackToTop />
    </PageChrome>
  )
}

function MultisigArticleVisual({ number }: { number: number }) {
  const visual = multisigVisuals[number - 1]

  if (!visual) {
    throw new Error(`Missing Multisig article visual ${number}.`)
  }

  return (
    <figure className="long-road-article-visual multisig-article-visual">
      <picture>
        <source
          media="(max-width: 840px)"
          srcSet={visual.smallSrc}
          type="image/webp"
        />
        <ZoomableImage
          src={visual.src}
          srcSet={`${visual.smallSrc} 840w, ${visual.src} 1920w`}
          sizes="(max-width: 840px) calc(100vw - 32px), 1152px"
          alt={visual.alt}
          width={1920}
          height={1080}
          loading="lazy"
          decoding="async"
        />
      </picture>
    </figure>
  )
}

function MultisigArticlePage() {
  useMultisigArticleMetadata()

  const article = parseMultisigArticle(multisigArticleSource)
  if (article.title !== MULTISIG_ARTICLE_TITLE) {
    throw new Error(
      "The multisig article title does not match its approved copy."
    )
  }

  const headings = article.blocks.filter(
    (block): block is Extract<MultisigArticleBlock, { type: "heading" }> =>
      block.type === "heading"
  )
  const readingMinutes = estimateReadingMinutes([
    article.title,
    ...article.blocks.flatMap((block) => {
      if (block.type === "visual") return []
      return [block.text]
    }),
  ])

  return (
    <PageChrome
      sectionHref={EN_BITCOIN_CORE_SERIES_PATH}
      sectionLabel={BITCOIN_CORE_SERIES_TITLE}
    >
      <ReadingProgress />
      <main id="main-content" className="relative pb-20">
        <article>
          <header className="article-hero-bleed bitcoin-core-article-hero long-road-cover-hero multisig-cover-hero">
            <picture className="article-hero-background">
              <source
                media="(max-width: 840px)"
                srcSet={MULTISIG_ARTICLE_HERO_IMAGE_SMALL}
                type="image/webp"
              />
              <ZoomableImage
                src={MULTISIG_ARTICLE_HERO_IMAGE}
                srcSet={`${MULTISIG_ARTICLE_HERO_IMAGE_SMALL} 840w, ${MULTISIG_ARTICLE_HERO_IMAGE} 2000w`}
                sizes="100vw"
                alt="One-key and two-of-three authorization structures on an Adriatic terrace."
                width={2000}
                height={800}
                decoding="async"
                fetchPriority="high"
              />
            </picture>

            <div className="article-hero-content">
              <div className="article-hero-copy">
                <a
                  href={`${EN_BITCOIN_CORE_SERIES_PATH}#essays`}
                  className={`glimmer-button inline-flex min-h-10 items-center rounded-full border border-border/70 bg-background/82 px-4 text-sm font-medium text-muted-foreground backdrop-blur hover:bg-card hover:text-foreground ${liftHover}`}
                >
                  &larr; Bitcoin Core essays
                </a>

                <div className="mt-12 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-muted-foreground uppercase">
                  <span className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur">
                    Research &amp; essay
                  </span>
                  <time
                    className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur"
                    dateTime={MULTISIG_ARTICLE_DATE}
                  >
                    {MULTISIG_ARTICLE_DISPLAY_DATE}
                  </time>
                  <span className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur">
                    {readingMinutes} min read
                  </span>
                </div>

                <h1 className="mt-8 max-w-[14ch] font-display text-5xl leading-[0.94] font-bold tracking-[-0.06em] text-balance text-foreground sm:text-7xl">
                  {article.title}
                </h1>
                <p className="mt-5 text-sm font-medium text-muted-foreground">
                  By btcpavao
                </p>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <ArticleContents className="article-shell mt-10" headings={headings} />
            <EssayKeyTakeaways essayId="en-core-multisig-not-dollar-amount" className="article-shell mt-8" />

            <div data-reading-content className="article-shell learning-article-body bitcoin-core-article-body essay-prose long-road-article-body multisig-article-body mt-10">
              {article.blocks.map((block, index) => {
                if (block.type === "heading") {
                  return (
                    <Fragment key={`${block.id}-${index}`}>
                      {block.text === "Then build the threat model" ? (
                        <ValueForValueInlineNote />
                      ) : null}
                      {block.text === "Amount still matters — just not in the way we usually say it does" ? (
                        <EssayVisualBreak
                          essayId="en-core-multisig-not-dollar-amount"
                          afterHeadingId="what-multisig-is-for"
                        />
                      ) : null}
                      <EssaySectionHeading id={block.id} text={block.text} />
                    </Fragment>
                  )
                }

                if (block.type === "quote") {
                  return (
                    <blockquote
                      className="long-road-article-quote"
                      key={`quote-${index}`}
                    >
                      <p>{renderMultisigInline(block.text)}</p>
                    </blockquote>
                  )
                }

                if (block.type === "visual") {
                  return (
                    <MultisigArticleVisual
                      key={`visual-${block.number}`}
                      number={block.number}
                    />
                  )
                }

                return (
                  <p key={`paragraph-${index}`}>
                    {renderMultisigInline(block.text)}
                  </p>
                )
              })}
            </div>

            <ContextualNextSteps
              variant="custody-and-vault"
              className="article-shell mt-14"
              selfGuidedHeading="Compare single-sig and descriptor multisig in practice."
              selfGuidedCopy="Follow the 12-milestone curriculum through encrypted single-sig first, then Part III's native descriptor multisig labs if multiple signers are actually required."
              guidedEyebrow="Work With Me · Settled in BTC"
              guidedHeading="Trying to decide whether your setup actually needs multisig?"
              guidedCopy="Bring your household, inheritance, or business treasury requirements. In a 75-minute diagnostic we can separate authorization rules from backup redundancy without guesswork."
              guidedPrimary={{
                label: "Book a 75-min custody diagnostic",
                href: "/work-with-me/#diagnostic",
              }}
              guidedSecondary={{
                label: "Private 1-on-1 Vault & Heir Implementation →",
                href: "/work-with-me/#private-vault",
              }}
            />

            <CustodyFragilityCheck className="article-shell mt-14" />

            <section className="article-shell mt-14">
              <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-foreground">
                Keep reading
              </h2>
              <nav
                aria-label="Keep reading"
                className="mt-4 grid gap-3 sm:grid-cols-2"
              >
                <a
                  href={`${EN_BITCOIN_CORE_SERIES_PATH}#essays`}
                  className={`glimmer-button surface-shadow-soft rounded-[24px] bg-card/82 p-5 hover:bg-card sm:p-6 ${liftHover}`}
                >
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    Series
                  </span>
                  <span className="mt-3 block font-display text-xl font-bold tracking-[-0.04em] text-balance text-foreground">
                    All Bitcoin Core essays
                  </span>
                </a>
                <a
                  href={BIP39_WRONG_THING_ARTICLE_PATH}
                  className={`glimmer-button surface-shadow-soft rounded-[24px] bg-card/82 p-5 hover:bg-card sm:p-6 ${liftHover}`}
                >
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    Related essay
                  </span>
                  <span className="mt-3 block font-display text-xl font-bold tracking-[-0.04em] text-balance text-foreground">
                    BIP39 Made the Wrong Thing Human-Readable
                  </span>
                </a>
              </nav>
            </section>
          </div>
        </article>
      </main>
      <ValueForValueReaderBar />
      <BitcoinCoreBackToTop />
    </PageChrome>
  )
}

function LongRoadArticleVisual({ number }: { number: number }) {
  const visual = longRoadVisuals[number - 1]

  if (!visual) {
    throw new Error(`Missing The Long Road visual ${number}.`)
  }

  return (
    <figure className="long-road-article-visual">
      <picture>
        <source
          media="(max-width: 840px)"
          srcSet={visual.smallSrc}
          type="image/webp"
        />
        <ZoomableImage
          src={visual.src}
          srcSet={`${visual.smallSrc} 840w, ${visual.src} ${visual.width}w`}
          sizes="(max-width: 840px) calc(100vw - 32px), 1152px"
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          loading="lazy"
          decoding="async"
        />
      </picture>
    </figure>
  )
}

function LongRoadArticlePage({
  initialArticleSource = "",
}: {
  initialArticleSource?: string
}) {
  useLongRoadArticleMetadata()
  const [articleSource, setArticleSource] = useState(initialArticleSource)

  useEffect(() => {
    if (articleSource) {
      return undefined
    }

    let isMounted = true

    import("./long-road-back-to-bitcoin-core.md?raw").then((module) => {
      if (isMounted) {
        setArticleSource(module.default)
      }
    })

    return () => {
      isMounted = false
    }
  }, [articleSource])

  const article = articleSource
    ? parseLongRoadArticle(articleSource)
    : {
        title: LONG_ROAD_ARTICLE_TITLE,
        subtitle: LONG_ROAD_ARTICLE_SUBTITLE,
        blocks: [] as LongRoadArticleBlock[],
      }

  if (
    article.title !== LONG_ROAD_ARTICLE_TITLE ||
    article.subtitle !== LONG_ROAD_ARTICLE_SUBTITLE
  ) {
    throw new Error(
      "The Long Road article title or subtitle does not match its approved copy."
    )
  }

  const headings = article.blocks.filter(
    (block): block is Extract<LongRoadArticleBlock, { type: "heading" }> =>
      block.type === "heading"
  )
  const readingMinutes = estimateReadingMinutes([
    article.title,
    article.subtitle,
    ...article.blocks.flatMap((block) => {
      if (block.type === "visual" || block.type === "separator") return []
      if (block.type === "list") return block.items
      return [block.text]
    }),
  ])

  return (
    <PageChrome
      sectionHref={EN_BITCOIN_CORE_SERIES_PATH}
      sectionLabel={BITCOIN_CORE_SERIES_TITLE}
    >
      <ReadingProgress />
      <main id="main-content" className="relative pb-20">
        <article>
          <header className="article-hero-bleed bitcoin-core-article-hero long-road-cover-hero">
            <picture className="article-hero-background">
              <source
                media="(max-width: 840px)"
                srcSet={LONG_ROAD_ARTICLE_HERO_IMAGE_SMALL}
                type="image/webp"
              />
              <ZoomableImage
                src={LONG_ROAD_ARTICLE_HERO_IMAGE}
                srcSet={`${LONG_ROAD_ARTICLE_HERO_IMAGE_SMALL} 840w, ${LONG_ROAD_ARTICLE_HERO_IMAGE} 1774w`}
                sizes="(max-width: 760px) 100vw, 100vw"
                alt="A traveler leaves a limestone maze for a transparent Bitcoin Core machine overlooking the Adriatic Sea."
                width={1774}
                height={887}
                decoding="async"
                fetchPriority="high"
              />
            </picture>

            <div className="article-hero-content">
              <div className="article-hero-copy">
                <a
                  href={`${EN_BITCOIN_CORE_SERIES_PATH}#essays`}
                  className={`glimmer-button inline-flex min-h-10 items-center rounded-full border border-border/70 bg-background/82 px-4 text-sm font-medium text-muted-foreground backdrop-blur hover:bg-card hover:text-foreground ${liftHover}`}
                >
                  &larr; Bitcoin Core essays
                </a>

                <div className="mt-12 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-muted-foreground uppercase">
                  <span className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur">
                    Bitcoin Core
                  </span>
                  <time
                    className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur"
                    dateTime={LONG_ROAD_ARTICLE_DATE}
                  >
                    {LONG_ROAD_ARTICLE_DISPLAY_DATE}
                  </time>
                  <span className="surface-ring rounded-full bg-background/78 px-3 py-1 backdrop-blur">
                    {readingMinutes} min read
                  </span>
                </div>

                <h1 className="mt-8 max-w-[12ch] font-display text-5xl leading-[0.94] font-bold tracking-[-0.06em] text-balance text-foreground sm:text-7xl">
                  {article.title}
                </h1>
                <p className="mt-7 max-w-xl text-xl leading-8 text-pretty text-muted-foreground sm:text-2xl sm:leading-9">
                  {article.subtitle}
                </p>
                <p className="mt-5 text-sm font-medium text-muted-foreground">
                  By btcpavao
                </p>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <TechnicalArticleInfo
              language="en"
              published="August 5, 2026"
              updated="September 14, 2026 (editorial recommendation)"
              coreVersion="30.0"
              sourcePath="src/long-road-back-to-bitcoin-core.md"
              sources={[
                {
                  label: "Bitcoin Core documentation",
                  href: "https://github.com/bitcoin/bitcoin/tree/v30.0/doc",
                },
                {
                  label: "Bitcoin Core wallet source",
                  href: "https://github.com/bitcoin/bitcoin/tree/v30.0/src/wallet",
                },
                {
                  label: "Bitcoin Core releases",
                  href: "https://bitcoincore.org/en/releases/",
                },
              ]}
            />
            <ArticleContents className="article-shell mt-10" headings={headings} />
            <EssayKeyTakeaways essayId="en-core-long-road" className="article-shell mt-8" />

            <div data-reading-content className="article-shell learning-article-body bitcoin-core-article-body essay-prose long-road-article-body mt-10">
              {article.blocks.map((block, index) => {
                if (block.type === "heading") {
                  return (
                    <Fragment key={`${block.id}-${index}`}>
                      {block.text === "The BIP39 question" ? (
                        <EssayVisualBreak
                          essayId="en-core-long-road"
                          afterHeadingId="one-wallet-several-address-types"
                        />
                      ) : null}
                      {block.text === "Fewer clicks are not my definition of fewer assumptions" ? (
                        <ValueForValueInlineNote />
                      ) : null}
                      <EssaySectionHeading id={block.id} text={block.text} />
                    </Fragment>
                  )
                }

                if (block.type === "list") {
                  return (
                    <ul className="bitcoin-core-list" key={`list-${index}`}>
                      {block.items.map((item, itemIndex) => (
                        <li key={`${item}-${itemIndex}`}>
                          {renderLongRoadInline(item)}
                        </li>
                      ))}
                    </ul>
                  )
                }

                if (block.type === "quote") {
                  const updateHeading = "**September 2026 update**"
                  if (block.text.startsWith(updateHeading)) {
                    return (
                      <aside className="long-road-editorial-update my-8 rounded-[24px] border border-border/70 bg-primary/5 p-4 sm:p-6" key={`update-${index}`}>
                        <p><strong>September 2026 update</strong></p>
                        <p style={{ fontSize: "1rem", lineHeight: 1.75 }}>
                          {renderLongRoadInline(block.text.slice(updateHeading.length).trim())}
                        </p>
                      </aside>
                    )
                  }
                  return (
                    <blockquote
                      className="long-road-article-quote"
                      key={`quote-${index}`}
                    >
                      <p>{renderLongRoadInline(block.text)}</p>
                    </blockquote>
                  )
                }

                if (block.type === "visual") {
                  return (
                    <LongRoadArticleVisual
                      key={`visual-${block.number}`}
                      number={block.number}
                    />
                  )
                }

                if (block.type === "separator") {
                  return (
                    <hr
                      className="long-road-article-separator"
                      key={`separator-${index}`}
                    />
                  )
                }

                return (
                  <p key={`paragraph-${index}`}>
                    {renderLongRoadInline(block.text)}
                  </p>
                )
              })}
              {!articleSource ? <p>Loading article…</p> : null}
            </div>

            <ContextualNextSteps
              variant="custody-and-vault"
              className="article-shell mt-14"
              selfGuidedHeading="Take the direct route back to Bitcoin Core."
              selfGuidedCopy="Work through the 12-milestone curriculum or test Vault and Node on generic laptops at your own pace. Every guide, image, and essay stays free."
              selfGuidedPrimary={{
                label: "Open the free 12-milestone Bitcoin Core curriculum →",
                href: EN_BITCOIN_CORE_CURRICULUM_PATH,
              }}
              selfGuidedSecondary={{
                label: "Download open-source Vault & Node ISOs →",
                href: DEBIAN_IMAGES_PATH,
              }}
              guidedEyebrow="Work With Me · Settled in BTC"
              guidedHeading="Want to test this architecture together and align your household plan?"
              guidedCopy="If you want a calm second set of eyes on your Bitcoin Core rollout, migration from hardware wallets, or debt-free Bitcoin Standard cash flow, book a 75-minute diagnostic or private 1-on-1 implementation."
              guidedPrimary={{
                label: "Book a 75-min custody & standard diagnostic",
                href: "/work-with-me/#diagnostic",
              }}
              guidedSecondary={{
                label: "Explore private 1-on-1 Vault setup →",
                href: "/work-with-me/#private-vault",
              }}
            />

            <CustodyFragilityCheck className="article-shell mt-14" />

            <section className="article-shell mt-14">
              <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-foreground">
                Keep reading
              </h2>
              <nav
                aria-label="Keep reading"
                className="mt-4 grid gap-3 sm:grid-cols-2"
              >
                <a
                  href={`${EN_BITCOIN_CORE_SERIES_PATH}#essays`}
                  className={`glimmer-button surface-shadow-soft rounded-[24px] bg-card/82 p-5 hover:bg-card sm:p-6 ${liftHover}`}
                >
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    Series
                  </span>
                  <span className="mt-3 block font-display text-xl font-bold tracking-[-0.04em] text-balance text-foreground">
                    All Bitcoin Core essays
                  </span>
                </a>
                <a
                  href={EN_BITCOIN_CORE_CURRICULUM_PATH}
                  className={`glimmer-button surface-shadow-soft rounded-[24px] bg-card/82 p-5 hover:bg-card sm:p-6 ${liftHover}`}
                >
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                    Next step
                  </span>
                  <span className="mt-3 block font-display text-xl font-bold tracking-[-0.04em] text-balance text-foreground">
                    Start the Self-Custody Curriculum
                  </span>
                </a>
              </nav>
            </section>
          </div>
        </article>
      </main>
      <ValueForValueReaderBar />
      <BitcoinCoreBackToTop />
    </PageChrome>
  )
}

const DebianImageReviewPage = lazy(() =>
  import("@/debian-image-review").then((module) => ({
    default: module.DebianImageReviewPage,
  }))
)

const DebianImagesPage = lazy(() =>
  import("@/debian-images").then((module) => ({
    default: module.DebianImagesPage,
  }))
)

const PublishedArticleRoute = lazy(() =>
  import("@/published-article").then((module) => ({
    default: module.PublishedArticleRoute,
  }))
)

function HomePage() {
  return (
    <Suspense fallback={null}>
      <Homepage />
    </Suspense>
  )
}

export function App({
  initialPath,
  initialBitcoinCoreArticleSource = "",
  initialLongRoadArticleSource = "",
  initialBip39ArticleSource = "",
}: {
  initialPath?: string
  initialBitcoinCoreArticleSource?: string
  initialLongRoadArticleSource?: string
  initialBip39ArticleSource?: string
} = {}) {
  const currentPath = initialPath
    ? normalizePath(initialPath)
    : getCurrentPath()

  if (publishedArticlePaths.includes(currentPath)) {
    return (
      <Suspense fallback={null}>
        <PublishedArticleRoute path={currentPath} />
      </Suspense>
    )
  }
  if (currentPath === DEBIAN_IMAGE_VERIFICATION_PATH) {
    return (
      <Suspense fallback={null}>
        <DebianImageReviewPage />
      </Suspense>
    )
  }
  if (currentPath === DEBIAN_IMAGES_PATH) {
    return (
      <Suspense fallback={null}>
        <DebianImagesPage />
      </Suspense>
    )
  }

  if (currentPath === EN_BITCOIN_CORE_CURRICULUM_PATH) {
    return (
      <Suspense fallback={null}>
        <BitcoinCoreCurriculumEnPage />
      </Suspense>
    )
  }

  if (currentPath === EN_BITCOIN_CORE_SERIES_PATH) {
    return <BitcoinCoreSeriesPage />
  }

  if (currentPath === START_HERE_PATH) {
    return (
      <Suspense fallback={null}>
        <BitcoinCoreStartPage />
      </Suspense>
    )
  }

  if (currentPath === BITCOIN_CORE_WALLET_GUIDE_PATH) {
    return (
      <Suspense fallback={null}>
        <BitcoinCoreWalletGuidePage />
      </Suspense>
    )
  }

  if (currentPath === EN_BITCOIN_CORE_ENTROPY_ARTICLE_PATH) {
    return (
      <BitcoinCoreArticlePage
        initialArticleSource={initialBitcoinCoreArticleSource}
      />
    )
  }

  if (currentPath === LONG_ROAD_BITCOIN_CORE_ARTICLE_PATH) {
    return (
      <LongRoadArticlePage
        initialArticleSource={initialLongRoadArticleSource}
      />
    )
  }

  if (currentPath === MULTISIG_NOT_DOLLAR_AMOUNT_ARTICLE_PATH) {
    return <MultisigArticlePage />
  }

  if (currentPath === BIP39_WRONG_THING_ARTICLE_PATH) {
    return <Bip39ArticlePage initialArticleSource={initialBip39ArticleSource} />
  }

  if (currentPath === "/") {
    return <HomePage />
  }

  if (currentPath === WORK_WITH_ME_PATH) {
    return (
      <Suspense fallback={null}>
        <WorkWithMePage />
      </Suspense>
    )
  }

  if (currentPath === MEDIA_PATH) {
    return (
      <Suspense fallback={null}>
        <MediaPage />
      </Suspense>
    )
  }

  return (
    <Suspense fallback={null}>
      <NotFoundPage />
    </Suspense>
  )
}

export default App
