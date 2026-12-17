import { useEffect, useMemo, useState } from "react"
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  FileText,
  KeyRound,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

import { ContextualNextSteps } from "@/components/contextual-next-steps"
import { CoreBreadcrumb } from "@/components/core-breadcrumb"
import { FRAGILITY_PRESET_STORAGE_KEY } from "@/components/custody-fragility-check"
import { DEBIAN_IMAGES_PATH } from "@/components/debian-images-notice"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import {
  BITCOIN_CORE_WALLET_GUIDE_PATH,
  EN_BITCOIN_CORE_CURRICULUM_PATH,
  RED_TEAM_PATH,
  START_HERE_PATH,
  WORK_WITH_ME_PATH,
} from "@/routes"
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
  ScenarioId,
  SeverityGrade,
  TargetTrack,
} from "./types"

type OperatorStage = "verify" | "followups" | "blueprint"
type SampleDocTab = "audit" | "runbook" | "family"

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

const ARCHITECTURE_PRESETS: ReadonlyArray<{
  id: string
  label: string
  intake: RedTeamIntake
}> = [
  {
    id: "single-hw",
    label: "Single HW Wallet + Metal Seed",
    intake: INITIAL_INTAKE,
  },
  {
    id: "multi-hw",
    label: "2-of-3 Multi-Vendor Multisig",
    intake: {
      rootSecret: "bip39_plus_passphrase",
      hardwareEnvironment: "multi_vendor_hardware_wallets",
      verificationAndNode: "third_party_or_vendor_server",
      targetednessAndSupplyChain: "shipped_home_visible_items",
      multisigAndMetadata: "multisig_descriptor_in_password_manager",
      backupDistribution: "two_plus_locations",
      passphraseHandling: "memorized_only",
      recoveryProof: "never_tested",
      familyContinuity: "verbal_only",
      trustedPerson: "non_technical_partner",
      additionalNotes: "",
    },
  },
  {
    id: "exchange",
    label: "Exchange / Custodial",
    intake: {
      rootSecret: "exchange_or_custodial",
      hardwareEnvironment: "everyday_computer",
      verificationAndNode: "exchange_only",
      targetednessAndSupplyChain: "custodial_kyc_only",
      multisigAndMetadata: "singlesig_simple",
      backupDistribution: "none",
      passphraseHandling: "none",
      recoveryProof: "never_tested",
      familyContinuity: "none",
      trustedPerson: "no_designated_person",
      additionalNotes: "",
    },
  },
  {
    id: "sovereign-core",
    label: "Target: Debian Vault + Node",
    intake: {
      rootSecret: "bitcoin_core_gpg_wallet",
      hardwareEnvironment: "debian_vault_and_node",
      verificationAndNode: "own_verified_core_node",
      targetednessAndSupplyChain: "commodity_hardware_minimal_signal",
      multisigAndMetadata: "singlesig_simple",
      backupDistribution: "two_plus_locations",
      passphraseHandling: "separated_physical_or_encrypted",
      recoveryProof: "tested_full_clean_restore",
      familyContinuity: "zero_secret_written_playbook",
      trustedPerson: "non_technical_partner",
      additionalNotes: "",
    },
  },
]

function gradeBadgeClasses(grade: SeverityGrade) {
  if (grade === "CRITICAL_FAIL") {
    return "border-destructive/40 bg-destructive/10 text-destructive"
  }
  if (grade === "FRAGILE") {
    return "border-primary/40 bg-primary/10 text-primary"
  }
  return "border-emerald-600/40 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400"
}

function gradeLabel(grade: SeverityGrade) {
  if (grade === "CRITICAL_FAIL") return "CRITICAL FAIL"
  if (grade === "FRAGILE") return "FRAGILE"
  return "PASS"
}

