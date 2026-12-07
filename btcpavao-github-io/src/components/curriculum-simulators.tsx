import { useMemo, useState } from "react"
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  HardDrive,
  KeyRound,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Usb,
  XCircle,
} from "lucide-react"
import {
  BIP39_PATTERNS,
  computePatternChecksumWord,
  DESCRIPTOR_XRAY_PRESETS,
  evaluateDependencyFootprint,
  evaluatePsbtDecision,
  evaluateTamperVerdict,
  FOOTPRINT_PRESETS,
  PSBT_SIMULATOR_SCENARIOS,
  simulateWalletTimeline,
  TAMPER_LAB_CASES,
  TIMELINE_PRESETS,
  type DependencyFootprintInput,
  type DescriptorXrayPreset,
  type PsbtScenarioId,
  type TamperLabCaseId,
  type WalletTimelineAction,
} from "@/curriculum-simulators"

/* ---------------- 1. wallet.dat Backup & Passphrase Timeline ---------------- */

const TIMELINE_ACTION_LABELS: ReadonlyArray<{
  action: WalletTimelineAction
  label: string
}> = [
  { action: "create", label: "1. Create Core wallet" },
  { action: "backup-usb-a", label: "Save backup -> USB A" },
  { action: "backup-usb-b", label: "Save backup -> USB B" },
  { action: "encrypt-p1", label: "Encrypt wallet (Passphrase P1)" },
  { action: "receive-btc", label: "Receive 1.5 BTC deposit" },
  { action: "add-label", label: "Add origin label" },
  { action: "change-p2", label: "Change password (P1 -> P2)" },
]

export function WalletTimelineSimulator() {
  const [actions, setActions] = useState<WalletTimelineAction[]>(
    () => [...TIMELINE_PRESETS[0].actions]
  )
  const [activePresetSummary, setActivePresetSummary] = useState<string>(
    TIMELINE_PRESETS[0].summary
  )
  const result = useMemo(() => simulateWalletTimeline(actions), [actions])

  function applyPreset(presetId: string) {
    const preset = TIMELINE_PRESETS.find((p) => p.id === presetId)
    if (!preset) return
    setActions([...preset.actions])
    setActivePresetSummary(preset.summary)
  }

  function pushAction(action: WalletTimelineAction) {
    setActivePresetSummary(
      "Custom sequence: inspect how USB A and USB B behave after encryption and password changes."
    )
    setActions((prev) => [...prev, action])
  }

  return (
    <section
      className="course-sim"
      aria-label="Interactive wallet.dat backup and passphrase timeline simulator"
    >
      <div className="course-sim__header">
        <p className="course-sim__eyebrow">
          <HardDrive aria-hidden="true" size={14} />
          <span>Browser Lab · wallet.dat Lifecycle Simulator</span>
        </p>
        <h3>Test pre-encryption and stale-passphrase traps risk-free</h3>
        <p>
          Encrypting an unencrypted Bitcoin Core descriptor wallet rotates its
          active key-generation seed. Changing a passphrase later leaves older
          backups using the earlier password. Replay a common trap or build your
          own sequence below.
        </p>
      </div>

      <div className="course-sim__presets">
        {TIMELINE_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="course-sim__preset-btn"
            onClick={() => applyPreset(preset.id)}
          >
            {preset.label}
          </button>
        ))}
        <button
          type="button"
          className="course-sim__reset-btn"
          onClick={() => {
            setActions([])
            setActivePresetSummary("Cleared timeline. Click step buttons below to simulate from scratch.")
          }}
        >
          <RotateCcw aria-hidden="true" size={14} /> Clear
        </button>
      </div>

      <p className="course-sim__note">{activePresetSummary}</p>

      <div className="course-sim__action-bar">
        {TIMELINE_ACTION_LABELS.map((item) => (
          <button
            key={item.action}
            type="button"
            onClick={() => pushAction(item.action)}
          >
            + {item.label}
          </button>
        ))}
      </div>

      <div className="course-sim__grid-3">
        <article className="course-sim__card">
          <h4>Live Wallet State</h4>
          <dl className="course-sim__dl">
            <div>
              <dt>Status</dt>
              <dd>{result.walletCreated ? "Active" : "Not created yet"}</dd>
            </div>
            <div>
              <dt>Seed generation</dt>
              <dd className="tabular-nums">
                {result.liveSeedGen ? `Generation #${result.liveSeedGen}` : "—"}
              </dd>
            </div>
            <div>
              <dt>Live passphrase</dt>
              <dd>{result.livePassphrase}</dd>
            </div>
            <div>
              <dt>Real balance</dt>
              <dd className="tabular-nums">{result.liveBtc.toFixed(1)} BTC</dd>
            </div>
          </dl>
        </article>

        {[
          { label: "USB A (Primary backup)", report: result.usbA },
          { label: "USB B (Off-site backup)", report: result.usbB },
        ].map(({ label, report }) => {
          const isDanger =
            report.exists &&
            (report.missingPostEncryptionKeys || report.stalePassphraseWarning)
          const isGood =
            report.exists &&
            !isDanger &&
            report.recoveredBtc > 0
          return (
            <article
              key={label}
              className={`course-sim__card ${
                isDanger ? "is-danger" : isGood ? "is-good" : ""
              }`.trim()}
            >
              <h4>{label}</h4>
              <dl className="course-sim__dl">
                <div>
                  <dt>Password needed to unlock this USB</dt>
                  <dd>{report.requiredPassphrase ?? "—"}</dd>
                </div>
                <div>
                  <dt>Recovered balance if original PC is lost</dt>
                  <dd className="tabular-nums">
                    {report.exists ? `${report.recoveredBtc.toFixed(1)} BTC` : "—"}
                  </dd>
                </div>
                <div>
                  <dt>Verdict</dt>
                  <dd>{report.statusLabel}</dd>
                </div>
                {report.missingLabelsCount > 0 && (
                  <div>
                    <dt>Metadata gap</dt>
                    <dd>
                      Missing {report.missingLabelsCount} newer label(s) added
                      after this snapshot.
                    </dd>
                  </div>
                )}
              </dl>
            </article>
          )
        })}
      </div>

      {result.stepNotes.length > 0 && (
        <details className="course-sim__trace">
          <summary>Event sequence log ({result.stepNotes.length} actions)</summary>
          <ol>
            {result.stepNotes.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </details>
      )}
    </section>
  )
}

