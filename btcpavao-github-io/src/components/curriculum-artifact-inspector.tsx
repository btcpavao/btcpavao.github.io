import { useMemo, useState } from "react"
import { AlertTriangle, CheckCircle2, FileSearch, ShieldAlert } from "lucide-react"
import {
  DESCRIPTOR_XRAY_PRESETS,
  formatSatsAsBtc,
  inspectPracticeArtifact,
  PRACTICE_REGTEST_PSBT_BASE64,
} from "@/curriculum-simulators"

const SAMPLE_MULTISIG_DESCRIPTOR = DESCRIPTOR_XRAY_PRESETS[1].tokens
  .map((t) => t.text)
  .join("")

export function PracticeArtifactInspector() {
  const [rawInput, setRawInput] = useState("")
  const inspection = useMemo(() => inspectPracticeArtifact(rawInput), [rawInput])

  return (
    <section
      className="course-sim course-inspector"
      aria-label="Local browser PSBT and Signet or Regtest descriptor inspector"
    >
      <div className="course-sim__header">
        <p className="course-sim__eyebrow">
          <FileSearch aria-hidden="true" size={14} />
          <span>100% Local Zero-Server Checker · Signet &amp; Regtest Only</span>
        </p>
        <h3>Inspect your practice PSBT or public descriptor in this browser</h3>
        <p>
          Everything runs strictly in local JavaScript—zero network requests,
          nothing stored or logged. Paste a Signet/Regtest public descriptor or
          a Base64/hex PSBT. Private keys (<code>xprv</code>/<code>tprv</code>/WIF)
          and mainnet <code>xpub</code>/<code>bc1</code> data are automatically blocked.
        </p>
      </div>

      <div className="course-sim__presets">
        <button
          type="button"
          className="course-sim__preset-btn"
          onClick={() => setRawInput(PRACTICE_REGTEST_PSBT_BASE64)}
        >
          Load course Regtest PSBT
        </button>
        <button
          type="button"
          className="course-sim__preset-btn"
          onClick={() => setRawInput(SAMPLE_MULTISIG_DESCRIPTOR)}
        >
          Load Signet 2-of-3 descriptor
        </button>
        <button
          type="button"
          className="course-sim__reset-btn"
          onClick={() => setRawInput("")}
        >
          Clear
        </button>
      </div>

      <label className="course-inspector__field">
        <span>Signet/Regtest Base64/Hex PSBT or Public Descriptor</span>
        <textarea
          rows={4}
          value={rawInput}
          placeholder="Paste a cHNidP... Base64 PSBT or wpkh(...)/wsh(...)#checksum test descriptor here..."
          onChange={(e) => setRawInput(e.target.value)}
        />
      </label>

      {inspection.kind === "rejected" && (
        <div className="course-runbook__blocked" role="alert">
          <ShieldAlert aria-hidden="true" size={18} />
          <span>{inspection.reason}</span>
        </div>
      )}

      {inspection.kind === "error" && (
        <div className="course-inspector__error" role="status">
          <AlertTriangle aria-hidden="true" size={16} />
          <span>{inspection.message}</span>
        </div>
      )}

      {inspection.kind === "psbt" && (
        <div className="course-inspector__report">
          <div className="course-sim__metrics">
            <div className="course-sim__metric">
              <span>PSBT Version</span>
              <strong className="tabular-nums">BIP-{inspection.psbtVersion === 2 ? "370 (v2)" : "174 (v0)"}</strong>
            </div>
            <div className="course-sim__metric">
              <span>Total Input</span>
              <strong className="tabular-nums">
                {inspection.totalInputSats !== null
                  ? formatSatsAsBtc(inspection.totalInputSats)
                  : "Unknown"}
              </strong>
            </div>
            <div className="course-sim__metric">
              <span>Total Outputs</span>
              <strong className="tabular-nums">
                {inspection.totalOutputSats !== null
                  ? formatSatsAsBtc(inspection.totalOutputSats)
                  : "Unknown"}
              </strong>
            </div>
            <div className="course-sim__metric">
              <span>Implicit Miner Fee</span>
              <strong className="tabular-nums">
                {inspection.feeSats !== null
                  ? `${inspection.feeSats.toLocaleString("en-US")} sats`
                  : "Unknown"}
              </strong>
            </div>
          </div>

          <div className="runbook-print-sheet__table-wrap">
            <table className="course-inspector__table">
              <thead>
                <tr>
                  <th>Output</th>
                  <th>Amount</th>
                  <th>Script Type</th>
                  <th>Own Address Metadata</th>
                </tr>
              </thead>
              <tbody>
                {inspection.outputs.map((out) => (
                  <tr key={out.index}>
                    <td className="tabular-nums">Output #{out.index}</td>
                    <td className="tabular-nums">
                      {out.amountSats !== null ? formatSatsAsBtc(out.amountSats) : "—"}
                    </td>
                    <td>{out.scriptType}</td>
                    <td>
                      {out.isOwnAddress
                        ? `Own derivation (${out.derivationPaths.join(", ")})`
                        : "External / recipient (no derivation in PSBT)"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {inspection.kind === "descriptor" && (
        <article className="course-sim__card">
          <h4>Descriptor Analysis</h4>
          <dl className="course-sim__dl">
            <div>
              <dt>BIP-380 Checksum</dt>
              <dd>
                {inspection.checksumValid ? (
                  <span className="is-ok-text">
                    <CheckCircle2 aria-hidden="true" size={14} /> Valid (
                    <code>#{inspection.expectedChecksum}</code>)
                  </span>
                ) : (
                  <span className="is-danger-text">
                    Mismatch: supplied <code>#{inspection.suppliedChecksum}</code>,
                    expected <code>#{inspection.expectedChecksum ?? "invalid"}</code>
                  </span>
                )}
              </dd>
            </div>
            <div>
              <dt>Script / Policy Wrapper</dt>
              <dd>
                <code>{inspection.topLevelScript}(...)</code>
                {inspection.quorumLabel ? ` · ${inspection.quorumLabel}` : ""}
              </dd>
            </div>
            <div>
              <dt>Public Keys &amp; Origins</dt>
              <dd className="tabular-nums">
                {inspection.tpubCount} test extended public key(s);{" "}
                {inspection.keyOrigins.length} origin fingerprint path(s)
              </dd>
            </div>
            <div>
              <dt>Range / Timelocks</dt>
              <dd>
                {inspection.hasMultipath
                  ? "Multipath <0;1>/*"
                  : inspection.hasWildcard
                    ? "Wildcard /*"
                    : "Fixed index"}{" "}
                ·{" "}
                {inspection.timelocks.length
                  ? `Timelocks: ${inspection.timelocks.join(", ")}`
                  : "No relative/absolute timelock"}
              </dd>
            </div>
          </dl>
        </article>
      )}
    </section>
  )
}
