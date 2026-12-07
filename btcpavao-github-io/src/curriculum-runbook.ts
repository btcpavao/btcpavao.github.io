export type RunbookSetupMode = "vault-node" | "debian" | "tails"

export type RunbookDraft = {
  ownerLabel: string
  setupMode: RunbookSetupMode
  coreVersion: string
  gpgLayers: 0 | 1 | 2
  backupCopy1Location: string
  backupCopy2Location: string
  backupMediaNotes: string
  corePassphraseCopy1Location: string
  corePassphraseCopy2Location: string
  gpgPassphraseACopy1Location: string
  gpgPassphraseACopy2Location: string
  gpgPassphraseBCopy1Location: string
  gpgPassphraseBCopy2Location: string
  watchOnlyLocation: string
  trustedContactRole: string
  annualDrillMonth: number
  annualDrillDay: number
  customNotes: string
}

export const RUNBOOK_STORAGE_KEY = "btcpavao-core-curriculum-runbook-v1"

export const DEFAULT_RUNBOOK_DRAFT: RunbookDraft = {
  ownerLabel: "Savings custody system",
  setupMode: "vault-node",
  coreVersion: "Bitcoin Core 31.1 / 32.1",
  gpgLayers: 1,
  backupCopy1Location: "Backup device 1 — Primary home safe",
  backupCopy2Location: "Backup device 2 — Off-site family safe",
  backupMediaNotes: "Label media neutrally. Test both copies during annual drill.",
  corePassphraseCopy1Location: "Sealed envelope C1 — Secondary drawer",
  corePassphraseCopy2Location: "Sealed envelope C2 — Trusted executor deposit",
  gpgPassphraseACopy1Location: "Sealed envelope A1 — Separate room binder",
  gpgPassphraseACopy2Location: "Sealed envelope A2 — Second off-site guardian",
  gpgPassphraseBCopy1Location: "Sealed envelope B1 — Third independent location",
  gpgPassphraseBCopy2Location: "Sealed envelope B2 — Separate sealed custody folder",
  watchOnlyLocation: "Dedicated online Node machine + encrypted watch-only backup",
  trustedContactRole: "Spouse + designated technical executor (names in legal binder)",
  annualDrillMonth: 1,
  annualDrillDay: 15,
  customNotes: "",
}

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

export function detectSecretLikeInput(value: string): string | null {
  const trimmed = value.trim()
  if (!trimmed) return null

  if (/\b[xyztuv]prv[1-9A-HJ-NP-Za-km-z]{30,}\b/i.test(trimmed)) {
    return "Looks like an extended private key (xprv/tprv/zprv). Never enter private keys into the runbook."
  }
  if (/\b[5KLc9][1-9A-HJ-NP-Za-km-z]{49,51}\b/.test(trimmed)) {
    return "Looks like a WIF private key. Never enter keys into the runbook."
  }
  if (/\b[0-9a-f]{64}\b/i.test(trimmed)) {
    return "Looks like a 64-character hex secret or key. Never enter key material or raw hashes here."
  }
  if (/\b(?:bc1|tb1|bcrt1)[ac-hj-np-z02-9]{25,}\b/i.test(trimmed)) {
    return "Looks like a Bitcoin address (bc1/tb1). Keep specific wallet addresses out of this template."
  }
  if (/\bcHNidP[A-Za-z0-9+/=]{16,}/.test(trimmed)) {
    return "Looks like a Base64 PSBT payload. Never enter transaction payloads here."
  }
  if (/-----BEGIN\s+(?:PGP|RSA|EC|PRIVATE)/i.test(trimmed)) {
    return "Looks like an armored PGP or private-key block. Never paste cryptographic blocks here."
  }
  if (/\b(?:passphrase|password|mnemonic|seed)\s*[:=]\s*\S+/i.test(trimmed)) {
    return "Do not enter explicit passwords or seed values—describe only where sealed records are stored."
  }

  // Catch 12+ lowercase words anywhere (BIP39 mnemonics) or a bare 6+ lowercase word sequence (KeePassXC passphrase paste).
  const words = trimmed.split(/\s+/)
  if (words.length >= 6 && words.every((word) => /^[a-z]{3,12}$/.test(word))) {
    return "A sequence of six or more lowercase words looks like a passphrase or mnemonic phrase. Enter only a generic storage location."
  }
  let lowercaseRun = 0
  for (const word of words) {
    if (/^[a-z]{3,12}$/.test(word)) {
      lowercaseRun++
      if (lowercaseRun >= 12) {
        return "Twelve or more consecutive lowercase words look like a seed phrase. Enter only a generic storage location."
      }
    } else {
      lowercaseRun = 0
    }
  }

  return null
}

