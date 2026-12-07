import { useId, useMemo, useState, useSyncExternalStore } from "react"
import { Check, Clipboard, Link2, Upload } from "lucide-react"
import {
  createCurriculumSyncUrl,
  decodeCurriculumSyncCode,
  encodeCurriculumSyncCode,
  type CurriculumSyncState,
  type DecodedCurriculumSyncState,
} from "@/curriculum-progress-sync"
import { encodeQrMatrix } from "@/qr-svg"
import type { PlayerLesson } from "@/bitcoin-core-curriculum-player-en-data"

function QrCodeSvg({ value, label }: { value: string; label: string }) {
  const { size, path } = useMemo(() => {
    const grid = encodeQrMatrix(value)
    const n = grid.length
    const commands: string[] = []
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (grid[r][c]) commands.push(`M${c + 4},${r + 4}h1v1h-1z`)
      }
    }
    return { size: n + 8, path: commands.join("") }
  }, [value])

  return (
    <svg
      width="132"
      height="132"
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
    >
      <rect width={size} height={size} fill="#ffffff" />
      <path d={path} fill="#0b1220" />
    </svg>
  )
}

export function CurriculumProgressSync({
  lessons,
  state,
  onImport,
}: {
  lessons: readonly PlayerLesson[]
  state: CurriculumSyncState
  onImport: (decoded: DecodedCurriculumSyncState, mode: "merge" | "replace") => void
}) {
  const inputId = useId()
  const codeId = useId()
  const baseHref = useSyncExternalStore(
    () => () => {},
    () => window.location.origin + "/bitcoin-core/self-custody/",
    () => "https://btcpavao.com/bitcoin-core/self-custody/"
  )
  const [importValue, setImportValue] = useState("")
  const [copiedMode, setCopiedMode] = useState<"link" | "code" | null>(null)
  const [error, setError] = useState("")
  const [feedback, setFeedback] = useState("")

  const syncCode = useMemo(
    () => encodeCurriculumSyncCode(lessons, state),
    [lessons, state]
  )
  const syncUrl = useMemo(
    () => createCurriculumSyncUrl(baseHref, syncCode),
    [baseHref, syncCode]
  )

  async function copyText(text: string, mode: "link" | "code") {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedMode(mode)
      window.setTimeout(() => setCopiedMode(null), 1800)
    } catch {
      setCopiedMode(null)
    }
  }

  function handleImport(mode: "merge" | "replace") {
    const decoded = decodeCurriculumSyncCode(lessons, importValue)
    if (!decoded) {
      setError("Enter a valid BCP1 sync code or progress link.")
      setFeedback("")
      return
    }
    setError("")
    onImport(decoded, mode)
    setImportValue("")
    setFeedback(
      mode === "merge"
        ? "Progress merged into this browser."
        : "Browser progress replaced from sync code."
    )
  }

  return (
    <details className="course-sync-panel">
      <summary>Transfer or back up progress</summary>
      <div className="course-sync-panel__body">
        <div className="course-sync-panel__qr">
          <div className="course-sync-panel__qr-box">
            <QrCodeSvg
              value={syncUrl}
              label="QR code carrying your local curriculum progress sync link"
            />
          </div>
          <div className="course-sync-panel__actions">
            <button
              type="button"
              onClick={() => void copyText(syncUrl, "link")}
            >
              {copiedMode === "link" ? (
                <Check aria-hidden="true" size={15} />
              ) : (
                <Link2 aria-hidden="true" size={15} />
              )}
              <span>{copiedMode === "link" ? "Copied link" : "Copy sync link"}</span>
            </button>
            <button
              type="button"
              onClick={() => void copyText(syncCode, "code")}
            >
              {copiedMode === "code" ? (
                <Check aria-hidden="true" size={15} />
              ) : (
                <Clipboard aria-hidden="true" size={15} />
              )}
              <span>{copiedMode === "code" ? "Copied code" : "Copy sync code"}</span>
            </button>
          </div>
        </div>

        <div>
          <label htmlFor={codeId} className="sr-only">
            Progress sync code
          </label>
          <input
            id={codeId}
            type="text"
            readOnly
            value={syncCode}
            className="course-sync-panel__code"
            onFocus={(event) => event.currentTarget.select()}
          />
        </div>

        <div className="course-sync-panel__import">
          <label htmlFor={inputId}>Import code or link</label>
          <input
            id={inputId}
            type="text"
            value={importValue}
            placeholder="Paste BCP1… code or sync link"
            onChange={(event) => {
              setImportValue(event.target.value)
              if (error) setError("")
            }}
          />
          <div className="course-sync-panel__import-actions">
            <button type="button" onClick={() => handleImport("merge")}>
              <Upload aria-hidden="true" size={15} />
              <span>Merge into this browser</span>
            </button>
            <button type="button" onClick={() => handleImport("replace")}>
              <span>Replace this browser</span>
            </button>
          </div>
          {error && (
            <p className="course-sync-panel__error" role="alert">
              {error}
            </p>
          )}
          {feedback && (
            <p className="course-local-note" role="status">
              {feedback}
            </p>
          )}
        </div>

        <p className="course-local-note">
          Generated locally in your browser. Encodes only completed step numbers
          and setup preference — no account, server or wallet data.
        </p>
      </div>
    </details>
  )
}
