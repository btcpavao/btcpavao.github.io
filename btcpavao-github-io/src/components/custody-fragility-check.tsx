import { useMemo, useState } from "react"
import { ArrowRight, RotateCcw, ShieldAlert } from "lucide-react"

import { evaluateFragilityCheck } from "@/red-team/failure-engine"
import type { FragilityCheckAnswers } from "@/red-team/types"
import { RED_TEAM_PATH } from "@/routes"

export const FRAGILITY_PRESET_STORAGE_KEY = "btcpavao_red_team_preset_v1"

const DEFAULT_ANSWERS: FragilityCheckAnswers = {
  custodyModel: "single_hw",
  backupFormat: "plaintext_bip39",
  backupLocations: "single",
  passphraseRisk: "none",
  restoreDrill: "never",
  nodeValidation: "third_party",
  targetedness: "shipped_hw_metal",
  familyPlan: "none_or_verbal",
}

type QuestionDef<K extends keyof FragilityCheckAnswers> = {
  key: K
  prompt: string
  options: ReadonlyArray<{
    value: FragilityCheckAnswers[K]
    label: string
  }>
}

const QUESTIONS: readonly [
  QuestionDef<"custodyModel">,
  QuestionDef<"backupFormat">,
  QuestionDef<"backupLocations">,
  QuestionDef<"passphraseRisk">,
  QuestionDef<"restoreDrill">,
  QuestionDef<"nodeValidation">,
  QuestionDef<"targetedness">,
  QuestionDef<"familyPlan">,
] = [
  {
    key: "custodyModel",
    prompt: "1. What holds your main Bitcoin custody today?",
    options: [
      { value: "exchange", label: "Exchange / custodian" },
      { value: "single_hw", label: "Single hardware wallet" },
      { value: "multisig_hw", label: "Multi-vendor multisig" },
      { value: "generic_linux_core", label: "Bitcoin Core on dedicated Linux" },
    ],
  },
  {
    key: "backupFormat",
    prompt: "2. How is the root secret backed up?",
    options: [
      { value: "none", label: "No offline backup" },
      { value: "plaintext_bip39", label: "Plaintext BIP39 words (paper/metal)" },
      {
        value: "encrypted_wallet_gpg",
        label: "Encrypted wallet / OpenPGP archive",
      },
    ],
  },
  {
    key: "backupLocations",
    prompt: "3. How many physically separate locations hold copies?",
    options: [
      { value: "none", label: "None / device only" },
      { value: "single", label: "One building / home" },
      { value: "multiple", label: "Two or more separated locations" },
    ],
  },
  {
    key: "passphraseRisk",
    prompt: "4. If you use a passphrase, how is it preserved?",
    options: [
      { value: "none", label: "No passphrase" },
      { value: "memorized_only", label: "Memorized only" },
      { value: "separated_artifact", label: "Written / stored apart from backup" },
    ],
  },
  {
    key: "restoreDrill",
    prompt: "5. Have you wiped a wallet and restored from scratch on a clean machine?",
    options: [
      { value: "never", label: "Never tested end-to-end" },
      { value: "partial", label: "Checked seed words / partial only" },
      { value: "full_clean_restore", label: "Yes, full clean-machine restore" },
    ],
  },
  {
    key: "nodeValidation",
    prompt: "6. Who validates your transactions and UTXOs?",
    options: [
      { value: "third_party", label: "Vendor server / public explorer" },
      { value: "own_node", label: "My own verified Bitcoin Core node" },
    ],
  },
  {
    key: "targetedness",
    prompt: "7. How recognizable is your setup inside your home or shipping history?",
    options: [
      { value: "shipped_hw_metal", label: "Shipped HW wallets / metal seed plates" },
      { value: "generic_commodity", label: "Generic commodity hardware only" },
    ],
  },
  {
    key: "familyPlan",
    prompt: "8. What happens if you are incapacitated tomorrow?",
    options: [
      { value: "none_or_verbal", label: "Nothing written / verbal only" },
      { value: "secrets_exposed", label: "Raw seeds/keys inside a will or note" },
      { value: "zero_secret_manual", label: "Zero-secret written continuity manual" },
    ],
  },
]