function trackGuidance(track: TargetTrack): {
  title: string
  detail: string
  href: string
  ctaLabel: string
} {
  if (track === "practice_first_signet") {
    return {
      title: "Start with zero-stakes Signet recovery drills first",
      detail:
        "Before touching real bitcoin or migrating funds, practice creating, encrypting, wiping, and restoring a disposable Bitcoin Core wallet on Signet.",
      href: START_HERE_PATH,
      ctaLabel: "Open Quick Bitcoin Core Practice →",
    }
  }
  if (track === "harden_core_continuity") {
    return {
      title: "Strong baseline: schedule annual restore & continuity drills",
      detail:
        "Your architecture avoids common hardware-wallet and plaintext-mnemonic traps. Keep your Core 32.1 backups current and review the pen-ready family manual annually.",
      href: BITCOIN_CORE_WALLET_GUIDE_PATH,
      ctaLabel: "Review Core 32.1 Backup & Restore Manual →",
    }
  }
  return {
    title: "Plan a clean-hardware Debian Vault & Node migration",
    detail:
      "Replace specialized signing hardware and third-party validation with verified Bitcoin Core on commodity laptops, encrypted backups, and tested recovery.",
    href: DEBIAN_IMAGES_PATH,
    ctaLabel: "Inspect Debian Vault & Node ISOs →",
  }
}

function scenarioRemediation(
  scenarioId: ScenarioId,
  onOpenFamilyTemplate: () => void
): {
  label: string
  href?: string
  onClick?: () => void
} {
  if (scenarioId === "fire_physical_loss" || scenarioId === "passphrase_bitrot") {
    return {
      label: "Core 32.1 Encrypted Backup & Restore Manual →",
      href: BITCOIN_CORE_WALLET_GUIDE_PATH,
    }
  }
  if (
    scenarioId === "burglary_targetedness" ||
    scenarioId === "vendor_supply_chain"
  ) {
    return {
      label: "Open-Source Debian Vault & Node Guides →",
      href: DEBIAN_IMAGES_PATH,
    }
  }
  if (scenarioId === "primary_holder_death") {
    return {
      label: "Open Pen-Ready Family Continuity Template →",
      onClick: onOpenFamilyTemplate,
    }
  }
  return {
    label: "Staged On-Chain Migration Lesson →",
    href: `${EN_BITCOIN_CORE_CURRICULUM_PATH}#lesson/migrate-by-sending-not-importing-bip39`,
  }
}

function detectOperatorUrl(): boolean {
  if (typeof window === "undefined") return false
  const params = new URLSearchParams(window.location.search)
  return params.get("operator") === "1" || window.location.hash === "#operator"
}

