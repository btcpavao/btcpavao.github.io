import { useState } from "react"
import "./tux-companion.css"

export type TuxPose =
  | "wave-coffee"
  | "glasses-point"
  | "magnifier"
  | "wrench-switch"
  | "stop-sign"
  | "cover-eyes"
  | "debian-calm"
  | "juggle-chaos"
  | "builder-usb"
  | "celebrate-htop"
  | "skeptic-ai"
  | "gatekeeper"
  | "sweep-offline"

export type TuxGaze = "center" | "left" | "right" | "down" | "up"

const POSE_SRC: Record<TuxPose, string> = {
  "wave-coffee": "/illustrations/tux/tux-d-terminal.webp",
  "glasses-point": "/illustrations/tux/tux-d-terminal.webp",
  magnifier: "/illustrations/tux/tux-d-inspect.webp",
  "wrench-switch": "/illustrations/tux/tux-d-wrench.webp",
  "stop-sign": "/illustrations/tux/tux-d-stop.webp",
  "cover-eyes": "/illustrations/tux/tux-d-opsec.webp",
  "debian-calm": "/illustrations/tux/tux-d-calm.webp",
  "juggle-chaos": "/illustrations/tux/tux-d-chaos.webp",
  "builder-usb": "/illustrations/tux/tux-d-builder.webp",
  "celebrate-htop": "/illustrations/tux/tux-d-celebrate.webp",
  "skeptic-ai": "/illustrations/tux/tux-d-skeptic.webp",
  gatekeeper: "/illustrations/tux/tux-d-gatekeeper.webp",
  "sweep-offline": "/illustrations/tux/tux-d-sweep.webp",
}

const TUX_QUIPS: ReadonlyArray<string> = [
  "Verified. Still no hardware vendor inside.",
  "Boring is a feature when savings are on the disk.",
  "Don't paste xprv. Not even to a cute penguin.",
  "Read-only commands never bite.",
  "My belly says ₿, not 'trust me bro'.",
  "Playground today. Clean Debian tomorrow.",
  "Inspect every flag before you press Enter.",
  "Open code removes the vendor—not your duty to check.",
]

export function BitcoinTux({
  pose = "wave-coffee",
  gaze = "center",
  size = 148,
  interactive = true,
  className = "",
  label = "Bitcoin Tux",
}: {
  pose?: TuxPose
  gaze?: TuxGaze
  size?: number
  interactive?: boolean
  className?: string
  label?: string
}) {
  const [patCount, setPatCount] = useState(0)
  const [patActive, setPatActive] = useState(false)
  const [quipIndex, setQuipIndex] = useState<number | null>(null)

  const src = POSE_SRC[pose] ?? POSE_SRC["wave-coffee"]
  const effectiveGaze =
    gaze !== "center"
      ? gaze
      : pose === "glasses-point" ||
          pose === "wrench-switch" ||
          pose === "skeptic-ai"
        ? "right"
        : "center"

  function handlePat() {
    if (!interactive) return
    setPatCount((c) => c + 1)
    setQuipIndex((prev) => (prev === null ? 0 : (prev + 1) % TUX_QUIPS.length))
    setPatActive(false)
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => setPatActive(true))
      window.setTimeout(() => setPatActive(false), 540)
    }
  }

  const figureStage = (
    <span
      className="tux-3d-wrap"
      data-pose={pose}
      data-gaze={effectiveGaze}
      style={{ width: size, height: size }}
    >
      <img
        key={src}
        src={src}
        alt={label}
        width={size}
        height={size}
        className="tux-3d-img"
        decoding="async"
      />
      {patActive && (
        <span key={patCount} className="tux-pat-spark-badge" aria-hidden="true">
          ₿
        </span>
      )}
    </span>
  )

  if (!interactive) {
    return (
      <div className={`tux-figure ${className}`.trim()} data-pose={pose}>
        {figureStage}
      </div>
    )
  }

  return (
    <div
      className={`tux-figure tux-figure--interactive ${className}`.trim()}
      data-pose={pose}
      data-pat={patActive ? "true" : "false"}
    >
      <button
        type="button"
        className="tux-figure-btn"
        onClick={handlePat}
        aria-label={`${label}. Click Tux for a quick note`}
        title="Click Tux"
      >
        {figureStage}
      </button>
      {quipIndex !== null && (
        <p className="tux-quip-pill" aria-live="polite">
          {TUX_QUIPS[quipIndex]}
        </p>
      )}
    </div>
  )
}

export function TuxPeek({ className = "" }: { className?: string }) {
  return (
    <img
      src="/illustrations/tux/tux-d-peek.webp"
      alt=""
      aria-hidden="true"
      width={88}
      height={44}
      className={`tux-peek-img ${className}`.trim()}
      decoding="async"
    />
  )
}
