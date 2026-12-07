import { useEffect, useId, useMemo, useState } from "react"
import { AlertTriangle, Calendar, Download, FileText, Printer, RotateCcw, ShieldAlert } from "lucide-react"
import {
  createAnnualDrillIcs,
  DEFAULT_RUNBOOK_DRAFT,
  formatRunbookMarkdown,
  RUNBOOK_STORAGE_KEY,
  runbookArtifactSummary,
  validateRunbookDraft,
  type RunbookDraft,
  type RunbookSetupMode,
} from "@/curriculum-runbook"

type StoredRunbook = Partial<RunbookDraft> & { userPinnedSetup?: boolean }

function saveRunbook(draft: RunbookDraft, userPinnedSetup: boolean) {
  try {
    localStorage.setItem(
      RUNBOOK_STORAGE_KEY,
      JSON.stringify({ ...draft, userPinnedSetup })
    )
  } catch {
    // Draft remains usable in memory when storage is blocked.
  }
}

function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function CurriculumRunbookBuilder({
  defaultSetup = "vault-node",
  compact = false,
}: {
  defaultSetup?: RunbookSetupMode
  compact?: boolean
}) {
  const headingId = useId()
  const [draft, setDraft] = useState<RunbookDraft>(() => ({
    ...DEFAULT_RUNBOOK_DRAFT,
    setupMode: defaultSetup,
  }))
  const [userPinnedSetup, setUserPinnedSetup] = useState(false)
  const [startYear, setStartYear] = useState(2026)
  const [showPreview, setShowPreview] = useState(!compact)

  useEffect(() => {
    setStartYear(new Date().getFullYear())
    try {
      const raw = localStorage.getItem(RUNBOOK_STORAGE_KEY)
      if (!raw) return
      const parsed = JSON.parse(raw) as StoredRunbook
      const pinned = Boolean(parsed.userPinnedSetup)
      setUserPinnedSetup(pinned)
      setDraft({
        ...DEFAULT_RUNBOOK_DRAFT,
        ...parsed,
        setupMode:
          pinned && parsed.setupMode ? parsed.setupMode : defaultSetup,
      })
    } catch {
      // Fall back to deterministic default draft when storage is unavailable.
    }
    // Mount-only hydration to avoid SSR/client mismatch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (userPinnedSetup) return
    setDraft((current) =>
      current.setupMode === defaultSetup
        ? current
        : { ...current, setupMode: defaultSetup }
    )
  }, [defaultSetup, userPinnedSetup])

  useEffect(() => {
    const cleanup = () => document.body.classList.remove("printing-runbook")
    window.addEventListener("afterprint", cleanup)
    return () => {
      cleanup()
      window.removeEventListener("afterprint", cleanup)
    }
  }, [])

  const errors = useMemo(() => validateRunbookDraft(draft), [draft])
  const hasErrors = Object.keys(errors).length > 0
  const markdown = useMemo(() => formatRunbookMarkdown(draft), [draft])

  function updateField<K extends keyof RunbookDraft>(key: K, value: RunbookDraft[K]) {
    const nextPinned = key === "setupMode" ? true : userPinnedSetup
    if (key === "setupMode") setUserPinnedSetup(true)
    setDraft((current) => {
      const next = { ...current, [key]: value }
      saveRunbook(next, nextPinned)
      return next
    })
  }

  function handlePrint() {
    if (hasErrors) return
    document.body.classList.add("printing-runbook")
    window.print()
  }

  function handleReset() {
    const reset = { ...DEFAULT_RUNBOOK_DRAFT, setupMode: defaultSetup }
    setUserPinnedSetup(false)
    setDraft(reset)
    try {
      localStorage.removeItem(RUNBOOK_STORAGE_KEY)
    } catch {
      // Ignore storage errors.
    }
  }

  const printRows = Array.from({ length: 10 }, (_, idx) => startYear + idx)

  return (
    <section
      className={`course-runbook ${compact ? "course-runbook--compact" : ""}`.trim()}
      aria-labelledby={headingId}
    >
      <div className="course-runbook__header">
        <p className="course-runbook__eyebrow">Printable operational &amp; inheritance artifact</p>
        <h2 id={headingId}>Build your zero-secret Recovery Runbook</h2>
        <p>
          Turn what you practiced into a concrete map for your future self or family. Saved only in this browser—never transmitted to any server.
        </p>
      </div>

      <aside className="course-guided__warning">
        <ShieldAlert aria-hidden="true" />
        <p>
          <strong>Never type passphrases, seed words, private keys, or wallet addresses here.</strong>{" "}
          Enter only generic storage locations (for example: “Sealed envelope A1 — Office bookshelf”). An automatic guard blocks secret-like text before printing or exporting.
        </p>
      </aside>

      <div className="course-runbook__form">
        <div className="course-runbook__grid">
          <label>
            <span>System label</span>
            <input
              type="text"
              value={draft.ownerLabel}
              onChange={(e) => updateField("ownerLabel", e.target.value)}
            />
            {errors.ownerLabel && <small className="course-runbook__error" role="alert">{errors.ownerLabel}</small>}
          </label>

          <label>
            <span>Architecture track</span>
            <select
              value={draft.setupMode}
              onChange={(e) => updateField("setupMode", e.target.value as RunbookSetupMode)}
            >
              <option value="vault-node">Vault &amp; Node (Debian Live-RAM + Online Node)</option>
              <option value="debian">Stock Debian Stable + Bitcoin Core</option>
              <option value="tails">Tails Live USB + Persistent Storage</option>
            </select>
          </label>

          <label>
            <span>GPG outer backup layers</span>
            <select
              value={draft.gpgLayers}
              onChange={(e) => updateField("gpgLayers", Number(e.target.value) as 0 | 1 | 2)}
            >
              <option value={1}>1 GPG layer (recommended default)</option>
              <option value={2}>2 GPG layers (extra separation)</option>
              <option value={0}>0 outer GPG layers (Core encryption only)</option>
            </select>
          </label>

          <label>
            <span>Reference software version</span>
            <input
              type="text"
              value={draft.coreVersion}
              onChange={(e) => updateField("coreVersion", e.target.value)}
            />
            {errors.coreVersion && <small className="course-runbook__error" role="alert">{errors.coreVersion}</small>}
          </label>
        </div>

        <p className="course-runbook__summary">
          <strong>Required recovery pieces:</strong> {runbookArtifactSummary(draft.gpgLayers)}
        </p>

        <div className="course-runbook__grid">
          <label>
            <span>Encrypted wallet backup — Copy 1 location</span>
            <input
              type="text"
              value={draft.backupCopy1Location}
              onChange={(e) => updateField("backupCopy1Location", e.target.value)}
            />
            {errors.backupCopy1Location && <small className="course-runbook__error" role="alert">{errors.backupCopy1Location}</small>}
          </label>

          <label>
            <span>Encrypted wallet backup — Copy 2 location</span>
            <input
              type="text"
              value={draft.backupCopy2Location}
              onChange={(e) => updateField("backupCopy2Location", e.target.value)}
            />
            {errors.backupCopy2Location && <small className="course-runbook__error" role="alert">{errors.backupCopy2Location}</small>}
          </label>

          <label>
            <span>Core wallet passphrase — Copy 1 location</span>
            <input
              type="text"
              value={draft.corePassphraseCopy1Location}
              onChange={(e) => updateField("corePassphraseCopy1Location", e.target.value)}
            />
            {errors.corePassphraseCopy1Location && <small className="course-runbook__error" role="alert">{errors.corePassphraseCopy1Location}</small>}
          </label>

          <label>
            <span>Core wallet passphrase — Copy 2 location</span>
            <input
              type="text"
              value={draft.corePassphraseCopy2Location}
              onChange={(e) => updateField("corePassphraseCopy2Location", e.target.value)}
            />
            {errors.corePassphraseCopy2Location && <small className="course-runbook__error" role="alert">{errors.corePassphraseCopy2Location}</small>}
          </label>

          {draft.gpgLayers >= 1 && (
            <>
              <label>
                <span>GPG Passphrase A (inner) — Copy 1 location</span>
                <input
                  type="text"
                  value={draft.gpgPassphraseACopy1Location}
                  onChange={(e) => updateField("gpgPassphraseACopy1Location", e.target.value)}
                />
                {errors.gpgPassphraseACopy1Location && <small className="course-runbook__error" role="alert">{errors.gpgPassphraseACopy1Location}</small>}
              </label>

              <label>
                <span>GPG Passphrase A (inner) — Copy 2 location</span>
                <input
                  type="text"
                  value={draft.gpgPassphraseACopy2Location}
                  onChange={(e) => updateField("gpgPassphraseACopy2Location", e.target.value)}
                />
                {errors.gpgPassphraseACopy2Location && <small className="course-runbook__error" role="alert">{errors.gpgPassphraseACopy2Location}</small>}
              </label>
            </>
          )}

          {draft.gpgLayers === 2 && (
            <>
              <label>
                <span>GPG Passphrase B (outermost) — Copy 1 location</span>
                <input
                  type="text"
                  value={draft.gpgPassphraseBCopy1Location}
                  onChange={(e) => updateField("gpgPassphraseBCopy1Location", e.target.value)}
                />
                {errors.gpgPassphraseBCopy1Location && <small className="course-runbook__error" role="alert">{errors.gpgPassphraseBCopy1Location}</small>}
              </label>

              <label>
                <span>GPG Passphrase B (outermost) — Copy 2 location</span>
                <input
                  type="text"
                  value={draft.gpgPassphraseBCopy2Location}
                  onChange={(e) => updateField("gpgPassphraseBCopy2Location", e.target.value)}
                />
                {errors.gpgPassphraseBCopy2Location && <small className="course-runbook__error" role="alert">{errors.gpgPassphraseBCopy2Location}</small>}
              </label>
            </>
          )}

          <label>
            <span>Watch-only coordinator &amp; labels location</span>
            <input
              type="text"
              value={draft.watchOnlyLocation}
              onChange={(e) => updateField("watchOnlyLocation", e.target.value)}
            />
            {errors.watchOnlyLocation && <small className="course-runbook__error" role="alert">{errors.watchOnlyLocation}</small>}
          </label>

          <label>
            <span>Designated recovery person / executor role</span>
            <input
              type="text"
              value={draft.trustedContactRole}
              onChange={(e) => updateField("trustedContactRole", e.target.value)}
            />
            {errors.trustedContactRole && <small className="course-runbook__error" role="alert">{errors.trustedContactRole}</small>}
          </label>

          <label>
            <span>Annual drill month (1–12)</span>
            <input
              type="number"
              min={1}
              max={12}
              value={draft.annualDrillMonth}
              onChange={(e) => updateField("annualDrillMonth", Number(e.target.value))}
            />
          </label>

          <label>
            <span>Annual drill day (1–28)</span>
            <input
              type="number"
              min={1}
              max={28}
              value={draft.annualDrillDay}
              onChange={(e) => updateField("annualDrillDay", Number(e.target.value))}
            />
          </label>
        </div>

        <label className="course-runbook__notes">
          <span>Non-secret operational notes (optional)</span>
          <textarea
            rows={3}
            value={draft.customNotes}
            placeholder="e.g., Check USB adapter compatibility; keep retired hardware wallet folder marked EMPTY until March."
            onChange={(e) => updateField("customNotes", e.target.value)}
          />
          {errors.customNotes && <small className="course-runbook__error" role="alert">{errors.customNotes}</small>}
        </label>

        {hasErrors && (
          <p className="course-runbook__blocked" role="alert">
            <AlertTriangle aria-hidden="true" size={16} />
            <span>Printing and exporting are paused until secret-like text is removed from highlighted fields.</span>
          </p>
        )}

        <div className="course-runbook__actions">
          <button
            type="button"
            className="course-action course-action--primary"
            disabled={hasErrors}
            onClick={handlePrint}
          >
            <Printer aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
          <button
            type="button"
            className="course-action course-action--secondary"
            disabled={hasErrors}
            onClick={() => downloadTextFile("bitcoin-custody-runbook.md", markdown, "text/markdown;charset=utf-8")}
          >
            <Download aria-hidden="true" />
            <span>Download Markdown (.md)</span>
          </button>
          <button
            type="button"
            className="course-action course-action--secondary"
            disabled={hasErrors}
            onClick={() =>
              downloadTextFile(
                "annual-bitcoin-custody-drill.ics",
                createAnnualDrillIcs(draft),
                "text/calendar;charset=utf-8"
              )
            }
          >
            <Calendar aria-hidden="true" />
            <span>Annual Drill (.ics)</span>
          </button>
          <button
            type="button"
            className="course-copy-link"
            onClick={() => setShowPreview((open) => !open)}
          >
            <FileText aria-hidden="true" size={15} />
            <span>{showPreview ? "Hide runbook preview" : "Preview full runbook"}</span>
          </button>
          <button type="button" className="course-copy-link" onClick={handleReset}>
            <RotateCcw aria-hidden="true" size={15} />
            <span>Reset template</span>
          </button>
        </div>
      </div>

      <article
        className="runbook-print-sheet"
        hidden={!showPreview}
        aria-label="Printable recovery runbook"
      >
          <header className="runbook-print-sheet__header">
            <p className="runbook-print-sheet__eyebrow">Zero-Secret Custody &amp; Recovery Map</p>
            <h3>{draft.ownerLabel || "Savings custody system"}</h3>
            <p>
              Keep this sheet completely free of passphrases, seed phrases, private keys, and balances.
            </p>
          </header>

          <dl className="runbook-print-sheet__facts">
            <div>
              <dt>Architecture</dt>
              <dd>{draft.setupMode === "vault-node" ? "Vault (offline Live RAM) + Node (online watch-only)" : draft.setupMode === "tails" ? "Tails offline USB + online Debian Node" : "Dedicated Debian Stable (online Node + offline signer)"}</dd>
            </div>
            <div>
              <dt>Software</dt>
              <dd>{draft.coreVersion}</dd>
            </div>
            <div>
              <dt>GPG outer layers</dt>
              <dd>{runbookArtifactSummary(draft.gpgLayers)}</dd>
            </div>
            <div>
              <dt>Recovery person</dt>
              <dd>{draft.trustedContactRole}</dd>
            </div>
          </dl>

          <div className="runbook-print-sheet__section">
            <h4>1. Separated Artifact Locations</h4>
            <ul>
              <li><strong>Encrypted backup (Copy 1):</strong> {draft.backupCopy1Location}</li>
              <li><strong>Encrypted backup (Copy 2):</strong> {draft.backupCopy2Location}</li>
              <li><strong>Core passphrase (Copy 1 / 2):</strong> {draft.corePassphraseCopy1Location} · {draft.corePassphraseCopy2Location}</li>
              {draft.gpgLayers >= 1 && (
                <li><strong>GPG Passphrase A — inner (Copy 1 / 2):</strong> {draft.gpgPassphraseACopy1Location} · {draft.gpgPassphraseACopy2Location}</li>
              )}
              {draft.gpgLayers === 2 && (
                <li><strong>GPG Passphrase B — outermost (Copy 1 / 2):</strong> {draft.gpgPassphraseBCopy1Location} · {draft.gpgPassphraseBCopy2Location}</li>
              )}
              <li><strong>Watch-only coordinator &amp; labels:</strong> {draft.watchOnlyLocation}</li>
            </ul>
          </div>

          <div className="runbook-print-sheet__section">
            <h4>2. Exact Recovery Sequence</h4>
            <ol>
              <li>Boot a clean, offline environment (no internet connection).</li>
              <li>Fetch one copy of the encrypted backup file.</li>
              {draft.gpgLayers === 2 && <li>Decrypt outermost layer first with <strong>GPG Passphrase B</strong>, then inner layer with <strong>GPG Passphrase A</strong>.</li>}
              {draft.gpgLayers === 1 && <li>Decrypt the `.gpg` archive using <strong>GPG Passphrase A</strong> (extract `.tar` if present).</li>}
              <li>Open Bitcoin Core offline → <strong>File → Restore Wallet</strong> using the recovered `wallet.dat`.</li>
              <li>Use public descriptors on the online Node to verify balances and build an unsigned `.psbt`; retrieve the separate <strong>Core passphrase</strong> only inside the offline signer to sign after checking outputs and fees.</li>
            </ol>
          </div>

          <div className="runbook-print-sheet__section">
            <h4>3. Emergency Rules for Family / Executors</h4>
            <p>
              <strong>Never</strong> enter passphrases into any website, AI chat, phone, or internet-connected PC.{" "}
              <strong>Never</strong> trust anyone contacting you as “Bitcoin support.” Work calmly in order using Section 2 on an offline computer.
            </p>
            {draft.customNotes.trim() && <p><strong>Notes:</strong> {draft.customNotes.trim()}</p>}
          </div>

          <div className="runbook-print-sheet__section">
            <h4>4. 10-Year Annual Recovery Drill Sign-Off</h4>
            <div className="runbook-print-sheet__table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Date tested</th>
                    <th>Copies readable</th>
                    <th>Offline restore + sign passed</th>
                    <th>Initials</th>
                  </tr>
                </thead>
                <tbody>
                  {printRows.map((year) => (
                    <tr key={year}>
                      <td>{year}</td>
                      <td></td>
                      <td>[ ] C1 &nbsp; [ ] C2</td>
                      <td>[ ] Passed</td>
                      <td></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </article>
    </section>
  )
}
