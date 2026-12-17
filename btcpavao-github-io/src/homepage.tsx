import { CredibilityStrip } from "@/components/credibility-strip"
import { DebianImagesNotice } from "@/components/debian-images-notice"
import { SovereignCoreSchematic } from "@/components/sovereign-core-schematic"
import { useEffect, useState, type ReactNode } from "react"
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Building2,
  Check,
  KeyRound,
  RefreshCcw,
  Users,
  type LucideIcon,
} from "lucide-react"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { contentRegistry, findContentByPath } from "@/content-registry"
import {
  BITCOIN_CORE_WALLET_GUIDE_PATH,
  EN_BITCOIN_CORE_CURRICULUM_PATH,
  EN_BITCOIN_CORE_SERIES_PATH,
  LONG_ROAD_BITCOIN_CORE_ARTICLE_PATH,
  MEDIA_PATH,
  START_HERE_PATH,
  WORK_WITH_ME_PATH,
} from "@/routes"
import { AUTHOR_ROLE_TITLE } from "@/site-config"

const PRACTICAL_BITCOIN_STANDARD_URL =
  "https://btcpavao.gitbook.io/practical-bitcoin-standard/"

const pathTopics = [
  {
    eyebrow: "Path one · Advisory & Diagnostics",
    title: "Run your life on a debt-free Bitcoin standard",
    description:
      "Align household cash flow, zero debt, and long-term custody under clear rules. Build coherent household or treasury discipline for zero-based cash flow and long-term conviction.",
    topics: [
      "Zero-based budgeting, liquidity buffers, and treasury discipline",
      "Debt elimination—Bitcoin and leverage do not mix",
      "Block-normalized power-law conviction across market cycles",
      "Household financial rules couples actually follow",
      "60–75 min private Diagnostic + 24-hour written roadmap",
    ],
    cta: "Book 1-on-1 Diagnostic Session",
    href: `${WORK_WITH_ME_PATH}#diagnostic`,
    icon: RefreshCcw,
  },
  {
    eyebrow: "Path two · Open Curriculum & Implementation",
    title: "Master Bitcoin Core—or deploy 1-on-1",
    description:
      "Replace single-vendor signing gadgets with auditable Debian and Bitcoin Core workflows. Learn verified Debian Linux, disposable practice wallets, and recovery drills—or implement Vault & Node together 1-on-1.",
    topics: [
      "Threat-model the failures you actually need to survive",
      "Verify Debian Vault & Node ISOs via OpenPGP + SHA-256",
      "Prove clean-hardware recovery before touching real funds",
      "Air-gap signing with watch-only Node + live-RAM Vault PSBTs",
      "Produce a plain-English Spouse / Heir Recovery Runbook",
    ],
    cta: "Private 1-on-1 Vault Implementation",
    href: `${WORK_WITH_ME_PATH}#private-vault`,
    icon: KeyRound,
  },
]

const custodySteps = ["Understand", "Test", "Recover", "Separate", "Review"]

const coreStages = [
  {
    title: "Define your threat model",
    copy: "Name the failures you actually need to survive—device loss, fire, coercion, inheritance, or theft—before choosing software.",
  },
  {
    title: "Choose verifiable tools first",
    copy: "Start directly with Bitcoin Core and generic Debian hardware instead of opaque proprietary firmware. Running your own node is part of trusting nothing.",
  },
  {
    title: "Master one disposable wallet",
    copy: "Create, encrypt, receive, and spend inside one practice wallet using valueless test coins until every button and warning makes sense.",
  },
  {
    title: "Prove backup and recovery repeatedly",
    copy: "Destroy the practice environment, restore from your encrypted backup + passphrase, and spend again. Make recovery boring before trusting a sat.",
  },
  {
    title: "Separate watch-only Node from offline Vault",
    copy: "Keep balance tracking and unsigned PSBT creation online, while wallet creation and private signing happen strictly offline in volatile memory.",
  },
  {
    title: "Earn any extra policy complexity",
    copy: "Multisig solves shared authorization—not bad backups. Only add threshold scripts when you can name the exact risk they remove.",
  },
]