export function CustodyFragilityCheck({
  className = "",
}: {
  className?: string
}) {
  const [answers, setAnswers] = useState<FragilityCheckAnswers>(DEFAULT_ANSWERS)
  const [revealed, setRevealed] = useState(false)

  const result = useMemo(() => evaluateFragilityCheck(answers), [answers])

  function handleContinueToBlueprint() {
    try {
      window.sessionStorage.setItem(
        FRAGILITY_PRESET_STORAGE_KEY,
        JSON.stringify(result.presetIntake)
      )
    } catch {
      // Ignore storage failures in restricted browsing modes.
    }
  }

  const badgeTone =
    result.riskLevel === "CRITICAL"
      ? "border-destructive/35 bg-destructive/10 text-destructive"
      : result.riskLevel === "FRAGILE"
        ? "border-primary/35 bg-primary/10 text-primary"
        : "border-emerald-600/35 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400"

  return (
    <section
      className={`rounded-[28px] border border-border/70 bg-card/82 p-6 shadow-soft sm:p-8 ${className}`.trim()}
      aria-label="2-Minute Custody Fragility Check"
    >
      <div className="flex items-start gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/12 text-primary">
          <ShieldAlert className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
            2-Minute Custody Fragility Check · Client-Only · Zero Email
          </p>
          <h2 className="mt-3 font-display text-2xl leading-tight font-bold tracking-[-0.035em] text-balance sm:text-3xl">
            Where does your current setup break first?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            Runs strictly inside your browser with zero network requests and
            zero secret inputs. Answer eight structural questions to surface
            your primary blind spot.
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {QUESTIONS.map((q) => (
          <fieldset
            key={q.key}
            className="rounded-2xl border border-border/65 bg-background/70 p-4"
          >
            <legend className="px-1 text-xs font-semibold leading-5 text-foreground">
              {q.prompt}
            </legend>
            <div className="mt-2.5 grid gap-2">
              {q.options.map((opt) => {
                const selected = answers[q.key] === opt.value
                return (
                  <label
                    key={opt.value}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-xs leading-5 transition-colors ${
                      selected
                        ? "border-primary/60 bg-primary/10 font-medium text-foreground"
                        : "border-border/60 bg-card/60 text-muted-foreground hover:border-border hover:text-foreground"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`fragility-${q.key}`}
                      value={opt.value}
                      checked={selected}
                      onChange={() => {
                        setAnswers((prev) => ({ ...prev, [q.key]: opt.value }))
                        setRevealed(true)
                      }}
                      className="accent-primary"
                    />
                    <span>{opt.label}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-[background-color,transform] duration-200 hover:bg-primary/90 active:scale-[0.98]"
        >
          Check structural fragility
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
        {revealed ? (
          <button
            type="button"
            onClick={() => {
              setAnswers(DEFAULT_ANSWERS)
              setRevealed(false)
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border/75 bg-background/85 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Reset
          </button>
        ) : null}
      </div>

      {revealed ? (
        <div
          className="mt-6 rounded-2xl border border-border/80 bg-background/90 p-5 sm:p-6"
          aria-live="polite"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold tracking-[0.12em] uppercase ${badgeTone}`}
            >
              {result.riskLevel}
            </span>
            <p className="text-xs font-semibold text-muted-foreground">
              Primary failure mode: {result.dominantFailureMode}
            </p>
          </div>
          <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.03em]">
            {result.headline}
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
            {result.blindSpots.map((spot) => (
              <li key={spot} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{spot}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-3 border-t border-border/60 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-muted-foreground">
              Run the full 6-scenario Hostile Red-Team Audit, get a staged
              Vault/Node Migration Runbook, and print your Zero-Secret Family
              Continuity Manual (free 3-PDF sample blueprint · optional $129
              BTC/Lightning workspace · zero secrets).
            </p>
            <a
              href={RED_TEAM_PATH}
              onClick={handleContinueToBlueprint}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90"
            >
              Open Red-Team Blueprint
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : null}
    </section>
  )
}
