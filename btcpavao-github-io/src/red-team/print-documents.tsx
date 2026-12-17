import { useState } from "react"
import { Download, Printer } from "lucide-react"

import { Button } from "@/components/ui/button"
import { QrCodeSvg } from "./qr-code"
import type {
  BlueprintDocumentPack,
  DeterministicAudit,
  SeverityGrade,
} from "./types"
import { resolveVideoOrGuideUrl } from "./video-catalog"
import "./print.css"

type ActiveDoc = "audit" | "runbook" | "family"

function gradeStyles(grade: SeverityGrade) {
  if (grade === "CRITICAL_FAIL") {
    return "border-destructive/40 bg-destructive/10 text-destructive print:border-black print:bg-white print:text-black"
  }
  if (grade === "FRAGILE") {
    return "border-primary/40 bg-primary/10 text-primary print:border-black print:bg-white print:text-black"
  }
  return "border-emerald-600/40 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 print:border-black print:bg-white print:text-black"
}

function buildMarkdownExport(
  deterministicAudit: DeterministicAudit,
  blueprint: BlueprintDocumentPack
): string {
  const lines: string[] = [
    "# Custody Red-Team & Continuity Blueprint",
    "",
    "Zero-secrets operational blueprint generated with btcpavao.com.",
    "",
    "---",
    "",
    "## Document 1: Hostile Architecture Audit & Failure Matrix",
    "",
    `**Overall Verdict:** ${deterministicAudit.overallVerdict}`,
    `**Primary Failure Mode:** ${deterministicAudit.primaryFailureMode}`,
    "",
    blueprint.audit.executiveVerdict,
    "",
    "### What Your Current Setup Gets Right",
    ...blueprint.audit.currentSetupStrengths.map((s) => `- ${s}`),
    "",
    "### 6-Scenario Failure Matrix",
    ...deterministicAudit.findings.map((f) => {
      const ai = blueprint.audit.scenarioAnalyses.find(
        (item) => item.scenarioId === f.scenarioId
      )
      return [
        `#### ${f.title} — [${f.grade}]`,
        `- Deterministic trigger codes: ${f.reasonCodes.join(", ") || "NONE"}`,
        `- Deterministic mechanism: ${f.mechanism}`,
        ...(ai
          ? [
              `- Analysis: ${ai.summary}`,
              `- Failure path: ${ai.failureMechanism}`,
              `- Immediate fix: ${ai.immediateFix}`,
            ]
          : []),
        "",
      ].join("\n")
    }),
    "### Architectural Recommendation",
    blueprint.audit.architecturalRecommendation,
    "",
    blueprint.audit.targetPathRationale,
    "",
    "---",
    "",
    "## Document 2: Disposable Practice & Vault/Node Migration Runbook",
    "",
    blueprint.runbook.intro,
    "",
    "### Prerequisites",
    ...blueprint.runbook.prerequisites.map((p) => `- ${p}`),
    "",
    ...blueprint.runbook.steps.map((step) => {
      const target = resolveVideoOrGuideUrl(step.videoKey)
      return [
        `### Step ${step.stepNumber}: ${step.title}`,
        `**Goal:** ${step.goal}`,
        ...step.commandsOrActions.map((c) => `- ${c}`),
        `**Verification check:** ${step.verificationCheck}`,
        `**Reference (${target.isVideo ? "Video" : "Guide"}):** ${target.url}`,
        "",
      ].join("\n")
    }),
    "---",
    "",
    "## Document 3: Zero-Secret Family Continuity Manual",
    "",
    `Prepared for: ${blueprint.familyManual.recipientPlaceholder}`,
    "",
    "### First 7 Days: Do Not Rush",
    ...blueprint.familyManual.calmFirstSevenDays.map((item) => `- ${item}`),
    "",
    "### Anti-Scam Rules",
    ...blueprint.familyManual.antiScamRules.map((item) => `- ${item}`),
    "",
    "### Physical Inventory (Fill In With Pen ONLY After Printing)",
    ...blueprint.familyManual.inventoryFields.map(
      (field) =>
        `- **${field.label}:** [ ________________________________________ ]\n  _${field.instruction}_`
    ),
    "",
    "### Recovery Sequence",
    ...blueprint.familyManual.recoverySteps.map((step) =>
      [
        `${step.stepNumber}. **${step.title}** — ${step.plainLanguageAction}`,
        ...(step.fillInLabel
          ? [`   - ${step.fillInLabel}: [ ________________________________________ ]`]
          : []),
      ].join("\n")
    ),
    "",
    `> ${blueprint.familyManual.legalDisclaimer}`,
  ]
  return lines.join("\n")
}

