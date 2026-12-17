import { ArrowUpRight, Mic, ShieldCheck, Slash } from "lucide-react"

import {
  DEBIAN_IMAGE_VERIFICATION_PATH,
  MEDIA_PATH,
  WORK_WITH_ME_PATH,
} from "@/routes"

type CredibilityStripProps = {
  onWorkWithMePage?: boolean
  onMediaPage?: boolean
  className?: string
}

export function CredibilityStrip({
  onWorkWithMePage = false,
  onMediaPage = false,
  className = "",
}: CredibilityStripProps) {
  const noAffiliatesHref = onWorkWithMePage
    ? "#no-affiliates"
    : `${WORK_WITH_ME_PATH}#no-affiliates`
  const podcastHref = onMediaPage ? "#ep-341" : `${MEDIA_PATH}#ep-341`

  const items = [
    {
      icon: Mic,
      eyebrow: "Featured Guest",
      title: "The Bitcoin Standard Podcast — Episode 341",
      copy: "With Dr. Saifedean Ammous & Ben Westgate on first-principles Bitcoin Core self-custody on generic hardware.",
      cta: onMediaPage ? "Jump to Episode 341" : "Listen & key takeaways",
      href: podcastHref,
    },
    {
      icon: ShieldCheck,
      eyebrow: "Cryptographic Provenance",
      title: "Debian + Bitcoin Core 32.1 Builds",
      copy: "Open build recipes built from upstream-verified Debian 13 and Bitcoin Core 32.1 packages, with signed Vault manifests and published source provenance.",
      cta: "Inspect build verification",
      href: DEBIAN_IMAGE_VERIFICATION_PATH,
    },
    {
      icon: Slash,
      eyebrow: "Zero Conflict of Interest",
      title: "0% Hardware Affiliates · 0% Sponsors · 0% KYC",
      copy: "100% open documentation and generic off-the-shelf hardware, never sponsored by wallet vendors or custodians.",
      cta: "Read the zero-affiliate standard",
      href: noAffiliatesHref,
    },
  ]

  return (
    <section
      aria-label="Independent proof and zero-conflict standards"
      className={className}
    >
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <a
              key={item.title}
              href={item.href}
              className="group flex h-full flex-col rounded-[28px] border border-border/70 bg-card/88 p-6 shadow-soft transition-[background-color,border-color,box-shadow] duration-200 hover:border-border hover:bg-card sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold tracking-[0.16em] text-primary uppercase">
                  {item.eyebrow}
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/12 text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg leading-snug font-bold tracking-[-0.025em] text-foreground group-hover:text-primary">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-6 text-muted-foreground">
                {item.copy}
              </p>
              <span className="mt-auto inline-flex min-h-10 items-center gap-1.5 pt-5 text-sm font-semibold text-foreground group-hover:text-primary">
                {item.cta}
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </span>
            </a>
          )
        })}
      </div>
    </section>
  )
}
