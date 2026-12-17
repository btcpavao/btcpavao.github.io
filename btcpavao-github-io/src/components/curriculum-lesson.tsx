import { imagePractice } from "@/curriculum/image-practice"
import { ImagePracticeNote, PracticeFigures, PracticeLinks, PracticeRole, PracticeSetupChoice } from "@/components/image-practice"
import { SectionIcon } from "@/components/section-icon"
import { articleLinkProps } from "@/article-links"
import { CurriculumHelp } from "@/components/curriculum-context"
import { ValueForValueInlineNote } from "@/components/value-for-value"
import { BackupMediaExplorer } from "@/components/curriculum-explorers"
import { GpgLayerExplorer } from "@/components/gpg-layer-explorer"
import { PassphraseExplorer } from "@/components/passphrase-explorer"
import { CustodyArchitecture } from "@/components/custody-architecture"
import { CurriculumRunbookBuilder } from "@/components/curriculum-runbook"
import { CurriculumScenarioDrill } from "@/components/curriculum-scenario-drill"
import {
  CurriculumArchitectureDiagram,
  CurriculumSystemXray,
} from "@/components/curriculum-diagrams"
import {
  ChecksumEntropyPlayground,
  DependencyFootprintCalculator,
  DescriptorXrayExplorer,
  PsbtSplitScreenSimulator,
  ReleaseTamperLab,
  WalletTimelineSimulator,
} from "@/components/curriculum-simulators"
import { PracticeArtifactInspector } from "@/components/curriculum-artifact-inspector"
import {
  TuxAiTutorCheck,
  TuxCleanBreakLab,
  TuxConfigMirrorLab,
  TuxDebianStabilityLab,
  TuxPlaygroundCoach,
  TuxTerminalSandbox,
  TuxTrustGateLab,
} from "@/components/tux-linux-labs"
import { WORK_WITH_ME_PATH } from "@/routes"
import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clipboard,
  Clock3,
  ExternalLink,
  Link2,
} from "lucide-react"
import type {
  CurriculumCodeBlock,
  CurriculumPhase,
  PlayerLesson,
} from "@/bitcoin-core-curriculum-player-en-data"
import {
  canCompleteLesson,
  checklistKey,
  requiredChecks,
  stepKey,
} from "@/curriculum-learning"

type Language = "en"

function normalizeLessonCopy(value?: string) {
  return (value ?? "").trim().replace(/\s+/g, " ").toLowerCase()
}

function isProductionMigrationChapter(chapter?: string) {
  return (
    chapter === "Move to real Bitcoin" ||
    chapter === "Migrate from a hardware wallet and BIP39"
  )
}

const copy = {
  en: {
    phase: "Part",
    lesson: "Lesson",
    reading: "Reading",
    practice: "Practice",
    checkpoint: "Checkpoint",
    optional: "Optional",
    published: "Published",
    review: "Draft · practical review pending",
    planned: "Planned",
    metadata: "Versions and review",
    reference: "Reference version",
    date: "Previous review",
    origin: "Review scope",
    noReview: "Not completed",
    draft:
      "This procedure is a draft. You can read it, but completion is disabled until it has been tested and published.",
    background: "Why? / Technical details",
    details: "Technical details",
    sources: "Sources",
    step: "Step",
    of: "of",
    result: "Expected result",
    help: "My result is different",
    confirm: "My result matches — continue",
    last: "Confirm the final result",
    back: "Previous step",
    preview: "Read the next step",
    repeat: "Repeat from this step",
    confirmed: "Result confirmed",
    checks: "Confirm what you actually did",
    readingChecks: "Check your understanding",
    prerequisites: "Complete these prerequisites first",
    open: "Open lesson",
    saved:
      "Progress is saved in this browser. The site records what you confirm; it cannot check your wallet.",
    read: "Mark as read",
    done: "Confirm practice completed",
    checkpointDone: "Confirm checkpoint",
    completed: "Completed",
    undo: "Undo completion",
    remaining: "Confirm each result before completing the exercise.",
    unavailable:
      "Completion is disabled while this exercise awaits practical review.",
    copy: "Copy",
    copied: "Copied",
    link: "Copy lesson link",
    linkCopied: "Link copied",
    secrets:
      "Never enter a password, recovery words, private key or wallet file on this website.",
  },
}

