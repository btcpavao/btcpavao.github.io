import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  LockKeyhole,
  ShieldCheck,
  Slash,
  Users,
} from "lucide-react"

import { CredibilityStrip } from "@/components/credibility-strip"
import { DEBIAN_IMAGES_PATH } from "@/components/debian-images-notice"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { SovereignCoreSchematic } from "@/components/sovereign-core-schematic"
import { Button } from "@/components/ui/button"
import { ZoomableImage } from "@/components/zoomable-image"
import { findContentByPath } from "@/content-registry"
import {
  BITCOIN_CORE_WALLET_GUIDE_PATH,
  EN_BITCOIN_CORE_CURRICULUM_PATH,
  MEDIA_PATH,
  RED_TEAM_PATH,
  SUPPORT_PATH,
  WORK_WITH_ME_PATH,
} from "@/routes"
import {
  AUTHOR_ROLE_TITLE,
  COHORT_WAITLIST_EMAIL,
  COHORT_WAITLIST_FORM_ACTION,
  DIAGNOSTIC_BOOKING_URL,
  FIT_CALL_BOOKING_URL,
  PGP_FINGERPRINT,
  PGP_PUBLIC_KEY_PATH,
  PGP_VERIFICATION_GUIDE_PATH,
  SIGNAL_CONTACT_HANDLE,
  SITE_URL,
} from "@/site-config"

const COMPARISON_ROWS = [
  {
    dimension: "Closed-Source Firmware / Secure Elements",
    sovereign:
      "None. 100% open-source Debian GNU/Linux and upstream Bitcoin Core 32.1.",
    hardwareWallets:
      "Dependence on Bitcoin-branded supply chains, vendor firmware updates, and specialized signing hardware",
    kycMultisig:
      "Relies on retail hardware wallets underneath a custodial or coordinator UI",
  },
  {
    dimension: "KYC & Customer Database Honeypot",
    sovereign:
      "Zero KYC. Two generic business laptops bought locally with zero Bitcoin footprint.",
    hardwareWallets:
      "Shipping address, email, phone, and IP captured in vendor CRM/e-commerce leaks",
    kycMultisig:
      "Mandatory KYC identity verification + permanent record of holdings & xpubs",
  },
  {
    dimension: "Physical Supply-Chain Footprint",
    sovereign:
      "Zero Bitcoin-branded parcels ever delivered to your home or office",
    hardwareWallets:
      "High: targeted branded packages and metal seed plates mailed to your home",
    kycMultisig: "High: branded hardware shipments plus linked identity records",
  },
  {
    dimension: "Ongoing Vendor Fees & Lock-in",
    sovereign:
      "$0 vendor fees. Runs on standard Debian Linux and upstream Bitcoin Core on commodity hardware you own.",
    hardwareWallets:
      "Forced firmware upgrades, discontinued models, or broken companion apps",
    kycMultisig:
      "$2,100–$7,500/year recurring subscriptions + coordinator platform dependency",
  },
  {
    dimension: "Build Provenance",
    sovereign:
      "Open build recipes built from upstream-verified Debian 13 and Bitcoin Core 32.1 packages, with signed Vault manifests and published source provenance",
    hardwareWallets:
      "Often non-reproducible, delayed verification, or opaque bootloader blobs",
    kycMultisig:
      "Proprietary coordinator web/mobile software with closed backend rules",
  },
  {
    dimension: "Family / Heir Recovery Independence",
    sovereign:
      "Live clean-hardware recovery drill + plain-English zero-secret family runbook",
    hardwareWallets:
      "Fragile seed cards sitting in a drawer without practiced recovery",
    kycMultisig:
      "Heirs dependent on third-party company survival, probate support, and legal clearance",
  },
] as const

const FAQS: ReadonlyArray<{
  question: string
  answer: ReactNode
}> = [
  {
    question:
      "Do I need Linux command-line mastery to run and maintain this?",
    answer:
      "No. You do not need to be a Linux sysadmin or developer. The dedicated Vault and Node environments pair Bitcoin Core's graphical interface with step-by-step checklists and guarded USB export tools. During implementation, we practice every signing, backup, and restore workflow together until daily operation and heir recovery feel straightforward.",
  },
  {
    question:
      "What hardware do I need to buy, and does it reveal I own Bitcoin?",
    answer:
      "Two standard, inexpensive off-the-shelf business laptops (for example, locally bought or refurbished 64-bit Intel/AMD Lenovo ThinkPads) plus ordinary USB flash drives. Zero Bitcoin-branded parcels arrive at your address, zero hardware-wallet company invoices exist in your email, and nothing in your shipping history signals Bitcoin ownership.",
  },
  {
    question: "How does Anchored Value-for-Value work in practice?",
    answer:
      "All benchmarks are stated in USD and settled in Bitcoin (on-chain or Lightning) after I deliver real outcomes. For the 75-min Diagnostic, we complete the session and written roadmap first, then you send what it was worth to you (typically $250–$400 in BTC/sats). For Private 1-on-1 Vault Implementation, a $400 booking deposit (paid in BTC after our 15-minute Fit Call confirms scope, and credited toward your final Value-for-Value settlement) locks your schedule and architecture prep. You settle the remaining Value-for-Value amount (typically $2,500–$5,000+ total in BTC) only after your system is live and recovery-tested.",
  },
  {
    question:
      "What happens to my family if something happens to me, or if you are unavailable in the future?",
    answer:
      "Your setup never depends on me or btcpavao.com existing ten years from now. Session 3 verifies a full from-scratch recovery on clean commodity hardware and produces a plain-English, zero-secret Spouse / Heir Recovery Protocol stored safely apart from your backups. Any competent person following standard Debian/GnuPG + Bitcoin Core instructions can recover without calling a vendor or lawyer.",
  },
  {
    question:
      "How does this protect against physical theft, fire, or coercion at one location compared to 2-of-3 multisig?",
    answer: (
      <>
        AES-256 OpenPGP wallet ciphertext backups are duplicated across separate
        physical locations while high-entropy KeePassXC passphrases live
        independently. Seizing one encrypted USB drive or the watch-only Node
        yields zero spending capability, and losing one location to fire or
        theft still leaves an off-site ciphertext copy + separated passphrase
        fully recoverable. When genuine multi-party spending authorization is
        required, I help you deploy native Bitcoin Core descriptor multisig with zero
        KYC coordinators. Read{" "}
        <a
          href="/bitcoin-core/three-hardware-wallets-twenty-backups/"
          className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
        >
          Three Hardware Wallets. Twenty Backups.
        </a>{" "}
        or test your assumptions on the{" "}
        <a
          href="/bitcoin-core/red-team/"
          className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
        >
          Custody Red-Team Audit
        </a>
        .
      </>
    ),
  },
  {
    question:
      "Can we review my existing hardware wallet or multisig setup before migrating?",
    answer:
      "Yes, and I never recommend rushing or importing old BIP39 seeds into a new Vault. Whether you start with a 75-minute Diagnostic or Session 1 of full implementation, we audit your current UTXOs, firmware/vendor exposure, and backup fragility first, then plan a staged, privacy-preserving on-chain move to clean Bitcoin Core custody.",
  },
]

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

