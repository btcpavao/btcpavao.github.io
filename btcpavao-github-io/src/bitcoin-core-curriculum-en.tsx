import { findContentByPath } from "@/content-registry"
import {
  curriculumMilestones,
  milestoneProgress,
} from "@/curriculum-milestones"
import {
  retainedV4Completions,
  retainedV41Completions,
  validatedV41Completions,
  validatedV4Completions,
} from "@/curriculum-progress-migration"
import {
  decodeCurriculumSyncCode,
  mergeCurriculumSyncState,
  type DecodedCurriculumSyncState,
} from "@/curriculum-progress-sync"
import { CurriculumOverview } from "@/components/curriculum-overview"
import { CurriculumLesson } from "@/components/curriculum-lesson"
import {
  canCompleteLesson,
  checklistKey,
  effectiveCompletions,
  nextRequiredEntry,
  readingKey,
  resumeEntry,
} from "@/curriculum-learning"
import { useEffect, useMemo, useRef, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldAlert,
  ShieldCheck,
  Search,
  X,
} from "lucide-react"

import {
  CORE_REFERENCE_VERSION,
  CURRICULUM_VERSION,
  curriculumLessons,
  curriculumPhases,
  findLessonBySlug,
  isAvailableLesson,
  legacyEnglishLessonSlugAliases,
  primaryCurriculumLessons,
  type CurriculumCodeBlock,
  type PlayerLesson,
} from "@/bitcoin-core-curriculum-player-en-data"
import { CoreBreadcrumb } from "@/components/core-breadcrumb"
import { ReadingProgress } from "@/components/reading-progress"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ValueForValueReaderBar } from "@/components/value-for-value"
import {
  EN_BITCOIN_CORE_CURRICULUM_PATH,
} from "@/routes"

const SITE_URL = "https://btcpavao.com"
const PROGRESS_STORAGE_KEY = "btcpavao-core-curriculum-en-progress-v1"
const CHECKLIST_STORAGE_KEY = "btcpavao-core-curriculum-en-checklists-v2"
const RETAINED_PROGRESS_KEY = "btcpavao-core-curriculum-en-retained-v4.1"
const RETAINED_V41_KEY = "btcpavao-core-curriculum-en-retained-v4.2"
const LAST_LESSON_STORAGE_KEY =
  "btcpavao-core-curriculum-en-last-available-lesson-v3"
const SETUP_STORAGE_KEY = "btcpavao-core-curriculum-setup-v1"
const SCENARIO_STORAGE_KEY = "btcpavao-core-curriculum-scenarios-v1"

type CurriculumEntry = (typeof curriculumLessons)[number]

function setMetaContent(
  attribute: "name" | "property",
  key: string,
  content: string
) {
  let meta = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  )

  if (!meta) {
    meta = document.createElement("meta")
    meta.setAttribute(attribute, key)
    document.head.append(meta)
  }

  meta.content = content
}

function useCurriculumMetadata() {
  useEffect(() => {
    const { title, description } = findContentByPath(
      "/bitcoin-core/self-custody/"
    )!
    const url = `${SITE_URL}${EN_BITCOIN_CORE_CURRICULUM_PATH}`

    document.documentElement.lang = "en"
    document.title = title
    setMetaContent("name", "description", description)
    setMetaContent("property", "og:type", "website")
    setMetaContent("property", "og:title", title)
    setMetaContent("property", "og:description", description)
    setMetaContent("property", "og:url", url)
    setMetaContent("property", "og:locale", "en_US")
    setMetaContent("name", "twitter:title", title)
    setMetaContent("name", "twitter:description", description)

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    )
    if (!canonical) {
      canonical = document.createElement("link")
      canonical.rel = "canonical"
      document.head.append(canonical)
    }
    canonical.href = url

    document.head
      .querySelectorAll('meta[property="og:locale:alternate"]')
      .forEach((element) => element.remove())
    const alternates = [
      { lang: "en", href: url },
      { lang: "x-default", href: url },
    ]
    alternates.forEach(({ lang, href }) => {
      let alternate = document.head.querySelector<HTMLLinkElement>(
        `link[rel="alternate"][hreflang="${lang}"]`
      )
      if (!alternate) {
        alternate = document.createElement("link")
        alternate.rel = "alternate"
        alternate.hreflang = lang
        document.head.append(alternate)
      }
      alternate.href = href
    })
  }, [])
}

function readStoredSet(key: string) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) ?? "[]")
    return new Set<string>(
      Array.isArray(stored)
        ? stored.filter((item): item is string => typeof item === "string")
        : []
    )
  } catch {
    return new Set<string>()
  }
}

function writeStoredSet(key: string, value: Set<string>) {
  try {
    localStorage.setItem(key, JSON.stringify([...value]))
  } catch {
    // Progress remains available for the current session if localStorage is blocked.
  }
}

