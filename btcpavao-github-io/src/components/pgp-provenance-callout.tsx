import { useState } from "react"
import { ArrowRight, Check, Copy } from "lucide-react"

import { WORK_WITH_ME_PATH } from "@/routes"
import {
  PGP_FINGERPRINT,
  PGP_PUBLIC_KEY_PATH,
  PGP_VERIFICATION_GUIDE_PATH,
} from "@/site-config"

export function PgpProvenanceCallout({
  className = "",
}: {
  className?: string
}) {
  const [copiedFingerprint, setCopiedFingerprint] = useState(false)

  async function copyFingerprint() {
    try {
      await navigator.clipboard.writeText(PGP_FINGERPRINT)
      setCopiedFingerprint(true)
      window.setTimeout(() => setCopiedFingerprint(false), 2200)
    } catch {
      setCopiedFingerprint(false)
    }
  }

  return (
    <aside
      className={`rounded-[22px] border border-border/80 bg-card/85 p-5 sm:p-6 ${className}`.trim()}
      aria-label="Upstream verification and OpenPGP provenance"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-primary uppercase">
          Upstream Provenance &amp; OpenPGP Verification
        </p>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <a
            href={PGP_PUBLIC_KEY_PATH}
            className="inline-flex min-h-9 items-center rounded-full border border-border bg-background px-3 py-1 font-mono font-semibold text-foreground !no-underline hover:bg-muted"
          >
            btcpavao-pgp.asc
          </a>
          <a
            href={PGP_VERIFICATION_GUIDE_PATH}
            className="inline-flex min-h-9 items-center rounded-full border border-border bg-background px-3 py-1 font-mono font-semibold text-foreground !no-underline hover:bg-muted"
          >
            pgp.txt
          </a>
        </div>
      </div>

      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        All releases build strictly on upstream Debian 13, Bitcoin Core 32.1,
        and KeePassXC 2.8.0 (upstream AppImage in Vault v0.9.0; stock Debian 13 APT provides 2.7.10+dfsg1-1) signatures. Verify Pavao&apos;s release signing key
        fingerprint via{" "}
        <a href={PGP_PUBLIC_KEY_PATH}>btcpavao-pgp.asc</a> or{" "}
        <a href={PGP_VERIFICATION_GUIDE_PATH}>pgp.txt</a>, then verify the
        manifest and ISO bytes before flashing USB media:
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <code className="break-all rounded-lg border border-border/75 bg-background px-3 py-2 font-mono text-xs font-semibold text-foreground">
          {PGP_FINGERPRINT}
        </code>
        <button
          type="button"
          onClick={copyFingerprint}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
        >
          {copiedFingerprint ? (
            <Check className="size-3.5 text-primary" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5" aria-hidden="true" />
          )}
          {copiedFingerprint ? "Copied fingerprint" : "Copy PGP fingerprint"}
        </button>
      </div>

      <pre className="mt-3 overflow-x-auto rounded-xl border border-border/70 bg-background p-3.5 font-mono text-xs leading-6 text-foreground">
        <code>{`gpg --show-keys --with-fingerprint btcpavao-pgp.asc\ngpg --verify SHA256SUMS.asc SHA256SUMS\nsha256sum -c SHA256SUMS   # macOS: shasum -a 256 -c SHA256SUMS`}</code>
      </pre>

      <p className="mt-3 border-t border-border/60 pt-3 text-xs leading-6 text-muted-foreground sm:text-sm">
        <strong className="font-semibold text-foreground">
          Securing a larger stack or family inheritance?
        </strong>{" "}
        Deploy Vault &amp; Node 1-on-1 with live OpenPGP verification, a
        clean-hardware disaster recovery drill, and a plain-English Spouse /
        Heir Recovery Runbook{" "}
        <a
          href={`${WORK_WITH_ME_PATH}#private-vault`}
          className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4"
        >
          Private 1-on-1 Vault Implementation
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </a>
      </p>
    </aside>
  )
}
