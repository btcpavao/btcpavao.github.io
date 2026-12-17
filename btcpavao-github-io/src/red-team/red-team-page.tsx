import { useEffect, useMemo, useState } from "react"
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  KeyRound,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

import { CoreBreadcrumb } from "@/components/core-breadcrumb"
import { FRAGILITY_PRESET_STORAGE_KEY } from "@/components/custody-fragility-check"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { OPENNODE_CHECKOUT_URL } from "@/components/value-for-value"
import { RED_TEAM_PATH, WORK_WITH_ME_PATH } from "@/routes"
import { evaluateCustodyArchitecture } from "./failure-engine"
import { PrintDocuments } from "./print-documents"
import { scanForSensitiveData } from "./privacy-guard"
import {
  SAMPLE_BLUEPRINT_PACK,
  SAMPLE_DETERMINISTIC_AUDIT,
  SAMPLE_INTAKE,
} from "./sample-blueprint"
import type {
  BlueprintDocumentPack,
  DeterministicAudit,
  FollowUpAnswer,
  FollowUpQuestion,
  RedTeamIntake,
} from "./types"

type Stage = "gate" | "intake" | "followups" | "blueprint" | "sample"

const INITIAL_INTAKE: RedTeamIntake = {
  rootSecret: "bip39_paper_or_metal",
  hardwareEnvironment: "single_hardware_wallet",
  verificationAndNode: "third_party_or_vendor_server",
  targetednessAndSupplyChain: "shipped_home_visible_items",
  multisigAndMetadata: "singlesig_simple",
  backupDistribution: "single_location",
  passphraseHandling: "none",
  recoveryProof: "never_tested",
  familyContinuity: "none",
  trustedPerson: "non_technical_partner",
  additionalNotes: "",
}

