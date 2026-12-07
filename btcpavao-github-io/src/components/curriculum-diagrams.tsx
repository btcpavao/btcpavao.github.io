import { useState, type ReactNode } from "react"
import { ArrowRight, Layers, ShieldCheck, Wifi, WifiOff } from "lucide-react"
import type { LessonDiagramId } from "@/bitcoin-core-curriculum-player-en-data"

type XrayStage = {
  id: "entropy" | "node" | "psbt" | "vault"
  shortLabel: string
  tag: string
  sub1: string
  sub2: string
  title: string
  livesHere: string
  neverTouches: string
  targetSlug: string
  targetLabel: string
}

const XRAY_STAGES: ReadonlyArray<XrayStage> = [
  {
    id: "entropy",
    shortLabel: "1. Root Keys",
    tag: "CSPRNG",
    sub1: "Encrypted wallet.dat",
    sub2: "Fresh descriptors",
    title: "1. OS CSPRNG Entropy & Encrypted Private Keys",
    livesHere:
      "Bitcoin Core generates fresh cryptographic descriptor keys inside an encrypted wallet.dat using verified Linux OS randomness—no human 24-word guesses.",
    neverTouches:
      "Public web tools, AI chats, pre-filled hardware vendor seeds, or plaintext 24-word metal plates.",
    targetSlug: "where-the-private-key-comes-from",
    targetLabel: "Read key-generation architecture",
  },
  {
    id: "node",
    shortLabel: "2. Online Node",
    tag: "ONLINE · NODE",
    sub1: "Checks chain + labels",
    sub2: "0 private keys",
    title: "2. Online Node — Consensus Verification & Proposal Coordination",
    livesHere:
      "Dedicated Debian machine verifying every block since genesis, watching public descriptors, tracking UTXO origin labels (backed up with GPG), and crafting unsigned PSBTs.",
    neverTouches:
      "Private spending keys (xprv), Core wallet passphrases, or GPG backup passphrases.",
    targetSlug: "your-node-matters-first-to-you",
    targetLabel: "See why your own node matters",
  },
  {
    id: "psbt",
    shortLabel: "3. PSBT Bridge",
    tag: "TRANSFER USB",
    sub1: "Unsigned <-> Signed",
    sub2: "Outputs checked",
    title: "3. One-File Transfer Boundary — Unsigned & Signed PSBTs",
    livesHere:
      "Only public descriptors move once from Vault to Node, and a dedicated transfer medium carries individual .psbt files out to Vault and back to Node.",
    neverTouches:
      "Backup drives, password sheets, or unfiltered network shares—Vault verifies outputs, own change, and fee before signing.",
    targetSlug: "first-offline-signed-transaction",
    targetLabel: "Walk through offline PSBT signing",
  },
  {
    id: "vault",
    shortLabel: "4. Offline Vault",
    tag: "OFFLINE · VAULT",
    sub1: "Air-gapped Live RAM",
    sub2: "+ Split .gpg & PWD",
    title: "4. Offline Live-RAM Vault & Separated GPG Backups",
    livesHere:
      "Air-gapped Debian computer (no Wi-Fi/Ethernet), signing wallet loaded strictly offline, plus redundant AES-256 .gpg backup copies stored separately from KeePassXC passphrases.",
    neverTouches:
      "Live internet connections, unencrypted cloud drives, or a single binder holding both the encrypted file and its passphrases.",
    targetSlug: "optional-gpg-layers",
    targetLabel: "Explore GPG backup separation",
  },
]