function Command({
  block,
  copiedId,
  onCopy,
  language,
}: {
  block: CurriculumCodeBlock
  copiedId: string | null
  onCopy: (block: CurriculumCodeBlock) => void
  language: Language
}) {
  const t = copy[language]
  return (
    <section className="course-code" data-copied={copiedId === block.id ? "true" : "false"}>
      <div className="course-code__header">
        <h3 className="learning-heading">
          <SectionIcon topic="core command" />
          <span>{block.title}</span>
        </h3>
        <button
          type="button"
          className="course-copy-button"
          onClick={() => onCopy(block)}
          aria-label={`${t.copy}: ${block.title}`}
        >
          <span
            className="delight-icon-morph"
            data-state={copiedId === block.id ? "active" : "idle"}
            aria-hidden="true"
          >
            <Clipboard className="delight-icon-morph__a size-4" />
            <Check className="delight-icon-morph__b size-4 text-primary" />
          </span>
          <span>{copiedId === block.id ? t.copied : t.copy}</span>
        </button>
      </div>
      <pre>
        <code>{block.code}</code>
      </pre>
      <p>{block.explanation}</p>
      {block.warning && (
        <p className="course-guided__warning">{block.warning}</p>
      )}
      {block.parameters?.length ? (
        <dl className="course-code__parameters">
          {block.parameters.map((p) => (
            <div key={p.name}>
              <dt>{p.name}</dt>
              <dd>{p.explanation}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  )
}

function GuidedExercise({
  lesson,
  imageMode,
  checkedItems,
  setCheckedItems,
  language,
  copiedId,
  onCopyCode,
}: {
  lesson: PlayerLesson
  imageMode: boolean
  checkedItems: Set<string>
  setCheckedItems: Dispatch<SetStateAction<Set<string>>>
  language: Language
  copiedId: string | null
  onCopyCode: (block: CurriculumCodeBlock) => void
}) {
  const steps = lesson.guidedSteps ?? []
  const t = copy[language]
  const firstMissing = steps.findIndex(
    (step) => !checkedItems.has(stepKey(lesson.id, step.id))
  )
  const [selected, setSelected] = useState(
    firstMissing < 0 ? steps.length - 1 : firstMissing
  )
  const draft =
    !["verified", "source-reviewed"].includes(lesson.verification) ||
    lesson.status !== "published"
  const index = draft || imageMode
    ? selected
    : Math.min(selected, firstMissing < 0 ? steps.length - 1 : firstMissing)
  const original = steps[index]
  const imageNote = original
    ? imagePractice[lesson.slug]?.steps?.[original.id]
    : undefined
  const replacement = imageMode && imageNote?.replacesStep ? imageNote : undefined
  const step = original && replacement
    ? { id: original.id, title: replacement.title, instructions: replacement.instructions,
        expectedResult: replacement.result ?? original.expectedResult,
        command: replacement.command?.code, commandContext: replacement.command?.title }
    : original
  const heading = useRef<HTMLHeadingElement>(null)
  const previousIndex = useRef(index)
  useEffect(() => {
    if (previousIndex.current !== index) heading.current?.focus()
    previousIndex.current = index
  }, [index])
  if (!step) return null
  const confirmed = checkedItems.has(stepKey(lesson.id, step.id))
  const last = index === steps.length - 1
  function confirm() {
    if (!draft)
      setCheckedItems((current) =>
        new Set(current).add(stepKey(lesson.id, step.id))
      )
    if (!last) setSelected(index + 1)
  }
  return (
    <section className="course-guided" aria-labelledby="guided-step-title">
      <div className="course-guided__position">
        <span>
          {t.step} {index + 1} {t.of} {steps.length}
        </span>
        {replacement ? <PracticeRole role={replacement.role} /> : <span>{draft ? t.review : t.practice}</span>}
      </div>
      <progress
        value={index + (confirmed ? 1 : 0)}
        max={steps.length}
        aria-label={`${t.step} ${index + 1} ${t.of} ${steps.length}`}
      />
      <div className="course-step-rail" role="group" aria-label="Exercise steps">
        {steps.map((s, i) => {
          const stepDone = checkedItems.has(stepKey(lesson.id, s.id))
          const unlocked = draft || imageMode || firstMissing < 0 || i <= firstMissing
          return (
            <button
              key={s.id}
              type="button"
              disabled={!unlocked}
              aria-current={i === index ? "step" : undefined}
              title={s.title}
              className={`course-step-rail__item ${
                i === index ? "is-active" : ""
              } ${stepDone ? "is-done" : ""}`.trim()}
              onClick={() => setSelected(i)}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
            </button>
          )
        })}
      </div>
      <div
        key={`${step.id}-${imageMode ? "img" : "deb"}`}
        className="course-guided__stage"
      >
        {lesson.id === "linux-playground" && (
          <TuxPlaygroundCoach stepIndex={index} allDone={firstMissing < 0} />
        )}
        <h2
          ref={heading}
          tabIndex={-1}
          id="guided-step-title"
          className="learning-heading"
        >
          <SectionIcon topic={step.title} />
          <span>{step.title}</span>
        </h2>
        {step.warning && (
          <aside className="course-guided__warning">
            <AlertTriangle aria-hidden="true" />
            <p>{step.warning}</p>
          </aside>
        )}
        <div className="course-guided__instructions">
          {step.instructions.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
        {step.command && (
          <Command
            block={{
              id: `${lesson.id}-${step.id}`,
              title: step.commandContext ?? "Bitcoin Core",
              code: step.command,
              explanation: "",
            }}
            copiedId={copiedId}
            onCopy={onCopyCode}
            language={language}
          />
        )}
        {replacement ? <>
          <PracticeFigures slug={lesson.slug} step={step.id} />
          <PracticeLinks links={replacement.links} />
        </> : !imageNote?.replacesStep && (
          <ImagePracticeNote slug={lesson.slug} step={step.id} note={imageNote}>
            {imageNote?.command && (
              <Command
                block={{ id: `${lesson.id}-${step.id}-image`, ...imageNote.command, explanation: "" }}
                copiedId={copiedId}
                onCopy={onCopyCode}
                language={language}
              />
            )}
          </ImagePracticeNote>
        )}
        <div className="course-guided__result">
          <strong className="learning-heading">
            <SectionIcon topic="result" />
            <span>{t.result}</span>
          </strong>
          <p>{step.expectedResult}</p>
        </div>
        {step.help && (
          <details key={step.id} className="course-lesson-details">
            <summary>
              <SectionIcon topic="review" />
              {t.help}
            </summary>
            <p>{step.help}</p>
          </details>
        )}
      </div>
      <div className="course-guided__actions">
        {index > 0 && (
          <button
            type="button"
            className="course-action course-action--secondary"
            onClick={() => setSelected(index - 1)}
          >
            <ArrowLeft aria-hidden="true" />
            {t.back}
          </button>
        )}
        {draft ? (
          !last && (
            <button
              type="button"
              className="course-action course-action--primary"
              onClick={confirm}
            >
              {t.preview}
              <ArrowRight aria-hidden="true" />
            </button>
          )
        ) : (!last || !confirmed) && (!imageMode || index <= firstMissing || firstMissing < 0) ? (
          <button
            type="button"
            className="course-action course-action--primary"
            onClick={confirm}
          >
            {last ? t.last : t.confirm}
            <ArrowRight aria-hidden="true" />
          </button>
        ) : confirmed ? (
          <span className="course-guided__confirmed">
            <CheckCircle2 aria-hidden="true" />
            {t.confirmed}
          </span>
        ) : null}
        {imageMode && !last && !confirmed && (
          <button type="button" className="course-action course-action--secondary" onClick={() => setSelected(index + 1)}>
            {replacement ? "Next example" : t.preview} <ArrowRight aria-hidden="true" />
          </button>
        )}
        {imageMode && last && firstMissing >= 0 && firstMissing < index && (
          <button type="button" className="course-action course-action--secondary" onClick={() => setSelected(firstMissing)}>
            Return to first unfinished step
          </button>
        )}
        {confirmed && !draft && (
          <button
            type="button"
            className="course-guided__repeat"
            onClick={() =>
              setCheckedItems((current) => {
                const next = new Set(current)
                for (const later of steps.slice(index))
                  next.delete(stepKey(lesson.id, later.id))
                return next
              })
            }
          >
            {t.repeat}
          </button>
        )}
      </div>
    </section>
  )
}

function ReadingSection({
  lesson,
}: {
  lesson: PlayerLesson
}) {
  const headlineText = normalizeLessonCopy(lesson.objective || lesson.summary)
  const fallbackSummary =
    lesson.summary && normalizeLessonCopy(lesson.summary) !== headlineText
      ? [lesson.summary]
      : []
  const paragraphs = lesson.explanation?.length
    ? lesson.explanation
    : fallbackSummary
  return (
    <section
      className="course-reading course-reading--full"
      aria-label="Lesson reading"
    >
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </section>
  )
}

export function CurriculumLesson({
  lesson,
  imagesSelected,
  onSelectSetup,
  phase,
  lessonNumber,
  completed,
  completedLessons,
  lessons,
  copiedId,
  checklistItems,
  setChecklistItems,
  onCopyCode,
  onCopyLink,
  copiedLink,
  onToggleComplete,
  solvedScenarios,
  onSolveScenario,
  language,
  onSelectLesson,
}: {
  lesson: PlayerLesson
  imagesSelected: boolean
  onSelectSetup: (images: boolean) => void
  phase: CurriculumPhase
  lessonNumber: string
  completed: boolean
  completedLessons: Set<string>
  lessons: PlayerLesson[]
  copiedId: string | null
  checklistItems: Set<string>
  setChecklistItems: Dispatch<SetStateAction<Set<string>>>
  onCopyCode: (block: CurriculumCodeBlock) => void
  onCopyLink: () => void
  copiedLink: boolean
  onToggleComplete: () => void
  solvedScenarios?: ReadonlySet<string>
  onSolveScenario?: (drillId: string) => void
  language: Language
  onSelectLesson: (lesson: PlayerLesson) => void
}) {
  const [justCompleted, setJustCompleted] = useState(false)
  const prevCompletedRef = useRef(completed)

  useEffect(() => {
    const flipped = !prevCompletedRef.current && completed
    prevCompletedRef.current = completed
    if (!flipped) return
    const showTimer = window.setTimeout(() => setJustCompleted(true), 0)
    const hideTimer = window.setTimeout(() => setJustCompleted(false), 2400)
    return () => {
      window.clearTimeout(showTimer)
      window.clearTimeout(hideTimer)
    }
  }, [completed])

  const t = copy[language]
  const imageLesson = imagePractice[lesson.slug]
  const hasImagePath = Object.values(imageLesson?.steps ?? {}).some(step => step.replacesStep)
  const imageMode = imagesSelected && Boolean(imageLesson?.steps)
  const available =
    lesson.status === "published" &&
    ["verified", "source-reviewed"].includes(lesson.verification)
  const kind = lesson.kind ?? "reading"
  const isFullReading = kind === "reading" && !lesson.guidedSteps?.length
  const missing = (lesson.prerequisites ?? [])
    .filter((id) => !completedLessons.has(id))
    .map((id) => lessons.find((l) => l.id === id))
    .filter((l): l is PlayerLesson => Boolean(l))
  const readingChecklistComplete = (lesson.checklist ?? []).every((_, index) =>
    checklistItems.has(checklistKey(lesson.id, index))
  )
  const scenarioSolved =
    !lesson.scenarioDrill ||
    completed ||
    Boolean(solvedScenarios?.has(lesson.scenarioDrill.id))
  const allChecks = isFullReading
    ? readingChecklistComplete
    : requiredChecks(lesson).every((key) => checklistItems.has(key))
  const canComplete = isFullReading
    ? available && missing.length === 0 && readingChecklistComplete && scenarioSolved
    : canCompleteLesson(lesson, checklistItems, completedLessons) && scenarioSolved
  const headlineObjective = lesson.objective || lesson.summary
  const normalizedObjective = normalizeLessonCopy(headlineObjective)
  const normalizedSummary = normalizeLessonCopy(lesson.summary)
  const normalizedWhat = normalizeLessonCopy(lesson.what)
  const distinctWhat =
    lesson.what &&
    normalizedWhat !== normalizedObjective &&
    normalizedWhat !== normalizedSummary
      ? lesson.what
      : null
  const fallbackSummary =
    lesson.summary && normalizedSummary !== normalizedObjective
      ? [lesson.summary]
      : []
  const paragraphs = lesson.explanation?.length
    ? lesson.explanation
    : fallbackSummary
  const isProdMigration = isProductionMigrationChapter(lesson.chapter)
  return (
    <article
      data-reading-content
      className="course-lesson course-lesson--focused"
      aria-labelledby="lesson-title"
    >
      <header className="course-lesson__header">
        <div className="course-lesson__kicker">
          <span>
            {t.phase} {["I", "II", "III"][Number(phase.id)]}
          </span>
          <span aria-hidden="true">/</span>
          <span>
            {t.lesson} {lessonNumber}
          </span>
        </div>
        <h1 id="lesson-title" tabIndex={-1} className="learning-heading">
          <SectionIcon topic={lesson.title} />
          <span>{lesson.title}</span>
        </h1>
        <p className="course-lesson__objective">{headlineObjective}</p>
        <div className="course-lesson__meta">
          <span>{t[kind]}</span>
          <span>
            <Clock3 aria-hidden="true" />
            {lesson.estimatedTime}
          </span>
          {isProdMigration ? (
            <span className="course-badge--production">
              Production &amp; Migration
            </span>
          ) : (
            lesson.optional && <span>{t.optional}</span>
          )}
          <span>
            {available
              ? lesson.verification === "source-reviewed"
                ? "Published · source reviewed"
                : "Published · observed in app"
              : lesson.verification === "planned"
                ? t.planned
                : t.review}
          </span>
        </div>
      </header>
      {!available && (
        <aside className="course-review-state">
          <AlertTriangle aria-hidden="true" />
          <div>
            <strong>{t.draft}</strong>
            <p>{lesson.reviewNote}</p>
          </div>
        </aside>
      )}
      {missing.length > 0 && (
        <aside className="course-prerequisites">
          <strong>
            {completed ? "New steps in the updated course" : t.prerequisites}
          </strong>
          {completed && (
            <p>
              Your earlier work is saved. Review these new steps to complete the
              updated learning path.
            </p>
          )}
          <ul>
            {missing.map((l) => (
              <li key={l.id}>
                <button type="button" onClick={() => onSelectLesson(l)}>
                  {l.title}
                  <ArrowRight aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </aside>
      )}
      <dl className="course-purpose">
        {distinctWhat && (
          <div>
            <dt className="learning-heading">
              <SectionIcon topic="core" />
              <span>What you do</span>
            </dt>
            <dd>{distinctWhat}</dd>
          </div>
        )}
        <div>
          <dt className="learning-heading">
            <SectionIcon topic="reasoning" />
            <span>Why it matters</span>
          </dt>
          <dd>{lesson.why}</dd>
        </div>
        <div>
          <dt className="learning-heading">
            <SectionIcon topic="threat" />
            <span>Threat / failure mode</span>
          </dt>
          <dd>{lesson.risk}</dd>
        </div>
      </dl>
      {hasImagePath && <PracticeSetupChoice images={imageMode} onChange={onSelectSetup} />}
      {(!hasImagePath || imageMode) && (
        <ImagePracticeNote slug={lesson.slug} note={imageLesson?.overview} />
      )}
      {lesson.guidedSteps?.length ? (
        <GuidedExercise
          key={`guided-${lesson.id}`}
          lesson={lesson}
          imageMode={imageMode}
          checkedItems={checklistItems}
          setCheckedItems={setChecklistItems}
          language={language}
          copiedId={copiedId}
          onCopyCode={onCopyCode}
        />
      ) : kind === "reading" ? (
        <ReadingSection key={`reading-${lesson.id}`} lesson={lesson} />
      ) : (
        <section className="course-reading course-reading--full">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      )}
      {lesson.diagram === "system-xray" && (
        <CurriculumSystemXray
          onOpenSlug={(slug) => {
            const target = lessons.find((l) => l.slug === slug)
            if (target) onSelectLesson(target)
          }}
        />
      )}
      {lesson.diagram && lesson.diagram !== "system-xray" && (
        <CurriculumArchitectureDiagram key={`diagram-${lesson.id}`} kind={lesson.diagram} />
      )}
      {(lesson.widget === "entropy-table" || lesson.widget === "brute-force") && (
        <PassphraseExplorer />
      )}
      {lesson.widget === "backup-media" && <BackupMediaExplorer />}
      {lesson.widget === "gpg-layers" && <GpgLayerExplorer key={`gpg-${lesson.id}`} />}
      {lesson.widget === "runbook" && (
        <CurriculumRunbookBuilder
          defaultSetup={imagesSelected ? "vault-node" : "debian"}
        />
      )}
      {lesson.widget === "wallet-timeline" && (
        <WalletTimelineSimulator key={`timeline-${lesson.id}`} />
      )}
      {lesson.widget === "psbt-simulator" && (
        <PsbtSplitScreenSimulator key={`psbt-${lesson.id}`} />
      )}
      {lesson.widget === "tamper-lab" && <ReleaseTamperLab key={`tamper-${lesson.id}`} />}
      {lesson.widget === "checksum-entropy" && (
        <ChecksumEntropyPlayground key={`checksum-${lesson.id}`} />
      )}
      {lesson.widget === "descriptor-xray" && (
        <DescriptorXrayExplorer key={`descriptor-${lesson.id}`} lessonId={lesson.id} />
      )}
      {lesson.widget === "dependency-footprint" && (
        <DependencyFootprintCalculator key={`footprint-${lesson.id}`} />
      )}
      {lesson.widget === "artifact-inspector" && (
        <PracticeArtifactInspector key={`inspector-${lesson.id}`} />
      )}
      {lesson.widget === "tux-terminal" && (
        <TuxTerminalSandbox key={`tux-terminal-${lesson.id}`} />
      )}
      {lesson.widget === "tux-debian-stable" && (
        <TuxDebianStabilityLab key={`tux-debian-${lesson.id}`} />
      )}
      {lesson.widget === "tux-ai-check" && (
        <TuxAiTutorCheck key={`tux-ai-${lesson.id}`} />
      )}
      {lesson.widget === "tux-config-mirror" && (
        <TuxConfigMirrorLab key={`tux-config-${lesson.id}`} />
      )}
      {lesson.widget === "tux-trust-gate" && (
        <TuxTrustGateLab key={`tux-trust-${lesson.id}`} />
      )}
      {lesson.widget === "tux-clean-break" && (
        <TuxCleanBreakLab key={`tux-clean-${lesson.id}`} />
      )}
      {lesson.counterargument && (
        <aside
          className="course-counterargument"
          aria-label="Strongest objection and response"
        >
          <p className="course-counterargument__kicker">
            Hostile review · Strongest objection
          </p>
          <blockquote className="course-counterargument__objection">
            “{lesson.counterargument.objection}”
          </blockquote>
          <p className="course-counterargument__response">
            {lesson.counterargument.response}
          </p>
        </aside>
      )}
      {lesson.scenarioDrill && (
        <CurriculumScenarioDrill
          drill={lesson.scenarioDrill}
          solved={scenarioSolved}
          onSolve={(drillId) => onSolveScenario?.(drillId)}
        />
      )}
      {lesson.warnings?.map((p) => (
        <aside className="course-guided__warning" key={p}>
          <AlertTriangle aria-hidden="true" />
          <p>{p}</p>
        </aside>
      ))}
      {lesson.callouts?.map((callout) => (
        <aside
          className={`course-callout course-callout--${callout.kind}`}
          key={callout.title}
        >
          <SectionIcon topic={callout.kind === "warning" ? "threat" : callout.title} />
          <div>
            <strong>
              {callout.url && !callout.ctaLabel ? (
                <a {...articleLinkProps(callout.url)}>{callout.title}</a>
              ) : (
                callout.title
              )}
            </strong>
            <p>{callout.body}</p>
            {(callout.url && callout.ctaLabel) || callout.secondaryUrl ? (
              <div className="course-callout__actions">
                {callout.url && callout.ctaLabel ? (
                  <a {...articleLinkProps(callout.url)}>
                    {callout.ctaLabel}
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                ) : null}
                {callout.secondaryUrl && callout.secondaryLabel ? (
                  <a {...articleLinkProps(callout.secondaryUrl)}>
                    {callout.secondaryLabel}
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </aside>
      ))}
      {lesson.checklist?.length ? (
        <section className="course-checklist">
          <h2 className="learning-heading">
            <SectionIcon topic="check" />
            <span>{kind === "reading" ? t.readingChecks : t.checks}</span>
          </h2>
          <div className="course-checklist__items">
            {lesson.checklist.map((item, index) => {
              const key = checklistKey(lesson.id, index)
              const checked = checklistItems.has(key)
              return (
                <label key={key} className={checked ? "is-checked" : undefined}>
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={kind !== "reading" && !available}
                    onChange={() =>
                      setChecklistItems((current) => {
                        const next = new Set(current)
                        if (next.has(key)) next.delete(key)
                        else next.add(key)
                        return next
                      })
                    }
                  />
                  <span className="course-checkbox" aria-hidden="true">
                    <Check />
                  </span>
                  <span>{item}</span>
                </label>
              )
            })}
          </div>
        </section>
      ) : null}
      {lesson.id === "2.4" && <CustodyArchitecture />}
      {Boolean(
        (lesson.guidedSteps?.length && paragraphs.length) ||
        lesson.concepts?.length ||
        lesson.notes?.length ||
        lesson.walkthrough ||
        lesson.image ||
        lesson.codeBlocks?.length ||
        lesson.technicalDetails
      ) && (
        <details className="course-lesson-details">
          <summary>
            <SectionIcon topic="reading" />
            {t.background}
          </summary>
          {(lesson.guidedSteps?.length ? paragraphs : []).map((p) => (
            <p key={p}>{p}</p>
          ))}
          {lesson.concepts?.length ? (
            <ul>
              {lesson.concepts.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          ) : null}
          {lesson.notes?.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {lesson.walkthrough && !lesson.guidedSteps?.length && (
            <>
              <h3 className="learning-heading">
                <SectionIcon topic={lesson.walkthrough.title} />
                <span>{lesson.walkthrough.title}</span>
              </h3>
              <p>{lesson.walkthrough.intro}</p>
              <ol>
                {lesson.walkthrough.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </>
          )}
          {lesson.image && (
            <figure className="course-lesson-image">
              <img
                src={lesson.image.src}
                alt={lesson.image.alt}
                loading="lazy"
              />
            </figure>
          )}
          {lesson.codeBlocks?.map((block) => (
            <Command
              key={block.id}
              block={block}
              copiedId={copiedId}
              onCopy={onCopyCode}
              language={language}
            />
          ))}
          {lesson.technicalDetails && (
            <>
              <h3 className="learning-heading">
                <SectionIcon topic="core" />
                <span>{t.details}</span>
              </h3>
              <p>{lesson.technicalDetails}</p>
            </>
          )}
        </details>
      )}
      {lesson.videoUrl && (
        <div className="course-video course-video--embed">
          <iframe
            src={lesson.videoUrl}
            title={`Video: ${lesson.title}`}
            loading="lazy"
            allowFullScreen
          />
        </div>
      )}
      {[
        "single-sig-mastery",
        "move-to-real-bitcoin",
      ].includes(lesson.id) && (
        <aside
          className="course-advisory-bridge"
          aria-label="Live cohort and 1-on-1 architecture review options"
        >
          <div className="course-advisory-bridge__copy">
            <strong>
              Want to deploy and recovery-test this live on two ThinkPads in a
              12-person cohort?
            </strong>
            <p>
              Join the small-group Live Cohort Bootcamp waitlist—or book a
              75-min 1-on-1 Custody Diagnostic for your architecture and
              recovery map without ever sharing keys, passphrases, or balances.
            </p>
          </div>
          <a
            href={`${WORK_WITH_ME_PATH}#cohort`}
            className="course-advisory-bridge__link"
          >
            Join Cohort Waitlist or Book 1-on-1 Diagnostic
            <ArrowRight aria-hidden="true" />
          </a>
        </aside>
      )}
      {(kind !== "reading" ||
        [
          "0.2",
          "move-to-real-bitcoin",
          "mainnet-readiness",
          "complexity-after-the-lab",
          "advanced-mastery",
          "backup-redundancy-freshness",
          "lab-community",
        ].includes(lesson.id)) && (
        <CurriculumHelp
          key={`help-${lesson.id}`}
          context={{
            section: phase.title,
            lesson: lesson.title,
            slug: lesson.slug,
          }}
        />
      )}
      <section className="course-takeaway">
        <h2 className="learning-heading">
          <SectionIcon topic="takeaway" />
          <span>What you should now understand</span>
        </h2>
        <p>{lesson.takeaway}</p>
      </section>
      <details className="course-lesson-details">
        <summary>
          <SectionIcon topic="source" />
          {t.sources} · {t.metadata}
        </summary>
        <dl className="course-lesson__version">
          <div>
            <dt>{t.reference}</dt>
            <dd>{lesson.referenceVersion}</dd>
          </div>
          {imageLesson && (
            <div>
              <dt>Illustrated practice</dt>
              <dd>Current interface captures show Vault v0.9.0 and Node v0.1.0-rc.5 (pictured on RC4; current download is v0.1.0-rc.5) in disposable test VMs. Each caption identifies its version and observed state. The earlier Bitcoin Core 32.1 signing and payment examples use separate Regtest wallets.</dd>
            </div>
          )}
          <div>
            <dt>Source review</dt>
            <dd>{lesson.sourceReviewed ?? "Not recorded"}</dd>
          </div>
          <div>
            <dt>Hands-on evidence</dt>
            <dd>
              {lesson.practicalReview
                ? `${lesson.practicalReview.date}: ${lesson.practicalReview.scope}`
                : "No new hands-on test claimed for this lesson."}
            </dd>
          </div>
          {lesson.contentUpdated && (
            <div>
              <dt>Content updated</dt>
              <dd>{lesson.contentUpdated}</dd>
            </div>
          )}
          <div>
            <dt>{t.origin}</dt>
            <dd>{lesson.reviewNote ?? lesson.origin}</dd>
          </div>
        </dl>
        {lesson.sources?.length ? (
          <ul className="course-source-links">
            {lesson.sources.map((s) => (
              <li key={s.url}>
                <a {...articleLinkProps(s.url)}>
                  {s.label}
                  <ExternalLink aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </details>
      <footer
        className={`course-lesson__completion ${
          justCompleted ? "is-just-completed" : ""
        }`.trim()}
      >
        <div>
          <strong>
            {!available
              ? t.unavailable
              : isFullReading && !readingChecklistComplete
                ? "Complete the understanding check above before marking this lesson as read."
                : !allChecks
                  ? t.remaining
                  : !scenarioSolved
                    ? "Solve the red-team scenario above before completing this milestone."
                    : completed
                      ? t.completed
                      : missing.length
                        ? t.prerequisites
                        : t[kind]}
          </strong>
          <p>{t.saved}</p>
        </div>
        {(!lesson.guidedSteps?.length || allChecks || !available) && (
          <button
            type="button"
            className={completed ? "is-complete" : undefined}
            disabled={!completed && !canComplete}
            onClick={() => {
              if (completed || canComplete) onToggleComplete()
            }}
          >
            <CheckCircle2 aria-hidden="true" />
            {completed
              ? t.undo
              : kind === "reading"
                ? t.read
                : kind === "checkpoint"
                  ? t.checkpointDone
                  : t.done}
          </button>
        )}
      </footer>
      {["single-sig-mastery", "move-to-real-bitcoin", "advanced-mastery"].includes(
        lesson.id
      ) &&
        completed && <ValueForValueInlineNote className="course-earned-v4v" />}
      {kind !== "reading" && <p className="course-local-note">{t.secrets}</p>}
      <button type="button" className="course-copy-link" onClick={onCopyLink}>
        <span
          className="delight-icon-morph"
          data-state={copiedLink ? "active" : "idle"}
          aria-hidden="true"
        >
          <Link2 className="delight-icon-morph__a size-4" />
          <Check className="delight-icon-morph__b size-4 text-primary" />
        </span>
        {copiedLink ? t.linkCopied : t.link}
      </button>
    </article>
  )
}