function getHashLessonSlug() {
  if (typeof window === "undefined") return null
  const match = window.location.hash.match(/^#lesson\/(.+)$/)
  if (!match) return null
  try {
    const slug = decodeURIComponent(match[1])
    return legacyEnglishLessonSlugAliases[slug] ?? slug
  } catch {
    return null
  }
}

function PhaseNavigator({
  activeLesson,
  completedLessons,
  onSelectLesson,
  onOverview,
  mobile = false,
}: {
  activeLesson: PlayerLesson
  completedLessons: Set<string>
  onSelectLesson: (lesson: PlayerLesson) => void
  onOverview: () => void
  mobile?: boolean
}) {
  const [allParts, setAllParts] = useState(false)
  const [showOptional, setShowOptional] = useState(false)
  const activePart = curriculumPhases.find((part) =>
    part.lessons.some((l) => l.id === activeLesson.id)
  )
  const milestones = milestoneProgress(
    curriculumMilestones(curriculumPhases),
    completedLessons
  )
  const completedCount = milestones.filter(
    (milestone) => milestone.complete
  ).length
  return (
    <nav
      className="course-outline"
      aria-label="Curriculum parts and milestones"
    >
      <button
        type="button"
        className="course-outline__overview"
        onClick={onOverview}
      >
        <BookOpen aria-hidden="true" />
        Curriculum overview
      </button>
      <div className="course-outline__progress">
        <span>
          Your progress
          <small>{milestones.length} milestones across Parts I and II</small>
        </span>
        <strong>
          {completedCount} of {milestones.length} complete
        </strong>
      </div>
      <button
        type="button"
        className="course-outline__toggle"
        aria-expanded={allParts}
        onClick={() => setAllParts(!allParts)}
      >
        {allParts ? "Show current part" : "Show all three parts"}
      </button>
      <button
        type="button"
        className="course-outline__toggle"
        aria-expanded={showOptional}
        onClick={() => setShowOptional(!showOptional)}
      >
        {showOptional ? "Hide optional extensions" : "Show optional extensions"}
      </button>
      <ol className="course-outline__phases">
        {curriculumPhases
          .filter((p) => allParts || p.id === activePart?.id)
          .map((part) => (
            <li
              key={part.id}
              className={part.id === activePart?.id ? "is-active" : undefined}
            >
              <div className="course-outline__part-title">
                <span>Part {["I", "II", "III"][Number(part.id)]}</span>
                <strong>{part.title}</strong>
              </div>
              {Array.from(
                new Set(part.lessons.map((l) => l.chapter ?? "Lessons"))
              ).map((chapter) => {
                const isProductionMigration =
                  chapter === "Move to real Bitcoin" ||
                  chapter === "Migrate from a hardware wallet and BIP39"
                const chapterLessons = part.lessons.filter(
                  (l) =>
                    (l.chapter ?? "Lessons") === chapter &&
                    (part.id === "2" ||
                      !l.optional ||
                      isProductionMigration ||
                      showOptional ||
                      l.id === activeLesson.id)
                )
                if (!chapterLessons.length) return null
                const required = chapterLessons.filter(
                  (lesson) => !lesson.optional
                )
                const progressLessons = required.length
                  ? required
                  : chapterLessons
                const active =
                  part.id === activePart?.id && chapter === activeLesson.chapter
                return (
                  <details
                    key={`${mobile ? "mobile" : "desktop"}-${activeLesson.id}-${part.id}-${chapter}`}
                    className={`course-outline__chapter ${
                      isProductionMigration ? "course-milestone--production" : ""
                    }`.trim()}
                    open={active}
                  >
                    <summary>
                      {chapter}
                      <span>
                        {
                          progressLessons.filter((l) =>
                            completedLessons.has(l.id)
                          ).length
                        }{" "}
                        of {progressLessons.length}{" "}
                        {required.length
                          ? "steps"
                          : isProductionMigration
                            ? "production steps"
                            : "optional steps"}
                      </span>
                    </summary>
                    <ol className="course-outline__lessons">
                      {chapterLessons.map((lesson) => (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            className={
                              lesson.id === activeLesson.id
                                ? "is-current"
                                : undefined
                            }
                            aria-current={
                              lesson.id === activeLesson.id ? "page" : undefined
                            }
                            onClick={() => onSelectLesson(lesson)}
                          >
                            <span>
                              {Number(part.id) + 1}.
                              {part.lessons.indexOf(lesson) + 1}
                            </span>
                            <span className="course-outline__lesson-title">
                              <span>{lesson.title}</span>
                              {lesson.optional && part.id !== "2" && (
                                <small>
                                  {isProductionMigration
                                    ? "Production & Migration"
                                    : "Optional"}
                                </small>
                              )}
                              {!isAvailableLesson(lesson) && (
                                <small>In review</small>
                              )}
                            </span>
                            {completedLessons.has(lesson.id) && (
                              <Check aria-label="Completed" />
                            )}
                          </button>
                        </li>
                      ))}
                    </ol>
                  </details>
                )
              })}
            </li>
          ))}
      </ol>
    </nav>
  )
}

export function BitcoinCoreCurriculumEnPage() {
  useCurriculumMetadata()
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const [imagesSelected, setImagesSelected] = useState(false)
  function selectSetup(images: boolean) {
    const url = new URL(window.location.href)
    if (images) url.searchParams.set("setup", "vault-node")
    else url.searchParams.delete("setup")
    window.history.replaceState(window.history.state, "", url)
    try {
      localStorage.setItem(SETUP_STORAGE_KEY, images ? "vault-node" : "debian")
    } catch {
      // In-memory preference still applies when storage is unavailable.
    }
    setImagesSelected(images)
  }
  const [completionMarks, setCompletedLessons] = useState<Set<string>>(
    new Set()
  )
  const [solvedScenarios, setSolvedScenarios] = useState<Set<string>>(
    new Set()
  )
  const [retainedSnapshot, setRetainedSnapshot] = useState<Set<string>>(
    new Set()
  )
  const [retainedV41Snapshot, setRetainedV41Snapshot] = useState<Set<string>>(
    new Set()
  )
  const [checklistItems, setChecklistItems] = useState<Set<string>>(new Set())
  const completedLessons = useMemo(
    () =>
      effectiveCompletions(
        curriculumLessons.map((entry) => entry.lesson),
        completionMarks,
        checklistItems,
        new Set([
          ...retainedV4Completions(
            retainedSnapshot,
            completionMarks,
            checklistItems
          ),
          ...retainedV41Completions(
            retainedV41Snapshot,
            completionMarks,
            checklistItems,
            retainedV4Completions(
              retainedSnapshot,
              completionMarks,
              checklistItems
            )
          ),
        ])
      ),
    [completionMarks, checklistItems, retainedSnapshot, retainedV41Snapshot]
  )
  const [storageReady, setStorageReady] = useState(false)
  const [mobileOutlineOpen, setMobileOutlineOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [copiedLink, setCopiedLink] = useState(false)
  const [syncNotice, setSyncNotice] = useState<string | null>(null)
  const [milestoneToast, setMilestoneToast] = useState<{
    title: string
    done: number
    total: number
  } | null>(null)
  const [lastAvailableSlug, setLastAvailableSlug] = useState<string | null>(
    null
  )
  const mobileCloseRef = useRef<HTMLButtonElement>(null)
  const mobileDrawerRef = useRef<HTMLElement>(null)
  const mobileTriggerRef = useRef<HTMLButtonElement>(null)

  const mainMilestones = useMemo(
    () => milestoneProgress(curriculumMilestones(curriculumPhases), completedLessons),
    [completedLessons]
  )
  const milestonesDone = mainMilestones.filter((m) => m.complete).length

  useEffect(() => {
    if (!milestoneToast) return
    const timer = window.setTimeout(() => setMilestoneToast(null), 6000)
    return () => window.clearTimeout(timer)
  }, [milestoneToast])

  const activeEntry = useMemo(() => findLessonBySlug(activeSlug), [activeSlug])
  const activeIndex = activeEntry
    ? curriculumLessons.findIndex(
        ({ lesson }) => lesson.id === activeEntry.lesson.id
      )
    : -1
  const previousEntry =
    activeIndex > 0
      ? activeEntry?.lesson.optional
        ? curriculumLessons[activeIndex - 1]
        : ([...primaryCurriculumLessons]
            .reverse()
            .find(
              (entry) =>
                curriculumLessons.findIndex(
                  ({ lesson }) => lesson.id === entry.lesson.id
                ) < activeIndex
            ) ?? null)
      : null
  const nextEntry = nextRequiredEntry(curriculumLessons, activeIndex)
  const continueEntry = useMemo<CurriculumEntry | null>(
    () => resumeEntry(curriculumLessons, completedLessons),
    [completedLessons]
  )
  const hasLearningHistory =
    Boolean(lastAvailableSlug) || completedLessons.size > 0

  useEffect(() => {
    const storageTimer = window.setTimeout(() => {
      const marks = readStoredSet(PROGRESS_STORAGE_KEY)
      const checks = readStoredSet(CHECKLIST_STORAGE_KEY)
      const scenarios = readStoredSet(SCENARIO_STORAGE_KEY)
      setCompletedLessons(marks)
      setChecklistItems(checks)
      setSolvedScenarios(scenarios)
      try {
        if (localStorage.getItem(RETAINED_PROGRESS_KEY) === null) {
          const retained = validatedV4Completions(marks, checks)
          writeStoredSet(RETAINED_PROGRESS_KEY, retained)
          setRetainedSnapshot(retained)
        } else setRetainedSnapshot(readStoredSet(RETAINED_PROGRESS_KEY))
      } catch {
        /* In-memory progress still works without storage. */
      }
      try {
        if (localStorage.getItem(RETAINED_V41_KEY) === null) {
          const oldCredit = retainedV4Completions(
            readStoredSet(RETAINED_PROGRESS_KEY),
            marks,
            checks
          )
          const retained = validatedV41Completions(marks, checks, oldCredit)
          writeStoredSet(RETAINED_V41_KEY, retained)
          setRetainedV41Snapshot(retained)
        } else setRetainedV41Snapshot(readStoredSet(RETAINED_V41_KEY))
      } catch {
        /* Local learning also works without persistent storage. */
      }
      try {
        const storedSlug = localStorage.getItem(LAST_LESSON_STORAGE_KEY)
        setLastAvailableSlug(
          storedSlug
            ? (legacyEnglishLessonSlugAliases[storedSlug] ?? storedSlug)
            : null
        )
      } catch {
        setLastAvailableSlug(null)
      }
      setStorageReady(true)
    }, 0)

    const syncFromUrl = () => {
      const setupParam = new URLSearchParams(window.location.search).get("setup")
      if (setupParam === "vault-node") {
        setImagesSelected(true)
      } else if (setupParam === "debian") {
        setImagesSelected(false)
      } else {
        try {
          const savedSetup = localStorage.getItem(SETUP_STORAGE_KEY)
          if (savedSetup === "vault-node") setImagesSelected(true)
          else if (savedSetup === "debian") setImagesSelected(false)
          else setImagesSelected(false)
        } catch {
          setImagesSelected(false)
        }
      }
      const slug = getHashLessonSlug()
      setActiveSlug(slug)
      if (!slug)
        document.title =
          "Practical Bitcoin Self-Custody with Bitcoin Core | BTC Pavao"
      if (
        slug &&
        window.location.hash !== `#lesson/${encodeURIComponent(slug)}`
      ) {
        window.history.replaceState(
          {},
          "",
          `${window.location.pathname}${window.location.search}#lesson/${encodeURIComponent(slug)}`
        )
      }
    }
    syncFromUrl()
    window.addEventListener("hashchange", syncFromUrl)
    window.addEventListener("popstate", syncFromUrl)
    return () => {
      window.clearTimeout(storageTimer)
      window.removeEventListener("hashchange", syncFromUrl)
      window.removeEventListener("popstate", syncFromUrl)
    }
  }, [])

  useEffect(() => {
    if (storageReady) writeStoredSet(PROGRESS_STORAGE_KEY, completionMarks)
  }, [completionMarks, storageReady])

  useEffect(() => {
    if (storageReady) writeStoredSet(CHECKLIST_STORAGE_KEY, checklistItems)
  }, [checklistItems, storageReady])

  useEffect(() => {
    if (storageReady) writeStoredSet(SCENARIO_STORAGE_KEY, solvedScenarios)
  }, [solvedScenarios, storageReady])

  function applyImportedProgress(
    decoded: DecodedCurriculumSyncState,
    mode: "merge" | "replace"
  ) {
    const nextState =
      mode === "merge"
        ? mergeCurriculumSyncState(
            {
              completionMarks,
              checklistItems,
              lastAvailableSlug,
              imagesSelected,
            },
            decoded
          )
        : decoded
    setCompletedLessons(nextState.completionMarks)
    setChecklistItems(nextState.checklistItems)
    setLastAvailableSlug(nextState.lastAvailableSlug)
    try {
      if (nextState.lastAvailableSlug) {
        localStorage.setItem(LAST_LESSON_STORAGE_KEY, nextState.lastAvailableSlug)
      } else {
        localStorage.removeItem(LAST_LESSON_STORAGE_KEY)
      }
    } catch {
      // Optional metadata persistence.
    }
    if (nextState.imagesSelected !== imagesSelected) {
      selectSetup(nextState.imagesSelected)
    }
    setSyncNotice(
      mode === "merge"
        ? "Progress imported and merged into this browser."
        : "Browser progress replaced from sync link."
    )
  }

  useEffect(() => {
    if (!storageReady) return
    const consumeSyncParam = () => {
      const url = new URL(window.location.href)
      const syncToken = url.searchParams.get("sync")
      if (!syncToken) return
      const decoded = decodeCurriculumSyncCode(
        curriculumLessons.map((entry) => entry.lesson),
        syncToken
      )
      url.searchParams.delete("sync")
      if (decoded?.imagesSelected) url.searchParams.set("setup", "vault-node")
      window.history.replaceState(
        window.history.state,
        "",
        `${url.pathname}${url.search}${url.hash}`
      )
      if (!decoded) return
      setCompletedLessons((currentMarks) => {
        const merged = mergeCurriculumSyncState(
          {
            completionMarks: currentMarks,
            checklistItems: readStoredSet(CHECKLIST_STORAGE_KEY),
            lastAvailableSlug,
            imagesSelected,
          },
          decoded
        )
        setChecklistItems(merged.checklistItems)
        setLastAvailableSlug(merged.lastAvailableSlug)
        try {
          if (merged.lastAvailableSlug) {
            localStorage.setItem(
              LAST_LESSON_STORAGE_KEY,
              merged.lastAvailableSlug
            )
          }
        } catch {
          // Optional metadata persistence.
        }
        if (merged.imagesSelected) setImagesSelected(true)
        setSyncNotice("Progress imported to this browser.")
        return merged.completionMarks
      })
    }
    consumeSyncParam()
    window.addEventListener("popstate", consumeSyncParam)
    return () => window.removeEventListener("popstate", consumeSyncParam)
  }, [storageReady, imagesSelected, lastAvailableSlug])

  useEffect(() => {
    if (!activeEntry) return
    document.title = `${activeEntry.lesson.title} | BTC Pavao`
    document.getElementById("lesson-title")?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: "auto" })
    if (!isAvailableLesson(activeEntry.lesson) || activeEntry.lesson.optional)
      return
    const rememberTimer = window.setTimeout(() => {
      try {
        localStorage.setItem(LAST_LESSON_STORAGE_KEY, activeEntry.lesson.slug)
        setLastAvailableSlug(activeEntry.lesson.slug)
      } catch {
        // The last lesson is not critical data.
      }
    }, 0)
    return () => window.clearTimeout(rememberTimer)
  }, [activeEntry])

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth >= 1024) setMobileOutlineOpen(false)
    }
    window.addEventListener("resize", closeOnDesktop)
    return () => window.removeEventListener("resize", closeOnDesktop)
  }, [])

  useEffect(() => {
    if (!mobileOutlineOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const focusTimer = window.setTimeout(
      () => mobileCloseRef.current?.focus(),
      280
    )
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOutlineOpen(false)
        mobileTriggerRef.current?.focus()
      }
      if (event.key === "Tab") {
        const buttons =
          mobileDrawerRef.current?.querySelectorAll<HTMLButtonElement>(
            "button:not(:disabled)"
          )
        if (!buttons?.length) return
        const first = buttons[0]
        const last = buttons[buttons.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener("keydown", closeOnEscape)
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [mobileOutlineOpen])

  function openLesson(
    lesson: PlayerLesson,
    replace = false,
    setupVaultNode?: boolean
  ) {
    const nextUrl = new URL(window.location.href)
    if (setupVaultNode !== undefined) {
      if (setupVaultNode) nextUrl.searchParams.set("setup", "vault-node")
      else nextUrl.searchParams.delete("setup")
      try {
        localStorage.setItem(
          SETUP_STORAGE_KEY,
          setupVaultNode ? "vault-node" : "debian"
        )
      } catch {
        // Optional preference persistence.
      }
      setImagesSelected(setupVaultNode)
    }
    nextUrl.hash = `#lesson/${encodeURIComponent(lesson.slug)}`
    window.history[replace ? "replaceState" : "pushState"](
      {},
      "",
      `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`
    )
    setActiveSlug(lesson.slug)
    setMobileOutlineOpen(false)
  }

  function showOverview(preserveQuery = false) {
    const nextUrl = new URL(window.location.href)
    if (!preserveQuery) nextUrl.searchParams.delete("q")
    nextUrl.hash = ""
    window.history.pushState({}, "", `${nextUrl.pathname}${nextUrl.search}`)
    window.dispatchEvent(new PopStateEvent("popstate"))
    setActiveSlug(null)
    setMobileOutlineOpen(false)
    document.title =
      "Practical Bitcoin Self-Custody with Bitcoin Core | BTC Pavao"
    window.scrollTo({ top: 0, behavior: "auto" })
  }

  function continueLearning() {
    if (continueEntry) openLesson(continueEntry.lesson)
  }

  async function copyCode(block: CurriculumCodeBlock) {
    try {
      await navigator.clipboard.writeText(block.code)
      setCopiedId(block.id)
      window.setTimeout(() => setCopiedId(null), 1800)
    } catch {
      setCopiedId(null)
    }
  }

  async function copyLessonLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 1800)
    } catch {
      setCopiedLink(false)
    }
  }

  function resetProgress() {
    if (!window.confirm("Reset saved progress and practical checklists?"))
      return
    setCompletedLessons(new Set())
    setChecklistItems(new Set())
    setSolvedScenarios(new Set())
    setRetainedSnapshot(new Set())
    setRetainedV41Snapshot(new Set())
    writeStoredSet(RETAINED_V41_KEY, new Set())
    writeStoredSet(RETAINED_PROGRESS_KEY, new Set())
    writeStoredSet(SCENARIO_STORAGE_KEY, new Set())
    setLastAvailableSlug(null)
    try {
      localStorage.removeItem(LAST_LESSON_STORAGE_KEY)
    } catch {
      // The reset still applies to the current session.
    }
  }

  const activeLesson = activeEntry?.lesson

  return (
    <div
      className={`curriculum-page course-page ${!activeEntry ? "course-page--persistent-support" : ""} min-h-screen bg-background text-foreground`}
    >
      <a className="skip-link" href="#curriculum-content">
        Skip to content
      </a>
      <SiteHeader />
      {activeEntry && activeLesson ? <ReadingProgress /> : null}

      <CoreBreadcrumb
        currentHref={EN_BITCOIN_CORE_CURRICULUM_PATH}
        currentLabel="Self-Custody Curriculum"
        activeChildLabel={
          activeEntry ? `Lesson ${activeEntry.lessonNumber}` : undefined
        }
        onCurrentClick={
          activeEntry
            ? (event) => {
                event.preventDefault()
                showOverview(false)
              }
            : undefined
        }
        rightSlot={
          activeEntry ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="course-sidebar-toggle"
                aria-expanded={sidebarOpen}
                aria-controls="course-desktop-outline"
                onClick={() => setSidebarOpen((open) => !open)}
              >
                {sidebarOpen ? (
                  <PanelLeftClose aria-hidden="true" />
                ) : (
                  <PanelLeftOpen aria-hidden="true" />
                )}
                <span>{sidebarOpen ? "Hide steps" : "Show steps"}</span>
              </button>
              {activeLesson && (
                <button
                  type="button"
                  className="course-search-shortcut"
                  onClick={() => {
                    showOverview(true)
                    window.setTimeout(
                      () => document.getElementById("curriculum-search")?.focus(),
                      0
                    )
                  }}
                >
                  <Search aria-hidden="true" />
                  <span>Search curriculum</span>
                </button>
              )}
            </div>
          ) : undefined
        }
      />

      <main id="curriculum-content">
        {syncNotice && (
          <aside className="course-sync-banner" role="status">
            <p>{syncNotice}</p>
            <button
              type="button"
              className="course-copy-link"
              onClick={() => setSyncNotice(null)}
            >
              Dismiss
            </button>
          </aside>
        )}
        {activeEntry && activeLesson ? (
          <div
            className={`course-player ${sidebarOpen ? "" : "course-player--sidebar-hidden"}`}
          >
            <aside
              id="course-desktop-outline"
              className="course-player__sidebar"
              hidden={!sidebarOpen}
            >
              <PhaseNavigator
                activeLesson={activeLesson}
                completedLessons={completedLessons}
                onSelectLesson={(lesson) => openLesson(lesson)}
                onOverview={() => showOverview(false)}
              />
            </aside>

            <div className="course-player__main">
              <div className="course-mobile-bar">
                <button
                  type="button"
                  className="course-mobile-outline-trigger"
                  ref={mobileTriggerRef}
                  onClick={() => setMobileOutlineOpen(true)}
                  aria-expanded={mobileOutlineOpen}
                >
                  <Menu aria-hidden="true" />
                  <span>Parts and milestones</span>
                  <small>{activeEntry.lessonNumber}</small>
                </button>
                <button
                  type="button"
                  className="course-mobile-search-btn"
                  aria-label="Search curriculum"
                  onClick={() => {
                    showOverview(true)
                    window.setTimeout(
                      () => document.getElementById("curriculum-search")?.focus(),
                      0
                    )
                  }}
                >
                  <Search aria-hidden="true" size={18} />
                </button>
              </div>
              {milestoneToast && (
                <aside className="course-milestone-toast" role="status">
                  <ShieldCheck aria-hidden="true" size={18} />
                  <div>
                    <strong>
                      Milestone {milestoneToast.done} / {milestoneToast.total}{" "}
                      complete
                    </strong>
                    <span>{milestoneToast.title}</span>
                  </div>
                  <button
                    type="button"
                    aria-label="Dismiss milestone notification"
                    onClick={() => setMilestoneToast(null)}
                  >
                    <X aria-hidden="true" size={16} />
                  </button>
                </aside>
              )}

              <CurriculumLesson
                key={activeLesson.id}
                imagesSelected={imagesSelected}
                onSelectSetup={selectSetup}
                language="en"
                completedLessons={completedLessons}
                lessons={curriculumLessons.map((entry) => entry.lesson)}
                onSelectLesson={(lesson) => openLesson(lesson)}
                lesson={activeLesson}
                phase={activeEntry.phase}
                lessonNumber={activeEntry.lessonNumber}
                completed={completedLessons.has(activeLesson.id)}
                copiedId={copiedId}
                checklistItems={checklistItems}
                setChecklistItems={setChecklistItems}
                onCopyCode={copyCode}
                onCopyLink={copyLessonLink}
                copiedLink={copiedLink}
                solvedScenarios={solvedScenarios}
                onSolveScenario={(drillId) => {
                  setSolvedScenarios((current) => {
                    if (current.has(drillId)) return current
                    const next = new Set(current)
                    next.add(drillId)
                    return next
                  })
                }}
                onToggleComplete={() => {
                  const isFullReading =
                    (activeLesson.kind ?? "reading") === "reading" &&
                    !activeLesson.guidedSteps?.length
                  if (completedLessons.has(activeLesson.id)) {
                    setCompletedLessons((current) => {
                      const next = new Set(current)
                      next.delete(activeLesson.id)
                      return next
                    })
                    return
                  }
                  const checkMilestoneCelebration = (nextIds: Set<string>) => {
                    const nextMilestones = milestoneProgress(
                      curriculumMilestones(curriculumPhases),
                      nextIds
                    )
                    const newlyDone = nextMilestones.find(
                      (m, idx) => m.complete && !mainMilestones[idx]?.complete
                    )
                    if (newlyDone) {
                      setMilestoneToast({
                        title: newlyDone.title,
                        done: nextMilestones.filter((m) => m.complete).length,
                        total: nextMilestones.length,
                      })
                    }
                  }
                  const scenarioSolved =
                    !activeLesson.scenarioDrill ||
                    solvedScenarios.has(activeLesson.scenarioDrill.id)
                  if (!scenarioSolved) return
                  if (isFullReading) {
                    const prereqsMet = (activeLesson.prerequisites ?? []).every(
                      (id) => completedLessons.has(id)
                    )
                    const checksMet = (activeLesson.checklist ?? []).every(
                      (_, index) =>
                        checklistItems.has(checklistKey(activeLesson.id, index))
                    )
                    if (
                      !isAvailableLesson(activeLesson) ||
                      !prereqsMet ||
                      !checksMet
                    )
                      return
                    setChecklistItems((current) => {
                      const next = new Set(current)
                      ;(activeLesson.explanation ?? []).forEach((_, index) => {
                        next.add(readingKey(activeLesson.id, index))
                      })
                      return next
                    })
                    setCompletedLessons((current) => {
                      const next = new Set(current)
                      next.add(activeLesson.id)
                      return next
                    })
                    checkMilestoneCelebration(
                      new Set(completedLessons).add(activeLesson.id)
                    )
                    return
                  }
                  if (
                    canCompleteLesson(
                      activeLesson,
                      checklistItems,
                      completedLessons
                    )
                  ) {
                    setCompletedLessons((current) => {
                      const next = new Set(current)
                      next.add(activeLesson.id)
                      return next
                    })
                    checkMilestoneCelebration(
                      new Set(completedLessons).add(activeLesson.id)
                    )
                  }
                }}
              />

              {nextEntry && !isAvailableLesson(nextEntry.lesson) ? (
                <aside className="course-next-notice">
                  <ShieldAlert aria-hidden="true" />
                  <div>
                    <strong>
                      The next required exercise is still in review.
                    </strong>
                    <p>
                      The guided path stops here. You can read the draft, but
                      this does not complete its practical requirements.
                    </p>
                    <button
                      type="button"
                      className="course-copy-link"
                      onClick={() => openLesson(nextEntry.lesson)}
                    >
                      Read the draft: {nextEntry.lesson.title}
                    </button>
                  </div>
                </aside>
              ) : null}

              {activeLesson.id === "single-sig-mastery" &&
                primaryCurriculumLessons.every(({ lesson }) =>
                  completedLessons.has(lesson.id)
                ) && (
                  <section className="course-takeaway">
                    <h2>You can operate the simple system.</h2>
                    <p>
                      If this system covers your actual threat model, you do not
                      need a more complex spending policy. The required course
                      is complete. Part III is available when you have a
                      specific authorization problem to solve.
                    </p>
                    <button
                      type="button"
                      className="course-action course-action--primary"
                      onClick={() =>
                        openLesson(
                          findLessonBySlug("move-to-real-bitcoin")!.lesson
                        )
                      }
                    >
                      Review the production checkpoint
                      <ArrowRight aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="course-action course-action--secondary"
                      onClick={() => openLesson(curriculumPhases[2].lessons[0])}
                    >
                      Explore optional advanced policies
                      <ArrowRight aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="course-action course-action--secondary"
                      onClick={() => {
                        const runbookLesson = findLessonBySlug(
                          "document-the-procedure-without-exposing-secrets"
                        )?.lesson
                        if (runbookLesson) openLesson(runbookLesson)
                      }}
                    >
                      Build &amp; print your Recovery Runbook
                      <ArrowRight aria-hidden="true" />
                    </button>
                  </section>
                )}
              {!activeLesson.optional &&
                completedLessons.has(activeLesson.id) &&
                curriculumLessons[activeIndex + 1]?.lesson.optional &&
                isAvailableLesson(curriculumLessons[activeIndex + 1].lesson) && (
                  <aside className="course-detour-notice">
                    <p>
                      {curriculumLessons[activeIndex + 1].lesson.chapter ===
                        "Move to real Bitcoin" ||
                      curriculumLessons[activeIndex + 1].lesson.chapter ===
                        "Migrate from a hardware wallet and BIP39"
                        ? "Production & migration module"
                        : `Optional detour before ${
                            nextEntry
                              ? `${nextEntry.lessonNumber} (${nextEntry.lesson.title})`
                              : "the next step"
                          }`}
                      :
                    </p>
                    <button
                      type="button"
                      className="course-copy-link"
                      onClick={() =>
                        openLesson(curriculumLessons[activeIndex + 1].lesson)
                      }
                    >
                      {curriculumLessons[activeIndex + 1].lesson.title} (Lesson{" "}
                      {curriculumLessons[activeIndex + 1].lessonNumber})
                      <ArrowRight aria-hidden="true" />
                    </button>
                  </aside>
                )}
              <nav
                className="course-prev-next"
                aria-label="Previous and next lesson"
              >
                {previousEntry ? (
                  <button
                    type="button"
                    onClick={() => openLesson(previousEntry.lesson)}
                  >
                    <ArrowLeft aria-hidden="true" />
                    <span>
                      <small>Previous lesson</small>
                      <strong>{previousEntry.lesson.title}</strong>
                    </span>
                  </button>
                ) : (
                  <span />
                )}
                {nextEntry &&
                isAvailableLesson(nextEntry.lesson) &&
                completedLessons.has(activeLesson.id) ? (
                  <button
                    type="button"
                    onClick={() => openLesson(nextEntry.lesson)}
                  >
                    <span>
                      <small>Continue</small>
                      <strong>{nextEntry.lesson.title}</strong>
                    </span>
                    <ArrowRight aria-hidden="true" />
                  </button>
                ) : null}
              </nav>
            </div>

            <button
              type="button"
              className={`course-drawer-backdrop ${mobileOutlineOpen ? "is-open" : ""}`}
              onClick={() => setMobileOutlineOpen(false)}
              aria-label="Close navigation"
              aria-hidden={!mobileOutlineOpen}
              tabIndex={mobileOutlineOpen ? 0 : -1}
            />
            <aside
              className={`course-drawer ${mobileOutlineOpen ? "is-open" : ""}`}
              aria-hidden={!mobileOutlineOpen}
              inert={!mobileOutlineOpen}
              ref={mobileDrawerRef}
              role="dialog"
              aria-modal={mobileOutlineOpen || undefined}
              aria-label="Parts and milestones"
            >
              <div className="course-drawer__header">
                <strong>Parts and milestones</strong>
                <button
                  ref={mobileCloseRef}
                  type="button"
                  onClick={() => setMobileOutlineOpen(false)}
                  aria-label="Close navigation"
                >
                  <X aria-hidden="true" />
                </button>
              </div>
              <PhaseNavigator
                activeLesson={activeLesson}
                completedLessons={completedLessons}
                onSelectLesson={(lesson) => openLesson(lesson)}
                onOverview={() => showOverview(false)}
                mobile
              />
            </aside>
          </div>
        ) : (
          <CurriculumOverview
            language="en"
            phases={curriculumPhases}
            entries={curriculumLessons}
            version={CURRICULUM_VERSION}
            referenceVersion={CORE_REFERENCE_VERSION}
            completedLessons={completedLessons}
            imagesSelected={imagesSelected}
            onSelectSetup={selectSetup}
            onStart={() => {
              const first = primaryCurriculumLessons[0]
              if (first) openLesson(first.lesson)
            }}
            onContinue={continueLearning}
            continueEntry={continueEntry}
            returning={hasLearningHistory}
            onSelectPhase={(phase) => {
              const first =
                phase.lessons.find(
                  (lesson) => isAvailableLesson(lesson) && !lesson.optional
                ) ?? phase.lessons[0]
              if (first) openLesson(first)
            }}
            onSelectLesson={(lesson, setupVaultNode) =>
              openLesson(lesson, false, setupVaultNode)
            }
            hasRetainedProgress={
              retainedSnapshot.size > 0 || retainedV41Snapshot.size > 0
            }
            syncState={{
              completionMarks,
              checklistItems,
              lastAvailableSlug,
              imagesSelected,
            }}
            onImportProgress={applyImportedProgress}
            onReset={resetProgress}
          />
        )}
      </main>

      {activeEntry && activeLesson ? (
        <ValueForValueReaderBar
          curriculumProgress={{
            done: milestonesDone,
            total: mainMilestones.length,
          }}
        />
      ) : null}
      <SiteFooter />
    </div>
  )
}