export function WorkWithMePage() {
  const waitlistHeadingId = useId()
  const contactInputId = useId()
  const contactHelpId = useId()
  const contactErrorId = useId()
  const interestInputId = useId()
  const noteInputId = useId()

  const contactRef = useRef<HTMLInputElement>(null)
  const [contactHandle, setContactHandle] = useState("")
  const [interest, setInterest] = useState<"cohort" | "both">("cohort")
  const [contextNote, setContextNote] = useState("")
  const [websiteUrl, setWebsiteUrl] = useState("")
  const [contactTouched, setContactTouched] = useState(false)
  const [contactError, setContactError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [waitlistStatus, setWaitlistStatus] = useState<
    "idle" | "confirmed" | "error"
  >("idle")
  const [serverError, setServerError] = useState("")
  const [copiedFingerprint, setCopiedFingerprint] = useState(false)

  useEffect(() => {
    const entry = findContentByPath(WORK_WITH_ME_PATH)
    if (!entry) return
    const url = `${SITE_URL}${WORK_WITH_ME_PATH}`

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

    if (
      new URLSearchParams(window.location.search).get("waitlist") ===
      "confirmed"
    ) {
      setWaitlistStatus("confirmed")
    }
  }, [])

  function validateContact(value: string) {
    const trimmed = value.trim()
    if (!trimmed) {
      return "Please enter a valid email address or Signal handle."
    }
    if (trimmed.length < 3) {
      return "Please enter a valid email address or Signal handle."
    }
    if (trimmed.length > 180) {
      return "Contact handle must be 180 characters or fewer."
    }
    return ""
  }

  async function handleWaitlistSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const err = validateContact(contactHandle)
    setContactTouched(true)
    setContactError(err)
    setServerError("")
    if (err) {
      contactRef.current?.focus()
      return
    }
    if (contextNote.trim().length > 400) {
      setWaitlistStatus("error")
      setServerError("Optional notes must be 400 characters or fewer.")
      return
    }

    setSubmitting(true)
    try {
      const endpoint = COHORT_WAITLIST_FORM_ACTION || "/api/cohort-waitlist"
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          contact: contactHandle.trim(),
          interest,
          notes: contextNote.trim(),
          source_page: WORK_WITH_ME_PATH,
          website_url: websiteUrl,
        }),
      })
      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean
        message?: string
      } | null

      if (!response.ok || !payload?.ok) {
        setWaitlistStatus("error")
        setServerError(
          payload?.message ??
            "Could not record your waitlist request right now. Please use the direct PGP email link below."
        )
        return
      }

      setWaitlistStatus("confirmed")
      setContactHandle("")
      setContextNote("")
      setContactTouched(false)
      setContactError("")
    } catch {
      setWaitlistStatus("error")
      setServerError(
        "Network error submitting the form. Use the direct PGP email link below."
      )
    } finally {
      setSubmitting(false)
    }
  }

  async function copyFingerprint() {
    try {
      await navigator.clipboard.writeText(PGP_FINGERPRINT)
      setCopiedFingerprint(true)
      window.setTimeout(() => setCopiedFingerprint(false), 2200)
    } catch {
      setCopiedFingerprint(false)
    }
  }

  const staticFallbackMailto = `mailto:${COHORT_WAITLIST_EMAIL}?subject=${encodeURIComponent("Sovereign Core Live Cohort Waitlist")}&body=${encodeURIComponent("Please notify me when seats open for the next 12-person Sovereign Core Cohort.\n\nPreferred contact (Email or Signal): \nSetup goal (no secrets or balances): ")}`

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main-content">
        {/* Section 1: Hero & Red Hat Model */}
        <section className="page-hero-bleed relative isolate overflow-hidden border-b border-border/60">
          <picture className="home-hero-background pointer-events-none absolute inset-0 -z-20">
            <source
              srcSet="/software/illustrations/origin/two-computer-workbench-640.webp 640w, /software/illustrations/origin/two-computer-workbench.webp 1200w"
              sizes="100vw"
              type="image/webp"
            />
            <img
              src="/software/illustrations/origin/two-computer-workbench.webp"
              alt="Two dedicated Debian computers (online watch-only Node and offline RAM-only Vault) with a USB transfer drive between them."
              width={1200}
              height={800}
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
              {AUTHOR_ROLE_TITLE} · Private Advisory &amp; Implementation
            </p>
            <h1 className="mt-5 max-w-[18ch] font-display text-4xl leading-[0.98] font-bold tracking-[-0.05em] text-balance sm:text-6xl lg:text-[4.25rem]">
              The Red Hat Model for Sovereign Bitcoin Self-Custody.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
              Every guide, the free 12-milestone Bitcoin Core curriculum, Core
              32.1 manual, and open-source Debian{" "}
              <code className="font-mono text-[0.9em] text-foreground">
                Vault
              </code>{" "}
              &amp;{" "}
              <code className="font-mono text-[0.9em] text-foreground">
                Node
              </code>{" "}
              ISO on <span className="font-semibold text-foreground">btcpavao.com</span> is
              100% free and open. If you have the time and technical comfort to
              build, verify, and recovery-test independently, everything you
              need is already published here.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 font-semibold text-foreground sm:text-lg">
              Holders engage me directly when securing serious savings where
              getting the setup right, proving clean-hardware recovery, UTXO
              privacy, and spouse or heir readiness matter more than figuring it
              out alone.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                size="lg"
                className="h-auto min-h-12 max-w-full whitespace-normal rounded-full px-6 py-3 text-center"
              >
                <a href="#private-vault">
                  Private 1-on-1 Vault Implementation
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-auto min-h-12 max-w-full whitespace-normal rounded-full bg-background/85 px-6 py-3 text-center backdrop-blur-sm"
              >
                <a href="#diagnostic">Book 75-Min Diagnostic</a>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="h-auto min-h-12 max-w-full whitespace-normal rounded-full px-5 py-3 text-center"
              >
                <a href={EN_BITCOIN_CORE_CURRICULUM_PATH}>
                  Or Start Free Course
                </a>
              </Button>
            </div>
            <p className="mt-4 font-mono text-xs text-muted-foreground">
              All benchmarks denominated in USD ($) · Settled in Bitcoin (BTC /
              sats) · Zero KYC
            </p>
          </div>
        </section>

        {/* Subtle In-Page Jump Strip */}
        <nav
          aria-label="On this page"
          className="border-b border-border/60 bg-card/65"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-4 py-2.5 sm:gap-2 sm:px-6 lg:px-8">
            <a
              href="#who-this-is-for"
              className="inline-flex min-h-10 items-center rounded-full px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
            >
              Who It&apos;s For
            </a>
            <a
              href="#architecture-schematic"
              className="inline-flex min-h-10 items-center rounded-full px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
            >
              Architecture
            </a>
            <a
              href="#comparison"
              className="inline-flex min-h-10 items-center rounded-full px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
            >
              Compare
            </a>
            <a
              href="#engagements"
              className="inline-flex min-h-10 items-center rounded-full px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
            >
              3 Ways to Work
            </a>
            <a
              href="#opsec"
              className="inline-flex min-h-10 items-center rounded-full px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
            >
              OpSec
            </a>
            <a
              href="#faq"
              className="inline-flex min-h-10 items-center rounded-full px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
            >
              FAQ
            </a>
          </div>
        </nav>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <CredibilityStrip onWorkWithMePage />
        </div>

        {/* Who This Is Built For — 3 Buyer Segments */}
        <section
          id="who-this-is-for"
          aria-labelledby="who-this-is-for-heading"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
              Who This Is Built For
            </p>
            <h2
              id="who-this-is-for-heading"
              className="mt-2 font-display text-2xl leading-tight font-bold tracking-[-0.04em] sm:text-4xl"
            >
              Three buyer profiles leaving vendor-dependent custody behind.
            </h2>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            <article className="rounded-[26px] border border-border/80 bg-card/90 p-6 shadow-[var(--shadow-border)]">
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <KeyRound className="size-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.025em] text-foreground">
                Individual Holders (1–50+ BTC)
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                Migrating off closed-firmware hardware wallets, single-point
                seed cards, or KYC multisig coordinators onto inspectable
                generic hardware you verify yourself.
              </p>
            </article>

            <article className="rounded-[26px] border border-border/80 bg-card/90 p-6 shadow-[var(--shadow-border)]">
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Users className="size-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.025em] text-foreground">
                Families &amp; Long-Term Stewards
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                Establishing a live-tested, plain-English Spouse / Heir Recovery
                Protocol without third-party key holders, probate bottlenecks,
                or reliance on any vendor surviving ten years from now.
              </p>
            </article>

            <article className="rounded-[26px] border border-border/80 bg-card/90 p-6 shadow-[var(--shadow-border)]">
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Building2 className="size-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.025em] text-foreground">
                Entrepreneurs &amp; Operating Businesses
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                Holding operating or treasury Bitcoin reserves on open-source
                Debian &amp; Bitcoin Core infrastructure with clean watch-only
                tracking and offline signing separation.
              </p>
            </article>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-14 lg:px-8">
          <SovereignCoreSchematic onWorkWithMePage />
        </div>

        {/* Visual Proof Strip: Inside the Sovereign Core Environment */}
        <section
          aria-labelledby="environment-proof-heading"
          className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8"
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
                Inside the Sovereign Core Environment
              </p>
              <h2
                id="environment-proof-heading"
                className="mt-2 font-display text-2xl leading-tight font-bold tracking-[-0.04em] sm:text-3xl"
              >
                Real Debian &amp; Bitcoin Core Interfaces. Zero Proprietary
                Black Boxes.
              </h2>
            </div>
            <a
              href={RED_TEAM_PATH}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4 hover:text-foreground"
            >
              Preview free printable Family Continuity sample
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            <figure className="flex flex-col rounded-[24px] border border-border/80 bg-card/90 p-3.5 shadow-soft sm:p-4">
              <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#0b0d10] shadow-sm">
                <div
                  aria-hidden="true"
                  className="flex items-center justify-between border-b border-white/10 bg-[#14181f] px-3 py-1.5"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-white/25" />
                    <span className="size-2 rounded-full bg-white/25" />
                    <span className="size-2 rounded-full bg-white/25" />
                  </div>
                  <span className="truncate font-mono text-[10px] text-white/60">
                    vault@live-ram · Vault Home
                  </span>
                </div>
                <ZoomableImage
                  src="/software/screenshots/vault/v0.9.0/home.webp"
                  fullSrc="/software/screenshots/vault/v0.9.0/home.webp"
                  alt="Offline Vault v0.9.0 live RAM desktop showing Bitcoin Core, encrypted backup, KeePassXC, and built-in guide."
                  width={1280}
                  height={800}
                  loading="eager"
                  decoding="sync"
                  className="block aspect-[16/10] w-full bg-[#0b0d10] object-contain object-top"
                />
              </div>
              <figcaption className="mt-3.5 flex-1 px-1 pb-1">
                <p className="font-display text-base font-bold tracking-[-0.02em] text-foreground">
                  Offline Vault Desktop (v0.9.0 Live RAM)
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Isolated volatile-memory Debian session with Bitcoin Core
                  32.1, GPG backup tools, and KeePassXC offline.
                </p>
              </figcaption>
            </figure>

            <figure className="flex flex-col rounded-[24px] border border-border/80 bg-card/90 p-3.5 shadow-soft sm:p-4">
              <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#0b0d10] shadow-sm">
                <div
                  aria-hidden="true"
                  className="flex items-center justify-between border-b border-white/10 bg-[#14181f] px-3 py-1.5"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-white/25" />
                    <span className="size-2 rounded-full bg-white/25" />
                    <span className="size-2 rounded-full bg-white/25" />
                  </div>
                  <span className="truncate font-mono text-[10px] text-white/60">
                    vault@live-ram · Two-Machine PSBT Guide
                  </span>
                </div>
                <ZoomableImage
                  src="/software/screenshots/vault/v0.9.0/guide.webp"
                  fullSrc="/software/screenshots/vault/v0.9.0/guide.webp"
                  alt="Vault v0.9.0 built-in Two-Machine Workflow Guide detailing public watch-only export to Node and offline PSBT signing."
                  width={1280}
                  height={800}
                  loading="eager"
                  decoding="sync"
                  className="block aspect-[16/10] w-full bg-[#0b0d10] object-contain object-top"
                />
              </div>
              <figcaption className="mt-3.5 flex-1 px-1 pb-1">
                <p className="font-display text-base font-bold tracking-[-0.02em] text-foreground">
                  Two-Machine Watch-Only &amp; PSBT Guide
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Built-in offline reference mapping public watch-only export to
                  Node and air-gapped USB PSBT signing.
                </p>
              </figcaption>
            </figure>

            <figure className="flex flex-col rounded-[24px] border border-border/80 bg-card/90 p-3.5 shadow-soft sm:p-4">
              <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#0b0d10] shadow-sm">
                <div
                  aria-hidden="true"
                  className="flex items-center justify-between border-b border-white/10 bg-[#14181f] px-3 py-1.5"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-white/25" />
                    <span className="size-2 rounded-full bg-white/25" />
                    <span className="size-2 rounded-full bg-white/25" />
                  </div>
                  <span className="truncate font-mono text-[10px] text-white/60">
                    vault@live-ram · Create Encrypted Backup
                  </span>
                </div>
                <ZoomableImage
                  src="/software/screenshots/vault/v0.9.0/backup.webp"
                  fullSrc="/software/screenshots/vault/v0.9.0/backup.webp"
                  alt="Vault v0.9.0 Create Encrypted Backup dialog writing AES-256 OpenPGP wallet ciphertext directly to USB storage."
                  width={1280}
                  height={800}
                  loading="eager"
                  decoding="sync"
                  className="block aspect-[16/10] w-full bg-[#0b0d10] object-contain object-top"
                />
              </div>
              <figcaption className="mt-3.5 flex-1 px-1 pb-1">
                <p className="font-display text-base font-bold tracking-[-0.02em] text-foreground">
                  AES-256 OpenPGP Wallet Backup
                </p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Dedicated GPG backup dialog writing encrypted{" "}
                  <code className="font-mono">wallet.dat.gpg</code> ciphertext
                  directly to external USB media.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Section 2: Architectural Comparison Table */}
        <section
          id="comparison"
          className="scroll-mt-24 border-y border-border/60 bg-card/45"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
                Architecture Comparison
              </p>
              <h2
                id="comparison-table-heading"
                className="mt-3 font-display text-3xl leading-[1.04] font-bold tracking-[-0.045em] sm:text-5xl"
              >
                Why Sovereign Core vs. Industry Defaults
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
                Compare verified open-source generic hardware against proprietary
                hardware wallets and KYC collaborative multisig vendors across the
                failure modes that actually break real stacks.
              </p>
            </div>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby="comparison-table-heading"
              className="wwm-comparison-wrapper mt-10 overflow-x-auto rounded-[28px] border border-border/80 bg-card shadow-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <table className="wwm-comparison-table w-full min-w-[740px] border-separate border-spacing-0 text-left text-sm">
                <caption className="sr-only">
                  Comparison between Sovereign Core Architecture, Retail Hardware
                  Wallets, and KYC Collaborative Multisig Vendors
                </caption>
                <thead>
                  <tr className="border-b border-border/80 bg-muted/75">
                    <th
                      scope="col"
                      className="sticky left-0 z-10 min-w-[190px] border-b border-border/80 bg-muted px-5 py-4 font-display text-xs font-bold tracking-[0.14em] text-muted-foreground uppercase sm:px-6"
                    >
                      Dimension
                    </th>
                    <th
                      scope="col"
                      className="min-w-[230px] border-b border-l border-border/70 bg-primary/10 px-5 py-4 font-display text-sm font-bold text-foreground sm:px-6"
                    >
                      Sovereign Core Architecture (
                      <code className="font-mono text-[0.9em]">Vault</code> +{" "}
                      <code className="font-mono text-[0.9em]">Node</code>)
                    </th>
                    <th
                      scope="col"
                      className="min-w-[200px] border-b border-l border-border/70 px-5 py-4 font-display text-sm font-bold text-muted-foreground sm:px-6"
                    >
                      Retail Hardware Wallets
                    </th>
                    <th
                      scope="col"
                      className="min-w-[200px] border-b border-l border-border/70 px-5 py-4 font-display text-sm font-bold text-muted-foreground sm:px-6"
                    >
                      KYC Collaborative Multisig Vendors
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row, rowIndex) => (
                    <tr
                      key={row.dimension}
                      className={
                        rowIndex < COMPARISON_ROWS.length - 1
                          ? "border-b border-border/60"
                          : ""
                      }
                    >
                      <th
                        scope="row"
                        className="sticky left-0 z-10 border-b border-border/60 bg-card px-5 py-4 align-top font-semibold text-foreground sm:px-6"
                      >
                        {row.dimension}
                      </th>
                      <td className="border-b border-l border-border/60 bg-primary/[0.04] px-5 py-4 align-top leading-6 font-medium text-foreground sm:px-6">
                        {row.sovereign}
                      </td>
                      <td className="border-b border-l border-border/60 px-5 py-4 align-top leading-6 text-muted-foreground sm:px-6">
                        {row.hardwareWallets}
                      </td>
                      <td className="border-b border-l border-border/60 px-5 py-4 align-top leading-6 text-muted-foreground sm:px-6">
                        {row.kycMultisig}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex flex-col gap-3 rounded-[22px] border border-border/80 bg-background/95 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-6 text-muted-foreground">
                <strong className="font-semibold text-foreground">
                  Want to test how your current setup fares across six hostile
                  scenarios?
                </strong>{" "}
                Examine the threat assumptions and failure modes without pasting
                keys or balances.
              </p>
              <a
                href={RED_TEAM_PATH}
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-sm font-semibold text-primary underline underline-offset-4 hover:text-foreground"
              >
                Inspect the 6-Scenario Red-Team Blueprint
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Section 3: Three Clear Ways to Work Together */}
        <section
          id="engagements"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
              Three Ways to Work Together
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.04] font-bold tracking-[-0.045em] sm:text-5xl">
              Private Implementation, Diagnostics &amp; Cohort Bootcamp.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
              Every commercial benchmark is denominated in USD ($) and settled
              in Bitcoin (BTC / sats) under Anchored Value-for-Value terms.
            </p>
          </div>

          <ol
            aria-label="Engagement process"
            className="mt-8 grid gap-3 sm:grid-cols-3"
          >
            <li className="rounded-2xl border border-border/80 bg-card/85 p-4 shadow-[var(--shadow-border)] sm:p-5">
              <p className="font-mono text-xs font-bold text-primary">01</p>
              <p className="mt-1.5 text-sm leading-6 font-semibold text-foreground">
                Book on Cal.com or via PGP Email
              </p>
            </li>
            <li className="rounded-2xl border border-border/80 bg-card/85 p-4 shadow-[var(--shadow-border)] sm:p-5">
              <p className="font-mono text-xs font-bold text-primary">02</p>
              <p className="mt-1.5 text-sm leading-6 font-semibold text-foreground">
                Execute Live on Test / Air-Gapped Hardware (Zero Keys Shared)
              </p>
            </li>
            <li className="rounded-2xl border border-border/80 bg-card/85 p-4 shadow-[var(--shadow-border)] sm:p-5">
              <p className="font-mono text-xs font-bold text-primary">03</p>
              <p className="mt-1.5 text-sm leading-6 font-semibold text-foreground">
                Settle Value-for-Value in Bitcoin (On-Chain or Lightning)
              </p>
            </li>
          </ol>

          <div className="mt-10 grid gap-8">
            {/* Engagement 1: Flagship 1-on-1 Implementation */}
            <article
              id="private-vault"
              className="scroll-mt-24 rounded-[32px] border border-primary/45 bg-card/95 p-6 shadow-soft sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/14 px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-primary uppercase">
                  <KeyRound className="size-3.5" aria-hidden="true" />
                  Flagship Engagement · 1-on-1
                </span>
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  3 Structured Sessions · Benchmark: $2,500 – $5,000+ (in BTC)
                </span>
              </div>

              <h3 className="mt-5 max-w-[28ch] font-display text-2xl leading-[1.08] font-bold tracking-[-0.04em] sm:text-4xl">
                Private 1-on-1 Sovereign Vault, Node &amp; Heir Recovery
                Implementation
              </h3>
              <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
                <strong className="font-semibold text-foreground">
                  Best for:
                </strong>{" "}
                Serious holders (typically securing 2 to 50+ BTC),
                entrepreneurs, and families migrating off hardware wallets,
                exchanges, or KYC multisig coordinators.
              </p>

              <div className="mt-8 grid gap-4 lg:grid-cols-3">
                <div className="rounded-[22px] border border-border/75 bg-background/95 p-5 sm:p-6">
                  <p className="font-mono text-xs font-bold tracking-[0.12em] text-primary uppercase">
                    Session 1
                  </p>
                  <h4 className="mt-2 font-display text-lg font-bold tracking-[-0.02em]">
                    Threat Model, Hardware &amp; Cryptographic Provenance
                  </h4>
                  <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                    Personal threat modeling, UTXO structure &amp; staged
                    migration plan, selecting two inexpensive off-the-shelf
                    business laptops (e.g., refurbished ThinkPads), and
                    verifying upstream PGP signatures, SHA-256 hashes, and
                    open-source{" "}
                    <code className="font-mono text-foreground">Vault</code> +{" "}
                    <code className="font-mono text-foreground">Node</code>{" "}
                    images.
                  </p>
                </div>
                <div className="rounded-[22px] border border-border/75 bg-background/95 p-5 sm:p-6">
                  <p className="font-mono text-xs font-bold tracking-[0.12em] text-primary uppercase">
                    Session 2
                  </p>
                  <h4 className="mt-2 font-display text-lg font-bold tracking-[-0.02em]">
                    Live Deployment &amp; Air-Gapped PSBT Workflow
                  </h4>
                  <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                    Deploying your persistent watch-only Bitcoin Core{" "}
                    <code className="font-mono text-foreground">Node</code>,
                    booting your offline RAM-only{" "}
                    <code className="font-mono text-foreground">Vault</code>,
                    setting up AES-256 OpenPGP wallet backups (with optional
                    second independent GPG layer) and KeePassXC-generated
                    passphrases, and executing end-to-end air-gapped USB PSBT
                    transactions.
                  </p>
                </div>
                <div className="rounded-[22px] border border-border/75 bg-background/95 p-5 sm:p-6">
                  <p className="font-mono text-xs font-bold tracking-[0.12em] text-primary uppercase">
                    Session 3
                  </p>
                  <h4 className="mt-2 font-display text-lg font-bold tracking-[-0.02em]">
                    Clean-Hardware Disaster Recovery Drill &amp; Family
                    Inheritance Runbook
                  </h4>
                  <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                    Simulating total device loss, recovering the wallet from
                    scratch onto clean hardware to verify restoration and
                    spending before real funds move, and producing a clear,
                    plain-English{" "}
                    <strong className="font-semibold text-foreground">
                      Spouse / Heir Recovery Protocol
                    </strong>{" "}
                    with zero third-party key exposure.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-6 rounded-[24px] border border-border/80 bg-background/95 p-5 sm:p-7 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center">
                <div className="space-y-3 text-sm leading-6 text-muted-foreground">
                  <p className="font-display text-base font-bold text-foreground">
                    Engagement Terms (Deposit + Anchored Value-for-Value)
                  </p>
                  <p>
                    <strong className="text-foreground">
                      $400 booking deposit (paid in BTC after our 15-minute Fit
                      Call confirms scope, and credited toward your final
                      Value-for-Value settlement)
                    </strong>{" "}
                    to lock your schedule and prepare your custom threat-model
                    architecture.
                  </p>
                  <p>
                    <strong className="text-foreground">
                      Anchored Value-for-Value upon successful live recovery
                      test:
                    </strong>{" "}
                    Once your system is live and recovery-tested in your own
                    hands, you determine the final settlement in Bitcoin.{" "}
                    <em>
                      As a benchmark, private clients typically send{" "}
                      <strong className="text-foreground">
                        $2,500 – $5,000+ (in BTC)
                      </strong>{" "}
                      depending on complexity and stack size.
                    </em>
                  </p>
                  <p className="border-t border-border/60 pt-3">
                    <strong className="text-foreground">
                      Optional Continuity Add-on:
                    </strong>{" "}
                    <strong className="text-foreground">
                      Annual System Audit &amp; Heir Recovery Drill:
                    </strong>{" "}
                    benchmark{" "}
                    <strong className="text-foreground">
                      $1,500/year in BTC
                    </strong>{" "}
                    for annual Core/Debian upgrade verification, backup health
                    checks, and a live refresher drill with your spouse or heirs.
                  </p>
                </div>

                <div className="flex flex-col items-stretch justify-center gap-2.5">
                  <Button
                    asChild
                    size="lg"
                    className="h-auto min-h-12 w-full whitespace-normal rounded-full px-6 py-3 text-center"
                  >
                    <a
                      href={FIT_CALL_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book 15-Min Private Implementation Fit Call
                      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                    </a>
                  </Button>
                  <p className="text-center text-xs leading-5 text-muted-foreground">
                    Strictly reserved for prospective full Vault &amp; Node
                    implementation clients.
                  </p>
                  <p className="text-center text-xs leading-5 text-muted-foreground">
                    Prefer not to use Cal.com? Request times directly via{" "}
                    <a
                      href={`mailto:${COHORT_WAITLIST_EMAIL}`}
                      className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                    >
                      PGP-encrypted email
                    </a>{" "}
                    (
                    <a
                      href={PGP_VERIFICATION_GUIDE_PATH}
                      className="font-mono font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                    >
                      key 5788 96D0
                    </a>
                    ).
                  </p>
                </div>
              </div>
            </article>

            {/* Engagements 2 & 3 Side-by-Side */}
            <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
              {/* Engagement 2: Diagnostic */}
              <article
                id="diagnostic"
                className="flex h-full scroll-mt-24 flex-col rounded-[32px] border border-border/80 bg-card/90 p-6 shadow-soft sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/12 px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-primary uppercase">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      75-Min Session
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      Benchmark: $250 – $400 (in BTC/sats)
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl leading-[1.1] font-bold tracking-[-0.035em] sm:text-3xl">
                    1-on-1 Custody &amp; Bitcoin Standard Diagnostic
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                    <strong className="font-semibold text-foreground">
                      Best for:
                    </strong>{" "}
                    Holders seeking an independent technical review of their
                    current custody setup, hardware-wallet exit strategy, UTXO
                    consolidation/privacy plan, or practical transition to
                    living on a 100% debt-free Bitcoin Standard (zero-based
                    budgeting + block-normalized power-law conviction).
                  </p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    <strong className="font-semibold text-foreground">
                      Deliverable:
                    </strong>{" "}
                    75-minute private 1-on-1 session + concise written action
                    roadmap within 24 hours.
                  </p>

                  <blockquote className="mt-5 rounded-2xl border border-border/75 bg-background/95 p-5 text-sm leading-7 text-muted-foreground">
                    &ldquo;I work on a Bitcoin Value-for-Value basis: we do the
                    session first, and once you walk away with clarity and a
                    concrete action plan, you send what it was worth to you in
                    Bitcoin (on-chain or Lightning). As a benchmark, clients
                    typically send{" "}
                    <strong className="font-semibold text-foreground">
                      $250 – $400 (in BTC/sats)
                    </strong>
                    , though holders with complex setups often choose to send
                    more. If your current stack is smaller, send what feels
                    fair.&rdquo;
                  </blockquote>
                </div>

                <div className="mt-auto space-y-2.5 pt-7">
                  <Button
                    asChild
                    size="lg"
                    className="h-auto min-h-12 w-full whitespace-normal rounded-full px-6 py-3 text-center"
                  >
                    <a
                      href={DIAGNOSTIC_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Book 1-on-1 Diagnostic Session
                      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                    </a>
                  </Button>
                  <p className="text-center text-xs leading-5 text-muted-foreground">
                    Prefer not to use Cal.com? Request times directly via{" "}
                    <a
                      href={`mailto:${COHORT_WAITLIST_EMAIL}`}
                      className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                    >
                      PGP-encrypted email
                    </a>{" "}
                    (
                    <a
                      href={PGP_VERIFICATION_GUIDE_PATH}
                      className="font-mono font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                    >
                      key 5788 96D0
                    </a>
                    ).
                  </p>
                </div>
              </article>

              {/* Engagement 3: Live Cohort Bootcamp Waitlist */}
              <article
                id="cohort"
                className="flex h-full scroll-mt-24 flex-col rounded-[32px] border border-border/80 bg-card/90 p-6 shadow-soft sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/12 px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-primary uppercase">
                      <Users className="size-3.5" aria-hidden="true" />
                      Small-Group Waitlist · 12 Seats
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      Benchmark: $950 – $1,250 (in BTC)
                    </span>
                  </div>

                  <h3
                    id={waitlistHeadingId}
                    className="mt-5 font-display text-2xl leading-[1.1] font-bold tracking-[-0.035em] sm:text-3xl"
                  >
                    Live Cohort Bootcamp: Build &amp; Verify Your Sovereign
                    Core Vault
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                    <strong className="font-semibold text-foreground">
                      Best for:
                    </strong>{" "}
                    Self-directed Bitcoiners who want to build, verify, and
                    recovery-test their own two-laptop Debian + Bitcoin Core{" "}
                    <code className="font-mono text-foreground">Vault</code>{" "}
                    &amp;{" "}
                    <code className="font-mono text-foreground">Node</code>{" "}
                    setup live over 3–4 weeks alongside a small peer group
                    (strictly capped at 12 participants).
                  </p>
                </div>

                <form
                  aria-labelledby={waitlistHeadingId}
                  action={COHORT_WAITLIST_FORM_ACTION || "/api/cohort-waitlist"}
                  method="POST"
                  onSubmit={handleWaitlistSubmit}
                  noValidate
                  className="mt-6 flex flex-1 flex-col"
                >
                  <div className="space-y-4 rounded-[24px] border border-border/80 bg-background/95 p-5">
                    <input
                      type="hidden"
                      name="source_page"
                      value={WORK_WITH_ME_PATH}
                    />
                    {/* Anti-spam honeypot hidden offscreen and excluded from text */}
                    <div
                      aria-hidden="true"
                      className="hp-field"
                      style={{ display: "none" }}
                    >
                      <input
                        id="cohort-hp-website"
                        type="text"
                        name="website_url"
                        aria-label="Website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                      />
                    </div>

                    {waitlistStatus === "confirmed" ? (
                      <div
                        role="status"
                        aria-live="polite"
                        className="rounded-2xl border border-primary/40 bg-primary/10 p-4 text-sm leading-6 text-foreground"
                      >
                        <p className="inline-flex items-center gap-2 font-semibold text-foreground">
                          <CheckCircle2
                            className="size-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          Waitlist request received.
                        </p>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          Thank you. You will only be contacted when seats open
                          for the next 12-participant Sovereign Core Cohort.
                          Zero newsletters or drip campaigns.
                        </p>
                      </div>
                    ) : null}

                    <div>
                      <label
                        htmlFor={contactInputId}
                        className="block text-sm font-semibold text-foreground"
                      >
                        Email address or Signal handle{" "}
                        <span className="text-primary" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <p
                        id={contactHelpId}
                        className="mt-1 text-xs leading-5 text-muted-foreground"
                      >
                        Zero marketing newsletters. You are contacted strictly
                        when the next 12-seat cohort opens.
                      </p>
                      <input
                        ref={contactRef}
                        id={contactInputId}
                        name="contact"
                        type="text"
                        required
                        maxLength={180}
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        value={contactHandle}
                        aria-describedby={`${contactHelpId}${contactError ? ` ${contactErrorId}` : ""}`}
                        aria-invalid={contactError ? "true" : undefined}
                        onChange={(e) => {
                          setContactHandle(e.target.value)
                          if (contactError) {
                            setContactError(validateContact(e.target.value))
                          }
                        }}
                        onBlur={() => {
                          if (contactHandle.trim() || contactTouched) {
                            setContactTouched(true)
                            setContactError(validateContact(contactHandle))
                          }
                        }}
                        placeholder="you@domain.com or Signal handle"
                        className="mt-2 block min-h-12 w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[invalid=true]:border-destructive"
                      />
                      {contactError ? (
                        <p
                          id={contactErrorId}
                          role="alert"
                          className="mt-1.5 text-xs font-semibold text-destructive"
                        >
                          {contactError}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor={interestInputId}
                        className="block text-sm font-semibold text-foreground"
                      >
                        Preferred path
                      </label>
                      <select
                        id={interestInputId}
                        name="interest"
                        value={interest}
                        onChange={(e) =>
                          setInterest(
                            e.target.value === "both" ? "both" : "cohort"
                          )
                        }
                        className="mt-2 block min-h-12 w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-base text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <option value="cohort">
                          Live Cohort Bootcamp ($950–$1,250 benchmark in BTC)
                        </option>
                        <option value="both">
                          Cohort + considering Private 1-on-1 Vault Implementation
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={noteInputId}
                        className="block text-sm font-semibold text-foreground"
                      >
                        Current setup or main goal (optional; never share stack
                        sizes or sensitive details)
                      </label>
                      <textarea
                        id={noteInputId}
                        name="notes"
                        rows={2}
                        maxLength={400}
                        value={contextNote}
                        onChange={(e) => setContextNote(e.target.value)}
                        placeholder="e.g., migrating off hardware wallet onto two ThinkPads"
                        className="mt-2 block w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      />
                    </div>

                    {waitlistStatus === "error" && serverError ? (
                      <p
                        role="alert"
                        className="rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs font-semibold leading-5 text-destructive"
                      >
                        {serverError}
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-auto space-y-2.5 pt-7">
                    <Button
                      type="submit"
                      size="lg"
                      disabled={submitting}
                      className="h-auto min-h-12 w-full whitespace-normal rounded-full px-6 py-3 text-center"
                    >
                      {submitting
                        ? "Joining Cohort Waitlist..."
                        : "Join 12-Seat Cohort Waitlist"}
                      <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                    </Button>

                    <p className="text-center text-xs leading-5 text-muted-foreground">
                      Prefer PGP-encrypted email?{" "}
                      <a
                        href={staticFallbackMailto}
                        className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                      >
                        Write directly to {COHORT_WAITLIST_EMAIL}
                      </a>
                    </p>
                  </div>
                </form>
              </article>
            </div>
          </div>

          {/* Open-Source Patronage Cross-Link */}
          <aside className="mt-8 flex flex-col gap-4 rounded-[26px] border border-border/75 bg-card/75 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
                Open-Source Patronage vs. Client Advisory
              </p>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                Building independently with the free 12-milestone Bitcoin Core
                curriculum and Debian ISOs and simply want to support open-source
                work with sats?
              </p>
            </div>
            <a
              href={SUPPORT_PATH}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Visit Open-Source Support (V4V)
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </aside>
        </section>

        {/* Section 4: OpSec, Privacy & Zero-KYC Standards */}
        <section
          id="opsec"
          className="scroll-mt-24 border-y border-border/60 bg-card/45"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="rounded-[32px] bg-[#0d3153] p-6 text-white shadow-soft sm:p-10 lg:p-12">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <p className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.18em] text-[#7cc9ff] uppercase">
                    <LockKeyhole className="size-4" aria-hidden="true" />
                    OpSec, Privacy &amp; Zero-KYC Standards
                  </p>
                  <h2 className="mt-3 font-display text-3xl leading-[1.06] font-bold tracking-[-0.04em] text-white sm:text-4xl">
                    Operational Privacy &amp; Non-Custodial Boundaries.
                  </h2>
                </div>
                <span className="w-fit rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-mono text-xs font-semibold text-white">
                  100% Non-Custodial · Zero Keys Shared
                </span>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-[22px] border border-white/12 bg-white/[0.06] p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-white">
                    Pseudonymous by default
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/78">
                    No legal name, home address, government ID, or stack-size
                    disclosure is ever required to book a Diagnostic, join a
                    cohort, or complete full implementation.
                  </p>
                </div>

                <div className="rounded-[22px] border border-white/12 bg-white/[0.06] p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-white">
                    Zero key exposure
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/78">
                    You never share seed phrases, private keys, passphrases, or
                    sensitive wallet descriptors on screen. Signet/Regtest or
                    sacrificial unfunded wallets are used during live
                    screen-shared training before you execute your final
                    air-gapped production setup offline.
                  </p>
                </div>

                <div className="rounded-[22px] border border-white/12 bg-white/[0.06] p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-white">
                    Cameras optional &amp; encrypted channels supported
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/78">
                    Audio-only calls are welcome. PGP-encrypted email is
                    supported directly, and Signal is available upon PGP or
                    email request.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                    <a
                      href={PGP_PUBLIC_KEY_PATH}
                      className="inline-flex min-h-9 items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono font-semibold text-white hover:bg-white/20"
                    >
                      PGP key (.asc)
                    </a>
                    <a
                      href={PGP_VERIFICATION_GUIDE_PATH}
                      className="inline-flex min-h-9 items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 font-semibold text-white hover:bg-white/20"
                    >
                      Fingerprint guide
                    </a>
                    {SIGNAL_CONTACT_HANDLE ? (
                      <span className="inline-flex min-h-9 items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-white">
                        Signal: {SIGNAL_CONTACT_HANDLE}
                      </span>
                    ) : (
                      <span className="text-white/65">
                        Signal handle shared upon PGP/email request
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <code className="break-all rounded-lg bg-black/30 px-2.5 py-1.5 font-mono text-[11px] text-[#7cc9ff]">
                      {PGP_FINGERPRINT}
                    </code>
                    <button
                      type="button"
                      onClick={copyFingerprint}
                      className="inline-flex min-h-9 items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white hover:bg-white/20"
                    >
                      {copiedFingerprint ? (
                        <Check className="size-3.5 text-[#7cc9ff]" aria-hidden="true" />
                      ) : (
                        <Copy className="size-3.5" aria-hidden="true" />
                      )}
                      {copiedFingerprint ? "Copied" : "Copy PGP"}
                    </button>
                  </div>
                </div>

                <div className="rounded-[22px] border border-white/12 bg-white/[0.06] p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-white">
                    100% non-custodial
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/78">
                    I never hold keys, never act as a multisig cosigner, and
                    your recovery never depends on{" "}
                    <span className="font-semibold text-white">
                      btcpavao.com
                    </span>{" "}
                    existing ten years from now.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
                <p className="text-xs leading-5 text-white/75">
                  Examine the threat assumptions and failure modes before
                  committing funds.
                </p>
                <a
                  href={RED_TEAM_PATH}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                >
                  Inspect zero-secret Custody Red-Team failure assumptions
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5 & #about: Unified 2-Column Alignment */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
            <article
              id="no-affiliates"
              className="flex scroll-mt-24 flex-col justify-between rounded-[28px] border border-border/80 bg-card/90 p-6 shadow-soft sm:p-8 lg:p-10"
            >
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-primary uppercase">
                  <Slash className="size-3.5" aria-hidden="true" />
                  Zero Conflict of Interest
                </p>
                <h2 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.04em] sm:text-3xl">
                  Why You Will Never See a Hardware Wallet Affiliate Link Here
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  Most self-custody influencers earn affiliate commissions every
                  time you buy a single-vendor signing gadget. That gives them a
                  direct financial reason to keep you inside proprietary
                  firmware, branded shipping trails, and companion ecosystems.
                </p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                  Here, recommendations never carry referral kickbacks, vendor
                  sponsorships, or recurring coordinator lock-in. You run
                  open-source Debian and Bitcoin Core on generic laptops bought
                  locally, leaving zero conflict of interest between your
                  security and my advice.
                </p>
              </div>
              <div className="mt-auto pt-6">
                <dl
                  aria-label="Zero conflict of interest disclosures"
                  className="divide-y divide-border/65 rounded-2xl border border-border/75 bg-background/95 px-4 py-1 text-xs"
                >
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-muted-foreground">
                      Affiliate &amp; Referral Links
                    </dt>
                    <dd className="font-mono font-semibold text-foreground">
                      None (0%)
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-muted-foreground">
                      Paid Sponsors or Vendor Grants
                    </dt>
                    <dd className="font-mono font-semibold text-foreground">
                      None (0%)
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-muted-foreground">
                      Recommended Hardware
                    </dt>
                    <dd className="text-right font-mono font-semibold text-foreground">
                      Generic Locally Sourced Laptops
                    </dd>
                  </div>
                </dl>
              </div>
            </article>

            <article
              id="about"
              aria-labelledby="about-pavao-heading"
              className="flex scroll-mt-24 flex-col justify-between rounded-[28px] border border-border/80 bg-card/90 p-6 shadow-soft sm:p-8 lg:p-10"
            >
              <div>
                <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                  <img
                    src="/pavao-profile.webp"
                    alt="Pavao (btcpavao), Bitcoin Standard Advisor and Sovereign Bitcoin Core Educator"
                    width={96}
                    height={96}
                    decoding="async"
                    className="size-20 shrink-0 rounded-2xl object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
                  />
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.18em] text-primary uppercase">
                      Operator Background · btcpavao
                    </p>
                    <h2
                      id="about-pavao-heading"
                      className="mt-1.5 font-display text-xl leading-tight font-bold tracking-[-0.035em] sm:text-2xl"
                    >
                      {AUTHOR_ROLE_TITLE}
                    </h2>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
                  Based in Croatia, I have been in Bitcoin since 2018 and on a
                  100% debt-free Bitcoin Standard since 2020 (backed by eight
                  years of zero-based YNAB cash-flow discipline). For six years I
                  worked closely with Dr. Saifedean Ammous across{" "}
                  <span className="font-semibold text-foreground">
                    saifedean.com
                  </span>{" "}
                  and{" "}
                  <span className="font-semibold text-foreground">
                    TheSaifHouse.com
                  </span>
                  , and discussed first-principles Bitcoin Core custody
                  alongside Dr. Ammous and Ben Westgate on{" "}
                  <a
                    href={`${MEDIA_PATH}#ep-341`}
                    className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    The Bitcoin Standard Podcast, Episode 341
                  </a>
                  .
                </p>
                <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                  I publish the free{" "}
                  <a
                    href={EN_BITCOIN_CORE_CURRICULUM_PATH}
                    className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    Bitcoin Core Self-Custody Curriculum
                  </a>
                  , the{" "}
                  <a
                    href={BITCOIN_CORE_WALLET_GUIDE_PATH}
                    className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    Core 32.1 Wallet Manual
                  </a>
                  , and the open-source Debian{" "}
                  <a
                    href={DEBIAN_IMAGES_PATH}
                    className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    Vault &amp; Node ISO systems
                  </a>
                  . Croatian-language advisory?{" "}
                  <a
                    href="https://bitcoin-savjetovanje.com/razgovor/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    Visit bitcoin-savjetovanje.com ↗
                  </a>
                </p>
              </div>

              <div className="mt-auto pt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border/75 bg-background/95 p-3.5">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                      Release Signing OpenPGP Fingerprint
                    </p>
                    <code className="mt-1 block break-all font-mono text-xs text-foreground">
                      {PGP_FINGERPRINT}
                    </code>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={copyFingerprint}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
                    >
                      {copiedFingerprint ? (
                        <Check className="size-3.5 text-primary" aria-hidden="true" />
                      ) : (
                        <Copy className="size-3.5" aria-hidden="true" />
                      )}
                      {copiedFingerprint ? "Copied" : "Copy PGP"}
                    </button>
                    <a
                      href={PGP_PUBLIC_KEY_PATH}
                      className="inline-flex min-h-10 items-center rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs font-semibold text-foreground hover:bg-muted"
                    >
                      .asc
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Section 6: High-Signal FAQ */}
        <section
          id="faq"
          className="scroll-mt-24 border-t border-border/60 bg-card/45"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:items-start lg:gap-12">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
                  Frequently Asked Questions
                </p>
                <h2 className="mt-3 font-display text-3xl leading-[1.04] font-bold tracking-[-0.045em] sm:text-4xl">
                  Technical &amp; Engagement FAQ
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                  Straight answers on Linux skill requirements, generic commodity
                  hardware, Anchored Value-for-Value settlement, and heir
                  independence.
                </p>
              </div>

              <div className="space-y-3">
                {FAQS.map((item, index) => (
                  <details
                    key={item.question}
                    open={index === 0}
                    className="group rounded-[24px] border border-border/75 bg-card p-5 shadow-[var(--shadow-border)] sm:p-6"
                  >
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg leading-snug font-bold tracking-[-0.025em] text-foreground">
                      <span>{item.question}</span>
                      <ShieldCheck
                        className="size-4 shrink-0 text-primary transition-transform group-open:rotate-12"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-3 border-t border-border/60 pt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