const audiences: Array<{
  title: string
  copy: string
  icon: LucideIcon
}> = [
  {
    title: "Long-term holders",
    copy: "Replace seed-phrase anxiety and hardware-wallet lock-in with plain Bitcoin Core, verified Linux, and backups you have actually restored.",
    icon: KeyRound,
  },
  {
    title: "Couples and families",
    copy: "Turn fragile single-person trivia into clear household budgets and documented recovery procedures your partner can execute under pressure.",
    icon: Users,
  },
  {
    title: "Companies and treasuries",
    copy: "Establish clean Bitcoin Standard treasury habits, transparent signing authority, and self-verified custody without fragile vendor dependencies.",
    icon: Building2,
  },
]

const latestPosts = contentRegistry
  .filter(
    (entry) =>
      entry.locale === "en" &&
      entry.contentType === "article" &&
      entry.status === "published" &&
      entry.publishedAt
  )
  .sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)))
  .slice(0, 3)
  .map((entry) => ({
    category: entry.section.startsWith("core") ? "Bitcoin Core" : "Writing",
    date: new Intl.DateTimeFormat("en-US", {
      dateStyle: "long",
      timeZone: "UTC",
    }).format(new Date(`${entry.publishedAt}T00:00:00Z`)),
    title: entry.title.replace(/ \| BTC Pavao$/, ""),
    copy: entry.description,
    href: entry.path,
  }))

const projects = [
  {
    title: "Saifedean.com",
    label: "Education operations",
    copy: "Contributed to the platform operations and systems delivering Bitcoin and Austrian economics education.",
    href: "https://saifedean.com",
    logo: "/project-logos/saifedean.avif",
  },
  {
    title: "TheSaifHouse.com",
    label: "Publishing operations",
    copy: "Contributed to the publishing workflows, storefront logistics, and customer operations.",
    href: "https://thesaifhouse.com",
    logo: "/project-logos/the-saif-house.png",
  },
  {
    title: "TwentyOne.World",
    label: "Community operations",
    copy: "Contributing to operational tooling for local Bitcoin communities and peer coordination.",
    href: "https://twentyone.world",
    logo: "/project-logos/twentyone-world-v2.svg",
  },
  {
    title: "Practical Bitcoin Standard",
    label: "Open writing",
    copy: "Open handbook on applying Bitcoin monetary principles to daily budgeting, business, and long-term planning.",
    href: PRACTICAL_BITCOIN_STANDARD_URL,
    logo: "/project-logos/practical-bitcoin-standard.png",
  },
]

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
      {children}
    </p>
  )
}

function SectionIntro({
  eyebrow,
  title,
  copy,
  className = "",
}: {
  eyebrow: string
  title: string
  copy?: string
  className?: string
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 font-display text-3xl leading-[1.02] font-bold tracking-[-0.045em] text-foreground sm:text-5xl">
        {title}
      </h2>
      {copy ? (
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
          {copy}
        </p>
      ) : null}
    </div>
  )
}

function setMeta(
  attribute: "name" | "property",
  key: string,
  content: string
) {
  const element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  )
  if (element) element.content = content
}