export function PrintDocuments({
  deterministicAudit,
  blueprint,
  isSample = false,
  initialDoc = "audit",
}: {
  deterministicAudit: DeterministicAudit
  blueprint: BlueprintDocumentPack
  isSample?: boolean
  initialDoc?: ActiveDoc
}) {
  const [activeDoc, setActiveDoc] = useState<ActiveDoc>(initialDoc)

  function handleDownloadMarkdown() {
    const md = buildMarkdownExport(deterministicAudit, blueprint)
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = isSample
      ? "btcpavao-sample-custody-blueprint.md"
      : "btcpavao-custody-blueprint.md"
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  const familyVideo = resolveVideoOrGuideUrl("family_emergency_briefing")

  return (
    <div className="red-team-print-root space-y-6">
      <div className="red-team-no-print flex flex-col gap-4 rounded-[28px] border border-border/75 bg-card/85 p-5 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Blueprint documents">
          {(
            [
              { id: "audit", label: "1. Hostile Audit" },
              { id: "runbook", label: "2. Practice & Migration Runbook" },
              { id: "family", label: "3. Family Continuity Manual" },
            ] as const
          ).map((tab) => {
            const active = activeDoc === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveDoc(tab.id)}
                className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "border border-border/70 bg-background/80 text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={handleDownloadMarkdown}
            className="min-h-11 rounded-full px-4"
          >
            <Download className="size-4" aria-hidden="true" />
            Download Markdown
          </Button>
          <Button
            type="button"
            onClick={() => window.print()}
            className="min-h-11 rounded-full px-5"
          >
            <Printer className="size-4" aria-hidden="true" />
            Print / Save All 3 PDFs
          </Button>
        </div>
      </div>

      {/* DOCUMENT 1: HOSTILE ARCHITECTURE AUDIT */}
      <article
        className={`red-team-print-doc rounded-[28px] border border-border/75 bg-card/90 p-6 shadow-soft sm:p-8 ${
          activeDoc === "audit" ? "block" : "hidden"
        }`}
      >
        <header className="border-b border-border/70 pb-5">
          <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
            Document 1 of 3 · Zero-Secrets Hostile Review
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em]">
            Hostile Architecture Audit &amp; Failure Matrix
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold tracking-[0.1em] uppercase ${gradeStyles(
                deterministicAudit.overallVerdict
              )}`}
            >
              Overall Verdict: {deterministicAudit.overallVerdict}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              Primary failure mode: {deterministicAudit.primaryFailureMode}
            </span>
          </div>
        </header>

        <section className="mt-6 space-y-4">
          <h3 className="font-display text-xl font-bold tracking-[-0.03em]">
            Executive Verdict
          </h3>
          <p className="text-sm leading-7 text-foreground sm:text-base">
            {blueprint.audit.executiveVerdict}
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-border/70 bg-background/70 p-5">
          <h3 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
            What Your Current Setup Gets Right (Steelman)
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-foreground">
            {blueprint.audit.currentSetupStrengths.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7 space-y-4">
          <h3 className="font-display text-xl font-bold tracking-[-0.03em]">
            6-Scenario Failure Matrix
          </h3>
          <div className="grid gap-4">
            {deterministicAudit.findings.map((finding) => {
              const ai = blueprint.audit.scenarioAnalyses.find(
                (entry) => entry.scenarioId === finding.scenarioId
              )
              return (
                <div
                  key={finding.scenarioId}
                  className="red-team-print-avoid-break rounded-2xl border border-border/70 bg-background/75 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-bold tracking-[-0.025em]">
                      {finding.title}
                    </h4>
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-bold tracking-[0.1em] uppercase ${gradeStyles(
                        finding.grade
                      )}`}
                    >
                      {finding.grade}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-mono text-muted-foreground">
                    Deterministic rule flags:{" "}
                    {finding.reasonCodes.join(", ") || "NONE"}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-foreground">
                    <strong>Failure mechanism:</strong>{" "}
                    {ai?.failureMechanism ?? finding.mechanism}
                  </p>
                  {ai ? (
                    <>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {ai.summary}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-foreground">
                        <strong>Immediate fix:</strong> {ai.immediateFix}
                      </p>
                    </>
                  ) : null}
                </div>
              )
            })}
          </div>
        </section>

        <section className="red-team-print-avoid-break mt-7 rounded-2xl border border-primary/35 bg-primary/8 p-5 sm:p-6">
          <h3 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
            Architectural Recommendation
          </h3>
          <p className="mt-3 text-sm leading-7 font-medium text-foreground sm:text-base">
            {blueprint.audit.architecturalRecommendation}
          </p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {blueprint.audit.targetPathRationale}
          </p>
        </section>
      </article>

      {/* DOCUMENT 2: PRACTICE & MIGRATION RUNBOOK */}
      <article
        className={`red-team-print-doc red-team-print-page-break rounded-[28px] border border-border/75 bg-card/90 p-6 shadow-soft sm:p-8 ${
          activeDoc === "runbook" ? "block" : "hidden"
        }`}
      >
        <header className="border-b border-border/70 pb-5">
          <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
            Document 2 of 3 · Operational Sequence
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em]">
            Disposable Practice &amp; Vault/Node Migration Runbook
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            {blueprint.runbook.intro}
          </p>
        </header>

        <section className="mt-6 rounded-2xl border border-border/70 bg-background/70 p-5">
          <h3 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
            Prerequisites Before Starting
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-foreground">
            {blueprint.runbook.prerequisites.map((req) => (
              <li key={req} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 space-y-4">
          {blueprint.runbook.steps.map((step) => {
            const target = resolveVideoOrGuideUrl(step.videoKey)
            return (
              <div
                key={step.stepNumber}
                className="red-team-print-avoid-break flex flex-col gap-4 rounded-2xl border border-border/70 bg-background/75 p-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="min-w-0 flex-1 space-y-2.5">
                  <p className="text-xs font-bold tracking-[0.12em] text-primary uppercase">
                    Step {step.stepNumber}
                  </p>
                  <h3 className="font-display text-xl font-bold tracking-[-0.03em]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    <strong>Goal:</strong> {step.goal}
                  </p>
                  <ul className="space-y-1.5 text-sm leading-6 text-foreground">
                    {step.commandsOrActions.map((cmd) => (
                      <li key={cmd} className="flex items-start gap-2">
                        <span aria-hidden="true">→</span>
                        <span>{cmd}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="rounded-xl border border-border/60 bg-card/70 px-3.5 py-2.5 text-xs leading-5 text-foreground">
                    <strong>Pass criterion:</strong> {step.verificationCheck}
                  </p>
                </div>

                <div className="shrink-0">
                  <QrCodeSvg value={target.url} caption={target.label} />
                </div>
              </div>
            )
          })}
        </section>
      </article>

      {/* DOCUMENT 3: ZERO-SECRET FAMILY CONTINUITY MANUAL */}
      <article
        className={`red-team-print-doc red-team-print-page-break rounded-[28px] border border-border/75 bg-card/90 p-6 shadow-soft sm:p-8 ${
          activeDoc === "family" ? "block" : "hidden"
        }`}
      >
        <header className="flex flex-col gap-4 border-b border-border/70 pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
              Document 3 of 3 · Print &amp; Fill With Pen Only
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em]">
              Zero-Secret Family Continuity Manual
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Prepared for:{" "}
              <strong className="text-foreground">
                {blueprint.familyManual.recipientPlaceholder}
              </strong>{" "}
              · Never store seed words, passphrases, or wallet files in this
              document.
            </p>
          </div>
          <QrCodeSvg
            value={familyVideo.url}
            caption={familyVideo.label}
            size={96}
          />
        </header>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <section className="red-team-print-avoid-break rounded-2xl border border-border/70 bg-background/75 p-5">
            <h3 className="text-xs font-bold tracking-[0.14em] text-primary uppercase">
              First 7 Days: Do Nothing &amp; Do Not Rush
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-foreground">
              {blueprint.familyManual.calmFirstSevenDays.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="red-team-print-avoid-break rounded-2xl border border-destructive/35 bg-destructive/6 p-5">
            <h3 className="text-xs font-bold tracking-[0.14em] text-destructive uppercase">
              Strict Anti-Scam Rules
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-foreground">
              {blueprint.familyManual.antiScamRules.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-destructive"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-6 space-y-4">
          <div>
            <h3 className="font-display text-xl font-bold tracking-[-0.03em]">
              Physical Inventory (Hand-Write Locations After Printing)
            </h3>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Write exact storage locations with a pen only on the printed
              sheet. Never type physical locations back into a computer or phone.
            </p>
          </div>
          <div className="grid gap-3.5">
            {blueprint.familyManual.inventoryFields.map((field) => (
              <div
                key={field.label}
                className="red-team-print-avoid-break rounded-2xl border border-border/75 bg-background/75 p-4"
              >
                <p className="text-sm font-semibold text-foreground">
                  {field.label}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {field.instruction}
                </p>
                <div
                  className="red-team-handwrite-box mt-3 flex min-h-12 items-center rounded-xl border border-dashed border-border bg-card/50 px-3 text-xs tracking-wider text-muted-foreground"
                  aria-label={`${field.label} handwritten box`}
                >
                  [ ____________________________________________________________ ]
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 space-y-3.5">
          <h3 className="font-display text-xl font-bold tracking-[-0.03em]">
            Calm Step-by-Step Sequence
          </h3>
          {blueprint.familyManual.recoverySteps.map((step) => (
            <div
              key={step.stepNumber}
              className="red-team-print-avoid-break rounded-2xl border border-border/70 bg-background/75 p-4 sm:p-5"
            >
              <p className="text-xs font-bold tracking-[0.12em] text-primary uppercase">
                Step {step.stepNumber}
              </p>
              <h4 className="mt-1 font-display text-lg font-bold">
                {step.title}
              </h4>
              <p className="mt-2 text-sm leading-6 text-foreground">
                {step.plainLanguageAction}
              </p>
              {step.fillInLabel ? (
                <div className="mt-3">
                  <p className="text-xs font-medium text-muted-foreground">
                    {step.fillInLabel}
                  </p>
                  <div className="red-team-handwrite-box mt-1.5 flex min-h-11 items-center rounded-xl border border-dashed border-border bg-card/50 px-3 text-xs text-muted-foreground">
                    [ ____________________________________________________________ ]
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </section>

        <footer className="red-team-print-avoid-break mt-6 rounded-2xl border border-border/70 bg-background/70 p-4 text-xs leading-5 text-muted-foreground">
          {blueprint.familyManual.legalDisclaimer}
        </footer>
      </article>
    </div>
  )
}
