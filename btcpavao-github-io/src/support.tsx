import { useEffect } from "react"
import { ArrowRight, ArrowUpRight, ShieldCheck, Share2, Zap } from "lucide-react"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { OPENNODE_CHECKOUT_URL } from "@/components/value-for-value"
import { findContentByPath } from "@/content-registry"
import {
  DEBIAN_IMAGE_VERIFICATION_PATH,
  EN_BITCOIN_CORE_SERIES_PATH,
  SUPPORT_PATH,
  WORK_WITH_ME_PATH,
} from "@/routes"
import { SITE_URL } from "@/site-config"

const paths = [
  {
    icon: Zap,
    eyebrow: "Return value in sats",
    title: "Support the open-source core directly",
    copy: "Fund free public access to the free 12-milestone Bitcoin Core curriculum, the Core 32.1 wallet manual, technical essays, Core Explorer research, and open-source Debian Vault & Node builds.",
    action: "Contribute through OpenNode",
    href: OPENNODE_CHECKOUT_URL,
    external: true,
  },
  {
    icon: ShieldCheck,
    eyebrow: "Audit & verify builds",
    title: "Review the Vault & Node source",
    copy: "Independent verification, SHA-256 rebuild comparisons, and technical corrections strengthen the entire open-source stack for every self-custody user.",
    action: "Inspect build provenance",
    href: DEBIAN_IMAGE_VERIFICATION_PATH,
    external: false,
  },
  {
    icon: Share2,
    eyebrow: "Share open knowledge",
    title: "Send the guides to someone who needs them",
    copy: "Every essay, practice exercise, and verified ISO stays free, un-paywalled, and affiliate-free. Sharing them with one serious Bitcoiner multiplies the open work.",
    action: "Browse Bitcoin Core resources",
    href: EN_BITCOIN_CORE_SERIES_PATH,
    external: false,
  },
] as const

export function SupportPage() {
  useEffect(() => {
    const entry = findContentByPath(SUPPORT_PATH)
    if (!entry) return
    const url = `${SITE_URL}${SUPPORT_PATH}`
    document.documentElement.lang = "en"
    document.title = entry.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", entry.description)
    document
      .querySelector('meta[property="og:url"]')
      ?.setAttribute("content", url)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="skip-link" href="#support-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="support-content">
        <section className="home-hero page-hero-bleed relative isolate overflow-hidden border-b border-border/60">
          <picture className="home-hero-background pointer-events-none absolute inset-0 -z-20">
            <source
              srcSet="/support-v4v-hero-840.webp 840w, /support-v4v-hero.webp 1600w"
              sizes="100vw"
              type="image/webp"
            />
            <img
              src="/support-v4v-hero.webp"
              alt="Two terracotta espresso cups, an open book, an olive branch, and brass discs on a sunlit Mediterranean terrace."
              width={1600}
              height={900}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div
            className="home-hero-fade pointer-events-none absolute inset-0 -z-10"
            aria-hidden="true"
          />
          <div className="home-hero-copy relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
            <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
              Value for Value · Open-Source Patronage
            </p>
            <h1 className="mt-5 max-w-[14ch] font-display text-5xl leading-[0.98] font-bold tracking-[-0.055em] text-balance sm:text-6xl lg:text-7xl">
              Keep useful Bitcoin work open.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
              Every course lesson, Core 32.1 wallet manual, Core Explorer
              article, and auditable Debian{" "}
              <code className="font-mono text-[0.9em] text-foreground">
                Vault
              </code>{" "}
              &amp;{" "}
              <code className="font-mono text-[0.9em] text-foreground">
                Node
              </code>{" "}
              image here is published free—without paywalls, hardware-wallet
              affiliate kickbacks, or sponsors. If the open work saved you hours
              or hardened a custody decision, Value for Value patronage keeps it
              open for everyone.
            </p>
            <p className="mt-5 max-w-2xl font-semibold">
              No fixed price. No paywall. No obligation.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-3">
            {paths.map((path) => {
              const Icon = path.icon
              return (
                <article
                  key={path.title}
                  className="flex min-h-full flex-col rounded-[2rem] border border-border/70 bg-card/82 p-6 shadow-soft sm:p-8"
                >
                  <span className="grid size-12 place-items-center rounded-full bg-primary/12 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-8 text-xs font-bold tracking-[0.14em] text-primary uppercase">
                    {path.eyebrow}
                  </p>
                  <h2 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.035em]">
                    {path.title}
                  </h2>
                  <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
                    {path.copy}
                  </p>
                  <Button
                    asChild
                    className="mt-7 h-auto min-h-11 w-full whitespace-normal rounded-full px-5 py-2.5 text-center"
                  >
                    <a
                      href={path.href}
                      target={path.external ? "_blank" : undefined}
                      rel={path.external ? "noopener noreferrer" : undefined}
                    >
                      {path.action}
                      {path.external ? (
                        <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                      )}
                    </a>
                  </Button>
                </article>
              )
            })}
          </div>

          <aside
            aria-label="Private client advisory and guided implementation"
            className="mt-10 rounded-[2rem] border border-primary/40 bg-card/92 p-6 shadow-soft sm:p-10"
          >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_auto] lg:items-center">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
                  Client Advisory &amp; Guided Implementation
                </p>
                <h2 className="mt-2 font-display text-2xl leading-tight font-bold tracking-[-0.035em] sm:text-3xl">
                  Looking for 1-on-1 custody diagnostics, a full guided
                  Sovereign Core Vault &amp; Node setup, or the upcoming Live
                  Cohort?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                  Open-source patronage supports public education. If you want
                  direct 1-on-1 implementation, a clean-hardware recovery drill,
                  a 75-min Custody &amp; Bitcoin Standard Diagnostic, or a
                  seat in the 12-person cohort, visit{" "}
                  <strong className="text-foreground">Work With Me</strong>.
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                  <a
                    href={`${WORK_WITH_ME_PATH}#private-vault`}
                    className="text-foreground underline decoration-primary/45 underline-offset-4 hover:text-primary"
                  >
                    1-on-1 Vault Implementation →
                  </a>
                  <a
                    href={`${WORK_WITH_ME_PATH}#diagnostic`}
                    className="text-foreground underline decoration-primary/45 underline-offset-4 hover:text-primary"
                  >
                    1-on-1 Diagnostic →
                  </a>
                  <a
                    href={`${WORK_WITH_ME_PATH}#cohort`}
                    className="text-foreground underline decoration-primary/45 underline-offset-4 hover:text-primary"
                  >
                    Live Cohort Waitlist →
                  </a>
                </div>
              </div>

              <Button
                asChild
                size="lg"
                className="h-auto min-h-12 whitespace-normal rounded-full px-7 py-3 text-center"
              >
                <a href={WORK_WITH_ME_PATH}>
                  Visit Work With Me
                  <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </aside>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