export function RedTeamPage() {
  const [stage, setStage] = useState<Stage>("gate")
  const [token, setToken] = useState("")
  const [tokenVerified, setTokenVerified] = useState<{
    tier: string
    expiresAt: number
  } | null>(null)
  const [intake, setIntake] = useState<RedTeamIntake>(INITIAL_INTAKE)
  const [questions, setQuestions] = useState<FollowUpQuestion[]>([])
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [serverAudit, setServerAudit] = useState<DeterministicAudit | null>(
    null
  )
  const [blueprint, setBlueprint] = useState<BlueprintDocumentPack | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(FRAGILITY_PRESET_STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as Partial<RedTeamIntake>
      setIntake((prev) => ({ ...prev, ...parsed }))
      window.sessionStorage.removeItem(FRAGILITY_PRESET_STORAGE_KEY)
    } catch {
      // Ignore storage errors in restricted modes.
    }
  }, [])

  const liveSensitivity = useMemo(
    () => scanForSensitiveData({ intake, answers }),
    [intake, answers]
  )

  const previewAudit = useMemo(
    () => evaluateCustodyArchitecture(intake),
    [intake]
  )

  async function handleVerifyToken(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (!token.trim()) {
      setError("Paste your capability token (RT1...) to continue.")
      return
    }
    setBusy(true)
    try {
      const res = await fetch("/api/red-team/verify-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: token.trim() }),
      })
      const data = (await res.json()) as {
        ok?: boolean
        tier?: string
        expiresAt?: number
        message?: string
      }
      if (!res.ok || !data.ok) {
        setError(
          data.message ??
            "Could not verify this capability token. Check that it has not expired."
        )
        return
      }
      setTokenVerified({
        tier: data.tier ?? "blueprint",
        expiresAt: data.expiresAt ?? Date.now(),
      })
      setStage("intake")
    } catch {
      setError("Network error while verifying token. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  async function handleSubmitIntake(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const scan = scanForSensitiveData(intake)
    if (!scan.ok) {
      setError(scan.message)
      return
    }
    setBusy(true)
    try {
      const res = await fetch("/api/red-team/followups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: token.trim(), intake }),
      })
      const data = (await res.json()) as {
        ok?: boolean
        deterministicAudit?: DeterministicAudit
        questions?: FollowUpQuestion[]
        message?: string
      }
      if (!res.ok || !data.ok || !data.questions || !data.deterministicAudit) {
        setError(
          data.message ??
            "Could not generate follow-up questions. Verify your token or try again."
        )
        return
      }
      setServerAudit(data.deterministicAudit)
      setQuestions(data.questions)
      const initialAnswers: Record<string, string> = {}
      for (const q of data.questions) {
        initialAnswers[q.id] = ""
      }
      setAnswers(initialAnswers)
      setStage("followups")
    } catch {
      setError("Network error while contacting the Worker.")
    } finally {
      setBusy(false)
    }
  }

  async function handleGenerateBlueprint(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    const followUpAnswers: FollowUpAnswer[] = questions.map((q) => ({
      id: q.id,
      answer: (answers[q.id] ?? "").trim(),
    }))
    if (followUpAnswers.some((item) => !item.answer)) {
      setError("Answer all follow-up questions using placeholders only.")
      return
    }
    const scan = scanForSensitiveData({ intake, followUpAnswers })
    if (!scan.ok) {
      setError(scan.message)
      return
    }
    setBusy(true)
    try {
      const res = await fetch("/api/red-team/blueprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token: token.trim(),
          intake,
          followUpAnswers,
        }),
      })
      const data = (await res.json()) as {
        ok?: boolean
        deterministicAudit?: DeterministicAudit
        blueprint?: BlueprintDocumentPack
        message?: string
      }
      if (!res.ok || !data.ok || !data.blueprint || !data.deterministicAudit) {
        setError(
          data.message ?? "Could not generate the blueprint. Please retry."
        )
        return
      }
      setServerAudit(data.deterministicAudit)
      setBlueprint(data.blueprint)
      setStage("blueprint")
    } catch {
      setError("Network error while generating your blueprint.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="skip-link" href="#red-team-main">
        Skip to content
      </a>
      <SiteHeader />
      <CoreBreadcrumb
        currentHref={RED_TEAM_PATH}
        currentLabel="Custody Red-Team Blueprint"
        className="red-team-no-print"
      />

      <main id="red-team-main" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section className="red-team-no-print rounded-[2rem] border border-border/75 bg-card/85 p-6 shadow-soft sm:p-10">
          <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
            BTC Pavao · Custody Red-Team &amp; Continuity Blueprint
          </p>
          <h1 className="mt-4 max-w-[20ch] font-display text-4xl leading-[1.02] font-bold tracking-[-0.045em] text-balance sm:text-5xl">
            Hostile-review your custody before reality tests it for you.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
            Map your setup using strictly anonymized architecture enums and
            placeholders like <code className="text-foreground">[DEVICE_1]</code>{" "}
            or <code className="text-foreground">[LOCATION_A]</code>. You receive
            a deterministic 6-scenario failure audit, a staged Bitcoin Core
            Vault/Node practice runbook, and a printable zero-secret manual for
            your family.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-border/65 bg-background/75 p-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-primary uppercase">
                <Lock className="size-4" aria-hidden="true" />
                Zero Secrets
              </div>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Client &amp; server blockers reject BIP39 seeds, xpubs,
                addresses, balances, and emails before any model call.
              </p>
            </div>
            <div className="rounded-2xl border border-border/65 bg-background/75 p-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-primary uppercase">
                <ShieldCheck className="size-4" aria-hidden="true" />
                Zero Server Retention
              </div>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                No user accounts, no database, no request logging, and stateless
                API calls (<code className="text-foreground">store: false</code>
                ).
              </p>
            </div>
            <div className="rounded-2xl border border-border/65 bg-background/75 p-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-primary uppercase">
                <Sparkles className="size-4" aria-hidden="true" />
                3 Printable Artifacts
              </div>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Hostile Audit, Practice &amp; Migration Runbook with canonical
                guide QR codes, and a pen-completed Family Continuity Manual.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant={stage === "sample" ? "default" : "outline"}
              onClick={() => {
                setError(null)
                setStage(stage === "sample" ? (tokenVerified ? "intake" : "gate") : "sample")
              }}
              className="min-h-11 rounded-full px-5"
            >
              <Eye className="size-4" aria-hidden="true" />
              {stage === "sample"
                ? "Exit Sample Preview"
                : "Preview Sample Blueprint (All 3 PDFs)"}
            </Button>
            {stage !== "sample" ? (
              <p className="text-xs leading-5 text-muted-foreground">
                <strong className="font-semibold text-foreground">
                  Free to inspect (no token or payment):
                </strong>{" "}
                open a complete 6-scenario hostile audit, migration runbook, and
                printable family manual.
              </p>
            ) : null}
            {stage !== "gate" && stage !== "sample" ? (
              <Button
                type="button"
                variant="outline"
                onClick={() => setStage("intake")}
                className="min-h-11 rounded-full px-4"
              >
                Edit Architecture Intake
              </Button>
            ) : null}
          </div>
        </section>

        {!liveSensitivity.ok ? (
          <div
            role="alert"
            className="red-team-no-print mt-6 flex items-start gap-3 rounded-2xl border border-destructive/50 bg-destructive/10 p-5 text-sm text-destructive"
          >
            <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-bold">Zero-Secrets Guard Blocked Input</p>
              <p className="mt-1">{liveSensitivity.message}</p>
            </div>
          </div>
        ) : null}

        {error ? (
          <div
            role="alert"
            className="red-team-no-print mt-6 flex items-start gap-3 rounded-2xl border border-destructive/50 bg-destructive/10 p-5 text-sm text-destructive"
          >
            <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <p>{error}</p>
          </div>
        ) : null}

        {stage === "sample" ? (
          <section className="mt-8 space-y-5">
            <div className="red-team-no-print rounded-2xl border border-primary/35 bg-primary/8 p-5 text-sm leading-6">
              <strong>Sample Case:</strong> 2-of-3 multi-vendor hardware
              wallets, BIP39 metal backups in two locations, memorized
              passphrase, password-manager-only descriptor, zero restore drills (
              <code className="text-xs">
                {SAMPLE_INTAKE.additionalNotes}
              </code>
              ). Use the tabs below or click{" "}
              <strong>Print / Save All 3 PDFs</strong> to inspect the print
              layout.
            </div>
            <PrintDocuments
              deterministicAudit={SAMPLE_DETERMINISTIC_AUDIT}
              blueprint={SAMPLE_BLUEPRINT_PACK}
              isSample
            />
          </section>
        ) : null}

        {stage === "gate" ? (
          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            <form
              onSubmit={handleVerifyToken}
              className="rounded-[2rem] border border-border/75 bg-card/85 p-6 shadow-soft sm:p-8"
            >
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] text-primary uppercase">
                <KeyRound className="size-4" aria-hidden="true" />
                Optional Automated Workspace · Capability Token
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em]">
                Enter your anonymous RT1 access token
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                The full 3-PDF sample blueprint above is free to inspect. If you
                purchased an optional self-service capability token, paste it
                here (no email or account is created) to generate a custom
                red-team audit and printable runbook.
              </p>

              <label
                htmlFor="rt-token-input"
                className="mt-5 block text-xs font-semibold tracking-wide text-foreground uppercase"
              >
                Capability Token
              </label>
              <input
                id="rt-token-input"
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="RT1.eyJpZCI6..."
                autoComplete="off"
                spellCheck={false}
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
              />

              <Button
                type="submit"
                disabled={busy}
                className="mt-5 min-h-11 w-full rounded-full"
              >
                {busy ? "Verifying token..." : "Unlock Blueprint Workspace"}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </form>

            <div className="rounded-[2rem] border border-border/75 bg-card/85 p-6 shadow-soft sm:p-8">
              <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
                Optional Self-Service Automated Workspace · $129 in BTC /
                Lightning
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em]">
                Optional self-service workspace token
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Inspecting the sample blueprint above and following the
                12-milestone curriculum is 100% free. This optional self-service
                automated workspace ($129 one-time, settled strictly in Bitcoin
                or Lightning, with no fiat card rails and no accounts) generates
                custom 6-scenario failure scoring, surgical follow-up
                interrogation, a Vault/Node transition runbook linked to
                canonical Core guides, and a pen-ready Family Continuity Manual.
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-foreground">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-1 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>30-day multi-run access to audit current and target setups</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-1 size-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>No subscriptions, no vendor lock-in, no stored client data</span>
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={OPENNODE_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Get Optional Workspace Token ($129 in BTC)
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={WORK_WITH_ME_PATH}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border/80 bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-card"
                >
                  Book 1-on-1 Advisory
                </a>
              </div>
            </div>
          </section>
        ) : null}

        {stage === "intake" ? (
          <form
            onSubmit={handleSubmitIntake}
            className="mt-8 space-y-6 rounded-[2rem] border border-border/75 bg-card/85 p-6 shadow-soft sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/65 pb-5">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
                  Step 1 of 3 · Zero-Secrets Architecture Intake
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em]">
                  Describe your custody structure (no secrets)
                </h2>
              </div>
              {tokenVerified ? (
                <span className="rounded-full border border-emerald-600/35 bg-emerald-600/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Token unlocked ({tokenVerified.tier})
                </span>
              ) : null}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <SelectField
                id="intake-root"
                label="1. Root-secret representation"
                value={intake.rootSecret}
                onChange={(v) =>
                  setIntake((p) => ({
                    ...p,
                    rootSecret: v as RedTeamIntake["rootSecret"],
                  }))
                }
                options={[
                  { value: "bip39_paper_or_metal", label: "BIP39 words on paper or metal" },
                  { value: "bip39_plus_passphrase", label: "BIP39 words + optional passphrase" },
                  { value: "bitcoin_core_gpg_wallet", label: "Bitcoin Core encrypted wallet / OpenPGP backup" },
                  { value: "exchange_or_custodial", label: "Exchange or third-party custodian" },
                  { value: "unclear_or_mixed", label: "Mixed / unclear legacy wallets" },
                ]}
              />

              <SelectField
                id="intake-hw"
                label="2. Hardware & OS signing environment"
                value={intake.hardwareEnvironment}
                onChange={(v) =>
                  setIntake((p) => ({
                    ...p,
                    hardwareEnvironment: v as RedTeamIntake["hardwareEnvironment"],
                  }))
                }
                options={[
                  { value: "single_hardware_wallet", label: "Single Bitcoin hardware wallet" },
                  { value: "multi_vendor_hardware_wallets", label: "Multi-vendor Bitcoin hardware wallets" },
                  { value: "everyday_computer", label: "Everyday personal laptop/desktop" },
                  { value: "dedicated_generic_linux_core", label: "Dedicated generic Linux + Bitcoin Core" },
                  { value: "debian_vault_and_node", label: "Offline Debian Vault + online watch-only Node" },
                ]}
              />

              <SelectField
                id="intake-node"
                label="3. Verification & node validation"
                value={intake.verificationAndNode}
                onChange={(v) =>
                  setIntake((p) => ({
                    ...p,
                    verificationAndNode: v as RedTeamIntake["verificationAndNode"],
                  }))
                }
                options={[
                  { value: "own_verified_core_node", label: "Own verified Bitcoin Core node" },
                  { value: "third_party_or_vendor_server", label: "Vendor server / public Electrum or explorer" },
                  { value: "unverified_software", label: "Downloaded software without verifying PGP/checksums" },
                  { value: "exchange_only", label: "Exchange balance view only" },
                ]}
              />

              <SelectField
                id="intake-target"
                label="4. Targetedness & supply-chain footprint"
                value={intake.targetednessAndSupplyChain}
                onChange={(v) =>
                  setIntake((p) => ({
                    ...p,
                    targetednessAndSupplyChain:
                      v as RedTeamIntake["targetednessAndSupplyChain"],
                  }))
                }
                options={[
                  { value: "shipped_home_visible_items", label: "HW wallets / metal plates shipped home or visible" },
                  { value: "shipped_home_hidden_items", label: "Shipped home, physically concealed" },
                  { value: "commodity_hardware_minimal_signal", label: "Generic commodity hardware only (minimal signal)" },
                  { value: "custodial_kyc_only", label: "KYC custodial account only" },
                ]}
              />

              <SelectField
                id="intake-multisig"
                label="5. Multisig & descriptor metadata"
                value={intake.multisigAndMetadata}
                onChange={(v) =>
                  setIntake((p) => ({
                    ...p,
                    multisigAndMetadata: v as RedTeamIntake["multisigAndMetadata"],
                  }))
                }
                options={[
                  { value: "singlesig_simple", label: "Single-sig (no quorum coordination)" },
                  { value: "multisig_descriptor_missing_or_with_seed", label: "Multisig without independent descriptor backup" },
                  { value: "multisig_descriptor_in_password_manager", label: "Multisig descriptor only in password manager / laptop" },
                  { value: "multisig_independent_verified_backups", label: "Multisig with redundant independent descriptor backups" },
                ]}
              />

              <SelectField
                id="intake-dist"
                label="6a. Physical backup distribution"
                value={intake.backupDistribution}
                onChange={(v) =>
                  setIntake((p) => ({
                    ...p,
                    backupDistribution: v as RedTeamIntake["backupDistribution"],
                  }))
                }
                options={[
                  { value: "none", label: "No offline backup" },
                  { value: "single_location", label: "All copies in one physical building" },
                  { value: "two_plus_locations", label: "Split across 2+ physically separate locations" },
                ]}
              />

              <SelectField
                id="intake-passphrase"
                label="6b. Passphrase / encryption credential handling"
                value={intake.passphraseHandling}
                onChange={(v) =>
                  setIntake((p) => ({
                    ...p,
                    passphraseHandling: v as RedTeamIntake["passphraseHandling"],
                  }))
                }
                options={[
                  { value: "none", label: "No passphrase / unencrypted root" },
                  { value: "memorized_only", label: "Memorized only" },
                  { value: "stored_with_seed", label: "Stored right beside the seed/backup" },
                  { value: "separated_physical_or_encrypted", label: "Physically separated from encrypted backup" },
                ]}
              />

              <SelectField
                id="intake-recovery"
                label="6c. Proven recovery on a clean environment"
                value={intake.recoveryProof}
                onChange={(v) =>
                  setIntake((p) => ({
                    ...p,
                    recoveryProof: v as RedTeamIntake["recoveryProof"],
                  }))
                }
                options={[
                  { value: "never_tested", label: "Never tested end-to-end" },
                  { value: "tested_partial_only", label: "Verified words / read-only only" },
                  { value: "tested_full_clean_restore", label: "Wiped and fully restored on clean hardware" },
                ]}
              />

              <SelectField
                id="intake-family"
                label="7a. Family continuity documentation"
                value={intake.familyContinuity}
                onChange={(v) =>
                  setIntake((p) => ({
                    ...p,
                    familyContinuity: v as RedTeamIntake["familyContinuity"],
                  }))
                }
                options={[
                  { value: "none", label: "No documented family instructions" },
                  { value: "verbal_only", label: "Verbal explanation only" },
                  { value: "secret_in_will_or_notes", label: "Raw seeds/keys stored inside will or notes" },
                  { value: "zero_secret_written_playbook", label: "Zero-secret written continuity playbook" },
                ]}
              />

              <SelectField
                id="intake-person"
                label="7b. Designated trusted person ([TRUSTED_PERSON_1])"
                value={intake.trustedPerson}
                onChange={(v) =>
                  setIntake((p) => ({
                    ...p,
                    trustedPerson: v as RedTeamIntake["trustedPerson"],
                  }))
                }
                options={[
                  { value: "non_technical_partner", label: "Non-technical partner / spouse" },
                  { value: "moderately_technical_family", label: "Moderately technical family member" },
                  { value: "technical_executor", label: "Technical executor / engineer" },
                  { value: "no_designated_person", label: "No designated person yet" },
                ]}
              />
            </div>

            <div>
              <label
                htmlFor="intake-notes"
                className="block text-xs font-semibold tracking-wide text-foreground uppercase"
              >
                Optional architecture context (placeholders only · max 600 chars)
              </label>
              <textarea
                id="intake-notes"
                rows={3}
                maxLength={600}
                value={intake.additionalNotes}
                onChange={(e) =>
                  setIntake((p) => ({ ...p, additionalNotes: e.target.value }))
                }
                placeholder="Example: Using [DEVICE_1] + [BACKUP_A] at [LOCATION_A]. Planning transition for [TRUSTED_PERSON_1]."
                className="mt-2 w-full rounded-2xl border border-border bg-background p-4 text-sm text-foreground focus:border-primary focus:outline-none"
              />
              <p className="mt-1.5 text-xs text-muted-foreground">
                Live deterministic preview: <strong>{previewAudit.overallVerdict}</strong> ·{" "}
                {previewAudit.primaryFailureMode}
              </p>
            </div>

            <Button
              type="submit"
              disabled={busy || !liveSensitivity.ok}
              className="min-h-11 rounded-full px-6"
            >
              {busy
                ? "Running hostile interrogation..."
                : "Continue to Hostile Follow-Up Questions"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </form>
        ) : null}

        {stage === "followups" ? (
          <form
            onSubmit={handleGenerateBlueprint}
            className="mt-8 space-y-6 rounded-[2rem] border border-border/75 bg-card/85 p-6 shadow-soft sm:p-8"
          >
            <div className="border-b border-border/65 pb-5">
              <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
                Step 2 of 3 · Hostile Follow-Up Interrogation
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em]">
                Close the remaining architectural blind spots
              </h2>
              {serverAudit ? (
                <p className="mt-2 text-sm text-muted-foreground">
                  Deterministic pre-scan verdict:{" "}
                  <strong className="text-foreground">
                    {serverAudit.overallVerdict}
                  </strong>{" "}
                  ({serverAudit.primaryFailureMode})
                </p>
              ) : null}
            </div>

            <div className="space-y-5">
              {questions.map((q, index) => (
                <div
                  key={q.id}
                  className="rounded-2xl border border-border/70 bg-background/75 p-5"
                >
                  <p className="text-xs font-bold tracking-[0.12em] text-primary uppercase">
                    Question {index + 1} · {q.axis}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">
                    Detected tension: {q.contradiction}
                  </p>
                  <label
                    htmlFor={`followup-${q.id}`}
                    className="mt-2 block text-sm font-semibold leading-6 text-foreground"
                  >
                    {q.question}
                  </label>
                  <textarea
                    id={`followup-${q.id}`}
                    rows={3}
                    maxLength={800}
                    required
                    value={answers[q.id] ?? ""}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [q.id]: e.target.value,
                      }))
                    }
                    placeholder="Answer abstractly using [DEVICE_1], [LOCATION_A], [TRUSTED_PERSON_1] (never real names or secrets)."
                    className="mt-3 w-full rounded-xl border border-border bg-card p-3.5 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                disabled={busy || !liveSensitivity.ok}
                className="min-h-11 rounded-full px-6"
              >
                {busy
                  ? "Synthesizing 3-Document Blueprint..."
                  : "Generate 3-Document Blueprint"}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setStage("intake")}
                className="min-h-11 rounded-full px-5"
              >
                Back to Intake
              </Button>
            </div>
          </form>
        ) : null}

        {stage === "blueprint" && serverAudit && blueprint ? (
          <section className="mt-8">
            <PrintDocuments
              deterministicAudit={serverAudit}
              blueprint={blueprint}
            />
          </section>
        ) : null}
      </main>

      <SiteFooter />
    </div>
  )
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  options: ReadonlyArray<{ value: string; label: string }>
}) {
  return (
    <div className="rounded-2xl border border-border/65 bg-background/75 p-4">
      <label
        htmlFor={id}
        className="block text-xs font-bold tracking-[0.06em] text-foreground uppercase"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2.5 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}
