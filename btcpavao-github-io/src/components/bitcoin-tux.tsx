import { useId, useState } from "react"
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

const GAZE_OFFSET: Record<TuxGaze, { x: number; y: number }> = {
  center: { x: 0, y: 0 },
  left: { x: -2.4, y: 0.4 },
  right: { x: 2.6, y: 0.4 },
  down: { x: 0.2, y: 2.3 },
  up: { x: 0.2, y: -2.0 },
}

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
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const [patCount, setPatCount] = useState(0)
  const [patActive, setPatActive] = useState(false)
  const [quipIndex, setQuipIndex] = useState<number | null>(null)

  const effectiveGaze =
    gaze !== "center"
      ? gaze
      : pose === "glasses-point" || pose === "wrench-switch"
        ? "right"
        : pose === "skeptic-ai"
          ? "right"
          : "center"
  const pupil = GAZE_OFFSET[effectiveGaze]

  const isWideEyes = pose === "stop-sign" || pose === "juggle-chaos"
  const isHappyEyes = pose === "celebrate-htop"
  const isCoveredEyes = pose === "cover-eyes"
  const hasGlasses = pose === "glasses-point"
  const hasArchBrow = pose === "skeptic-ai" || pose === "magnifier"

  function handlePat() {
    if (!interactive) return
    setPatCount((c) => c + 1)
    setQuipIndex((prev) => (prev === null ? 0 : (prev + 1) % TUX_QUIPS.length))
    setPatActive(false)
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => setPatActive(true))
      window.setTimeout(() => setPatActive(false), 520)
    }
  }

  const svgBody = (
    <svg
      className="tux-svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      data-pose={pose}
    >
      <defs>
        <radialGradient id={`${uid}-coat`} cx="38%" cy="24%" r="72%">
          <stop offset="0%" stopColor="#46413c" />
          <stop offset="38%" stopColor="#23201d" />
          <stop offset="100%" stopColor="#141210" />
        </radialGradient>
        <linearGradient id={`${uid}-belly`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fffdf9" />
          <stop offset="72%" stopColor="#faf6ee" />
          <stop offset="100%" stopColor="#ede4d4" />
        </linearGradient>
        <linearGradient id={`${uid}-beak`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffd147" />
          <stop offset="52%" stopColor="#ffb31a" />
          <stop offset="100%" stopColor="#e58407" />
        </linearGradient>
        <linearGradient id={`${uid}-foot`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffc533" />
          <stop offset="100%" stopColor="#ea8d08" />
        </linearGradient>
        <radialGradient id={`${uid}-btc`} cx="35%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#ffa938" />
          <stop offset="65%" stopColor="#f7931a" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>
        <linearGradient id={`${uid}-mug`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c96f2d" />
          <stop offset="100%" stopColor="#944714" />
        </linearGradient>
      </defs>

      {/* Soft warm shadow */}
      <ellipse
        cx="100"
        cy="183"
        rx="58"
        ry="10"
        className="tux-ground-shadow"
      />

      {/* Pose backdrop accents behind Tux */}
      {pose === "debian-calm" && (
        <g className="tux-prop" aria-hidden="true">
          <rect
            x="16"
            y="128"
            width="32"
            height="18"
            rx="4"
            fill="#f5efe6"
            stroke="#c8b9a6"
            strokeWidth="1.5"
          />
          <rect
            x="19"
            y="111"
            width="28"
            height="16"
            rx="4"
            fill="#ebe2d3"
            stroke="#c8b9a6"
            strokeWidth="1.5"
          />
          <path
            d="M33 123c-3 0-5-2-5-4.3 0-2.5 2.1-4.2 4.6-4.2 2.1 0 3.7 1.3 3.7 3.1 0 1.4-1 2.4-2.3 2.4-1.1 0-1.9-.7-1.9-1.6"
            fill="none"
            stroke="#b91c1c"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {pose === "celebrate-htop" && (
        <g className="tux-prop" aria-hidden="true">
          <rect
            x="16"
            y="38"
            width="44"
            height="28"
            rx="6"
            fill="#1c1917"
            stroke="#44403c"
            strokeWidth="1.4"
          />
          <rect x="22" y="45" width="20" height="4" rx="2" fill="#22c55e" />
          <rect x="22" y="52" width="30" height="4" rx="2" fill="#f7931a" />
          <rect x="22" y="59" width="14" height="3" rx="1.5" fill="#38bdf8" />
          <circle cx="164" cy="40" r="3" fill="#f7931a" opacity="0.85" />
          <circle cx="176" cy="54" r="2.2" fill="#22c55e" opacity="0.85" />
          <path
            d="M153 33l2-5 2 5 5 2-5 2-2 5-2-5-5-2z"
            fill="#ffb81c"
            opacity="0.9"
          />
        </g>
      )}

      {pose === "juggle-chaos" && (
        <g className="tux-prop" aria-hidden="true">
          <g className="tux-gear tux-gear--1">
            <circle
              cx="34"
              cy="36"
              r="9"
              fill="#f59e0b"
              stroke="#78350f"
              strokeWidth="1.3"
            />
            <circle cx="34" cy="36" r="3.2" fill="#fffbeb" />
          </g>
          <g className="tux-gear tux-gear--2">
            <rect
              x="126"
              y="7"
              width="24"
              height="16"
              rx="5"
              fill="#ef4444"
              stroke="#7f1d1d"
              strokeWidth="1.3"
            />
            <text
              x="138"
              y="18"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#ffffff"
            >
              99+
            </text>
          </g>
          <g className="tux-gear tux-gear--3">
            <circle
              cx="168"
              cy="42"
              r="8.5"
              fill="#38bdf8"
              stroke="#0c4a6e"
              strokeWidth="1.3"
            />
            <path
              d="M168 37v10M163 42h10"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        </g>
      )}

      {/* Main sitting Tux silhouette + subtle float */}
      <g className="tux-body-group">
        {/* Left flipper (behind or posed) */}
        {pose === "stop-sign" ? (
          <path
            d="M54 96 C38 80, 32 58, 42 52 C50 47, 58 64, 62 84 Z"
            fill={`url(#${uid}-coat)`}
            className="tux-silhouette-edge"
          />
        ) : pose === "cover-eyes" ? (
          <path
            d="M54 96 C46 72, 60 48, 82 52 C88 54, 86 68, 74 78 C66 84, 62 94, 58 100 Z"
            fill={`url(#${uid}-coat)`}
            className="tux-silhouette-edge"
          />
        ) : pose === "juggle-chaos" || pose === "celebrate-htop" ? (
          <path
            d="M54 96 C34 86, 26 66, 36 58 C44 52, 54 68, 60 88 Z"
            fill={`url(#${uid}-coat)`}
            className="tux-silhouette-edge"
          />
        ) : (
          <path
            d="M54 92 C36 106, 28 134, 38 148 C46 156, 58 144, 62 122 Z"
            fill={`url(#${uid}-coat)`}
            className="tux-silhouette-edge"
          />
        )}

        {/* Right flipper */}
        {pose === "wave-coffee" ? (
          <g className="tux-flipper-wave">
            <path
              d="M144 92 C162 76, 174 52, 164 43 C155 36, 145 55, 138 78 Z"
              fill={`url(#${uid}-coat)`}
              className="tux-silhouette-edge"
            />
          </g>
        ) : pose === "glasses-point" ? (
          <path
            d="M142 96 C162 92, 182 84, 185 75 C187 67, 173 67, 158 76 C149 82, 144 86, 140 90 Z"
            fill={`url(#${uid}-coat)`}
            className="tux-silhouette-edge"
          />
        ) : pose === "stop-sign" ? (
          <path
            d="M146 96 C162 80, 168 58, 158 52 C150 47, 142 64, 138 84 Z"
            fill={`url(#${uid}-coat)`}
            className="tux-silhouette-edge"
          />
        ) : pose === "cover-eyes" ? (
          <path
            d="M146 96 C154 72, 140 48, 118 52 C112 54, 114 68, 126 78 C134 84, 138 94, 142 100 Z"
            fill={`url(#${uid}-coat)`}
            className="tux-silhouette-edge"
          />
        ) : pose === "juggle-chaos" || pose === "celebrate-htop" ? (
          <path
            d="M146 96 C166 86, 174 66, 164 58 C156 52, 146 68, 140 88 Z"
            fill={`url(#${uid}-coat)`}
            className="tux-silhouette-edge"
          />
        ) : (
          <path
            d="M146 92 C164 106, 172 134, 162 148 C154 156, 142 144, 138 122 Z"
            fill={`url(#${uid}-coat)`}
            className="tux-silhouette-edge"
          />
        )}

        {/* Chubby head & torso */}
        <path
          d="M100 22
             C127 22, 141 42, 140 67
             C139 82, 153 102, 153 130
             C153 158, 132 174, 100 174
             C68 174, 47 158, 47 130
             C47 102, 61 82, 60 67
             C59 42, 73 22, 100 22 Z"
          fill={`url(#${uid}-coat)`}
          className="tux-silhouette-edge"
        />

        {/* Glossy head highlight matching tux-bitcoin.webp */}
        <path
          d="M78 30 C92 24, 112 26, 122 36 C113 33, 94 31, 78 36 Z"
          fill="#ffffff"
          opacity="0.16"
        />

        {/* Creamy white belly */}
        <path
          d="M100 79
             C121 79, 139 102, 139 132
             C139 156, 122 170, 100 170
             C78 170, 61 156, 61 132
             C61 102, 79 79, 100 79 Z"
          fill={`url(#${uid}-belly)`}
        />

        {/* Signature Bitcoin emblem on belly */}
        <g transform="translate(100 130)">
          <circle r="24" fill={`url(#${uid}-btc)`} />
          <circle
            r="22.8"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <g transform="rotate(14)">
            <path
              d="M-3.5 -12.5 v3.2 h-4.2 v2.8 h2.1 c0.7 0 1 0.3 1 1 v10.9 c0 0.7 -0.3 1 -1 1 h-2.1 v2.8 h4.2 v3.3 h2.5 v-3.2 h2.1 v3.2 h2.5 v-3.3 c3.8 -0.3 6.3 -2.2 6.3 -5.3 c0 -2.3 -1.2 -4.1 -3.4 -4.8 c1.6 -0.8 2.5 -2.2 2.5 -4.1 c0 -2.7 -2 -4.4 -5.4 -4.8 v-3.2 h-2.5 v3.1 h-2.1 v-3.1 Z
                 M-1.2 -6.4 h2.9 c1.8 0 2.9 0.8 2.9 2.2 c0 1.4 -1.1 2.2 -2.9 2.2 h-2.9 Z
                 M-1.2 0.8 h3.4 c2.2 0 3.5 0.9 3.5 2.5 c0 1.6 -1.3 2.5 -3.5 2.5 h-3.4 Z"
              fill="#ffffff"
            />
          </g>
        </g>

        {/* Eyes */}
        {!isHappyEyes && (
          <g className="tux-eyes">
            {/* Left eye white */}
            <ellipse
              cx="85.5"
              cy="55"
              rx={isWideEyes ? 10.2 : 9.4}
              ry={isWideEyes ? 13.6 : 12.6}
              fill="#ffffff"
              stroke="#141210"
              strokeWidth="1.2"
            />
            {/* Right eye white */}
            <ellipse
              cx="114.5"
              cy="55"
              rx={isWideEyes ? 10.2 : 9.4}
              ry={isWideEyes ? 13.6 : 12.6}
              fill="#ffffff"
              stroke="#141210"
              strokeWidth="1.2"
            />
            {/* Directional pupils */}
            <g
              className="tux-pupils"
              style={{
                transform: `translate(${pupil.x}px, ${pupil.y}px)`,
              }}
            >
              <ellipse
                cx="87"
                cy="56"
                rx={isWideEyes ? 4.4 : 5.2}
                ry={isWideEyes ? 5.8 : 7.0}
                fill="#141210"
              />
              <circle cx="88.8" cy="53" r="1.9" fill="#ffffff" />
              <ellipse
                cx="113"
                cy="56"
                rx={isWideEyes ? 4.4 : 5.2}
                ry={isWideEyes ? 5.8 : 7.0}
                fill="#141210"
              />
              <circle cx="114.8" cy="53" r="1.9" fill="#ffffff" />
            </g>
          </g>
        )}

        {isHappyEyes && (
          <g aria-hidden="true">
            <path
              d="M77 57 C80 49, 91 49, 94 57"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M106 57 C109 49, 120 49, 123 57"
              fill="none"
              stroke="#ffffff"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Skeptical eyebrow */}
        {hasArchBrow && (
          <g aria-hidden="true">
            <path
              d="M75 40 Q85 38 93 41"
              fill="none"
              stroke="#e7dfd3"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M106 38 Q115 31 125 36"
              fill="none"
              stroke="#e7dfd3"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Reading glasses */}
        {hasGlasses && (
          <g aria-hidden="true">
            <circle
              cx="85.5"
              cy="56"
              r="12"
              fill="#ffffff"
              fillOpacity="0.08"
              stroke="#d4a359"
              strokeWidth="2"
            />
            <circle
              cx="114.5"
              cy="56"
              r="12"
              fill="#ffffff"
              fillOpacity="0.08"
              stroke="#d4a359"
              strokeWidth="2"
            />
            <path
              d="M97.5 55 Q100 52 102.5 55"
              fill="none"
              stroke="#d4a359"
              strokeWidth="2"
            />
          </g>
        )}

        {/* Warm golden beak */}
        <g>
          <path
            d="M80 69
               C84 62, 92 59, 100 59
               C108 59, 116 62, 120 69
               C122 73, 117 79, 100 81
               C83 79, 78 73, 80 69 Z"
            fill={`url(#${uid}-beak)`}
            stroke="#c97104"
            strokeWidth="1"
          />
          {/* Nostril dots */}
          <circle cx="95.5" cy="65.5" r="1.1" fill="#9a4e04" opacity="0.65" />
          <circle cx="104.5" cy="65.5" r="1.1" fill="#9a4e04" opacity="0.65" />
          {/* Smile / expression */}
          {pose === "stop-sign" || pose === "cover-eyes" ? (
            <ellipse cx="100" cy="74.5" rx="4.2" ry="3.2" fill="#8b3b03" />
          ) : (
            <path
              d="M84 70.5 Q100 79.5 116 70.5"
              fill="none"
              stroke="#9a4e04"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Cover-eyes flippers over face when pose === cover-eyes */}
        {isCoveredEyes && (
          <g aria-hidden="true">
            <path
              d="M56 96 C54 70, 68 46, 91 49 C96 50, 96 63, 84 72 C73 79, 64 90, 60 100 Z"
              fill={`url(#${uid}-coat)`}
              stroke="#46413c"
              strokeWidth="1.2"
            />
            <path
              d="M144 96 C146 70, 132 46, 109 49 C104 50, 104 63, 116 72 C127 79, 136 90, 140 100 Z"
              fill={`url(#${uid}-coat)`}
              stroke="#46413c"
              strokeWidth="1.2"
            />
            {/* Tiny nervous drop */}
            <path
              d="M148 36 C148 36 153 43 153 46 A5 5 0 1 1 143 46 C143 43 148 36 148 36 Z"
              fill="#38bdf8"
              opacity="0.88"
            />
          </g>
        )}

        {/* Builder hat / Gatekeeper cap */}
        {pose === "builder-usb" && (
          <g aria-hidden="true">
            <path
              d="M68 35 C74 16, 126 16, 132 35 Z"
              fill="#f59e0b"
              stroke="#92400e"
              strokeWidth="1.4"
            />
            <path
              d="M62 35 H138 C139 39, 134 41, 128 40 H72 C66 41, 61 39, 62 35 Z"
              fill="#fbbf24"
              stroke="#92400e"
              strokeWidth="1.4"
            />
            <rect x="94" y="19" width="12" height="14" rx="3" fill="#fef3c7" opacity="0.45" />
          </g>
        )}

        {pose === "gatekeeper" && (
          <g aria-hidden="true">
            <path
              d="M72 30 C76 17, 124 17, 128 30 Z"
              fill="#334155"
              stroke="#0f172a"
              strokeWidth="1.3"
            />
            <path
              d="M70 30 H134 C135 34, 127 36, 118 35 H70 Z"
              fill="#1e293b"
            />
            <circle cx="100" cy="24" r="3.4" fill="#f7931a" />
          </g>
        )}

        {/* Webbed golden feet */}
        <g>
          {/* Left foot */}
          <path
            d="M46 164 C38 158, 36 147, 46 145 C52 144, 57 147, 61 151 C63 144, 71 142, 76 147 C82 153, 84 168, 72 176 C60 183, 46 176, 46 164 Z"
            fill={`url(#${uid}-foot)`}
            stroke="#b86604"
            strokeWidth="1.2"
          />
          {/* Right foot */}
          <path
            d="M154 164 C162 158, 164 147, 154 145 C148 144, 143 147, 139 151 C137 144, 129 142, 124 147 C118 153, 116 168, 128 176 C140 183, 154 176, 154 164 Z"
            fill={`url(#${uid}-foot)`}
            stroke="#b86604"
            strokeWidth="1.2"
          />
        </g>

        {/* Foreground props held by flippers */}
        {(pose === "wave-coffee" || pose === "debian-calm") && (
          <g className="tux-prop" aria-hidden="true">
            <path
              d="M27 124 c-2 -5, 3 -8, 1 -13 M35 123 c-2 -5, 3 -8, 1 -13"
              fill="none"
              stroke="#a8a29e"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <rect
              x="20"
              y="128"
              width="22"
              height="20"
              rx="5"
              fill={`url(#${uid}-mug)`}
              stroke="#5c2807"
              strokeWidth="1.3"
            />
            <path
              d="M20 133 c-6 0, -6 10, 0 10"
              fill="none"
              stroke="#944714"
              strokeWidth="2.4"
            />
            <ellipse cx="31" cy="129.5" rx="9" ry="2.2" fill="#431407" />
          </g>
        )}

        {(pose === "magnifier" || pose === "skeptic-ai") && (
          <g className="tux-prop" aria-hidden="true">
            <line
              x1="154"
              y1="117"
              x2="176"
              y2="140"
              stroke="#78350f"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <circle
              cx="143"
              cy="106"
              r="16"
              fill="#e0f2fe"
              fillOpacity="0.62"
              stroke="#b45309"
              strokeWidth="3.2"
            />
            <path
              d="M134 99 A10 10 0 0 1 146 95"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}

        {pose === "skeptic-ai" && (
          <g className="tux-prop" aria-hidden="true">
            <rect
              x="16"
              y="88"
              width="34"
              height="26"
              rx="6"
              fill="#fef3c7"
              stroke="#d97706"
              strokeWidth="1.4"
            />
            <text
              x="33"
              y="102"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill="#92400e"
            >
              AI?
            </text>
            <path
              d="M23 108 H43"
              stroke="#d97706"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        )}

        {pose === "wrench-switch" && (
          <g className="tux-prop" aria-hidden="true">
            <g transform="translate(160 112) rotate(-25)">
              <rect
                x="-3.5"
                y="-16"
                width="7"
                height="34"
                rx="3"
                fill="#cbd5e1"
                stroke="#475569"
                strokeWidth="1.4"
              />
              <path
                d="M-8 -22 A8 8 0 1 1 8 -22 L4 -14 L-4 -14 Z"
                fill="#cbd5e1"
                stroke="#475569"
                strokeWidth="1.4"
              />
            </g>
            <rect
              x="18"
              y="104"
              width="30"
              height="16"
              rx="8"
              fill="#16a34a"
              stroke="#14532d"
              strokeWidth="1.4"
            />
            <circle cx="40" cy="112" r="5.5" fill="#ffffff" />
          </g>
        )}

        {pose === "stop-sign" && (
          <g className="tux-prop" transform="translate(160 68) scale(0.86)" aria-hidden="true">
            <line
              x1="0"
              y1="22"
              x2="-10"
              y2="44"
              stroke="#78350f"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <polygon
              points="-13,-24 13,-24 26,-11 26,11 13,24 -13,24 -26,11 -26,-11"
              fill="#dc2626"
              stroke="#ffffff"
              strokeWidth="2.4"
            />
            <text
              x="0"
              y="4.5"
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="800"
              letterSpacing="0.06em"
              fill="#ffffff"
            >
              STOP
            </text>
          </g>
        )}

        {pose === "builder-usb" && (
          <g className="tux-prop" aria-hidden="true">
            <g transform="translate(164 114) rotate(14)">
              <rect
                x="-6"
                y="-12"
                width="12"
                height="10"
                rx="1.5"
                fill="#e2e8f0"
                stroke="#475569"
                strokeWidth="1.2"
              />
              <rect
                x="-9"
                y="-2"
                width="18"
                height="26"
                rx="4"
                fill="#d97706"
                stroke="#78350f"
                strokeWidth="1.4"
              />
              <circle cx="0" cy="11" r="3.5" fill="#fef3c7" />
            </g>
          </g>
        )}

        {pose === "gatekeeper" && (
          <g className="tux-prop" aria-hidden="true">
            <rect
              x="148"
              y="98"
              width="30"
              height="38"
              rx="5"
              fill="#f8fafc"
              stroke="#475569"
              strokeWidth="1.6"
            />
            <rect x="157" y="94" width="12" height="6" rx="2" fill="#94a3b8" />
            <path
              d="M155 113 l4 4 l8 -9"
              fill="none"
              stroke="#16a34a"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M155 124 H171 M155 130 H167"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}

        {pose === "sweep-offline" && (
          <g className="tux-prop" aria-hidden="true">
            {/* Small broom */}
            <g transform="translate(30 120) rotate(18)">
              <line
                x1="0"
                y1="-32"
                x2="0"
                y2="8"
                stroke="#92400e"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M-9 8 H9 L12 24 H-12 Z"
                fill="#eab308"
                stroke="#854d0e"
                strokeWidth="1.4"
              />
            </g>
            {/* Crossed Wi-Fi badge */}
            <g transform="translate(166 106)">
              <circle
                r="14"
                fill="#fef2f2"
                stroke="#dc2626"
                strokeWidth="1.6"
              />
              <path
                d="M-7 -2 A10 10 0 0 1 7 -2 M-4 2 A6 6 0 0 1 4 2"
                fill="none"
                stroke="#475569"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="0" cy="6" r="1.5" fill="#475569" />
              <line
                x1="-9"
                y1="9"
                x2="9"
                y2="-9"
                stroke="#dc2626"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          </g>
        )}
      </g>

      {/* Happy sparkle when clicked */}
      {patActive && (
        <text
          key={patCount}
          x="154"
          y="36"
          className="tux-pat-spark"
          fontSize="16"
          fontWeight="800"
          fill="#f7931a"
        >
          ₿
        </text>
      )}
    </svg>
  )

  if (!interactive) {
    return (
      <div className={`tux-figure ${className}`.trim()} data-pose={pose}>
        {svgBody}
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
        {svgBody}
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
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "")
  return (
    <svg
      className={`tux-peek-svg ${className}`.trim()}
      viewBox="0 0 112 56"
      width="84"
      height="42"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${uid}-peek-coat`} cx="40%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#46413c" />
          <stop offset="48%" stopColor="#23201d" />
          <stop offset="100%" stopColor="#141210" />
        </radialGradient>
        <linearGradient id={`${uid}-peek-beak`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffd147" />
          <stop offset="100%" stopColor="#e58407" />
        </linearGradient>
      </defs>
      {/* Head peeking up */}
      <path
        d="M24 56 C24 22, 39 8, 56 8 C73 8, 88 22, 88 56 Z"
        fill={`url(#${uid}-peek-coat)`}
        className="tux-silhouette-edge"
      />
      <path
        d="M38 16 C48 11, 64 11, 74 17 C65 15, 48 15, 38 19 Z"
        fill="#ffffff"
        opacity="0.16"
      />
      {/* Eyes */}
      <g className="tux-eyes">
        <ellipse cx="45" cy="34" rx="7.2" ry="9.5" fill="#ffffff" />
        <ellipse cx="67" cy="34" rx="7.2" ry="9.5" fill="#ffffff" />
        <ellipse cx="46.2" cy="35.2" rx="4" ry="5.4" fill="#141210" />
        <circle cx="47.5" cy="33" r="1.4" fill="#ffffff" />
        <ellipse cx="65.8" cy="35.2" rx="4" ry="5.4" fill="#141210" />
        <circle cx="67.1" cy="33" r="1.4" fill="#ffffff" />
      </g>
      {/* Beak */}
      <path
        d="M41 44 C45 39, 51 37, 56 37 C61 37, 67 39, 71 44 C72 47, 68 51, 56 52 C44 51, 40 47, 41 44 Z"
        fill={`url(#${uid}-peek-beak)`}
        stroke="#c97104"
        strokeWidth="0.9"
      />
      <path
        d="M45 45.5 Q56 51.5 67 45.5"
        fill="none"
        stroke="#9a4e04"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Tiny flipper tips gripping the bottom edge */}
      <ellipse
        cx="22"
        cy="51"
        rx="8"
        ry="5"
        fill={`url(#${uid}-peek-coat)`}
        className="tux-silhouette-edge"
      />
      <ellipse
        cx="90"
        cy="51"
        rx="8"
        ry="5"
        fill={`url(#${uid}-peek-coat)`}
        className="tux-silhouette-edge"
      />
    </svg>
  )
}
