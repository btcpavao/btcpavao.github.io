import { useEffect, useState } from "react"
import { ArrowRight, ArrowUpRight, Mic, Play, PlayCircle, ShieldCheck } from "lucide-react"

import { ContextualNextSteps } from "@/components/contextual-next-steps"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { findContentByPath } from "@/content-registry"
import {
  BITCOIN_CORE_WALLET_GUIDE_PATH,
  DEBIAN_IMAGE_VERIFICATION_PATH,
  EN_BITCOIN_CORE_CURRICULUM_PATH,
  MEDIA_PATH,
  WORK_WITH_ME_PATH,
} from "@/routes"
import {
  AUTHOR_ROLE_TITLE,
  PODCAST_EP341_SAIFEDEAN_URL,
  PODCAST_EP341_YOUTUBE_URL,
  SITE_URL,
} from "@/site-config"

type TechnicalDemo = {
  id: string
  category: string
  title: string
  description: string
  interactiveHref: string
  interactiveLabel: string
  watchUrl: string | null
}

/* <!-- CONFIG: Drop a YouTube watchUrl (e.g. "https://www.youtube.com/watch?v=...") into any item below to immediately activate its live video link --> */
const TECHNICAL_DEMOS: TechnicalDemo[] = [
  {
    id: "pgp-sha256-provenance",
    category: "Provenance & Build Audit",
    title: "PGP & SHA-256 Verification for Debian Vault & Node ISOs",
    description:
      "Confirm the 40-character signing key fingerprint, verify SHA256SUMS.asc, and inspect upstream Debian 13, Bitcoin Core 32.1, and KeePassXC 2.8.0 (upstream AppImage in Vault v0.9.0) files before flashing a USB drive.",
    interactiveHref: DEBIAN_IMAGE_VERIFICATION_PATH,
    interactiveLabel: "Open verification guide",
    watchUrl: null,
  },
  {
    id: "air-gapped-psbt-flow",
    category: "Two-Machine Signing",
    title: "Watch-Only Node to Offline RAM-Only Vault PSBT Signing",
    description:
      "Build an unsigned PSBT on the online watch-only Node, verify and sign strictly in volatile RAM on the air-gapped Vault, and broadcast cleanly without exposing keys.",
    interactiveHref: `${EN_BITCOIN_CORE_CURRICULUM_PATH}?setup=vault-node#lesson/first-offline-signed-transaction`,
    interactiveLabel: "Open interactive walkthrough",
    watchUrl: null,
  },
  {
    id: "gpg-keepassxc-backup",
    category: "Encrypted Backups",
    title: "AES-256 OpenPGP + KeePassXC Passphrase Clean-Hardware Restore",
    description:
      "Separate high-entropy passphrases from machine-readable encrypted wallet backups and test end-to-end restoration on a clean machine.",
    interactiveHref: BITCOIN_CORE_WALLET_GUIDE_PATH,
    interactiveLabel: "Open Core 32.1 wallet manual",
    watchUrl: null,
  },
  {
    id: "family-continuity-runbook",
    category: "Heir Continuity",
    title: "Zero-Secret Family Inheritance Runbook & Spouse Recovery Drill",
    description:
      "Build a printable recovery playbook so trusted family members can restore without third-party cosigners or raw secrets inside wills.",
    interactiveHref: `${EN_BITCOIN_CORE_CURRICULUM_PATH}#curriculum-runbook-builder`,
    interactiveLabel: "Build recovery runbook",
    watchUrl: null,
  },
]

const EPISODE_341_TAKEAWAYS = [
  "Why storing long-term Bitcoin with plain Bitcoin Core on an ordinary, locally bought business laptop removes Bitcoin-branded shipping trails and hardware-wallet vendor dependencies.",
  "Why BIP39 mnemonic seed rituals made the wrong thing human-readable, and how encrypted machine-readable wallet backups with separated high-entropy passphrases compare.",
  "Why dedicated, single-purpose offline signing and online watch-only validation machines outperform general-purpose daily devices.",
  "How to evaluate multisig from first principles by distinguishing genuine shared authorization needs from security theater.",
  "Why third-party custodians, KYC coordinator databases, and shipping trails create avoidable long-term honeypots.",
  "Why leverage, lending, and speculative gambling remain the fastest ways holders destroy otherwise solid Bitcoin stacks.",
] as const