const STRING_FIELDS: readonly (keyof RunbookDraft)[] = [
  "ownerLabel",
  "coreVersion",
  "backupCopy1Location",
  "backupCopy2Location",
  "backupMediaNotes",
  "corePassphraseCopy1Location",
  "corePassphraseCopy2Location",
  "gpgPassphraseACopy1Location",
  "gpgPassphraseACopy2Location",
  "gpgPassphraseBCopy1Location",
  "gpgPassphraseBCopy2Location",
  "watchOnlyLocation",
  "trustedContactRole",
  "customNotes",
]

export function validateRunbookDraft(draft: RunbookDraft): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const field of STRING_FIELDS) {
    if (draft.gpgLayers < 1 && (field === "gpgPassphraseACopy1Location" || field === "gpgPassphraseACopy2Location")) {
      continue
    }
    if (draft.gpgLayers < 2 && (field === "gpgPassphraseBCopy1Location" || field === "gpgPassphraseBCopy2Location")) {
      continue
    }
    const val = String(draft[field] ?? "")
    const issue = detectSecretLikeInput(val)
    if (issue) errors[field] = issue
  }
  return errors
}

export function runbookArtifactSummary(gpgLayers: 0 | 1 | 2): string {
  if (gpgLayers === 0) {
    return "2 independent items required: 1 Core-encrypted wallet.dat backup + 1 Core wallet passphrase."
  }
  if (gpgLayers === 1) {
    return "3 independent items required: 1 final GPG-encrypted backup (.gpg) + GPG passphrase A + Core wallet passphrase."
  }
  return "4 independent items required: 1 outer GPG-encrypted backup (.gpg) + GPG passphrase B + GPG passphrase A + Core wallet passphrase."
}

function setupDescription(mode: RunbookSetupMode): string {
  if (mode === "vault-node") {
    return "Dedicated online Node (watch-only Debian + Bitcoin Core) paired with offline Live-RAM Vault (USB boot, KeePassXC, GnuPG, Bitcoin Core)."
  }
  if (mode === "tails") {
    return "Dedicated online Debian Bitcoin Core node paired with offline Tails USB (Offline Mode + Persistent Storage + verified Bitcoin Core)."
  }
  return "Dedicated online Debian Stable Bitcoin Core node (watch-only) paired with persistent offline Debian Stable Bitcoin Core signer."
}