/* ---------------- 2. Split-Screen Node <-> USB <-> Vault PSBT Simulator ---------------- */

export function PsbtSplitScreenSimulator() {
  const [scenarioId, setScenarioId] = useState<PsbtScenarioId>("honest")
  const [decision, setDecision] = useState<"sign" | "reject" | null>(null)
  const scenario =
    PSBT_SIMULATOR_SCENARIOS.find((s) => s.id === scenarioId) ??
    PSBT_SIMULATOR_SCENARIOS[0]
  const feedback = decision ? evaluatePsbtDecision(scenarioId, decision) : null

  return (
    <section
      className="course-sim"
      aria-label="Split-screen Node, USB, and Offline Vault PSBT attack simulator"
    >
      <div className="course-sim__header">
        <p className="course-sim__eyebrow">
          <Usb aria-hidden="true" size={14} />
          <span>Browser Lab · Split-Screen Node ↔ USB ↔ Vault PSBT Check</span>
        </p>
        <h3>Catch a compromised online computer before signing</h3>
        <p>
          Alice wants to pay Bob <strong>0.05000000 BTC</strong> from her{" "}
          <strong>0.50000000 BTC</strong> UTXO and receive{" "}
          <strong>0.44998500 BTC</strong> back as change. Switch scenarios and
          inspect what the offline Vault displays before you approve or reject.
        </p>
      </div>

      <div className="course-sim__presets" role="tablist" aria-label="PSBT attack scenarios">
        {PSBT_SIMULATOR_SCENARIOS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === scenarioId}
            className={`course-sim__preset-btn ${
              item.id === scenarioId ? "is-active" : ""
            }`.trim()}
            onClick={() => {
              setScenarioId(item.id)
              setDecision(null)
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="course-psbt-sim">
        <article className="course-sim__card">
          <h4>1. Online Node (Watch-Only)</h4>
          <p className="course-sim__meta-line">
            Claims it is building payment for <strong>Bob</strong>:
          </p>
          <p className="course-sim__mono">{scenario.onlineClaim.intendedRecipientAddress}</p>
          <dl className="course-sim__dl">
            <div>
              <dt>Claimed send amount</dt>
              <dd className="tabular-nums">
                {scenario.onlineClaim.claimedRecipientAmountBtc} BTC
              </dd>
            </div>
            <div>
              <dt>Claimed fee</dt>
              <dd className="tabular-nums">
                {scenario.onlineClaim.claimedFeeSats.toLocaleString("en-US")} sats
              </dd>
            </div>
          </dl>
          <p className="course-sim__note">{scenario.onlineClaim.note}</p>
        </article>

        <article className="course-sim__card course-sim__card--usb">
          <h4>2. Transfer USB</h4>
          <p className="course-sim__mono">{scenario.usbPayload.filename}</p>
          <p className="course-sim__note">
            Carries public input UTXO ({scenario.usbPayload.inputBtc} BTC) and
            the actual output bytes—never carries wallet backups or passphrases.
          </p>
        </article>

        <article className="course-sim__card">
          <h4>3. Offline Vault Inspection</h4>
          <p className="course-sim__meta-line">
            Verify Output 0 address vs Bob, Output 1 “own address” change, and
            fee:
          </p>
          <ul className="course-psbt-sim__outputs">
            {scenario.usbPayload.outputs.map((out) => (
              <li
                key={out.index}
                className={
                  out.index === 1 && !out.isOwnChange ? "is-suspicious" : undefined
                }
              >
                <div className="course-psbt-sim__out-top">
                  <strong>
                    Output {out.index} ({out.roleLabel})
                  </strong>
                  <span className="tabular-nums">{out.amountBtc} BTC</span>
                </div>
                <p className="course-sim__mono">{out.address}</p>
                <span
                  className={`course-psbt-sim__own-tag ${
                    out.isOwnChange ? "is-own" : "is-external"
                  }`}
                >
                  {out.isOwnChange
                    ? `Marked OWN CHANGE (${out.derivationPath})`
                    : "NOT marked own address (external)"}
                </span>
              </li>
            ))}
          </ul>
          <p className="course-psbt-sim__fee tabular-nums">
            Actual miner fee:{" "}
            <strong>
              {scenario.usbPayload.actualFeeSats.toLocaleString("en-US")} sats
            </strong>{" "}
            ({scenario.usbPayload.actualFeeBtc} BTC)
          </p>
        </article>
      </div>

      <div className="course-sim__decision">
        <button
          type="button"
          className="course-sim__btn-primary"
          onClick={() => setDecision("sign")}
        >
          Unlock Vault &amp; Sign PSBT
        </button>
        <button
          type="button"
          className="course-sim__btn-danger"
          onClick={() => setDecision("reject")}
        >
          Refuse PSBT &amp; Investigate
        </button>
      </div>

      {feedback && (
        <div
          className={`course-scenario-drill__feedback ${
            feedback.correct ? "is-correct" : "is-wrong"
          }`}
          role="status"
        >
          {feedback.correct ? (
            <CheckCircle2 aria-hidden="true" size={18} />
          ) : (
            <XCircle aria-hidden="true" size={18} />
          )}
          <div>
            <strong>{feedback.headline}</strong>
            <p>{feedback.explanation}</p>
          </div>
        </div>
      )}
    </section>
  )
}

/* ---------------- 3. SHA-256 vs PGP Tamper Lab ---------------- */

export function ReleaseTamperLab() {
  const [caseId, setCaseId] = useState<TamperLabCaseId>("authentic")
  const [verdict, setVerdict] = useState<"trust" | "stop" | null>(null)
  const item =
    TAMPER_LAB_CASES.find((c) => c.id === caseId) ?? TAMPER_LAB_CASES[0]
  const feedback = verdict ? evaluateTamperVerdict(caseId, verdict) : null

  return (
    <section
      className="course-sim"
      aria-label="SHA-256 versus PGP release tamper verification laboratory"
    >
      <div className="course-sim__header">
        <p className="course-sim__eyebrow">
          <Terminal aria-hidden="true" size={14} />
          <span>Browser Lab · SHA-256 vs. PGP Tamper Lab</span>
        </p>
        <h3>Which verification check proves authorship, and which stops you?</h3>
        <p>
          Inspect the terminal output from four release download scenarios and
          decide whether the archive is safe to execute.
        </p>
      </div>

      <div className="course-sim__presets" role="tablist" aria-label="Download tamper cases">
        {TAMPER_LAB_CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === caseId}
            className={`course-sim__preset-btn ${
              c.id === caseId ? "is-active" : ""
            }`.trim()}
            onClick={() => {
              setCaseId(c.id)
              setVerdict(null)
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="course-sim__terminal">
        <p className="course-sim__meta-line">
          <strong>Download URL:</strong> <code>{item.downloadSource}</code>
        </p>
        <div className="course-sim__terminal-block">
          <span>$ sha256sum --ignore-missing --check SHA256SUMS</span>
          <pre className={item.sha256Passed ? "is-ok" : "is-fail"}>
            {item.sha256Output}
          </pre>
        </div>
        <div className="course-sim__terminal-block">
          <span>$ gpg --verify SHA256SUMS.asc</span>
          <pre
            className={
              item.gpgSignatureValid && item.trustedBuilderMatch
                ? "is-ok"
                : "is-fail"
            }
          >
            {item.gpgOutput}
          </pre>
        </div>
      </div>

      <div className="course-sim__decision">
        <button
          type="button"
          className="course-sim__btn-primary"
          onClick={() => setVerdict("trust")}
        >
          Safe to extract and run binary
        </button>
        <button
          type="button"
          className="course-sim__btn-danger"
          onClick={() => setVerdict("stop")}
        >
          Reject &amp; delete archive
        </button>
      </div>

      {feedback && (
        <div
          className={`course-scenario-drill__feedback ${
            feedback.correct ? "is-correct" : "is-wrong"
          }`}
          role="status"
        >
          {feedback.correct ? (
            <ShieldCheck aria-hidden="true" size={18} />
          ) : (
            <AlertTriangle aria-hidden="true" size={18} />
          )}
          <p>{feedback.explanation}</p>
        </div>
      )}
    </section>
  )
}

/* ---------------- 4. Valid Checksum != Entropy Playground ---------------- */

export function ChecksumEntropyPlayground() {
  const [patternId, setPatternId] = useState(BIP39_PATTERNS[0].id)
  const [last7Bits, setLast7Bits] = useState(0)
  const pattern =
    BIP39_PATTERNS.find((p) => p.id === patternId) ?? BIP39_PATTERNS[0]

  const computed = useMemo(
    () => computePatternChecksumWord(pattern.bip39Index, last7Bits),
    [pattern.bip39Index, last7Bits]
  )

  return (
    <section
      className="course-sim"
      aria-label="Valid BIP-39 checksum versus cryptographic entropy playground"
    >
      <div className="course-sim__header">
        <p className="course-sim__eyebrow">
          <KeyRound aria-hidden="true" size={14} />
          <span>Browser Lab · Live SHA-256 BIP-39 Checksum Calculator</span>
        </p>
        <h3>Why “Valid checksum” proves zero entropy</h3>
        <p>
          Pick any repetitive human pattern for the first 11 words. This live
          browser SHA-256 computation derives the genuine 12th BIP-39 checksum
          word—demonstrating that wallet software accepts zero-entropy phrases
          without warning.
        </p>
      </div>

      <div className="course-sim__presets">
        {BIP39_PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`course-sim__preset-btn ${
              p.id === patternId ? "is-active" : ""
            }`.trim()}
            onClick={() => setPatternId(p.id)}
          >
            11× “{p.word}”
          </button>
        ))}
      </div>

      <p className="course-sim__note">{pattern.description}</p>

      <label className="course-sim__slider">
        <span>
          Remaining 7 bits inside 128-bit slice: <strong>{last7Bits}</strong>{" "}
          / 127
        </span>
        <input
          type="range"
          min={0}
          max={127}
          value={last7Bits}
          onChange={(e) => setLast7Bits(Number(e.target.value))}
        />
      </label>

      <div className="course-sim__checksum-result">
        <div>
          <span className="course-sim__result-label">
            12-word phrase accepted as valid BIP-39:
          </span>
          <p className="course-sim__mono">
            {Array.from({ length: 11 }, () => pattern.word).join(" ")}{" "}
            <strong className="course-sim__checksum-word">
              {computed.checksumWord}
            </strong>
          </p>
        </div>
        <div className="course-sim__checksum-meta">
          <span>
            Checksum status: <strong className="is-ok-text">VALID (4-bit SHA-256 nibble #{computed.twelfthWordIndex})</strong>
          </span>
          <span>
            Practical entropy: <strong className="is-danger-text">Nearly zero (instant sweep-bot hit)</strong>
          </span>
          <span className="course-sim__mono">
            Raw 128-bit input: {computed.entropyHex}
          </span>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 5. Interactive Descriptor & Miniscript X-Ray ---------------- */

export function DescriptorXrayExplorer({ lessonId }: { lessonId?: string }) {
  const defaultPresetId: DescriptorXrayPreset["id"] =
    lessonId === "watch-only-setup"
      ? "single-sig-wpkh"
      : lessonId === "timelocked-recovery"
        ? "miniscript-timelock"
        : "multisig-2of3"

  const [presetId, setPresetId] =
    useState<DescriptorXrayPreset["id"]>(defaultPresetId)
  const preset =
    DESCRIPTOR_XRAY_PRESETS.find((p) => p.id === presetId) ??
    DESCRIPTOR_XRAY_PRESETS[0]
  const [selectedTokenId, setSelectedTokenId] = useState<string>(
    preset.tokens[1]?.id ?? preset.tokens[0].id
  )
  const activeToken =
    preset.tokens.find((t) => t.id === selectedTokenId) ?? preset.tokens[0]

  return (
    <section
      className="course-sim"
      aria-label="Interactive descriptor and Miniscript segment inspector"
    >
      <div className="course-sim__header">
        <p className="course-sim__eyebrow">
          <Cpu aria-hidden="true" size={14} />
          <span>Browser Lab · Descriptor &amp; Miniscript X-Ray</span>
        </p>
        <h3>Click any descriptor segment to inspect authority and recovery rules</h3>
        <p>
          An output descriptor is a compact policy specification. Every token
          governs addresses, privacy, or which pieces are mandatory during
          disaster recovery.
        </p>
      </div>

      <div className="course-sim__presets">
        {DESCRIPTOR_XRAY_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`course-sim__preset-btn ${
              p.id === presetId ? "is-active" : ""
            }`.trim()}
            onClick={() => {
              setPresetId(p.id)
              setSelectedTokenId(p.tokens[1]?.id ?? p.tokens[0].id)
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <p className="course-sim__note">{preset.summary}</p>

      <div
        className="course-descriptor-tokens"
        role="group"
        aria-label="Descriptor syntax segments"
      >
        {preset.tokens.map((tok) => (
          <button
            key={tok.id}
            type="button"
            aria-pressed={tok.id === activeToken.id}
            className={`course-descriptor-token is-${tok.category} ${
              tok.id === activeToken.id ? "is-selected" : ""
            }`.trim()}
            onClick={() => setSelectedTokenId(tok.id)}
          >
            {tok.text}
          </button>
        ))}
      </div>

      <article className="course-sim__card">
        <h4>{activeToken.label}</h4>
        <dl className="course-sim__dl">
          <div>
            <dt>Spending authority</dt>
            <dd>{activeToken.authority}</dd>
          </div>
          <div>
            <dt>Privacy &amp; secrecy boundary</dt>
            <dd>{activeToken.privacyBoundary}</dd>
          </div>
          <div>
            <dt>If lost or altered during recovery</dt>
            <dd>{activeToken.recoveryImpact}</dd>
          </div>
        </dl>
      </article>
    </section>
  )
}

/* ---------------- 6. Targetedness & 40-Year Dependency Footprint ---------------- */

export function DependencyFootprintCalculator() {
  const [input, setInput] = useState<DependencyFootprintInput>(
    FOOTPRINT_PRESETS[0].input
  )
  const result = useMemo(() => evaluateDependencyFootprint(input), [input])

  return (
    <section
      className="course-sim"
      aria-label="Targetedness and 40-year dependency footprint calculator"
    >
      <div className="course-sim__header">
        <p className="course-sim__eyebrow">
          <ShieldAlert aria-hidden="true" size={14} />
          <span>Browser Lab · Targetedness &amp; 40-Year Dependency Footprint</span>
        </p>
        <h3>Measure buyer database trails and decades-long vendor lock-in</h3>
        <p>
          Compare a typical vendor hardware-wallet stack against generic Linux +
          Bitcoin Core hardware across shipping records, physical seizure clues,
          and multi-decade recovery dependencies.
        </p>
      </div>

      <div className="course-sim__presets">
        {FOOTPRINT_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="course-sim__preset-btn"
            onClick={() => setInput(preset.input)}
          >
            Preset: {preset.label}
          </button>
        ))}
      </div>

      <div className="course-sim__grid-2">
        <label className="course-sim__field">
          <span>Signing hardware acquisition</span>
          <select
            value={input.hardware}
            onChange={(e) =>
              setInput((c) => ({
                ...c,
                hardware: e.target.value as DependencyFootprintInput["hardware"],
              }))
            }
          >
            <option value="cash-generic-laptop">
              Ordinary x86-64 laptop (cash / generic retail)
            </option>
            <option value="home-shipped-hw">
              Single specialized hardware wallet shipped home
            </option>
            <option value="multi-vendor-3hw">
              3 different vendor hardware wallets shipped home
            </option>
          </select>
        </label>

        <label className="course-sim__field">
          <span>Wallet software stack</span>
          <select
            value={input.software}
            onChange={(e) =>
              setInput((c) => ({
                ...c,
                software: e.target.value as DependencyFootprintInput["software"],
              }))
            }
          >
            <option value="debian-vault-bitcoin-core">
              Debian Stable + verified Bitcoin Core
            </option>
            <option value="sparrow-plus-hw-firmware">
              Coordinator GUI + vendor device firmware
            </option>
            <option value="vendor-companion-apps">
              Vendor companion app + closed bootloader
            </option>
          </select>
        </label>

        <label className="course-sim__field">
          <span>Backup format</span>
          <select
            value={input.backup}
            onChange={(e) =>
              setInput((c) => ({
                ...c,
                backup: e.target.value as DependencyFootprintInput["backup"],
              }))
            }
          >
            <option value="gpg-encrypted-core-backup">
              Bitcoin Core wallet.dat + AES-256 GPG envelope + separate passphrase
            </option>
            <option value="raw-cloud-wallet-dat">
              Raw wallet.dat uploaded without outer GPG wrapper
            </option>
            <option value="plaintext-24word-steel">
              Plaintext 24 BIP-39 words stamped on metal plate
            </option>
          </select>
        </label>

        <label className="course-sim__field">
          <span>Chain verification</span>
          <select
            value={input.verification}
            onChange={(e) =>
              setInput((c) => ({
                ...c,
                verification: e.target
                  .value as DependencyFootprintInput["verification"],
              }))
            }
          >
            <option value="own-core-node-tor">
              Own Bitcoin Core node (local scan + Tor relay)
            </option>
            <option value="public-server">
              Public third-party server / remote block explorer
            </option>
          </select>
        </label>
      </div>

      <div className="course-sim__metrics">
        <div className="course-sim__metric">
          <span>External data trails</span>
          <strong className="tabular-nums">{result.databaseTrailsCount}</strong>
        </div>
        <div className="course-sim__metric">
          <span>Physical target risk</span>
          <strong>{result.physicalTargetScore}</strong>
        </div>
        <div className="course-sim__metric">
          <span>40-year ecosystems required</span>
          <strong className="tabular-nums">{result.fortyYearVendorCount}</strong>
        </div>
        <div className="course-sim__metric">
          <span>Attacker ROI</span>
          <strong>{result.attackerRoiLabel}</strong>
        </div>
      </div>

      <ul className="course-sim__findings">
        {result.findings.map((finding) => (
          <li key={finding}>{finding}</li>
        ))}
      </ul>
    </section>
  )
}
