import { ArrowRight, Compass, ShieldCheck } from "lucide-react"

import { DEBIAN_IMAGES_PATH } from "@/components/debian-images-notice"
import { Button } from "@/components/ui/button"
import {
  BITCOIN_CORE_WALLET_GUIDE_PATH,
  EN_BITCOIN_CORE_CURRICULUM_PATH,
  HARDWARE_WALLETS_ECONOMIC_SECURITY_PATH,
  LONG_ROAD_BITCOIN_CORE_ARTICLE_PATH,
  SUPPORT_PATH,
  WORK_WITH_ME_PATH,
} from "@/routes"

export type ContextualNextStepsVariant =
  | "custody-and-vault"
  | "course-and-manuals"
  | "bitcoin-standard"

type LinkTarget = {
  label: string
  href: string
}

type ContextualNextStepsProps = {
  variant: ContextualNextStepsVariant
  className?: string
  selfGuidedHeading?: string
  selfGuidedCopy?: string
  selfGuidedPrimary?: LinkTarget
  selfGuidedSecondary?: LinkTarget
  guidedEyebrow?: string
  guidedHeading?: string
  guidedCopy?: string
  guidedPrimary?: LinkTarget
  guidedSecondary?: LinkTarget
}

export function ContextualNextSteps({
  variant,
  className = "",
  selfGuidedHeading,
  selfGuidedCopy,
  selfGuidedPrimary,
  selfGuidedSecondary,
  guidedEyebrow,
  guidedHeading,
  guidedCopy,
  guidedPrimary,
  guidedSecondary,
}: ContextualNextStepsProps) {
  const defaults: Record<
    ContextualNextStepsVariant,
    {
      selfEyebrow: string
      selfHeading: string
      selfCopy: string
      selfPrimary: LinkTarget
      selfSecondary: LinkTarget
      guidedEyebrow: string
      guidedHeading: string
      guidedCopy: string
      guidedPrimary: LinkTarget
      guidedSecondary: LinkTarget
    }
  > = {
    "custody-and-vault": {
      selfEyebrow: "Self-Guided · 100% Free & Open",
      selfHeading: "Build and verify independently.",
      selfCopy:
        "Follow the Core 32.1 Wallet Manual or download the open-source Debian Vault and Node images to test air-gapped recovery yourself.",
      selfPrimary: {
        label: "Open Bitcoin Core 32.1 Wallet Manual →",
        href: BITCOIN_CORE_WALLET_GUIDE_PATH,
      },
      selfSecondary: {
        label: "Download open-source Vault & Node ISOs →",
        href: DEBIAN_IMAGES_PATH,
      },
      guidedEyebrow: "Work With Me · Settled in BTC",
      guidedHeading:
        "Want to set this up together and test recovery on clean hardware?",
      guidedCopy:
        "Everything needed to build Vault and Node yourself is published here for free. If you are securing long-term savings and want to walk through PGP verification, UTXO migration, and a live clean-hardware restore drill together, I offer private 1-on-1 implementation and a 12-seat cohort.",
      guidedPrimary: {
        label: "Private 1-on-1 Vault & Heir Implementation",
        href: `${WORK_WITH_ME_PATH}#private-vault`,
      },
      guidedSecondary: {
        label: "Join the 12-seat Live Cohort Waitlist →",
        href: `${WORK_WITH_ME_PATH}#cohort`,
      },
    },
    "course-and-manuals": {
      selfEyebrow: "Practice & Verify · Open Source",
      selfHeading: "Keep practicing, or back the open work.",
      selfCopy:
        "Complete the free 12-milestone Bitcoin Core curriculum on disposable Signet coins first, or support free public access to these manuals through Value for Value.",
      selfPrimary: {
        label: "Continue the self-custody curriculum →",
        href: EN_BITCOIN_CORE_CURRICULUM_PATH,
      },
      selfSecondary: {
        label: "Support open-source education (V4V) →",
        href: SUPPORT_PATH,
      },
      guidedEyebrow: "Live Practice & Diagnostics",
      guidedHeading: "Prefer to build and test your two-laptop setup live?",
      guidedCopy:
        "You can work through every milestone here at your own pace. If you want live feedback, join the 12-seat Cohort Bootcamp waitlist or book a 75-minute 1-on-1 Custody Diagnostic to review your setup.",
      guidedPrimary: {
        label: "Join Live Cohort Bootcamp Waitlist",
        href: `${WORK_WITH_ME_PATH}#cohort`,
      },
      guidedSecondary: {
        label: "Book a 1-on-1 Custody Diagnostic (75-min) →",
        href: `${WORK_WITH_ME_PATH}#diagnostic`,
      },
    },
    "bitcoin-standard": {
      selfEyebrow: "Explore Further · Open Essays",
      selfHeading: "Connect monetary discipline to real custody.",
      selfCopy:
        "Read why hardware-wallet supply chains fail economic security tests and how plain Bitcoin Core removes fragile vendor dependencies.",
      selfPrimary: {
        label: "Read: The Long Road Back to Bitcoin Core →",
        href: LONG_ROAD_BITCOIN_CORE_ARTICLE_PATH,
      },
      selfSecondary: {
        label: "Read: Hardware Wallets Are an Economic Security Failure →",
        href: HARDWARE_WALLETS_ECONOMIC_SECURITY_PATH,
      },
      guidedEyebrow: "1-on-1 Advisory · Value for Value",
      guidedHeading: "Review your custody setup and household Bitcoin rules.",
      guidedCopy:
        "In a 75-minute 1-on-1 Diagnostic, we review your current custody architecture, plan a clean exit from hardware wallets, or align debt-free cash flow with long-term custody. You receive a written action plan within 24 hours.",
      guidedPrimary: {
        label: "Book 1-on-1 Diagnostic Session",
        href: `${WORK_WITH_ME_PATH}#diagnostic`,
      },
      guidedSecondary: {
        label: "Or browse full 1-on-1 Vault implementation →",
        href: `${WORK_WITH_ME_PATH}#private-vault`,
      },
    },
  }

  const config = defaults[variant]
  const heading = selfGuidedHeading ?? config.selfHeading
  const copy = selfGuidedCopy ?? config.selfCopy
  const primarySelf = selfGuidedPrimary ?? config.selfPrimary
  const secondarySelf = selfGuidedSecondary ?? config.selfSecondary
  const resolvedGuidedEyebrow = guidedEyebrow ?? config.guidedEyebrow
  const resolvedGuidedHeading = guidedHeading ?? config.guidedHeading
  const resolvedGuidedCopy = guidedCopy ?? config.guidedCopy
  const resolvedGuidedPrimary = guidedPrimary ?? config.guidedPrimary
  const resolvedGuidedSecondary = guidedSecondary ?? config.guidedSecondary

  return (
    <aside
      aria-label="Next steps"
      className={`rounded-[30px] border border-border/75 bg-card/88 p-6 shadow-soft sm:p-8 ${className}`.trim()}
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
        <div className="flex flex-col">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
              <Compass className="size-3.5 text-primary" aria-hidden="true" />
              {config.selfEyebrow}
            </p>
            <h2 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.035em] text-balance">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
              {copy}
            </p>
          </div>
          <div className="mt-6 grid gap-2.5 border-t border-border/60 pt-5">
            <a
              href={primarySelf.href}
              className="inline-flex min-h-10 items-center text-sm font-semibold text-foreground underline decoration-primary/45 underline-offset-4 hover:text-primary"
            >
              {primarySelf.label}
            </a>
            <a
              href={secondarySelf.href}
              className="inline-flex min-h-10 items-center text-sm font-semibold text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground"
            >
              {secondarySelf.label}
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[24px] border border-border/80 bg-background/95 p-5 sm:p-6">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-primary uppercase">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              {resolvedGuidedEyebrow}
            </p>
            <h3 className="mt-3 font-display text-xl leading-tight font-bold tracking-[-0.03em] text-balance sm:text-2xl">
              {resolvedGuidedHeading}
            </h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {resolvedGuidedCopy}
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-2.5">
            <Button
              asChild
              className="h-auto min-h-11 w-full whitespace-normal rounded-full px-5 py-2.5 text-center !no-underline"
            >
              <a href={resolvedGuidedPrimary.href}>
                {resolvedGuidedPrimary.label}
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </Button>
            <a
              href={resolvedGuidedSecondary.href}
              className="inline-flex min-h-10 items-center justify-center text-center text-sm font-semibold text-muted-foreground hover:text-foreground"
            >
              {resolvedGuidedSecondary.label}
            </a>
          </div>
        </div>
      </div>
    </aside>
  )
}