export function Homepage() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const { title, description } = findContentByPath("/")!

    document.documentElement.lang = "en"
    document.title = title
    setMeta("name", "description", description)
    setMeta("property", "og:title", title)
    setMeta("property", "og:description", description)
    setMeta("name", "twitter:title", title)
    setMeta("name", "twitter:description", description)

    const handleScroll = () => setShowBackToTop(window.scrollY > 480)

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  function scrollToTop() {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })
  }

  return (
    <div
      id="top"
      className="home-page min-h-screen bg-background text-foreground"
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main-content">
        <section className="home-hero relative isolate overflow-hidden">
          <picture className="home-hero-background absolute inset-0 -z-20">
            <source
              srcSet="/homepage-hero-v2-840.webp 840w, /homepage-hero-v2.webp 1774w"
              sizes="100vw"
              type="image/webp"
            />
            <img
              src="/homepage-hero-v2.webp"
              alt="A person reviews a plan beside a transparent blue-and-gold computing structure on a sunlit Adriatic terrace."
              width="1774"
              height="887"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div
            className="home-hero-fade absolute inset-0 -z-10"
            aria-hidden="true"
          />

          <div className="mx-auto flex min-h-[37rem] max-w-7xl items-center px-4 py-14 sm:min-h-[40rem] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="home-hero-copy max-w-4xl">
              <Eyebrow>
                {AUTHOR_ROLE_TITLE}
              </Eyebrow>
              <h1 className="mt-5 max-w-[20ch] font-display text-4xl leading-[0.98] font-bold tracking-[-0.05em] text-balance sm:text-6xl lg:text-[4.15rem]">
                Sovereign Bitcoin Self-Custody Without Hardware Wallets,
                Proprietary Firmware, or Third-Party Custodians.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
                First-principles Bitcoin Core education, auditable Debian{" "}
                <code className="font-mono text-[0.9em] text-foreground">Vault</code> &amp;{" "}
                <code className="font-mono text-[0.9em] text-foreground">Node</code>{" "}
                environments with published build recipes, source provenance,
                and SHA-256 manifests on generic hardware, and private 1-on-1
                implementation for holders who refuse closed-source chips and KYC
                honeypots.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button
                  asChild
                  size="lg"
                  className="h-auto min-h-12 max-w-full whitespace-normal rounded-full px-6 py-3 text-center"
                >
                  <a href={WORK_WITH_ME_PATH}>
                    Work With Me (1-on-1 &amp; Vault Setup)
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-auto min-h-12 max-w-full whitespace-normal rounded-full bg-background/85 px-6 py-3 text-center backdrop-blur-sm"
                >
                  <a href={EN_BITCOIN_CORE_CURRICULUM_PATH}>
                    Start Free Bitcoin Core Course &amp; Guides
                  </a>
                </Button>
              </div>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
                The Red Hat model for sovereign Bitcoin: every essay,
                18-lesson course, Core 32.1 manual, and Debian ISO is 100% free
                and open forever. Private 1-on-1 advisory &amp; implementation
                are denominated in USD and settled in BTC.
              </p>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <CredibilityStrip />
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-16 lg:px-8">
          <SovereignCoreSchematic compact />
        </div>

        <section className="px-4 sm:px-6 lg:px-8">
          <div className="principles-panel mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[36px] px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:px-14 lg:py-16">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-white/62 uppercase">
                First principles
              </p>
              <h2 className="mt-4 max-w-[15ch] font-display text-3xl leading-[1.02] font-bold tracking-[-0.045em] text-white sm:text-5xl">
                Simplicity is fewer assumptions—not fewer clicks.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-white/76 sm:text-lg">
              <p>
                Hardware wallets get discontinued. Seed-phrase apps rewrite
                defaults. Vendors change direction or lock you into their stack.
              </p>
              <p>Cryptographic verification and boring, open standards endure.</p>
              <p className="font-medium text-white">
                Everything here starts by removing hidden trust and proving
                full recovery on worthless test coins before real savings enter
                the picture.
              </p>
            </div>
          </div>
        </section>

        <section
          id="bitcoin-standard"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <SectionIntro
            eyebrow="Two connected paths"
            title="Secure your Bitcoin. Structure your life around it."
            copy="Custody without financial clarity leads to panic selling; financial clarity without real custody leaves you exposed. Both paths share one rule: understand every layer you rely on."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {pathTopics.map((path, index) => {
              const Icon = path.icon
              return (
                <Card
                  key={path.title}
                  id={
                    index === 0
                      ? "bitcoin-standard-advisory"
                      : "bitcoin-core-path"
                  }
                  className={`home-path-card scroll-mt-24 overflow-hidden rounded-[32px] py-0 shadow-[var(--shadow-border)] ${
                    index === 1 ? "home-path-card--core" : ""
                  }`}
                >
                  <CardContent className="flex h-full flex-col p-6 sm:p-9">
                    <div className="flex items-center justify-between gap-4">
                      <span className="grid size-12 place-items-center rounded-full bg-primary/12 text-primary">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <p className="text-xs font-semibold text-muted-foreground">
                        0{index + 1}
                      </p>
                    </div>
                    <Eyebrow>{path.eyebrow}</Eyebrow>
                    <h3 className="mt-4 max-w-[18ch] font-display text-3xl leading-[1.02] font-bold tracking-[-0.045em] sm:text-4xl">
                      {path.title}
                    </h3>
                    <p className="mt-5 text-base leading-8 text-muted-foreground">
                      {path.description}
                    </p>
                    <ul className="mt-7 grid gap-3" aria-label="Topics">
                      {path.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex gap-3 text-sm leading-6 text-muted-foreground"
                        >
                          <Check
                            className="mt-1 size-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      asChild
                      variant={index === 1 ? "default" : "outline"}
                      className="mt-8 h-auto min-h-11 max-w-full w-fit whitespace-normal rounded-full px-5 py-3 text-center"
                    >
                      <a
                        href={path.href}
                        target={
                          path.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          path.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        {path.cta}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
          <p className="mt-7 max-w-3xl text-sm leading-7 text-muted-foreground">
            Clear personal cash flow, zero debt, and an emergency runway come
            before optimizing custody. Steady your balance sheet first, then
            make self-custody boring.{" "}
            <a
              className="text-primary underline underline-offset-4"
              href={EN_BITCOIN_CORE_CURRICULUM_PATH}
            >
              Start free with the threat model
            </a>{" "}
            or{" "}
            <a
              className="text-primary underline underline-offset-4"
              href={WORK_WITH_ME_PATH}
            >
              compare private 1-on-1 options
            </a>
            .
          </p>
        </section>

        <section className="border-y border-border/60 bg-card/54">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <SectionIntro
              eyebrow="How we practice"
              title="Self-custody is a skill you test, not trivia you memorize."
              copy="Any custody setup that fails when a laptop dies, a passphrase changes, or an heir opens your notes isn't finished yet."
            />
            <div className="mt-8 grid gap-5 text-base leading-8 text-muted-foreground lg:grid-cols-2 lg:gap-12">
              <p>
                Skip trying to design a final vault on day one. Every serious
                habit here is built on disposable practice wallets and
                valueless test coins until restore drills feel routine.
              </p>
              <p>
                Once you can create, encrypt, delete, and cleanly restore one
                wallet on demand, adding offline signing or shared policies stops
                feeling intimidating—it becomes ordinary engineering.
              </p>
            </div>

            <ol className="custody-progression mt-12 grid gap-3 sm:grid-cols-5">
              {custodySteps.map((step, index) => (
                <li
                  key={step}
                  className="relative flex min-h-20 items-center gap-3 rounded-2xl bg-background px-4 py-4 shadow-[var(--shadow-border)] sm:flex-col sm:items-start sm:justify-center"
                >
                  <span className="text-xs font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-base font-bold">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="bitcoin-core"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-20">
            <div>
              <SectionIntro
                eyebrow="The 6-stage curriculum"
                title="One path from threat model to offline signing."
                copy="Eighteen structured lessons move in strict sequence: understand threats first, verify your OS second, prove single-wallet recovery repeatedly, and only then separate online coordination from offline signing."
              />
              <figure className="mt-10 rounded-[32px] bg-card p-2 shadow-[var(--shadow-border)]">
                <picture>
                  <source
                    srcSet="/bitcoin-core-entropija-09-840.webp 840w, /bitcoin-core-entropija-09.webp 1672w"
                    sizes="(max-width: 1023px) calc(100vw - 3rem), 34vw"
                    type="image/webp"
                  />
                  <img
                    src="/bitcoin-core-entropija-09.webp"
                    alt="A blue-and-gold branching key structure grows from one glowing root in Adriatic limestone."
                    width="1672"
                    height="2090"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full rounded-[24px] object-cover"
                  />
                </picture>
              </figure>
            </div>

            <ol className="divide-y divide-border/70 border-y border-border/70">
              {coreStages.map((stage, index) => (
                <li
                  key={stage.title}
                  className="grid gap-3 py-6 sm:grid-cols-[76px_minmax(0,1fr)] sm:gap-6 sm:py-8"
                >
                  <span className="font-display text-sm font-bold text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-[-0.03em] sm:text-2xl">
                      {stage.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                      {stage.copy}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 lg:pl-[calc(41%+5rem)]">
            <Button asChild className="min-h-11 rounded-full px-5">
              <a href={EN_BITCOIN_CORE_CURRICULUM_PATH}>
                Open the 18-lesson course
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="min-h-11 rounded-full px-5"
            >
              <a href={EN_BITCOIN_CORE_SERIES_PATH}>
                Browse all Core resources
              </a>
            </Button>
          </div>
        </section>

        <section
          id="tutorials"
          className="scroll-mt-24 border-y border-border/60 bg-card/48"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <SectionIntro
              eyebrow="Hands-on tools & guides"
              title="Pick today’s practical starting point."
              copy="Try a 15-minute disposable Bitcoin Core session right now, or jump straight into the step-by-step desktop backup and recovery reference."
            />

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <a
                href={START_HERE_PATH}
                className="group flex min-h-[20rem] flex-col rounded-[32px] bg-background p-6 shadow-[var(--shadow-border)] transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:bg-card hover:shadow-[var(--shadow-border-hover)] active:translate-y-0 active:scale-[0.96] sm:p-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-primary/12 text-primary">
                    <KeyRound className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-card px-3 py-2 text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase shadow-[var(--shadow-border)]">
                    15-minute practice
                  </span>
                </div>
                <h3 className="mt-8 max-w-[18ch] font-display text-3xl leading-[1.02] font-bold tracking-[-0.045em] text-balance sm:text-4xl">
                  Quick Bitcoin Core practice
                </h3>
                <p className="mt-4 max-w-xl text-base leading-8 text-pretty text-muted-foreground">
                  Boot a clean temporary session on ordinary hardware, create a
                  disposable wallet, encrypt it, save the backup, and prove it
                  opens cleanly without putting real money at risk.
                </p>
                <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-7 text-sm font-semibold group-hover:text-primary">
                  Try the 15-min exercise
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </a>

              <a
                href={BITCOIN_CORE_WALLET_GUIDE_PATH}
                className="group flex min-h-[20rem] flex-col rounded-[32px] bg-background p-6 shadow-[var(--shadow-border)] transition-[background-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:bg-card hover:shadow-[var(--shadow-border-hover)] active:translate-y-0 active:scale-[0.96] sm:p-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-primary/12 text-primary">
                    <Check className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-card px-3 py-2 text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase shadow-[var(--shadow-border)]">
                    Desktop reference
                  </span>
                </div>
                <h3 className="mt-8 max-w-[20ch] font-display text-3xl leading-[1.02] font-bold tracking-[-0.045em] text-balance sm:text-4xl">
                  Wallet setup, backup & recovery
                </h3>
                <p className="mt-4 max-w-xl text-base leading-8 text-pretty text-muted-foreground">
                  Screenshot-by-screenshot reference for creating an encrypted
                  Bitcoin Core wallet, building AES-256 OpenPGP backups (with
                  optional second layer), and verifying every recovery
                  assumption.
                </p>
                <span className="mt-auto inline-flex min-h-11 items-center gap-2 pt-7 text-sm font-semibold group-hover:text-primary">
                  Open the wallet guide
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </section>

        <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
          <div className="mx-auto grid grid-cols-1 max-w-7xl overflow-hidden rounded-[36px] bg-card shadow-[var(--shadow-border),0_28px_80px_color-mix(in_oklab,var(--foreground)_10%,transparent)] lg:grid-cols-2">
            <picture className="min-h-[340px]">
              <source
                srcSet="/long-road-bitcoin-core-03-840.webp 840w, /long-road-bitcoin-core-03.webp 1774w"
                sizes="(max-width: 1023px) 100vw, 50vw"
                type="image/webp"
              />
              <img
                src="/long-road-bitcoin-core-03.webp"
                alt="A transparent blue-and-gold entropy machine mixes several streams in a sunlit Mediterranean hall."
                width="1774"
                height="997"
                loading="lazy"
                decoding="async"
                className="h-full min-h-[340px] w-full object-cover"
              />
            </picture>
            <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
              <Eyebrow>Why Bitcoin Core</Eyebrow>
              <h2 className="mt-4 font-display text-3xl leading-[1.02] font-bold tracking-[-0.045em] sm:text-5xl">
                Old-fashioned in the best possible way.
              </h2>
              <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground">
                <p>For custody, novelty is a liability. Legibility is the edge.</p>
                <p>
                  Bitcoin Core skips consumer gimmicks. In return, you get a
                  decades-old codebase built around explicit wallet creation,
                  full node verification, and direct cryptographic backups that
                  do not depend on a vendor surviving.
                </p>
                <p className="rounded-2xl bg-background p-5 text-sm leading-7 shadow-[var(--shadow-border)] sm:p-6">
                  Why generic laptops + Debian Stable? Because commoditized,
                  auditable Linux hardware keeps you free from supply-chain
                  specialties, proprietary firmware, and closed recovery flows.
                </p>
              </div>
              <Button
                asChild
                variant="link"
                className="mt-5 h-auto max-w-full w-fit justify-start whitespace-normal px-0 text-left"
              >
                <a href={LONG_ROAD_BITCOIN_CORE_ARTICLE_PATH}>
                  Read: The Long Road Back to Bitcoin Core
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="border-y border-border/60 bg-card/48">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <SectionIntro
              eyebrow="Who this is for"
              title="Built for responsibility that lasts across decades."
              copy="Whether you are securing personal savings, coordinating with a spouse, or running a company treasury, the system has to hold up on an ordinary Tuesday and under stress."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {audiences.map((audience) => {
                const Icon = audience.icon
                return (
                  <div
                    key={audience.title}
                    className="rounded-[28px] bg-background p-6 shadow-[var(--shadow-border)] sm:p-8"
                  >
                    <span className="grid size-11 place-items-center rounded-full bg-primary/12 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.035em]">
                      {audience.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {audience.copy}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><DebianImagesNotice /></div>

        <section
          id="writing"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionIntro
              eyebrow="Latest essays"
              title="Field notes on Bitcoin Core and self-custody."
              copy="Long-form essays challenging BIP39 orthodoxy, proprietary hardware wallets, multisig cargo cults, and untested backups."
            />
            <div
              className="flex max-w-xl flex-wrap gap-2"
              aria-label="Writing labels"
            >
              {[
                "Bitcoin Core",
                "Self-custody",
                "Backups & recovery",
              ].map((label) => (
                <span
                  key={label}
                  className="inline-flex min-h-10 items-center rounded-full bg-card px-4 text-xs font-semibold text-muted-foreground shadow-[var(--shadow-border)]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-x-8 border-y border-border/70 md:grid-cols-2">
            {latestPosts.map((post, index) => (
              <article
                key={post.href}
                className={`border-border/70 py-7 ${
                  index < latestPosts.length - 2 ? "md:border-b" : ""
                } ${index % 2 === 0 ? "md:pr-8" : "md:border-l md:pl-8"}`}
              >
                <a
                  href={post.href}
                  className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-muted-foreground uppercase">
                    <span className="text-primary">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <time>{post.date}</time>
                  </div>
                  <h3 className="mt-4 max-w-[27ch] font-display text-2xl leading-tight font-bold tracking-[-0.035em] group-hover:text-primary sm:text-3xl">
                    {post.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                    {post.copy}
                  </p>
                  <span className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold">
                    Read essay
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </a>
              </article>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Button
              asChild
              variant="outline"
              className="min-h-11 rounded-full px-5"
            >
              <a href={`${EN_BITCOIN_CORE_SERIES_PATH}#essays`}>
                Browse all 10 Bitcoin Core essays
              </a>
            </Button>
          </div>
        </section>

        <section
          id="about"
          className="scroll-mt-24 border-y border-border/60 bg-card/48"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 lg:px-8">
            <figure className="mx-auto aspect-square w-full max-w-[240px] self-start rounded-full bg-background p-2 shadow-[var(--shadow-border)] lg:mx-0">
              <img
                src="/pavao-profile.webp"
                alt="Pavao"
                width="400"
                height="400"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full rounded-full object-cover"
              />
            </figure>
            <div className="max-w-4xl">
              <Eyebrow>About Pavao · {AUTHOR_ROLE_TITLE}</Eyebrow>
              <h2 className="mt-4 max-w-[20ch] font-display text-3xl leading-[1.02] font-bold tracking-[-0.045em] sm:text-5xl">
                Six years operating on a Bitcoin standard and building verifiable
                Bitcoin Core workflows.
              </h2>
              <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
                <div className="space-y-5 text-base leading-8 text-muted-foreground">
                  <p>
                    I’m Pavao—a <strong className="font-semibold text-foreground">{AUTHOR_ROLE_TITLE}</strong>. Living on a full Bitcoin standard since 2020 and working for six years alongside Dr. Saifedean Ammous (<span className="text-foreground">saifedean.com</span> / <em>The Bitcoin Standard Podcast</em>, featured guest on{" "}
                    <a
                      href={`${MEDIA_PATH}#ep-341`}
                      className="font-semibold text-foreground underline decoration-primary/45 underline-offset-4 hover:text-primary"
                    >
                      Episode 341
                    </a>
                    ), I help serious holders, families, and treasuries eliminate hardware-wallet dependencies and KYC honeypots.
                  </p>
                  <p>
                    Every workflow here is built from the operator’s chair:
                    study Bitcoin Core directly, package minimal open-source
                    Debian <code className="font-mono text-[0.9em] text-foreground">Vault</code> and{" "}
                    <code className="font-mono text-[0.9em] text-foreground">Node</code> images around it, run
                    clean-hardware recovery drills, and document every step so
                    spouses and heirs can execute without vendor survival.
                  </p>
                </div>
                <ul className="space-y-3" aria-label="Operating principles">
                  <li className="rounded-2xl bg-background p-5 shadow-[var(--shadow-border)] sm:p-6">
                    <h3 className="font-display text-base font-bold tracking-[-0.02em] text-foreground">
                      0% Affiliates · 0% Sponsors · 0% KYC
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      Zero hardware-wallet kickbacks, zero paid sponsors, and
                      zero customer databases—so every custody architecture
                      choice stays 100% independent.
                    </p>
                  </li>
                  <li className="rounded-2xl bg-background p-5 shadow-[var(--shadow-border)] sm:p-6">
                    <h3 className="font-display text-base font-bold tracking-[-0.02em] text-foreground">
                      Clean-hardware recovery tested
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      Every guide, Debian image, and client setup is verified
                      end-to-end on generic off-the-shelf laptops before real
                      BTC ever moves.
                    </p>
                  </li>
                  <li className="rounded-2xl bg-background p-5 shadow-[var(--shadow-border)] sm:p-6">
                    <h3 className="font-display text-base font-bold tracking-[-0.02em] text-foreground">
                      Open core + private implementation
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      All education and Debian ISOs stay free forever. Engage{" "}
                      <a
                        href={WORK_WITH_ME_PATH}
                        className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                      >
                        1-on-1 or in a 12-seat cohort
                      </a>{" "}
                      when execution certainty matters most.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <SectionIntro
            eyebrow="Work and projects"
            title="Where these ideas run in production."
            copy="Projects spanning Bitcoin education, publishing, peer communities, and open standards."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="home-project group flex min-h-[260px] flex-col rounded-[28px] bg-card p-6 shadow-[var(--shadow-border)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <span className="flex h-12 items-center">
                  <img
                    src={project.logo}
                    alt=""
                    width="48"
                    height="48"
                    loading="lazy"
                    decoding="async"
                    className="project-logo-image size-12 object-contain"
                  />
                </span>
                <p className="mt-6 text-[11px] font-semibold text-primary uppercase">
                  {project.label}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.03em] group-hover:text-primary">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {project.copy}
                </p>
                <ArrowUpRight
                  className="mt-auto size-4 pt-5 text-muted-foreground group-hover:text-primary"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </section>

        <section
          id="work-with-me"
          className="scroll-mt-24 px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8"
        >
          <div className="final-cta mx-auto grid max-w-7xl grid-cols-1 gap-10 overflow-hidden rounded-[36px] px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-14 lg:py-16">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-white/62 uppercase">
                The Red Hat Model for Sovereign Bitcoin
              </p>
              <h2 className="mt-4 max-w-[18ch] font-display text-3xl leading-[1.02] font-bold tracking-[-0.045em] text-white sm:text-5xl">
                Build it yourself for free—or deploy it 1-on-1 with certainty.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/74 sm:text-lg">
                Every course lesson, Core 32.1 manual, and Debian ISO on this
                site stays 100% open. When you are securing meaningful savings
                and want live PGP verification, clean-hardware disaster recovery
                drills, and a plain-English heir runbook, work with me directly.
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/72">
                Choose private 1-on-1 Sovereign Vault implementation, a 60–75
                minute Custody &amp; Bitcoin Standard Diagnostic, or the
                12-seat Live Cohort Bootcamp. All engagements benchmarked in USD
                and settled in Bitcoin.
              </p>
              <p className="mt-6 text-sm text-white/60">
                Practical education and advisory. Not investment, legal, or tax
                advice.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <Button
                asChild
                size="lg"
                className="h-auto min-h-12 max-w-full whitespace-normal rounded-full bg-white px-6 py-3 text-center text-[#0d3153] hover:bg-white/90"
              >
                <a href={WORK_WITH_ME_PATH}>
                  Explore Work With Me
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-auto min-h-12 max-w-full whitespace-normal rounded-full border-white/28 bg-white/8 px-6 py-3 text-center text-white hover:bg-white/14 hover:text-white"
              >
                <a href={START_HERE_PATH}>Try 15-min Free Core Practice</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      {showBackToTop ? (
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="home-icon-button fixed right-4 z-50 size-11 rounded-full bg-background/92 shadow-[var(--shadow-border-hover)] backdrop-blur md:right-6"
          style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)" }}
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
        </Button>
      ) : null}
    </div>
  )
}
