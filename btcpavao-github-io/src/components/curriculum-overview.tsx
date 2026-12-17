import { SectionIcon } from "@/components/section-icon"
import { ContextualNextSteps } from "@/components/contextual-next-steps"
import { DebianImagesNotice } from "@/components/debian-images-notice"
import { CurriculumSearch } from "@/components/curriculum-search"
import {
  CurriculumGateway,
  CurriculumHelp,
} from "@/components/curriculum-context"
import { CustodyArchitecture } from "@/components/custody-architecture"
import { CUSTODY_CONTENT_UPDATED } from "@/bitcoin-core-curriculum-player-en-data"
import { ArrowRight, CheckCircle2, RefreshCcw, ShieldCheck } from "lucide-react"
import { ValueForValueCard } from "@/components/value-for-value"
import { CurriculumProgressSync } from "@/components/curriculum-progress-sync"
import type {
  CurriculumSyncState,
  DecodedCurriculumSyncState,
} from "@/curriculum-progress-sync"
import { TutorialMetadata } from "@/components/tutorial-metadata"
import { CurriculumRunbookBuilder } from "@/components/curriculum-runbook"
import { CurriculumSystemXray } from "@/components/curriculum-diagrams"
import { TuxPeek } from "@/components/bitcoin-tux"
import {
  curriculumMilestones,
  milestoneProgress,
} from "@/curriculum-milestones"
import type {
  CurriculumPhase,
  PlayerLesson,
} from "@/bitcoin-core-curriculum-player-en-data"