export function RedTeamPage() {
  const [isOperatorMode, setIsOperatorMode] = useState(false)
  const [operatorStage, setOperatorStage] = useState<OperatorStage>("verify")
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
  const [showSample, setShowSample] = useState(false)
  const [sampleDocTab, setSampleDocTab] = useState<SampleDocTab>("audit")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const syncOperatorMode = () => {
      setIsOperatorMode(detectOperatorUrl())
    }
    syncOperatorMode()
    window.addEventListener("hashchange", syncOperatorMode)
    window.addEventListener("popstate", syncOperatorMode)

    try {
      const raw = window.sessionStorage.getItem(FRAGILITY_PRESET_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<RedTeamIntake>
        setIntake((prev) => ({ ...prev, ...parsed }))
        window.sessionStorage.removeItem(FRAGILITY_PRESET_STORAGE_KEY)
      }
    } catch {
      // Ignore storage errors in restricted modes.
    }

    return () => {
      window.removeEventListener("hashchange", syncOperatorMode)
      window.removeEventListener("popstate", syncOperatorMode)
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

  const activeTrackGuide = useMemo(
    () => trackGuidance(previewAudit.recommendedTargetTrack),
    [previewAudit.recommendedTargetTrack]
  )

  function openSampleTab(tab: SampleDocTab) {
    setError(null)
    setSampleDocTab(tab)
    setShowSample(true)
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        document
          .getElementById("sample-blueprint")
          ?.scrollIntoView({ behavior: "smooth", block: "start" })
      })
    }
  }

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
    } catch {
      setError("Network error while verifying token. Please try again.")
    } finally {
      setBusy(false)
    }
  }

  async function handleOperatorFollowups(e: React.FormEvent) {
    e.preventDefault()
    if (!tokenVerified) return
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
      setOperatorStage("followups")
    } catch {
      setError("Network error while contacting the Worker.")
    } finally {
      setBusy(false)
    }
  }

  async function handleGenerateBlueprint(e: React.FormEvent) {
    e.preventDefault()
    if (!tokenVerified) return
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
      setOperatorStage("blueprint")
    } catch {
      setError("Network error while generating the blueprint.")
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
        currentLabel="Custody Red-Team Self-Audit"
        className="red-team-no-print"
      />

      <main
        id="red-team-main"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <section className="red-team-no-print rounded-[2rem] border border-border/75 bg-card/85 p-6 shadow-soft sm:p-10">
          <p className="text-xs font-bold tracking-[0.16em] text-primary uppercase">
            BTC Pavao · Custody Red-Team &amp; Continuity Blueprint
          </p>
          <h1 className="mt-4 max-w-[20ch] font-display text-4xl leading-[1.02] font-bold tracking-[-0.045em] text-balance sm:text-5xl">
            Hostile-review your custody before reality tests it for you.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
            Score your custody setup across six real-world failure scenarios
            directly in your browser using anonymized enums and placeholders
            like <code className="text-foreground">[DEVICE_1]</code> or{" "}
            <code className="text-foreground">[LOCATION_A]</code>. Zero
            accounts, zero server storage, and zero secrets.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-border/65 bg-background/75 p-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-primary uppercase">
                <Lock className="size-4" aria-hidden="true" />
                Zero Secrets
              </div>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Input blockers reject BIP39 seeds, xpubs, addresses, balances,
                and emails immediately if entered by mistake.
              </p>
            </div>
            <div className="rounded-2xl border border-border/65 bg-background/75 p-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-primary uppercase">
                <ShieldCheck className="size-4" aria-hidden="true" />
                100% Free &amp; Browser-Local
              </div>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Your deterministic 6-scenario audit runs locally in your
                browser with no accounts, no paywalls, and no server retention.
              </p>
            </div>
            <div className="rounded-2xl border border-border/65 bg-background/75 p-4">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-primary uppercase">
                <Sparkles className="size-4" aria-hidden="true" />
                Printable 3-PDF Blueprints
              </div>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                Inspect or print the complete sample Hostile Audit, Vault/Node
                Migration Runbook, and pen-ready Family Continuity Manual.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant={
                showSample && sampleDocTab === "audit" ? "default" : "outline"
              }
              onClick={() => {
                if (showSample && sampleDocTab === "audit") {
                  setShowSample(false)
                } else {
                  openSampleTab("audit")
                }
              }}
              className="min-h-11 rounded-full px-5"
            >
              <Eye className="size-4" aria-hidden="true" />
              {showSample && sampleDocTab === "audit"
                ? "Hide Sample Blueprint"
                : "Preview Sample Blueprint (All 3 PDFs)"}
            </Button>
            <Button
              type="button"
              variant={
                showSample && sampleDocTab === "family" ? "default" : "outline"
              }
              onClick={() => {
                if (showSample && sampleDocTab === "family") {
                  setShowSample(false)
                } else {
                  openSampleTab("family")
                }
              }}
              className="min-h-11 rounded-full px-5"
            >
              <FileText className="size-4" aria-hidden="true" />
              {showSample && sampleDocTab === "family"
                ? "Hide Family Continuity Template"
                : "Open Blank Family Continuity Template"}
            </Button>
          </div>
        </section>

        {!liveSensitivity.ok ? (
          <div
            role="alert"
            className="red-team-no-print mt-6 flex items-start gap-3 rounded-2xl border border-destructive/50 bg-destructive/10 p-5 text-sm text-destructive"
          >
            <AlertTriangle
              className="mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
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
            <AlertTriangle
              className="mt-0.5 size-5 shrink-0"
              aria-hidden="true"
            />
            <p>{error}</p>
          </div>
        ) : null}

        {isOperatorMode ? (
          <section
            id="operator"
            className="red-team-no-print mt-8 rounded-[2rem] border border-primary/35 bg-card/90 p-6 shadow-soft sm:p-8"
          >
            {!tokenVerified ? (
              <form onSubmit={handleVerifyToken} className="space-y-4">
                <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.14em] text-primary uppercase">
                  <KeyRound className="size-4" aria-hidden="true" />
                  Internal Operator Workspace · Capability Token
                </div>
                <h2 className="font-display text-2xl font-bold tracking-[-0.03em]">
                  Enter operator RT1 access token
                </h2>
                <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                  Operator-only synthesis mode for client session prep. Normal
                  visitors run the complete deterministic self-audit below
                  without any token.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    id="rt-token-input"
                    type="text"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="RT1.eyJpZCI6..."
                    autoComplete="off"
                    spellCheck={false}
                    aria-label="Operator capability token"
                    className="w-full flex-1 rounded-xl border border-border bg-background px-4 py-3 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                  <Button
                    type="submit"
                    disabled={busy}
                    className="min-h-11 rounded-full px-6"
                  >
                    {busy ? "Verifying token..." : "Unlock Operator Workspace"}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </form>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  <span>
                    Operator Workspace Unlocked ({tokenVerified.tier})
                  </span>
                </div>
                {operatorStage !== "verify" ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setOperatorStage("verify")}
                    className="min-h-10 rounded-full px-4 text-xs"
                  >
                    Return to Architecture Intake
                  </Button>
                ) : null}
              </div>
            )}
          </section>
        ) : null}

        {!(isOperatorMode && tokenVerified && operatorStage !== "verify") ? (
          <>
            <form
              onSubmit={handleOperatorFollowups}
              className="red-team-no-print mt-8 space-y-6 rounded-[2rem] border border-border/75 bg-card/85 p-6 shadow-soft sm:p-8"
            >
              <div className="flex flex-col gap-4 border-b border-border/65 pb-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
                    Step 1 · Zero-Secrets Architecture Intake
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em]">
                    Map your current custody structure (no secrets)
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                    Choose a preset below or adjust any of the 10 architecture
                    fields. Your 6-scenario score updates instantly in your
                    browser.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {ARCHITECTURE_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setIntake(preset.intake)}
                      className="rounded-full border border-border/80 bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:bg-card"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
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
                    {
                      value: "bip39_paper_or_metal",
                      label: "BIP39 words on paper or metal",
                    },
                    {
                      value: "bip39_plus_passphrase",
                      label: "BIP39 words + optional passphrase",
                    },
                    {
                      value: "bitcoin_core_gpg_wallet",
                      label: "Bitcoin Core encrypted wallet / OpenPGP backup",
                    },
                    {
                      value: "exchange_or_custodial",
                      label: "Exchange or third-party custodian",
                    },
                    {
                      value: "unclear_or_mixed",
                      label: "Mixed / unclear legacy wallets",
                    },
                  ]}
                />

                <SelectField
                  id="intake-hw"
                  label="2. Hardware & OS signing environment"
                  value={intake.hardwareEnvironment}
                  onChange={(v) =>
                    setIntake((p) => ({
                      ...p,
                      hardwareEnvironment:
                        v as RedTeamIntake["hardwareEnvironment"],
                    }))
                  }
                  options={[
                    {
                      value: "single_hardware_wallet",
                      label: "Single Bitcoin hardware wallet",
                    },
                    {
                      value: "multi_vendor_hardware_wallets",
                      label: "Multi-vendor Bitcoin hardware wallets",
                    },
                    {
                      value: "everyday_computer",
                      label: "Everyday personal laptop/desktop",
                    },
                    {
                      value: "dedicated_generic_linux_core",
                      label: "Dedicated generic Linux + Bitcoin Core",
                    },
                    {
                      value: "debian_vault_and_node",
                      label: "Offline Debian Vault + online watch-only Node",
                    },
                  ]}
                />

                <SelectField
                  id="intake-node"
                  label="3. Verification & node validation"
                  value={intake.verificationAndNode}
                  onChange={(v) =>
                    setIntake((p) => ({
                      ...p,
                      verificationAndNode:
                        v as RedTeamIntake["verificationAndNode"],
                    }))
                  }
                  options={[
                    {
                      value: "own_verified_core_node",
                      label: "Own verified Bitcoin Core node",
                    },
                    {
                      value: "third_party_or_vendor_server",
                      label: "Vendor server / public Electrum or explorer",
                    },
                    {
                      value: "unverified_software",
                      label:
                        "Downloaded software without verifying PGP/checksums",
                    },
                    {
                      value: "exchange_only",
                      label: "Exchange balance view only",
                    },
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
                    {
                      value: "shipped_home_visible_items",
                      label: "HW wallets / metal plates shipped home or visible",
                    },
                    {
                      value: "shipped_home_hidden_items",
                      label: "Shipped home, physically concealed",
                    },
                    {
                      value: "commodity_hardware_minimal_signal",
                      label: "Generic commodity hardware only (minimal signal)",
                    },
                    {
                      value: "custodial_kyc_only",
                      label: "KYC custodial account only",
                    },
                  ]}
                />

                <SelectField
                  id="intake-multisig"
                  label="5. Multisig & descriptor metadata"
                  value={intake.multisigAndMetadata}
                  onChange={(v) =>
                    setIntake((p) => ({
                      ...p,
                      multisigAndMetadata:
                        v as RedTeamIntake["multisigAndMetadata"],
                    }))
                  }
                  options={[
                    {
                      value: "singlesig_simple",
                      label: "Single-sig (no quorum coordination)",
                    },
                    {
                      value: "multisig_descriptor_missing_or_with_seed",
                      label: "Multisig without independent descriptor backup",
                    },
                    {
                      value: "multisig_descriptor_in_password_manager",
                      label:
                        "Multisig descriptor only in password manager / laptop",
                    },
                    {
                      value: "multisig_independent_verified_backups",
                      label:
                        "Multisig with redundant independent descriptor backups",
                    },
                  ]}
                />

                <SelectField
                  id="intake-dist"
                  label="6a. Physical backup distribution"
                  value={intake.backupDistribution}
                  onChange={(v) =>
                    setIntake((p) => ({
                      ...p,
                      backupDistribution:
                        v as RedTeamIntake["backupDistribution"],
                    }))
                  }
                  options={[
                    { value: "none", label: "No offline backup" },
                    {
                      value: "single_location",
                      label: "All copies in one physical building",
                    },
                    {
                      value: "two_plus_locations",
                      label: "Split across 2+ physically separate locations",
                    },
                  ]}
                />

                <SelectField
                  id="intake-passphrase"
                  label="6b. Passphrase / encryption credential handling"
                  value={intake.passphraseHandling}
                  onChange={(v) =>
                    setIntake((p) => ({
                      ...p,
                      passphraseHandling:
                        v as RedTeamIntake["passphraseHandling"],
                    }))
                  }
                  options={[
                    { value: "none", label: "No passphrase / unencrypted root" },
                    { value: "memorized_only", label: "Memorized only" },
                    {
                      value: "stored_with_seed",
                      label: "Stored right beside the seed/backup",
                    },
                    {
                      value: "separated_physical_or_encrypted",
                      label: "Physically separated from encrypted backup",
                    },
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
                    {
                      value: "tested_partial_only",
                      label: "Verified words / read-only only",
                    },
                    {
                      value: "tested_full_clean_restore",
                      label: "Wiped and fully restored on clean hardware",
                    },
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
                    {
                      value: "none",
                      label: "No documented family instructions",
                    },
                    { value: "verbal_only", label: "Verbal explanation only" },
                    {
                      value: "secret_in_will_or_notes",
                      label: "Raw seeds/keys stored inside will or notes",
                    },
                    {
                      value: "zero_secret_written_playbook",
                      label: "Zero-secret written continuity playbook",
                    },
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
                    {
                      value: "non_technical_partner",
                      label: "Non-technical partner / spouse",
                    },
                    {
                      value: "moderately_technical_family",
                      label: "Moderately technical family member",
                    },
                    {
                      value: "technical_executor",
                      label: "Technical executor / engineer",
                    },
                    {
                      value: "no_designated_person",
                      label: "No designated person yet",
                    },
                  ]}
                />
              </div>

              <div>
                <label
                  htmlFor="intake-notes"
                  className="block text-xs font-semibold tracking-wide text-foreground uppercase"
                >
                  Optional architecture notes (local privacy check only · max
                  600 chars)
                </label>
                <textarea
                  id="intake-notes"
                  rows={2}
                  maxLength={600}
                  value={intake.additionalNotes}
                  onChange={(e) =>
                    setIntake((p) => ({
                      ...p,
                      additionalNotes: e.target.value,
                    }))
                  }
                  placeholder="Example: Using [DEVICE_1] + [BACKUP_A] at [LOCATION_A]. Planning transition for [TRUSTED_PERSON_1]."
                  className="mt-2 w-full rounded-2xl border border-border bg-background p-4 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              {isOperatorMode && tokenVerified ? (
                <Button
                  type="submit"
                  disabled={busy || !liveSensitivity.ok}
                  className="min-h-11 rounded-full px-6"
                >
                  {busy
                    ? "Running hostile interrogation..."
                    : "Continue to Operator AI Follow-Up Questions"}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              ) : null}
            </form>

            <section
              aria-live="polite"
              className="red-team-no-print mt-8 space-y-6 rounded-[2rem] border border-border/75 bg-card/85 p-6 shadow-soft sm:p-8"
            >
              <div className="flex flex-col gap-4 border-b border-border/65 pb-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
                    Step 2 · Deterministic 6-Scenario Scorecard
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold tracking-[0.12em] uppercase ${gradeBadgeClasses(
                        previewAudit.overallVerdict
                      )}`}
                    >
                      {gradeLabel(previewAudit.overallVerdict)}
                    </span>
                    <h2 className="font-display text-2xl font-bold tracking-[-0.03em]">
                      {previewAudit.primaryFailureMode}
                    </h2>
                  </div>
                </div>

                <div className="rounded-2xl border border-border/70 bg-background/80 p-4 lg:max-w-md">
                  <p className="text-xs font-bold tracking-[0.12em] text-primary uppercase">
                    Recommended Next Step
                  </p>
                  <p className="mt-1 text-sm font-semibold text-foreground">
                    {activeTrackGuide.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {activeTrackGuide.detail}
                  </p>
                  <a
                    href={activeTrackGuide.href}
                    className="mt-2 inline-flex items-center text-xs font-semibold text-primary underline underline-offset-4 hover:text-foreground"
                  >
                    {activeTrackGuide.ctaLabel}
                  </a>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {previewAudit.findings.map((finding, idx) => {
                  const fix = scenarioRemediation(finding.scenarioId, () =>
                    openSampleTab("family")
                  )
                  return (
                    <article
                      key={finding.scenarioId}
                      className="flex flex-col justify-between rounded-2xl border border-border/70 bg-background/80 p-5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                              Scenario 0{idx + 1}
                            </p>
                            <h3 className="mt-1 font-display text-lg font-bold tracking-[-0.02em] text-foreground">
                              {finding.title}
                            </h3>
                          </div>
                          <span
                            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-[0.1em] uppercase ${gradeBadgeClasses(
                              finding.grade
                            )}`}
                          >
                            {gradeLabel(finding.grade)}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-6 text-muted-foreground">
                          {finding.mechanism}
                        </p>
                        {finding.reasonCodes.length > 0 ? (
                          <p className="mt-2.5 font-mono text-[11px] text-muted-foreground">
                            Flags: {finding.reasonCodes.join(" · ")}
                          </p>
                        ) : null}
                      </div>

                      <div className="mt-4 border-t border-border/55 pt-3">
                        {fix.href ? (
                          <a
                            href={fix.href}
                            className="inline-flex items-center text-xs font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                          >
                            {fix.label}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={fix.onClick}
                            className="inline-flex items-center text-left text-xs font-semibold text-foreground underline underline-offset-4 hover:text-primary"
                          >
                            {fix.label}
                          </button>
                        )}
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>
          </>
        ) : null}

        {isOperatorMode && tokenVerified && operatorStage === "followups" ? (
          <form
            onSubmit={handleGenerateBlueprint}
            className="mt-8 space-y-6 rounded-[2rem] border border-border/75 bg-card/85 p-6 shadow-soft sm:p-8"
          >
            <div className="border-b border-border/65 pb-5">
              <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
                Operator Step 2 of 3 · Hostile Follow-Up Interrogation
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
                onClick={() => setOperatorStage("verify")}
                className="min-h-11 rounded-full px-5"
              >
                Back to Intake
              </Button>
            </div>
          </form>
        ) : null}

        {isOperatorMode &&
        tokenVerified &&
        operatorStage === "blueprint" &&
        serverAudit &&
        blueprint ? (
          <section className="mt-8">
            <PrintDocuments
              deterministicAudit={serverAudit}
              blueprint={blueprint}
            />
          </section>
        ) : null}

        {showSample ? (
          <section id="sample-blueprint" className="mt-10 space-y-5 scroll-mt-24">
            <div className="red-team-no-print flex flex-col gap-3 rounded-2xl border border-primary/35 bg-primary/8 p-5 text-sm leading-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <strong>Free Sample Blueprint &amp; Templates:</strong>{" "}
                2-of-3 multi-vendor hardware wallets, BIP39 metal backups,
                memorized passphrase, zero restore drills (
                <code className="text-xs">
                  {SAMPLE_INTAKE.additionalNotes}
                </code>
                ). Use the tabs below or click{" "}
                <strong>Print / Save All 3 PDFs</strong>.
              </div>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowSample(false)}
                className="min-h-10 shrink-0 rounded-full px-4 text-xs"
              >
                Close Sample
              </Button>
            </div>
            <PrintDocuments
              key={sampleDocTab}
              deterministicAudit={SAMPLE_DETERMINISTIC_AUDIT}
              blueprint={SAMPLE_BLUEPRINT_PACK}
              isSample
              initialDoc={sampleDocTab}
            />
          </section>
        ) : null}

        <ContextualNextSteps
          variant="custody-and-vault"
          className="red-team-no-print mt-12"
          selfGuidedHeading="Fix the flagged gaps yourself for free."
          selfGuidedCopy="Work through the free 12-milestone Bitcoin Core curriculum on disposable Signet test coins first, or use the open-source Debian Vault and Node guides to build and test clean-hardware recovery at your own pace."
          selfGuidedPrimary={{
            label: "Open the 12-milestone Bitcoin Core curriculum →",
            href: EN_BITCOIN_CORE_CURRICULUM_PATH,
          }}
          selfGuidedSecondary={{
            label: "Browse verified Debian Vault & Node guides →",
            href: DEBIAN_IMAGES_PATH,
          }}
          guidedEyebrow="Work Together 1-on-1 · Settled in BTC"
          guidedHeading="Want to review your architecture or deploy Vault & Node together?"
          guidedCopy="Book a 75-minute Custody & Bitcoin Standard Diagnostic to review your current setup and staged migration plan live with me, or deploy and recovery-test the full two-laptop system together in Private 1-on-1 Vault Implementation."
          guidedPrimary={{
            label: "Book 75-Min Custody Diagnostic",
            href: `${WORK_WITH_ME_PATH}#diagnostic`,
          }}
          guidedSecondary={{
            label: "Private 1-on-1 Vault Implementation →",
            href: `${WORK_WITH_ME_PATH}#private-vault`,
          }}
        />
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
