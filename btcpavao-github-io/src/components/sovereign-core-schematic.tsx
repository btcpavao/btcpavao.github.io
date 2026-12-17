import {
  ArrowRight,
  FileCheck2,
  Laptop,
  ShieldCheck,
  Usb,
} from "lucide-react"

import { DEBIAN_IMAGES_PATH } from "@/components/debian-images-notice"
import { WORK_WITH_ME_PATH } from "@/routes"

type SovereignCoreSchematicProps = {
  className?: string
  showActions?: boolean
  onWorkWithMePage?: boolean
  compact?: boolean
}

export function SovereignCoreSchematic({
  className = "",
  showActions = true,
  onWorkWithMePage = false,
  compact = false,
}: SovereignCoreSchematicProps) {
  if (compact) {
    return (
      <section
        id="architecture-schematic"
        aria-labelledby="sovereign-schematic-heading"
        className={`scroll-mt-24 rounded-[32px] border border-border/75 bg-card/90 p-5 shadow-soft sm:p-8 ${className}`.trim()}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
              Architectural Blueprint · No Hardware-Wallet Firmware or Vendor Cloud
            </p>
            <h2
              id="sovereign-schematic-heading"
              className="mt-2 font-display text-2xl leading-[1.06] font-bold tracking-[-0.04em] text-balance sm:text-3xl"
            >
              The Two-Machine Sovereign Core Architecture
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={WORK_WITH_ME_PATH}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--primary-button)] px-4 py-2 text-xs font-semibold text-[var(--primary-button-foreground)] transition-colors hover:bg-[var(--primary-button-hover)]"
            >
              Deploy 1-on-1
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href={DEBIAN_IMAGES_PATH}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Inspect Vault &amp; Node ISOs
            </a>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col rounded-2xl border border-border/80 border-t-[3px] border-t-amber-500/85 bg-background/95 p-4 text-foreground shadow-[var(--shadow-border)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-primary uppercase">
                01 · Online Machine
              </p>
              <span className="inline-flex items-center rounded-full bg-amber-500/14 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-300">
                Watch-Only · Online
              </span>
            </div>
            <h3 className="mt-2 font-display text-base font-bold">
              Watch-Only Node
            </h3>
            <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
              Full chain validation + watch-only Core wallet (private keys disabled) constructing unsigned PSBTs. Zero keys online.
            </p>
          </div>
          <div className="flex flex-col rounded-2xl border border-dashed border-primary/55 bg-primary/[0.05] p-4">
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-primary uppercase">
              02 · Physical Air Gap
            </p>
            <h3 className="mt-2 font-display text-base font-bold">
              USB PSBT Bridge
            </h3>
            <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
              Unsigned PSBT moves to Vault via USB; signed PSBT returns to Node. Explicit export checks prevent key leakage.
            </p>
          </div>
          <div className="flex flex-col rounded-2xl border border-border/80 border-t-[3px] border-t-sky-600/85 bg-background/95 p-4 text-foreground shadow-[var(--shadow-border)] dark:border-t-sky-400/85">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-sky-700 uppercase dark:text-sky-300">
                03 · Offline Signer
              </p>
              <span className="inline-flex items-center rounded-full bg-sky-600/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-sky-900 dark:bg-sky-400/15 dark:text-sky-300">
                Volatile RAM · Offline
              </span>
            </div>
            <h3 className="mt-2 font-display text-base font-bold text-foreground">
              RAM-Only Vault
            </h3>
            <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
              Volatile RAM workspace (swap disabled) + AES-256 OpenPGP backups with KeePassXC passphrases.
            </p>
          </div>
          <div className="flex flex-col rounded-2xl border border-border/80 border-t-[3px] border-t-emerald-600/75 bg-background/95 p-4 text-foreground shadow-[var(--shadow-border)] dark:border-t-emerald-400/75">
            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-emerald-700 uppercase dark:text-emerald-300">
              04 · Continuity
            </p>
            <h3 className="mt-2 font-display text-base font-bold">
              Tested Heir Recovery
            </h3>
            <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
              Live clean-hardware restore verification + plain-English zero-secret family runbook. Zero vendor dependency.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="architecture-schematic"
      aria-labelledby="sovereign-schematic-heading"
      className={`scroll-mt-24 rounded-[32px] border border-border/75 bg-card/90 p-5 shadow-soft sm:p-8 lg:p-10 ${className}`.trim()}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-primary uppercase">
            Architectural Blueprint · No Hardware-Wallet Firmware or Vendor Cloud
          </p>
          <h2
            id="sovereign-schematic-heading"
            className="mt-3 font-display text-2xl leading-[1.06] font-bold tracking-[-0.04em] text-balance sm:text-4xl"
          >
            The Two-Machine Sovereign Core Architecture
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Separate online chain validation from offline key custody using two
            ordinary, locally sourced business laptops, plus a tested
            clean-hardware recovery drill your family can execute without you.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/75 bg-background/90 px-4 py-2 font-mono text-xs font-semibold text-foreground">
          <span
            className="size-2 rounded-full bg-[var(--success)]"
            aria-hidden="true"
          />
          Debian 13 · Bitcoin Core 32.1 · OpenPGP
        </div>
      </div>

      {/* Primary Two-Machine + Air-Gap Flow */}
      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(11rem,0.68fr)_minmax(0,1fr)] lg:items-stretch">
        {/* Node 1: Online Watch-Only Node */}
        <article className="flex flex-col rounded-[24px] border border-border/80 border-t-[3px] border-t-amber-500/85 bg-background/95 p-5 text-foreground shadow-[var(--shadow-border)] sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-bold tracking-[0.14em] text-primary uppercase">
                01 · Online Machine
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/14 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-900 dark:bg-amber-400/15 dark:text-amber-300">
                <Laptop className="size-3.5 text-primary" aria-hidden="true" />
                Watch-Only · Online
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3.5">
              <svg
                viewBox="0 0 56 44"
                className="h-11 w-14 shrink-0 text-foreground"
                aria-hidden="true"
              >
                <rect
                  x="6"
                  y="4"
                  width="44"
                  height="28"
                  rx="4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M2 36h52l-3 4H5l-3-4Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <circle cx="28" cy="18" r="6" fill="none" stroke="var(--primary)" strokeWidth="2" />
                <path
                  d="M28 14v8M24 18h8"
                  stroke="var(--primary)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <div>
                <h3 className="font-display text-lg leading-tight font-bold tracking-[-0.025em] sm:text-xl">
                  Online Watch-Only Node
                </h3>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  Debian Node · Persistent SSD
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm leading-6 text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>
                  Generic off-the-shelf business laptop (e.g. refurbished
                  ThinkPad)
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>
                  Full independent Bitcoin Core 32.1 blockchain validation
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>
                  Exported watch-only Core wallet (private keys disabled) tracks
                  balances &amp; constructs unsigned PSBTs
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-auto pt-5">
            <div className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] px-3.5 py-2.5 font-mono text-xs font-semibold text-foreground">
              PRIVATE KEYS PRESENT: ZERO (0)
            </div>
          </div>
        </article>

        {/* Bridge 2: Air-Gapped USB PSBT Bridge */}
        <article
          aria-label="Air-Gapped USB PSBT Bridge"
          className="flex flex-col justify-center rounded-[24px] border border-dashed border-primary/55 bg-primary/[0.05] p-5 text-center sm:p-6"
        >
          <div className="mx-auto grid size-11 place-items-center rounded-full bg-background text-primary shadow-[var(--shadow-border)]">
            <Usb className="size-5" aria-hidden="true" />
          </div>
          <p className="mt-3 font-mono text-[11px] font-bold tracking-[0.16em] text-primary uppercase">
            02 · Physical Air Gap
          </p>
          <h3 className="mt-1.5 font-display text-base font-bold tracking-[-0.02em] sm:text-lg">
            Air-Gapped USB PSBT Bridge
          </h3>

          {/* Horizontal SVG connector on desktop, vertical connector on mobile */}
          <div className="my-4 space-y-2.5">
            <div className="rounded-xl border border-border/75 bg-background/95 px-3 py-2 font-mono text-xs font-semibold text-foreground">
              <div className="flex items-center justify-center gap-2">
                <span>Unsigned PSBT</span>
                <svg
                  viewBox="0 0 28 12"
                  className="h-3 w-7 shrink-0 text-primary"
                  aria-hidden="true"
                >
                  <path
                    d="M1 6h24m-5-4 5 4-5 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="rounded-xl border border-border/75 bg-background/95 px-3 py-2 font-mono text-xs font-semibold text-foreground">
              <div className="flex items-center justify-center gap-2">
                <svg
                  viewBox="0 0 28 12"
                  className="h-3 w-7 shrink-0 text-[var(--success)]"
                  aria-hidden="true"
                >
                  <path
                    d="M27 6H3m5-4L3 6l5 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Signed PSBT</span>
              </div>
            </div>
          </div>

          <p className="text-xs leading-5 text-muted-foreground">
            Zero Wi-Fi, Bluetooth, or network exposure of private keys. Explicit
            watch-only and PSBT export flows keep private keys on the offline
            Vault.
          </p>
        </article>

        {/* Node 3: Offline RAM-Only Vault */}
        <article className="flex flex-col rounded-[24px] border border-border/80 border-t-[3px] border-t-sky-600/85 bg-background/95 p-5 text-foreground shadow-[var(--shadow-border)] sm:p-6 dark:border-t-sky-400/85">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-bold tracking-[0.14em] text-sky-700 uppercase dark:text-sky-300">
                03 · Offline Signer
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-600/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-900 dark:bg-sky-400/15 dark:text-sky-300">
                <ShieldCheck
                  className="size-3.5 text-sky-700 dark:text-sky-300"
                  aria-hidden="true"
                />
                Volatile RAM · Offline
              </span>
            </div>

            <div className="mt-4 flex items-center gap-3.5">
              <svg
                viewBox="0 0 56 44"
                className="h-11 w-14 shrink-0 text-foreground"
                aria-hidden="true"
              >
                <rect
                  x="6"
                  y="4"
                  width="44"
                  height="28"
                  rx="4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M2 36h52l-3 4H5l-3-4Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <rect
                  x="22"
                  y="16"
                  width="12"
                  height="10"
                  rx="2"
                  fill="none"
                  stroke="currentColor"
                  className="text-sky-600 dark:text-sky-400"
                  strokeWidth="2"
                />
                <path
                  d="M25 16v-3a3 3 0 0 1 6 0v3"
                  fill="none"
                  stroke="currentColor"
                  className="text-sky-600 dark:text-sky-400"
                  strokeWidth="2"
                />
              </svg>
              <div>
                <h3 className="font-display text-lg leading-tight font-bold tracking-[-0.025em] text-foreground sm:text-xl">
                  Offline RAM-Only Vault
                </h3>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  Live RAM Boot · No Network
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm leading-6 text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400"
                />
                <span>
                  Second generic business laptop booted into live RAM-only
                  Debian Vault
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400"
                />
                <span>
                  Runs the private wallet workspace in volatile RAM with swap
                  and crash dumps disabled (no automatic writes to internal
                  storage)
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-600 dark:bg-sky-400"
                />
                <span>
                  AES-256 OpenPGP-encrypted wallet backup exported to external
                  media, using high-entropy passphrases generated in KeePassXC
                  (with optional second GPG layer)
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-auto pt-5">
            <div className="rounded-xl border border-sky-600/25 bg-sky-600/[0.06] px-3.5 py-2.5 font-mono text-xs font-semibold text-foreground dark:border-sky-400/25 dark:bg-sky-400/[0.08]">
              VOLATILE RAM WORKSPACE · SWAP DISABLED
            </div>
          </div>
        </article>
      </div>

      {/* Node 4: Heir & Disaster Recovery Protocol */}
      <article className="mt-4 flex flex-col gap-4 rounded-[24px] border border-border/80 bg-background/95 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3.5">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/12 text-primary">
            <FileCheck2 className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-primary uppercase">
              04 · Continuity &amp; Proof
            </p>
            <h3 className="mt-1 font-display text-lg font-bold tracking-[-0.025em] sm:text-xl">
              Heir &amp; Disaster Recovery Protocol
            </h3>
            <p className="mt-1.5 max-w-3xl text-sm leading-6 text-muted-foreground">
              Deterministic clean-hardware recovery drill simulated end-to-end
              before real funds arrive + plain-English zero-secret family
              runbook. Zero reliance on vendor survival, proprietary chips, or
              third-party cosigners.
            </p>
          </div>
        </div>
        {showActions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <a
              href={
                onWorkWithMePage
                  ? "#private-vault"
                  : `${WORK_WITH_ME_PATH}#private-vault`
              }
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--primary-button)] px-5 py-2.5 text-sm font-semibold text-[var(--primary-button-foreground)] transition-colors hover:bg-[var(--primary-button-hover)]"
            >
              Deploy 1-on-1
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={DEBIAN_IMAGES_PATH}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Inspect Vault &amp; Node ISOs
            </a>
          </div>
        ) : null}
      </article>
    </section>
  )
}