function setMeta(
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

function setCanonical(href: string) {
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

export function MediaPage() {
  const [videoLoaded, setVideoLoaded] = useState(false)

  useEffect(() => {
    const entry = findContentByPath(MEDIA_PATH)
    if (!entry) return
    const url = `${SITE_URL}${MEDIA_PATH}`

    document.documentElement.lang = "en"
    document.title = entry.title
    setCanonical(url)
    setMeta("name", "description", entry.description)
    setMeta("property", "og:type", "website")
    setMeta("property", "og:title", entry.title)
    setMeta("property", "og:description", entry.description)
    setMeta("property", "og:url", url)
    setMeta("name", "twitter:title", entry.title)
    setMeta("name", "twitter:description", entry.description)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main-content">
        <section className="page-hero-bleed relative isolate overflow-hidden border-b border-border/60">
          <picture className="home-hero-background pointer-events-none absolute inset-0 -z-20">
            <source
              srcSet="/homepage-hero-v2-840.webp 840w, /homepage-hero-v2.webp 1774w"
              sizes="100vw"
              type="image/webp"
            />
            <img
              src="/homepage-hero-v2.webp"
              alt="Bitcoin Standard and Bitcoin Core media demonstrations and interviews."
              width={1774}
              height={887}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div
            className="home-hero-fade pointer-events-none absolute inset-0 -z-10"
            aria-hidden="true"
          />

          <div className="home-hero-copy relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
              {AUTHOR_ROLE_TITLE} · Media &amp; Proof
            </p>
            <h1 className="mt-5 max-w-[18ch] font-display text-4xl leading-[0.98] font-bold tracking-[-0.05em] text-balance sm:text-6xl lg:text-[4.25rem]">
              Interviews, Custody Debates &amp; Over-the-Shoulder Walkthroughs.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
              Long-form discussions and technical walkthroughs showing how
              sovereign Bitcoin Core custody works on generic hardware, without
              proprietary signing devices or third-party trust.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                size="lg"
                className="h-auto min-h-12 max-w-full whitespace-normal rounded-full px-6 py-3 text-center"
              >
                <a href="#ep-341">
                  Watch Episode 341
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-auto min-h-12 max-w-full whitespace-normal rounded-full bg-background/85 px-6 py-3 text-center backdrop-blur-sm"
              >
                <a href={WORK_WITH_ME_PATH}>Work With Me (1-on-1 &amp; Cohort)</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Appearance: Episode 341 */}
        <section
          id="ep-341"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
        >
          <article className="rounded-[32px] border border-primary/45 bg-card/95 p-6 shadow-soft sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/14 px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-primary uppercase">
                <Mic className="size-3.5" aria-hidden="true" />
                Featured Appearance · Episode 341
              </span>
              <span className="font-mono text-xs font-semibold text-muted-foreground">
                The Bitcoin Standard Podcast · September 1, 2026
              </span>
            </div>

            <h2 className="mt-5 max-w-[26ch] font-display text-3xl leading-[1.06] font-bold tracking-[-0.04em] sm:text-4xl">
              The Bitcoin Standard Podcast — Episode 341: Bitcoin Custody with
              Ben Westgate &amp; BTC Pavao
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
              Hosted by Dr. Saifedean Ammous. An unfiltered, first-principles
              conversation examining hardware-wallet vulnerabilities, generic
              laptops running Bitcoin Core, BIP39 limitations, when multisig
              makes sense, and protecting long-term stacks from custody and
              leverage mistakes.
            </p>

            <div className="mt-7 overflow-hidden rounded-[24px] border border-border/80 bg-[#09213a] shadow-soft">
              <div className="relative aspect-video w-full">
                {videoLoaded ? (
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/sR6u0yeec6w?autoplay=1&rel=0"
                    title="The Bitcoin Standard Podcast — Episode 341: Bitcoin Custody with Ben Westgate & BTC Pavao"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setVideoLoaded(true)}
                    aria-label="Load and play The Bitcoin Standard Podcast Episode 341 video from youtube-nocookie.com"
                    className="group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_22%_18%,rgba(124,201,255,0.16),transparent_45%),radial-gradient(circle_at_82%_80%,rgba(247,147,26,0.16),transparent_48%),linear-gradient(135deg,#071526_0%,#0c2540_55%,#091c32_100%)] p-5 text-left text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:p-8"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 1200 675"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
                    >
                      <defs>
                        <pattern
                          id="ep341-studio-grid"
                          width="48"
                          height="48"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 48 0 L 0 0 0 48"
                            fill="none"
                            stroke="rgba(255,255,255,0.14)"
                            strokeWidth="1"
                          />
                        </pattern>
                      </defs>
                      <rect width="1200" height="675" fill="url(#ep341-studio-grid)" />
                      <path
                        d="M0 440 Q 150 385, 300 435 T 600 420 T 900 445 T 1200 410"
                        fill="none"
                        stroke="rgba(247,147,26,0.45)"
                        strokeWidth="2"
                      />
                      <path
                        d="M0 470 Q 180 510, 360 460 T 720 480 T 1080 455 T 1200 475"
                        fill="none"
                        stroke="rgba(124,201,255,0.38)"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <div className="relative flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-white">
                        <ShieldCheck className="size-3.5 text-[#7cc9ff]" aria-hidden="true" />
                        Privacy-First Embed · Zero Google Cookies Until Clicked
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-white/85">
                        THE BITCOIN STANDARD PODCAST · EP. 341
                      </span>
                    </div>
                    <div className="relative flex flex-col items-center justify-center gap-3 py-4 text-center">
                      <span className="grid size-16 place-items-center rounded-full bg-[var(--primary-button)] text-[var(--primary-button-foreground)] shadow-lg ring-4 ring-white/15 transition-[background-color,box-shadow] duration-200 group-hover:bg-[var(--primary-button-hover)] group-hover:ring-white/30 sm:size-20">
                        <Play className="ml-0.5 size-7 fill-current sm:size-8" aria-hidden="true" />
                      </span>
                      <span className="font-display text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">
                        Play Episode 341 Video
                      </span>
                    </div>
                    <p className="relative text-xs leading-5 text-white/78 sm:text-sm">
                      Click to stream Episode 341 via{" "}
                      <code className="font-mono text-white">youtube-nocookie.com</code>{" "}
                      with zero external requests on initial page load.
                    </p>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-auto min-h-12 max-w-full whitespace-normal rounded-full px-6 py-3 text-center"
              >
                <a
                  href={PODCAST_EP341_YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PlayCircle className="size-4 shrink-0" aria-hidden="true" />
                  Watch on YouTube
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-auto min-h-12 max-w-full whitespace-normal rounded-full px-6 py-3 text-center"
              >
                <a
                  href={PODCAST_EP341_SAIFEDEAN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Listen on Saifedean.com
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </Button>
            </div>

            <div className="mt-8 border-t border-border/70 pt-7">
              <h3 className="font-display text-lg font-bold tracking-[-0.02em]">
                Key Takeaways Covered in Episode 341
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {EPISODE_341_TAKEAWAYS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 rounded-2xl border border-border/65 bg-background/90 p-4 text-sm leading-6 text-muted-foreground sm:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </section>

        {/* Extensible Technical Demo Grid */}
        <section
          id="demos"
          className="scroll-mt-24 border-y border-border/60 bg-card/45"
        >
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
                Interactive Walkthroughs &amp; Verification Labs
              </p>
              <h2 className="mt-3 font-display text-3xl leading-[1.04] font-bold tracking-[-0.045em] sm:text-4xl">
                Step-by-Step Core Workflows You Can Run Today
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                Follow live interactive labs, Core 32.1 manual procedures, and
                source-verification guides designed around generic Debian
                hardware.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {TECHNICAL_DEMOS.map((demo) => (
                <article
                  key={demo.id}
                  className="flex flex-col justify-between rounded-[28px] border border-border/80 bg-background/95 p-6 shadow-soft sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-primary uppercase">
                        {demo.category}
                      </span>
                      {demo.watchUrl ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/14 px-3 py-1 font-mono text-[11px] font-semibold text-primary">
                          Video Live
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-4 font-display text-xl leading-tight font-bold tracking-[-0.025em]">
                      {demo.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                      {demo.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/60 pt-4">
                    {demo.watchUrl ? (
                      <Button asChild size="sm" className="min-h-10 rounded-full px-4">
                        <a
                          href={demo.watchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Watch video demo
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      </Button>
                    ) : null}
                    <a
                      href={demo.interactiveHref}
                      className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-primary/45 underline-offset-4 hover:text-primary"
                    >
                      {demo.interactiveLabel}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <ContextualNextSteps variant="custody-and-vault" />
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