export function formatRunbookMarkdown(
  draft: RunbookDraft,
  generatedDate = new Date().toISOString().slice(0, 10)
): string {
  const safeMonth = Math.min(12, Math.max(1, Math.round(draft.annualDrillMonth || 1)))
  const safeDay = Math.min(28, Math.max(1, Math.round(draft.annualDrillDay || 15)))
  const drillDateLabel = `${MONTHS[safeMonth - 1]} ${safeDay}`
  const startYear = Number(generatedDate.slice(0, 4)) || 2026

  const lines: string[] = [
    `# Bitcoin Custody & Recovery Runbook — ${draft.ownerLabel || "Savings Vault"}`,
    "",
    `> **ZERO-SECRET DOCUMENT:** Generated locally on ${generatedDate}. This map records software versions, artifact locations, and recovery order only. Passphrases, seed words, private keys, and balances do NOT belong here.`,
    "",
    "## 1. System Architecture",
    `- **Setup architecture:** ${setupDescription(draft.setupMode)}`,
    `- **Reference software:** ${draft.coreVersion || "Bitcoin Core 31.1 / 32.1"}`,
    `- **Watch-only coordinator & labels:** ${draft.watchOnlyLocation}`,
    `- **GPG outer backup layers:** ${draft.gpgLayers} (${runbookArtifactSummary(draft.gpgLayers)})`,
    `- **Designated recovery person / role:** ${draft.trustedContactRole}`,
    "",
    "## 2. Artifact Map (Keep File & Each Passphrase Separated)",
    `- **Final encrypted wallet backup (Copy 1):** ${draft.backupCopy1Location}`,
    `- **Final encrypted wallet backup (Copy 2):** ${draft.backupCopy2Location}`,
    `- **Backup media notes:** ${draft.backupMediaNotes}`,
    `- **Core wallet passphrase (Copy 1):** ${draft.corePassphraseCopy1Location}`,
    `- **Core wallet passphrase (Copy 2):** ${draft.corePassphraseCopy2Location}`,
  ]

  if (draft.gpgLayers >= 1) {
    lines.push(
      `- **GPG Passphrase A — inner layer (Copy 1):** ${draft.gpgPassphraseACopy1Location}`,
      `- **GPG Passphrase A — inner layer (Copy 2):** ${draft.gpgPassphraseACopy2Location}`
    )
  }
  if (draft.gpgLayers === 2) {
    lines.push(
      `- **GPG Passphrase B — outermost layer (Copy 1):** ${draft.gpgPassphraseBCopy1Location}`,
      `- **GPG Passphrase B — outermost layer (Copy 2):** ${draft.gpgPassphraseBCopy2Location}`
    )
  }

  lines.push(
    "",
    "## 3. Exact Offline Recovery Order",
    "1. Prepare a clean offline computer (never a daily-driver browser PC; disconnect networking before opening backups).",
    "2. Retrieve **one copy** of the final encrypted wallet backup."
  )

  if (draft.gpgLayers === 2) {
    lines.push(
      "3. Retrieve **GPG Passphrase B** (outermost) and decrypt first: `gpg --no-symkey-cache --output inner.gpg --decrypt backup-outer.gpg` (or Vault **Decrypt Backup**).",
      "4. Retrieve **GPG Passphrase A** (inner) and decrypt next: `gpg --no-symkey-cache --output wallet.dat --decrypt inner.gpg`.",
      "5. If the unwrapped archive is a `.tar` bundle, extract it in private RAM/workspace to obtain `wallet.dat`."
    )
  } else if (draft.gpgLayers === 1) {
    lines.push(
      "3. Retrieve **GPG Passphrase A** and decrypt: `gpg --no-symkey-cache --output wallet.dat --decrypt backup.gpg` (or Vault **Decrypt Backup**).",
      "4. If the unwrapped file is a `.tar` bundle, extract it in private RAM/workspace to obtain `wallet.dat`."
    )
  } else {
    lines.push("3. Copy the Core-encrypted `wallet.dat` into the offline workspace.")
  }

  lines.push(
    `${draft.gpgLayers === 0 ? "4" : draft.gpgLayers === 1 ? "5" : "6"}. Open Bitcoin Core offline and choose **File → Restore Wallet**, selecting the recovered \`wallet.dat\`.`,
    `${draft.gpgLayers === 0 ? "5" : draft.gpgLayers === 1 ? "6" : "7"}. Export **public** descriptors (\`listdescriptors\` without \`true\`, or Vault native watch-only export) to a clean online Node to inspect balances and construct an unsigned \`.psbt\`.`,
    `${draft.gpgLayers === 0 ? "6" : draft.gpgLayers === 1 ? "7" : "8"}. Retrieve the separate **Core wallet passphrase** only inside the offline signer to unlock and sign the reviewed PSBT.`,
    "",
    "## 4. Emergency Instructions for Family / Executors",
    "- **DO NOT** rush, panic, or type any passphrase into a website, AI chat, phone, or internet-connected computer.",
    "- **DO NOT** accept unsolicited help from anyone online or anyone claiming to be 'Bitcoin Core support.' Bitcoin Core has no support desk.",
    "- **DO** follow Section 3 strictly in order on a clean offline machine, verifying every receiving address and change output before signing.",
    ""
  )

  if (draft.customNotes.trim()) {
    lines.push("## 5. Non-Secret Operational Notes", draft.customNotes.trim(), "")
  }

  lines.push(
    `## ${draft.customNotes.trim() ? "6" : "5"}. 10-Year Annual Custody & Recovery Drill Log (Target: ${drillDateLabel})`,
    "",
    "| Year | Date Tested | Media & Copies Checked | Clean Offline Restore + Sign Verified | Signed By |",
    "| --- | --- | --- | --- | --- |"
  )
  for (let i = 0; i < 10; i++) {
    lines.push(`| ${startYear + i} | | [ ] Copy 1  [ ] Copy 2 | [ ] Passed | |`)
  }
  lines.push("")

  return lines.join("\n")
}

export function createAnnualDrillIcs(
  draft: RunbookDraft,
  startYear = new Date().getFullYear()
): string {
  const safeMonth = Math.min(12, Math.max(1, Math.round(draft.annualDrillMonth || 1)))
  const safeDay = Math.min(28, Math.max(1, Math.round(draft.annualDrillDay || 15)))
  const pad = (n: number) => String(n).padStart(2, "0")
  const dtStart = `${startYear}${pad(safeMonth)}${pad(safeDay)}`
  const dtStamp = `${startYear}${pad(safeMonth)}${pad(safeDay)}T090000Z`
  const uid = `btcpavao-custody-drill-${startYear}-${pad(safeMonth)}${pad(safeDay)}@btcpavao.com`
  const title = `Annual Bitcoin Custody Drill — ${draft.ownerLabel || "Savings Vault"}`.replace(/[\r\n,;]/g, " ")
  const desc = [
    "1. Revisit threat model, balance changes, and trusted recovery person.",
    "2. Check backup media readability across separate locations.",
    "3. Test full offline GPG + Core restore from external copy (originals powered off).",
    "4. Verify watch-only labels backup and software versions.",
  ].join("\\n")

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//btcpavao.com//Custody Curriculum Runbook//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    "RRULE:FREQ=YEARLY",
    `SUMMARY:${title}`,
    `DESCRIPTION:${desc}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n")
}
