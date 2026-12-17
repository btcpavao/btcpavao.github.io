import { SiteBrandLink } from "@/components/site-brand"
import {
  BITCOIN_CORE_WALLET_GUIDE_PATH,
  DEBIAN_IMAGE_VERIFICATION_PATH,
  EN_BITCOIN_CORE_CURRICULUM_PATH,
  EN_BITCOIN_CORE_SERIES_PATH,
  MEDIA_PATH,
  RED_TEAM_PATH,
  START_HERE_PATH,
  SUPPORT_PATH,
  WORK_WITH_ME_PATH,
} from "@/routes"
import {
  AUTHOR_ROLE_TITLE,
  CONTACT_EMAIL_URL,
  PGP_VERIFICATION_GUIDE_PATH,
  SOCIAL_LINKS,
} from "@/site-config"

const footerGroups = [
  {
    label: "Course & Manuals",
    links: [
      { label: "Self-custody curriculum", href: EN_BITCOIN_CORE_CURRICULUM_PATH },
      { label: "Quick Core practice", href: START_HERE_PATH },
      { label: "Core 32.1 wallet manual", href: BITCOIN_CORE_WALLET_GUIDE_PATH },
      { label: "Red-Team blueprint", href: RED_TEAM_PATH },
    ],
  },
  {
    label: "Vault, Node & Media",
    links: [
      { label: "Vault & Node Debian ISOs", href: "/bitcoin-core/debian-images/" },
      { label: "PGP & build verification", href: DEBIAN_IMAGE_VERIFICATION_PATH },
      { label: "Bitcoin Core essays", href: `${EN_BITCOIN_CORE_SERIES_PATH}#essays` },
      { label: "Media & Episode 341", href: MEDIA_PATH },
    ],
  },
  {
    label: "Work With Me",
    links: [
      { label: "Advisory overview", href: WORK_WITH_ME_PATH },
      { label: "1-on-1 Vault implementation", href: `${WORK_WITH_ME_PATH}#private-vault` },
      { label: "1-on-1 Custody diagnostic", href: `${WORK_WITH_ME_PATH}#diagnostic` },
      { label: "Live Cohort waitlist", href: `${WORK_WITH_ME_PATH}#cohort` },
    ],
  },
  {
    label: "Open-Source & Provenance",
    links: [
      { label: "Support open work (V4V)", href: SUPPORT_PATH },
      { label: "PGP signing key", href: PGP_VERIFICATION_GUIDE_PATH },
      { label: "GitHub", href: "https://github.com/btcpavao", external: true },
      { label: "RSS feed", href: "/feed.xml" },
      {
        label: "Report a correction",
        href: "https://github.com/btcpavao/btcpavao.github.io/issues/new",
        external: true,
      },
    ],
  },
] as const

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/44">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_2fr]">
          <div>
            <SiteBrandLink />
            <p className="mt-3 max-w-sm text-sm font-medium leading-6 text-foreground">
              {AUTHOR_ROLE_TITLE}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
              Open-source Bitcoin Core self-custody curriculum, inspectable Debian
              Vault &amp; Node systems, and private 1-on-1 implementation.
            </p>
            <p className="mt-4 max-w-md text-xs leading-6 text-muted-foreground">
              100% open documentation. 0% hardware-wallet affiliates, 0% sponsors,
              0% KYC. Client advisory benchmarks in USD, settled in Bitcoin.
            </p>
          </div>
          <nav
            aria-label="Footer navigation"
            className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4"
          >
            {footerGroups.map((group) => {
              const headingId = `footer-${group.label.replaceAll(/[^a-zA-Z0-9]+/g, "-")}`
              return (
                <section key={group.label} aria-labelledby={headingId}>
                  <h2 id={headingId} className="text-sm font-bold text-foreground">
                    {group.label}
                  </h2>
                  <div className="mt-3 grid gap-1">
                    {group.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={"external" in link ? "_blank" : undefined}
                        rel={"external" in link ? "noopener noreferrer" : undefined}
                        className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </section>
              )
            })}
          </nav>
        </div>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-6 text-sm text-muted-foreground">
          <span>
            © {new Date().getFullYear()} BTC Pavao · Educational and advisory
            work, not investment, legal, or tax advice.
          </span>
          <div className="flex flex-wrap items-center gap-5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <a href={CONTACT_EMAIL_URL} className="hover:text-foreground">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