type Entry = {
  lesson: PlayerLesson
  phase: CurriculumPhase
  lessonNumber: string
}
export function CurriculumOverview({
  language,
  phases,
  entries,
  version,
  referenceVersion,
  completedLessons,
  imagesSelected,
  onSelectSetup,
  onStart,
  onContinue,
  continueEntry,
  returning,
  onSelectPhase,
  onSelectLesson,
  hasRetainedProgress,
  syncState,
  onImportProgress,
  onReset,
}: {
  language: "en"
  phases: CurriculumPhase[]
  entries: Entry[]
  version: string
  referenceVersion: string
  completedLessons: Set<string>
  imagesSelected: boolean
  onSelectSetup: (images: boolean) => void
  onStart: () => void
  onContinue: () => void
  continueEntry: Entry | null
  returning: boolean
  onSelectPhase: (phase: CurriculumPhase) => void
  onSelectLesson: (lesson: PlayerLesson, setupVaultNode?: boolean) => void
  hasRetainedProgress: boolean
  syncState?: CurriculumSyncState
  onImportProgress?: (
    decoded: DecodedCurriculumSyncState,
    mode: "merge" | "replace"
  ) => void
  onReset: () => void
}) {
  const required = entries.filter((e) => !e.lesson.optional)
  const milestones = milestoneProgress(
    curriculumMilestones(phases),
    completedLessons
  )
  const done = milestones.filter((milestone) => milestone.complete).length
  const drafts = required.filter(
    (e) =>
      !["verified", "source-reviewed"].includes(e.lesson.verification) ||
      e.lesson.status !== "published"
  ).length
  return (
    <div className="course-overview--focused">
      <CurriculumSearch entries={entries} onSelectLesson={onSelectLesson}>
        <div className="course-hero-banner relative isolate overflow-hidden">
          <picture className="home-hero-background pointer-events-none absolute inset-0 -z-20">
            <source
              srcSet="/self-custody-curriculum-hero-840.webp 840w, /self-custody-curriculum-hero.webp 1600w"
              sizes="100vw"
              type="image/webp"
            />
            <img
              src="/self-custody-curriculum-hero.webp"
              alt="An ordinary laptop spaced apart from a glass-and-brass offline vault cube with a USB transfer key on a sunlit Adriatic terrace."
              width={1600}
              height={900}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <div className="home-hero-fade pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
          <section className="course-hero" aria-labelledby="course-title">
          <div className="course-hero__copy">
            <div className="course-eyebrow">
              <img
                src="/bitcoin-logo-official.png"
                alt=""
                width="1920"
                height="1920"
                aria-hidden="true"
              />
              <span>Bitcoin Core 31.1 &amp; 32.1 · v{version}</span>
            </div>
            <h1 id="course-title">
              Understand the system. Own your bitcoin.
            </h1>
            <p className="course-hero__lede">
              Start with your threat model, take control of a clean Linux
              machine, and prove you can restore an encrypted Bitcoin Core
              wallet using valueless test coins. Add offline signing and
              advanced policies only when they solve a real threat.
            </p>
            <div className="course-hero__actions">
              <button
                type="button"
                className="course-action course-action--primary"
                onClick={returning && continueEntry ? onContinue : onStart}
              >
                {returning && continueEntry
                  ? `Continue: ${continueEntry.lesson.title}`
                  : done === milestones.length
                    ? "Review your completed foundation"
                    : "Start Part I: Threat model"}
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
            <p className="course-local-note">
              No real bitcoin is needed for the main course. Progress stays in
              this browser.
            </p>
          </div>
        </section>
        </div>
        <div className="mx-auto mt-5 max-w-[1120px] px-4 sm:px-6">
          <aside
            aria-label="Course orientation"
            className="grid gap-3 rounded-2xl border border-border/75 bg-card/85 px-4 py-3.5 text-sm shadow-[var(--shadow-border)] md:grid-cols-2 md:items-center md:gap-6"
          >
            <p className="leading-6 text-muted-foreground">
              <strong className="font-semibold text-foreground">
                Hands-on beginner?
              </strong>{" "}
              Want a 15-minute guided warm-up first? →{" "}
              <a
                href="/bitcoin-core/start-here/"
                className="font-semibold text-primary underline underline-offset-4 hover:text-foreground"
              >
                Start with Quick Bitcoin Core Practice
              </a>
            </p>
            <p className="leading-6 text-muted-foreground md:border-l md:border-border/60 md:pl-6">
              <strong className="font-semibold text-foreground">
                Securing meaningful BTC?
              </strong>{" "}
              Deploy &amp; recovery-test the two-laptop Vault &amp; Node live →{" "}
              <a
                href="/work-with-me/#private-vault"
                className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
              >
                Private 1-on-1 Implementation
              </a>{" "}
              ·{" "}
              <a
                href="/work-with-me/#cohort"
                className="font-semibold text-foreground underline underline-offset-4 hover:text-primary"
              >
                12-Seat Cohort
              </a>
            </p>
          </aside>
        </div>
        <div className="course-progress-dock">
          <aside
            className={`course-progress-card ${done === milestones.length && milestones.length > 0 ? "is-foundation-complete" : ""}`.trim()}
            aria-label="Your learning progress"
          >
            <div className="course-progress-card__heading">
              <span>The main path</span>
              <strong>
                {done} / {milestones.length}
              </strong>
            </div>
            {done === milestones.length && milestones.length > 0 && (
              <p className="course-foundation-seal">
                <ShieldCheck aria-hidden="true" size={15} />
                <span>Foundation verified</span>
              </p>
            )}
            <p>Milestones completed · Parts I and II</p>
            <div
              className="course-medallion-bar"
              role="group"
              aria-label="Main path milestone medallions"
            >
              {milestones.map((milestone, idx) => {
                const chapterLessons =
                  phases
                    .find((p) => p.id === milestone.phaseId)
                    ?.lessons.filter((l) => l.chapter === milestone.title) ?? []
                const targetLesson =
                  chapterLessons.find((l) => !completedLessons.has(l.id)) ??
                  chapterLessons[0]
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    disabled={!targetLesson}
                    title={`${String(idx + 1).padStart(2, "0")}. ${milestone.title} (${milestone.done}/${milestone.total})`}
                    aria-label={`Open milestone: ${milestone.title} (${milestone.done} of ${milestone.total} steps)`}
                    className={`course-medallion-dot ${
                      milestone.complete
                        ? "is-done"
                        : milestone.done > 0
                          ? "is-partial"
                          : ""
                    }`.trim()}
                    onClick={() => {
                      if (targetLesson) onSelectLesson(targetLesson)
                    }}
                  />
                )
              })}
            </div>
            <progress
              value={done}
              max={milestones.length}
              aria-label="Main path progress"
            />
            <p>
              {drafts
                ? `${drafts} exercises remain in review.`
                : "Expand a milestone below to see its steps and your progress. Optional lessons and Part III never count against completion."}
            </p>
            {hasRetainedProgress && (
              <p className="course-local-note">
                Your earlier work is retained. Continue to the new Linux, trust
                and practical checks. Earlier confirmations remain saved; new
                skills need their own results.
              </p>
            )}
            {syncState && onImportProgress && (
              <CurriculumProgressSync
                lessons={entries.map((entry) => entry.lesson)}
                state={syncState}
                onImport={onImportProgress}
              />
            )}
            {returning && (
              <button type="button" className="course-reset" onClick={onReset}>
                <RefreshCcw aria-hidden="true" />
                Reset local progress
              </button>
            )}
          </aside>
        </div>
        <section className="course-overview-details">
          <section
            className="course-tracks"
            aria-labelledby="course-tracks-title"
          >
            <h2 id="course-tracks-title" className="learning-heading">
              <SectionIcon topic="core" />
              <span>Choose your starting track</span>
            </h2>
            <div className="course-tracks__grid">
              <article
                className={`course-track-card ${imagesSelected ? "is-selected" : ""}`}
              >
                <span className="course-track-card__kicker">
                  Track A · Fastest path (macOS / Windows holders)
                </span>
                <h3 className="course-track-card__title">
                  Pre-Configured Vault &amp; Node ISOs
                </h3>
                <p className="course-track-card__body">
                  Read threat-model fundamentals, try 15-min{" "}
                  <a href="/bitcoin-core/start-here/" className="underline underline-offset-4">
                    Quick Practice
                  </a>
                  , then verify &amp; boot pre-built Debian{" "}
                  <code>Vault v0.9.0</code> &amp; <code>Node v0.1.0-rc.5</code>{" "}
                  ISOs with Core 32.1 built in—skipping manual playground Linux
                  installs (1.21–1.23) and manual <code>guix.sigs</code>{" "}
                  unpacking (2.3).
                </p>
                <button
                  type="button"
                  className="course-track-card__cta course-track-card__cta--primary"
                  onClick={() => {
                    onSelectSetup(true)
                    if (returning && continueEntry) onContinue()
                    else onStart()
                  }}
                >
                  {returning && continueEntry
                    ? `Continue Track A (${continueEntry.lessonNumber})`
                    : "Start Track A · Vault & Node ISOs"}
                  <ArrowRight aria-hidden="true" />
                </button>
              </article>

              <article
                className={`course-track-card ${!imagesSelected ? "is-selected" : ""}`}
              >
                <span className="course-track-card__kicker">
                  Track B · Full Stock Debian DIY Path
                </span>
                <h3 className="course-track-card__title">
                  Stock Debian Stable + Bitcoin Core
                </h3>
                <p className="course-track-card__body">
                  Install clean Debian Stable from scratch, partition disks and
                  build a Linux playground yourself, verify upstream Core
                  tarballs via GPG <code>guix.sigs</code>, and configure every OS
                  and Core boundary by hand.
                </p>
                <button
                  type="button"
                  className="course-track-card__cta"
                  onClick={() => {
                    onSelectSetup(false)
                    if (returning && continueEntry) onContinue()
                    else onStart()
                  }}
                >
                  {returning && continueEntry
                    ? `Continue Track B (${continueEntry.lessonNumber})`
                    : "Start Track B · Stock Debian DIY"}
                  <ArrowRight aria-hidden="true" />
                </button>
              </article>

              <article className="course-track-card">
                <span className="course-track-card__kicker">
                  Transition track
                </span>
                <h3 className="course-track-card__title">
                  Migrating from a hardware wallet &amp; BIP39
                </h3>
                <p className="course-track-card__body">
                  Move off a vendor device cleanly via a verified descriptor
                  vault, staged UTXO sweeps, and a timed decommission—never
                  importing the old seed.
                </p>
                <button
                  type="button"
                  className="course-track-card__cta"
                  onClick={() => {
                    const target = entries.find(
                      (entry) => entry.lesson.id === "hw-migration-clean-break"
                    )?.lesson
                    if (target) onSelectLesson(target)
                  }}
                >
                  Open migration guide
                  <ArrowRight aria-hidden="true" />
                </button>
              </article>
            </div>
          </section>
          <details className="course-overview-xray">
            <summary>
              10-minute System X-Ray: see how the finished Node &amp; Vault
              architecture fits together
            </summary>
            <CurriculumSystemXray
              compact
              onOpenSlug={(slug) => {
                const target = entries.find((e) => e.lesson.slug === slug)?.lesson
                if (target) onSelectLesson(target)
              }}
            />
          </details>
          <DebianImagesNotice compact />
          <CurriculumGateway />
          <section
            className="course-three-parts"
            aria-labelledby="course-parts-title"
          >
            <h2 id="course-parts-title" className="learning-heading">
              <SectionIcon topic="multisig" />
              <span>Three parts. One foundation.</span>
            </h2>
            <ol className="course-roadmap__grid">
              {phases.map((phase, index) => {
                return (
                  <li key={phase.id}>
                    <button type="button" onClick={() => onSelectPhase(phase)}>
                      <span className="course-roadmap__number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="course-roadmap__copy">
                        <strong className="learning-heading">
                          <SectionIcon topic={phase.title} />
                          <span>{phase.title}</span>
                        </strong>
                        <span className="course-roadmap__subtitle">
                          {phase.outcome}
                        </span>
                        <span className="course-roadmap__summary">
                          {phase.summary}
                        </span>
                        <small>
                          {phase.id === "2"
                            ? "Optional policies"
                            : `${milestones.filter((m) => m.phaseId === phase.id).length} milestones`}{" "}
                          · {phase.estimatedTime}
                        </small>
                      </span>
                      <ArrowRight aria-hidden="true" />
                    </button>
                    <ol
                      className="course-milestones"
                      aria-label={`${phase.title} milestones and steps`}
                    >
                      {milestones
                        .filter((milestone) => milestone.phaseId === phase.id)
                        .map((milestone) => {
                          const isLinuxMilestone =
                            milestone.title === "Learn to control your computer"
                          return (
                          <li key={milestone.id}>
                            <details
                              className={`course-milestone ${
                                isLinuxMilestone ? "course-milestone--linux" : ""
                              }`.trim()}
                            >
                              <summary>
                                <span>{milestone.title}</span>
                                {isLinuxMilestone && (
                                  <TuxPeek className="course-milestone__tux-peek" />
                                )}
                                <small>
                                  {milestone.done} of {milestone.total} steps
                                  complete
                                </small>
                              </summary>
                              <ol>
                                {phase.lessons
                                  .filter(
                                    (lesson) =>
                                      lesson.chapter === milestone.title
                                  )
                                  .map((lesson) => {
                                    const isDone = completedLessons.has(lesson.id)
                                    const kindLabel =
                                      lesson.kind === "checkpoint"
                                        ? "Checkpoint"
                                        : lesson.kind === "practice"
                                          ? "Practice"
                                          : "Reading"
                                    const hasLab = Boolean(
                                      lesson.widget || lesson.diagram
                                    )
                                    return (
                                      <li key={lesson.id}>
                                        <button
                                          type="button"
                                          className={isDone ? "is-completed" : undefined}
                                          onClick={() => onSelectLesson(lesson)}
                                        >
                                          <span className="course-milestone__lesson-title">
                                            {isDone && (
                                              <CheckCircle2
                                                aria-hidden="true"
                                                size={16}
                                                className="course-milestone__check"
                                              />
                                            )}
                                            <span>{lesson.title}</span>
                                          </span>
                                          <small>
                                            {`${kindLabel}${lesson.estimatedTime ? ` · ${lesson.estimatedTime}` : ""}${hasLab ? " · Interactive lab" : ""}`}{" "}
                                            · {isDone ? "Completed" : lesson.optional ? "Optional" : "Open step"}
                                          </small>
                                        </button>
                                      </li>
                                    )
                                  })}
                              </ol>
                            </details>
                          </li>
                          )
                        })}
                      {[
                        ...new Set(
                          phase.lessons
                            .filter(
                              (lesson) =>
                                lesson.optional &&
                                !milestones.some(
                                  (m) =>
                                    m.phaseId === phase.id &&
                                    m.title === lesson.chapter
                                )
                            )
                            .map((lesson) => lesson.chapter)
                        ),
                      ].map((chapter) => {
                        const isProductionMigration =
                          chapter === "Move to real Bitcoin" ||
                          chapter === "Migrate from a hardware wallet and BIP39"
                        return (
                        <li key={chapter}>
                          <details
                            className={`course-milestone ${
                              isProductionMigration
                                ? "course-milestone--production"
                                : "course-milestone--optional"
                            }`}
                          >
                            <summary>
                              <span>{chapter}</span>
                              {isProductionMigration ? (
                                <small className="course-badge--production">
                                  Production &amp; Migration
                                </small>
                              ) : (
                                <small>
                                  Optional · outside the required path
                                </small>
                              )}
                            </summary>
                            <ol>
                              {phase.lessons
                                .filter(
                                  (lesson) =>
                                    lesson.optional &&
                                    lesson.chapter === chapter
                                )
                                .map((lesson) => {
                                  const isDone = completedLessons.has(lesson.id)
                                  const kindLabel =
                                    lesson.kind === "checkpoint"
                                      ? "Checkpoint"
                                      : lesson.kind === "practice"
                                        ? "Practice"
                                        : "Reading"
                                  return (
                                    <li key={lesson.id}>
                                      <button
                                        type="button"
                                        className={isDone ? "is-completed" : undefined}
                                        onClick={() => onSelectLesson(lesson)}
                                      >
                                        <span className="course-milestone__lesson-title">
                                          {isDone && (
                                            <CheckCircle2
                                              aria-hidden="true"
                                              size={16}
                                              className="course-milestone__check"
                                            />
                                          )}
                                          <span>{lesson.title}</span>
                                        </span>
                                        <small>
                                          {`${kindLabel}${lesson.estimatedTime ? ` · ${lesson.estimatedTime}` : ""}`}{" "}
                                          ·{" "}
                                          {isDone
                                            ? isProductionMigration
                                              ? "Completed · production"
                                              : "Completed · optional"
                                            : isProductionMigration
                                              ? "Production & Migration"
                                              : "Open optional step"}
                                        </small>
                                      </button>
                                    </li>
                                  )
                                })}
                            </ol>
                          </details>
                        </li>
                        )
                      })}
                    </ol>
                  </li>
                )
              })}
            </ol>
          </section>
          <p className="course-local-note">
            A tested single-sig system can be your finished setup. If it covers
            your actual threat model, you do not need a more complex spending
            policy.
          </p>
          <details
            id="curriculum-runbook-builder"
            className="course-overview-runbook"
          >
            <summary>
              Build &amp; print your zero-secret Recovery Runbook
            </summary>
            <CurriculumRunbookBuilder
              compact
              defaultSetup={imagesSelected ? "vault-node" : "debian"}
            />
          </details>
          <CurriculumHelp overview />
          <details className="course-lesson-details">
            <summary>Computers, software and versions</summary>
            <p>
              Start with one ordinary computer reserved for practice, running
              Debian Stable and Bitcoin Core. Learn creation, encryption,
              payments, backups and restoration before the one-wallet mastery
              checkpoint. After that checkpoint, the recommended savings setup
              separates online verification and coordination from offline
              private-key signing on a second dedicated Debian computer.
            </p>
            <p>
              The examples use x86-64 computers, the processor family also
              called amd64. Other maintained Linux systems can work too. Tails,
              an operating system started from a USB drive, is an optional later
              topic. You do not need to choose between these alternatives before
              learning the default setup.
            </p>
            <p>
              {referenceVersion} · Curriculum v{version}.{" "}
              Baseline procedures and the Regtest lab pin Bitcoin Core 31.1,
              while current Vault v0.9.0 and Node interface captures run Bitcoin
              Core 32.1. Review scope and source links are listed in each lesson.
              A content update does not imply that every operating-system
              combination has been tested. Lesson times separate hands-on work
              from time spent waiting for synchronization or confirmations.
            </p>
            <CustodyArchitecture />
            <p>
              Content updated: {CUSTODY_CONTENT_UPDATED}. Hands-on scope is
              recorded per lesson; a source review does not certify an
              operating-system installation or physical setup.
            </p>
            <TutorialMetadata
              language={language}
              goal="Practice signing and independent wallet recovery."
              difficulty="Beginner, then guided practice"
              estimatedTime="Per lesson; synchronization and confirmations take additional time"
              realBitcoin="Signet first; a limited mainnet test after recovery"
              softwareVersion={`${referenceVersion} · Curriculum v${version}`}
              operatingSystems="Examples use Debian Stable on x86-64; other supported Core platforms can be used for practice"
              recommendedOs="Debian Stable for the online node and persistent offline signer"
              prerequisites="Basic file handling; practical prerequisites are listed at each checkpoint"
              outcome="Written instructions for receiving, signing, backing up and recovering"
              lastReviewed="Source and hands-on review dates and scope are listed per lesson"
            />
          </details>
          <ContextualNextSteps
            variant="course-and-manuals"
            className="my-10"
            selfGuidedPrimary={{
              label: "Open Core 32.1 Wallet Manual →",
              href: "/bitcoin-core/wallet-setup-backup-recovery/",
            }}
          />
          <ValueForValueCard className="course-overview-v4v" />
          <p className="course-local-note">
            Never enter a password, recovery words, private key or wallet file on
            this website.
          </p>
        </section>
      </CurriculumSearch>
    </div>
  )
}