export function CurriculumSystemXray({
  compact = false,
  onOpenSlug,
}: {
  compact?: boolean
  onOpenSlug?: (slug: string) => void
}) {
  const [activeId, setActiveId] = useState<XrayStage["id"]>("node")
  const active =
    XRAY_STAGES.find((stage) => stage.id === activeId) ?? XRAY_STAGES[0]

  const desktopNodes = [
    { stage: XRAY_STAGES[0], x: 16, w: 194 },
    { stage: XRAY_STAGES[1], x: 242, w: 192 },
    { stage: XRAY_STAGES[2], x: 466, w: 178 },
    { stage: XRAY_STAGES[3], x: 676, w: 188 },
  ]

  const mobileNodes = [
    { stage: XRAY_STAGES[0], x: 12, y: 12 },
    { stage: XRAY_STAGES[1], x: 196, y: 12 },
    { stage: XRAY_STAGES[2], x: 12, y: 148 },
    { stage: XRAY_STAGES[3], x: 196, y: 148 },
  ]

  return (
    <section
      className={`course-xray ${compact ? "course-xray--compact" : ""}`.trim()}
      aria-label="Interactive Node and Vault system map"
    >
      <div className="course-xray__header">
        <p className="course-xray__eyebrow">
          <Layers aria-hidden="true" size={14} />
          <span>System X-Ray · End-to-End Architecture</span>
        </p>
        <h3>How the finished custody system separates trust</h3>
        <p>
          Click any zone below to inspect what lives inside it, what never
          crosses its boundary, and where you master it in the course.
        </p>
      </div>

      <div className="course-xray__svg-wrap">
        <svg
          className="course-xray__svg course-svg-desktop"
          viewBox="0 0 880 205"
          role="img"
          aria-label="Four-stage diagram: Root Entropy, Online Node, PSBT Bridge, and Offline Vault plus Backups"
        >
          <defs>
            <marker
              id="xray-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,1 L7,4 L0,7 Z" fill="currentColor" />
            </marker>
          </defs>

          <line
            x1="210"
            y1="102"
            x2="238"
            y2="102"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 4"
            markerEnd="url(#xray-arrow)"
            className="xray-connector"
          />
          <line
            x1="434"
            y1="102"
            x2="462"
            y2="102"
            stroke="currentColor"
            strokeWidth="2"
            markerEnd="url(#xray-arrow)"
            className="xray-connector"
          />
          <line
            x1="644"
            y1="102"
            x2="672"
            y2="102"
            stroke="currentColor"
            strokeWidth="2"
            markerEnd="url(#xray-arrow)"
            className="xray-connector"
          />

          {desktopNodes.map(({ stage, x, w }) => {
            const isSelected = stage.id === activeId
            return (
              <g
                key={stage.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                className={`xray-node ${isSelected ? "is-active" : ""}`}
                onClick={() => setActiveId(stage.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setActiveId(stage.id)
                  }
                }}
              >
                <rect x={x} y="20" width={w} height="164" rx="14" />
                <text x={x + 14} y="48" className="xray-node__tag">
                  {stage.tag}
                </text>
                <text x={x + 14} y="76" className="xray-node__title">
                  {stage.shortLabel}
                </text>
                <text x={x + 14} y="108" className="xray-node__meta">
                  {stage.sub1}
                </text>
                <text x={x + 14} y="132" className="xray-node__meta">
                  {stage.sub2}
                </text>
                <text x={x + 14} y="164" className="xray-node__cta">
                  {isSelected ? "● Inspecting" : "Click to inspect"}
                </text>
              </g>
            )
          })}
        </svg>

        <svg
          className="course-xray__svg course-svg-mobile"
          viewBox="0 0 380 280"
          role="img"
          aria-label="Mobile 2x2 System X-Ray: Root Keys, Online Node, PSBT Bridge, Offline Vault"
        >
          <line
            x1="184"
            y1="72"
            x2="196"
            y2="72"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="3 3"
            className="xray-connector"
          />
          <line
            x1="282"
            y1="132"
            x2="282"
            y2="148"
            stroke="currentColor"
            strokeWidth="2"
            className="xray-connector"
          />
          <line
            x1="184"
            y1="208"
            x2="196"
            y2="208"
            stroke="currentColor"
            strokeWidth="2"
            className="xray-connector"
          />
          {mobileNodes.map(({ stage, x, y }) => {
            const isSelected = stage.id === activeId
            return (
              <g
                key={stage.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                className={`xray-node ${isSelected ? "is-active" : ""}`}
                onClick={() => setActiveId(stage.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setActiveId(stage.id)
                  }
                }}
              >
                <rect x={x} y={y} width="172" height="120" rx="12" />
                <text x={x + 12} y={y + 24} className="xray-node__tag">
                  {stage.tag}
                </text>
                <text x={x + 12} y={y + 48} className="xray-node__title">
                  {stage.shortLabel}
                </text>
                <text x={x + 12} y={y + 72} className="xray-node__meta">
                  {stage.sub1}
                </text>
                <text x={x + 12} y={y + 92} className="xray-node__meta">
                  {stage.sub2}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <div className="course-xray__tabs" role="tablist" aria-label="System zones">
        {XRAY_STAGES.map((stage) => (
          <button
            key={stage.id}
            type="button"
            role="tab"
            aria-selected={stage.id === activeId}
            className={stage.id === activeId ? "is-active" : undefined}
            onClick={() => setActiveId(stage.id)}
          >
            {stage.shortLabel}
          </button>
        ))}
      </div>

      <div className="course-xray__detail">
        <h4>{active.title}</h4>
        <dl>
          <div>
            <dt>
              <ShieldCheck aria-hidden="true" size={14} /> What operates here
            </dt>
            <dd>{active.livesHere}</dd>
          </div>
          <div>
            <dt>
              <WifiOff aria-hidden="true" size={14} /> Strictly excluded from this
              zone
            </dt>
            <dd>{active.neverTouches}</dd>
          </div>
        </dl>
        {onOpenSlug && (
          <button
            type="button"
            className="course-xray__jump"
            onClick={() => onOpenSlug(active.targetSlug)}
          >
            <span>{active.targetLabel}</span>
            <ArrowRight aria-hidden="true" size={15} />
          </button>
        )}
      </div>
    </section>
  )
}

type SvgCardContent = {
  tone: "ok" | "warn" | "neutral"
  kicker: string
  title: string
  bullets: readonly [string, string, string]
  note: string
}

function SvgComparisonCard({
  x,
  y,
  w,
  h,
  card,
}: {
  x: number
  y: number
  w: number
  h: number
  card: SvgCardContent
}) {
  const toneClass =
    card.tone === "ok"
      ? "svg-card svg-card--ok"
      : card.tone === "warn"
        ? "svg-card svg-card--warn"
        : "svg-card"
  return (
    <g className={toneClass}>
      <rect x={x} y={y} width={w} height={h} rx="12" />
      <text x={x + 18} y={y + 28} className="svg-kicker">
        {card.kicker}
      </text>
      <text x={x + 18} y={y + 56} className="svg-title">
        {card.title}
      </text>
      <text x={x + 18} y={y + 90} className="svg-body">
        • {card.bullets[0]}
      </text>
      <text x={x + 18} y={y + 114} className="svg-body">
        • {card.bullets[1]}
      </text>
      <text x={x + 18} y={y + 138} className="svg-body">
        • {card.bullets[2]}
      </text>
      <text x={x + 18} y={y + 168} className="svg-note">
        {card.note}
      </text>
    </g>
  )
}

function TwoCardDiagram({
  caption,
  ariaLabel,
  left,
  right,
  icon,
}: {
  caption: string
  ariaLabel: string
  left: SvgCardContent
  right: SvgCardContent
  icon?: ReactNode
}) {
  return (
    <figure className="course-svg-diagram">
      <figcaption>
        {icon}
        <span>{caption}</span>
      </figcaption>

      <svg
        className="course-svg-desktop"
        viewBox="0 0 820 216"
        role="img"
        aria-label={ariaLabel}
      >
        <SvgComparisonCard x={14} y={14} w={380} h={188} card={left} />
        <SvgComparisonCard x={426} y={14} w={380} h={188} card={right} />
      </svg>

      <svg
        className="course-svg-mobile"
        viewBox="0 0 380 412"
        role="img"
        aria-label={ariaLabel}
      >
        <SvgComparisonCard x={10} y={10} w={360} h={188} card={left} />
        <SvgComparisonCard x={10} y={214} w={360} h={188} card={right} />
      </svg>
    </figure>
  )
}

export function CurriculumArchitectureDiagram({
  kind,
}: {
  kind: Exclude<LessonDiagramId, "system-xray">
}) {
  if (kind === "spv-vs-own-node") {
    return (
      <TwoCardDiagram
        caption="Third-Party Server Wallet vs. Your Own Validating Bitcoin Core Node"
        ariaLabel="Comparison between external server wallet and your own Bitcoin Core node"
        left={{
          tone: "warn",
          kicker: "LIGHT / SERVER WALLET (SPV OR ELECTRUM)",
          title: "Outsourced view + address privacy leak",
          bullets: [
            "Sends addresses & hashes to remote servers",
            "Server links your balance with home IP",
            "Trusts remote server not to omit or spoof",
          ],
          note: "Fast setup — consensus control surrendered",
        }}
        right={{
          tone: "ok",
          kicker: "OWN BITCOIN CORE NODE (LOCAL VERIFICATION)",
          title: "Private local scan against verified blocks",
          bullets: [
            "Independently checks supply & signatures",
            "Watch-only wallet scans blocks locally",
            "Tor relay hides IP when broadcasting tx",
          ],
          note: "Same node verifies rules & shields lookups",
        }}
      />
    )
  }

  if (kind === "supply-chain-targeting") {
    return (
      <TwoCardDiagram
        caption="Economic Targetedness: 100 Generic Laptops vs. 100 Hardware Wallets"
        ariaLabel="Attacker ROI comparison between generic laptops and specialized hardware wallets"
        left={{
          tone: "ok",
          kicker: "100 ORDINARY LAPTOPS (GENERIC HARDWARE)",
          title: "~1 holds Bitcoin · Low attacker ROI",
          bullets: [
            "99 are used for work, study & everyday mail",
            "No Bitcoin-buyer database tied to home address",
            "Limited attacker R&D hits mostly non-targets",
          ],
          note: "Common hardware + clean Debian Core install",
        }}
        right={{
          tone: "warn",
          kicker: "100 HARDWARE WALLETS (NICHE SUPPLY CHAIN)",
          title: "100 hold Bitcoin · 100x targeted ROI",
          bullets: [
            "Every unit protects real Bitcoin keys",
            "Home shipping leaks name, address & packaging",
            "Focused attacker R&D pays off on 100% of units",
          ],
          note: "Niche exclusivity concentrates risk",
        }}
      />
    )
  }

  if (kind === "two-tier-spending-vault") {
    return (
      <TwoCardDiagram
        caption="Two-Tier Separation: Bounded Everyday Pocket vs. Air-Gapped Cold Vault"
        ariaLabel="Two-tier custody diagram separating bounded spending balance from offline cold Vault"
        left={{
          tone: "neutral",
          kicker: "TIER 1 · DAILY / TRAVEL SPENDING POCKET",
          title: "Online Core Wallet (Bounded loss cap)",
          bullets: [
            "Holds only weeks of tolerable spending cash",
            "Encrypted locally — zero cold keys present",
            "Device theft risks pocket funds, not savings",
          ],
          note: "Everyday convenience with capped exposure",
        }}
        right={{
          tone: "ok",
          kicker: "TIER 2 · LONG-TERM SAVINGS VAULT",
          title: "Offline Debian / Vault + Watch-Only Node",
          bullets: [
            "Secures 95%+ of savings via offline PSBT",
            "Neutral .gpg copies + separated passphrases",
            "Travel or spending never exposes cold keys",
          ],
          note: "Keep savings keys isolated offline permanently",
        }}
      />
    )
  }

  if (kind === "one-node-many-signers") {
    const signers = [
      { y: 18, title: "Vault / Signer A (Savings)", sub: "0 GB chain · Signs offline" },
      { y: 80, title: "Cosigner Key B (Part III)", sub: "0 GB chain · Separate city" },
      { y: 142, title: "Recovery Signer C (Fallback)", sub: "0 GB chain · Rebuilt from .gpg" },
    ]
    return (
      <figure className="course-svg-diagram">
        <figcaption>
          <Wifi aria-hidden="true" size={14} />
          <span>
            One Synchronized Node Serves Multiple Offline Signers Without Sharing
            Keys
          </span>
        </figcaption>

        <svg
          className="course-svg-desktop"
          viewBox="0 0 820 215"
          role="img"
          aria-label="One online node communicating via PSBTs with three zero-blockchain offline signers"
        >
          <g className="svg-card svg-card--ok">
            <rect x="20" y="38" width="270" height="140" rx="12" />
            <text x="38" y="68" className="svg-kicker">
              ONLINE NODE (1 MACHINE)
            </text>
            <text x="38" y="96" className="svg-title">
              Validated Chain + UTXOs
            </text>
            <text x="38" y="126" className="svg-body">
              • Stores full or pruned chain once
            </text>
            <text x="38" y="150" className="svg-body">
              • Builds unsigned PSBTs for signers
            </text>
          </g>

          <line x1="292" y1="108" x2="476" y2="46" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="xray-connector" />
          <line x1="292" y1="108" x2="476" y2="108" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="xray-connector" />
          <line x1="292" y1="108" x2="476" y2="170" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="xray-connector" />
          <text x="322" y="96" className="svg-note">
            PSBT + UTXO metadata
          </text>

          {signers.map((box) => (
            <g key={box.title} className="svg-card">
              <rect x="480" y={box.y} width="320" height="54" rx="10" />
              <text x="498" y={box.y + 23} className="svg-title-sm">
                {box.title}
              </text>
              <text x="498" y={box.y + 42} className="svg-note">
                {box.sub}
              </text>
            </g>
          ))}
        </svg>

        <svg
          className="course-svg-mobile"
          viewBox="0 0 380 356"
          role="img"
          aria-label="Mobile diagram showing one online node feeding three offline signers via PSBT"
        >
          <g className="svg-card svg-card--ok">
            <rect x="12" y="12" width="356" height="106" rx="12" />
            <text x="28" y="38" className="svg-kicker">
              ONLINE NODE (1 MACHINE)
            </text>
            <text x="28" y="64" className="svg-title">
              Validated Chain + UTXO Context
            </text>
            <text x="28" y="92" className="svg-body">
              • Builds unsigned PSBTs · No spending keys
            </text>
          </g>
          <line x1="190" y1="118" x2="190" y2="148" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="xray-connector" />
          <text x="200" y="138" className="svg-note">
            PSBT files only
          </text>
          {signers.map((box, idx) => {
            const y = 152 + idx * 66
            return (
              <g key={box.title} className="svg-card">
                <rect x="12" y={y} width="356" height="56" rx="10" />
                <text x="28" y={y + 24} className="svg-title-sm">
                  {box.title}
                </text>
                <text x="28" y={y + 43} className="svg-note">
                  {box.sub}
                </text>
              </g>
            )
          })}
        </svg>
      </figure>
    )
  }

  return (
    <figure className="course-svg-diagram">
      <figcaption>
        Taproot &amp; Miniscript Policy Structure: Key Path vs. Delayed Script
        Leaves
      </figcaption>

      <svg
        className="course-svg-desktop"
        viewBox="0 0 820 220"
        role="img"
        aria-label="Taproot spending tree showing key path versus script leaves"
      >
        <g className="svg-card">
          <rect x="260" y="14" width="300" height="58" rx="10" />
          <text x="280" y="38" className="svg-kicker">
            TAPROOT OUTPUT (tr / Bech32m)
          </text>
          <text x="280" y="58" className="svg-title-sm">
            Internal Key + Hidden Script Tree
          </text>
        </g>

        <line x1="340" y1="72" x2="205" y2="112" stroke="currentColor" strokeWidth="2" className="xray-connector" />
        <line x1="480" y1="72" x2="615" y2="112" stroke="currentColor" strokeWidth="2" className="xray-connector" />

        <g className="svg-card svg-card--ok">
          <rect x="18" y="114" width="374" height="90" rx="12" />
          <text x="36" y="140" className="svg-kicker">
            KEY PATH (tr($KEY) OR MUSIG)
          </text>
          <text x="36" y="164" className="svg-title-sm">
            Looks like a single Schnorr spend on-chain
          </text>
          <text x="36" y="188" className="svg-note">
            No script leaves exposed during cooperative spend
          </text>
        </g>

        <g className="svg-card svg-card--warn">
          <rect x="428" y="114" width="374" height="90" rx="12" />
          <text x="446" y="140" className="svg-kicker">
            SCRIPT LEAVES (e.g. quorum OR older(N))
          </text>
          <text x="446" y="164" className="svg-title-sm">
            Fallback quorum or delayed recovery branch
          </text>
          <text x="446" y="188" className="svg-note">
            Preserve full descriptor; delay empowers fallback key
          </text>
        </g>
      </svg>

      <svg
        className="course-svg-mobile"
        viewBox="0 0 380 318"
        role="img"
        aria-label="Mobile Taproot diagram showing key path and script leaves"
      >
        <g className="svg-card">
          <rect x="12" y="12" width="356" height="62" rx="10" />
          <text x="28" y="36" className="svg-kicker">
            TAPROOT OUTPUT (tr / Bech32m)
          </text>
          <text x="28" y="58" className="svg-title-sm">
            Internal Key + Hidden Script Merkle Root
          </text>
        </g>
        <g className="svg-card svg-card--ok">
          <rect x="12" y="92" width="356" height="98" rx="12" />
          <text x="28" y="118" className="svg-kicker">
            KEY PATH (tr($KEY) OR MUSIG)
          </text>
          <text x="28" y="144" className="svg-title-sm">
            Single Schnorr spend on-chain
          </text>
          <text x="28" y="172" className="svg-note">
            No script branches revealed unless needed
          </text>
        </g>
        <g className="svg-card svg-card--warn">
          <rect x="12" y="206" width="356" height="98" rx="12" />
          <text x="28" y="232" className="svg-kicker">
            SCRIPT LEAVES (quorum OR older(N))
          </text>
          <text x="28" y="258" className="svg-title-sm">
            Delayed recovery branch (older(6) lab)
          </text>
          <text x="28" y="286" className="svg-note">
            Back up full descriptor; track timelock maturity
          </text>
        </g>
      </svg>
    </figure>
  )
}
