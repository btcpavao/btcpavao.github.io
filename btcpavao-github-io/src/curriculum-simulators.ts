export const PRACTICE_REGTEST_PSBT_BASE64 =
  "cHNidP8BAgQCAAAAAQMEAAAAAAEEAQEBBQECAfsEAgAAAAABAHECAAAAAbSRf/5AYI4VFNB1YMu/XpwOTtl22ODMpNefsCVPvxgMAAAAAAD9////AuYPECQBAAAAFgAUsl6hieq8u758sJijS5qcL9cPlBIA4fUFAAAAABYAFPt2bG3rk3DzXG/qnPaGK1+lx14DZQAAAAEBHwDh9QUAAAAAFgAU+3ZsbeuTcPNcb+qc9oYrX6XHXgMiBgIC8Z3mocBwCt++HfCPpOg5aK+vT1k3mfO/ExTM9bDMxxi5PcNGVAAAgAEAAIAAAACAAAAAAAEAAAABDiBGSjP8m22TxiEbKEqDbmiuIoh/7tjY0NPjlLo6zXaMogEPBAEAAAABEAT9////ACICAqdyIHbwHhjDncxqx7H5yayYEGB2LJjEPCMwCcQBLKFyGLk9w0ZUAACAAQAAgAAAAIABAAAAAAAAAAEDCKZneAQAAAAAAQQWABT+etuQJN0kpx/6rHQddFmrXWBTLAABAwhAeH0BAAAAAAEEFgAUDDYDh0fcGxo9s1hsm1shcPP1v5IA"

const DESCRIPTOR_INPUT_CHARSET =
  "0123456789()[],'/*abcdefgh@:$%{}IJKLMNOPQRSTUVWXYZ&+-.;<=>?!^_|~ijklmnopqrstuvwxyzABCDEFGH`#\"\\ "
const DESCRIPTOR_CHECKSUM_CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l"

function descsumPolymod(c: bigint, val: number): bigint {
  const c0 = c >> 35n
  let next = ((c & 0x7ffffffffn) << 5n) ^ BigInt(val)
  if (c0 & 1n) next ^= 0xf5dee51989n
  if (c0 & 2n) next ^= 0xa9fdca3312n
  if (c0 & 4n) next ^= 0x1bab10e32dn
  if (c0 & 8n) next ^= 0x3706b1677an
  if (c0 & 16n) next ^= 0x644d626ffdn
  return next
}

export function computeDescriptorChecksum(descriptorBody: string): string | null {
  let c = 1n
  let cls = 0
  let clsCount = 0
  for (const ch of descriptorBody) {
    const pos = DESCRIPTOR_INPUT_CHARSET.indexOf(ch)
    if (pos === -1) return null
    c = descsumPolymod(c, pos & 31)
    cls = cls * 3 + (pos >> 5)
    clsCount++
    if (clsCount === 3) {
      c = descsumPolymod(c, cls)
      cls = 0
      clsCount = 0
    }
  }
  if (clsCount > 0) c = descsumPolymod(c, cls)
  for (let i = 0; i < 8; i++) c = descsumPolymod(c, 0)
  c ^= 1n
  let out = ""
  for (let i = 0; i < 8; i++) {
    out += DESCRIPTOR_CHECKSUM_CHARSET[Number((c >> BigInt(5 * (7 - i))) & 31n)]
  }
  return out
}

export function verifyDescriptorString(raw: string): {
  body: string
  suppliedChecksum: string | null
  expectedChecksum: string | null
  checksumValid: boolean
} {
  const trimmed = raw.trim()
  const hashIndex = trimmed.lastIndexOf("#")
  const hasChecksum = hashIndex > 0 && hashIndex < trimmed.length - 1
  const body = hasChecksum ? trimmed.slice(0, hashIndex) : trimmed
  const suppliedChecksum = hasChecksum ? trimmed.slice(hashIndex + 1) : null
  const expectedChecksum = computeDescriptorChecksum(body)
  const checksumValid =
    expectedChecksum !== null &&
    (suppliedChecksum === null || suppliedChecksum === expectedChecksum)
  return { body, suppliedChecksum, expectedChecksum, checksumValid }
}

/* ---------------- Simulator 1: wallet.dat Backup & Passphrase Timeline ---------------- */

export type WalletTimelineAction =
  | "create"
  | "backup-usb-a"
  | "backup-usb-b"
  | "encrypt-p1"
  | "receive-btc"
  | "add-label"
  | "change-p2"

export type WalletTimelinePresetId =
  | "pre-encryption-trap"
  | "stale-passphrase"
  | "clean-discipline"

export const TIMELINE_PRESETS: ReadonlyArray<{
  id: WalletTimelinePresetId
  label: string
  summary: string
  actions: WalletTimelineAction[]
}> = [
  {
    id: "pre-encryption-trap",
    label: "Trap 1: Pre-encryption backup",
    summary:
      "Created wallet, backed up unencrypted to USB A, then encrypted with P1 and received 1.5 BTC without saving a fresh backup.",
    actions: ["create", "backup-usb-a", "encrypt-p1", "receive-btc"],
  },
  {
    id: "stale-passphrase",
    label: "Trap 2: Changed password without refreshing USB B",
    summary:
      "Encrypted with P1, backed up to both USBs, received 1.5 BTC, changed live password to P2, and refreshed only USB A.",
    actions: [
      "create",
      "encrypt-p1",
      "backup-usb-a",
      "backup-usb-b",
      "receive-btc",
      "change-p2",
      "backup-usb-a",
    ],
  },
  {
    id: "clean-discipline",
    label: "Clean sequence: Fresh encrypted backups",
    summary:
      "Created and encrypted wallet with P1 first, received 1.5 BTC, labeled it, then saved fresh snapshots to USB A and USB B.",
    actions: [
      "create",
      "encrypt-p1",
      "receive-btc",
      "add-label",
      "backup-usb-a",
      "backup-usb-b",
    ],
  },
]

type BackupSnapshot = {
  seedGen: number
  passphrase: "none" | "P1" | "P2"
  labelsSnapshot: number
  stepIndex: number
} | null

export type UsbRecoveryReport = {
  exists: boolean
  requiredPassphrase: "none" | "P1" | "P2" | null
  recoveredBtc: number
  missingPostEncryptionKeys: boolean
  stalePassphraseWarning: boolean
  missingLabelsCount: number
  statusLabel: string
}

export type WalletTimelineResult = {
  walletCreated: boolean
  liveSeedGen: number
  livePassphrase: "none" | "P1" | "P2"
  liveBtc: number
  fundedSeedGen: number | null
  liveLabels: number
  usbA: UsbRecoveryReport
  usbB: UsbRecoveryReport
  stepNotes: string[]
}

function evaluateUsbCopy(
  copy: BackupSnapshot,
  liveBtc: number,
  fundedSeedGen: number | null,
  liveLabels: number,
  livePassphrase: "none" | "P1" | "P2"
): UsbRecoveryReport {
  if (!copy) {
    return {
      exists: false,
      requiredPassphrase: null,
      recoveredBtc: 0,
      missingPostEncryptionKeys: false,
      stalePassphraseWarning: false,
      missingLabelsCount: 0,
      statusLabel: "No backup recorded on this USB",
    }
  }
  const hasFunds = fundedSeedGen !== null && copy.seedGen === fundedSeedGen
  const recoveredBtc = hasFunds ? liveBtc : 0
  const missingPostEncryptionKeys =
    fundedSeedGen !== null && copy.seedGen < fundedSeedGen
  const stalePassphraseWarning = copy.passphrase !== livePassphrase
  const missingLabelsCount = Math.max(0, liveLabels - copy.labelsSnapshot)

  let statusLabel = "Restores cleanly"
  if (missingPostEncryptionKeys) {
    statusLabel =
      "0 BTC recovered — pre-encryption seed does not match post-encryption deposits"
  } else if (stalePassphraseWarning) {
    statusLabel = `Recovers ${recoveredBtc} BTC, but requires older passphrase ${copy.passphrase} (live wallet uses ${livePassphrase})`
  } else if (recoveredBtc > 0) {
    statusLabel = `Recovers all ${recoveredBtc} BTC with passphrase ${copy.passphrase}`
  }

  return {
    exists: true,
    requiredPassphrase: copy.passphrase,
    recoveredBtc,
    missingPostEncryptionKeys,
    stalePassphraseWarning,
    missingLabelsCount,
    statusLabel,
  }
}

export function simulateWalletTimeline(
  actions: readonly WalletTimelineAction[]
): WalletTimelineResult {
  let walletCreated = false
  let liveSeedGen = 0
  let livePassphrase: "none" | "P1" | "P2" = "none"
  let liveBtc = 0
  let fundedSeedGen: number | null = null
  let liveLabels = 0
  let usbA: BackupSnapshot = null
  let usbB: BackupSnapshot = null
  const stepNotes: string[] = []

  actions.forEach((action, idx) => {
    if (action === "create") {
      walletCreated = true
      liveSeedGen = 1
      livePassphrase = "none"
      liveBtc = 0
      fundedSeedGen = null
      liveLabels = 0
      stepNotes.push(
        `Step ${idx + 1}: Created unencrypted descriptor wallet (Seed generation #1).`
      )
      return
    }
    if (!walletCreated) {
      stepNotes.push(`Step ${idx + 1}: Ignored "${action}" because no wallet exists yet.`)
      return
    }
    switch (action) {
      case "backup-usb-a":
        usbA = {
          seedGen: liveSeedGen,
          passphrase: livePassphrase,
          labelsSnapshot: liveLabels,
          stepIndex: idx + 1,
        }
        stepNotes.push(
          `Step ${idx + 1}: Saved snapshot to USB A (Seed #${liveSeedGen}, passphrase: ${livePassphrase}).`
        )
        break
      case "backup-usb-b":
        usbB = {
          seedGen: liveSeedGen,
          passphrase: livePassphrase,
          labelsSnapshot: liveLabels,
          stepIndex: idx + 1,
        }
        stepNotes.push(
          `Step ${idx + 1}: Saved snapshot to USB B (Seed #${liveSeedGen}, passphrase: ${livePassphrase}).`
        )
        break
      case "encrypt-p1":
        if (livePassphrase === "none") {
          liveSeedGen = 2
          livePassphrase = "P1"
          stepNotes.push(
            `Step ${idx + 1}: First-time encryption set passphrase P1 and rotated keys to Seed #2.`
          )
        } else {
          stepNotes.push(
            `Step ${idx + 1}: Wallet is already encrypted (${livePassphrase}).`
          )
        }
        break
      case "receive-btc":
        liveBtc += 1.5
        fundedSeedGen = liveSeedGen
        stepNotes.push(
          `Step ${idx + 1}: Received +1.5 BTC on an address derived from Seed #${liveSeedGen}.`
        )
        break
      case "add-label":
        liveLabels += 1
        stepNotes.push(
          `Step ${idx + 1}: Added coin-origin label #${liveLabels} inside live wallet.dat.`
        )
        break
      case "change-p2":
        if (livePassphrase !== "none") {
          livePassphrase = "P2"
          stepNotes.push(
            `Step ${idx + 1}: Changed live passphrase to P2 without rotating Seed #${liveSeedGen}; earlier USB backups still require P1.`
          )
        } else {
          stepNotes.push(
            `Step ${idx + 1}: Ignored password change because wallet is not encrypted yet.`
          )
        }
        break
    }
  })

  return {
    walletCreated,
    liveSeedGen,
    livePassphrase,
    liveBtc,
    fundedSeedGen,
    liveLabels,
    usbA: evaluateUsbCopy(usbA, liveBtc, fundedSeedGen, liveLabels, livePassphrase),
    usbB: evaluateUsbCopy(usbB, liveBtc, fundedSeedGen, liveLabels, livePassphrase),
    stepNotes,
  }
}

/* ---------------- Simulator 2: Split-Screen Node <-> USB <-> Vault PSBT Lab ---------------- */

export type PsbtScenarioId =
  | "honest"
  | "hijacked-change"
  | "swapped-recipient"
  | "fee-drain"

export type PsbtOutputPreview = {
  index: number
  roleLabel: string
  address: string
  amountBtc: string
  isOwnChange: boolean
  derivationPath?: string
}

export type PsbtScenario = {
  id: PsbtScenarioId
  label: string
  onlineClaim: {
    intendedRecipientName: string
    intendedRecipientAddress: string
    claimedRecipientAmountBtc: string
    claimedChangeBtc: string
    claimedFeeSats: number
    note: string
  }
  usbPayload: {
    filename: string
    inputBtc: string
    outputs: PsbtOutputPreview[]
    actualFeeSats: number
    actualFeeBtc: string
  }
  expectedDecision: "sign" | "reject"
  successHeadline: string
  failureHeadline: string
  explanation: string
}

const ALICE_CHANGE_ADDR = "tb1q8alicechange7p9q2r5t8w3y6u0i4o7p2a5s8d"
const BOB_VERIFIED_ADDR = "tb1q9bob7x4k2m8n5p3r7v2w9y4c6f8h2j5k0l3m9n"
const MALLORY_CHANGE_ADDR = "tb1q6mallorysteal9z8x7c6v5b4n3m2l1k0j9h8g7"
const MALLORY_RECIPIENT_ADDR = "tb1q6malloryswap2w5v8x3z9c4b7n1m6k2j8h5g3f"

export const PSBT_SIMULATOR_SCENARIOS: ReadonlyArray<PsbtScenario> = [
  {
    id: "honest",
    label: "Clean Signet transfer (Alice → Bob)",
    onlineClaim: {
      intendedRecipientName: "Bob",
      intendedRecipientAddress: BOB_VERIFIED_ADDR,
      claimedRecipientAmountBtc: "0.05000000",
      claimedChangeBtc: "0.44998500",
      claimedFeeSats: 1500,
      note: "Online watch-only Node prepared unsigned PSBT from Alice's 0.50000000 BTC UTXO.",
    },
    usbPayload: {
      filename: "pay-bob-001.psbt",
      inputBtc: "0.50000000",
      outputs: [
        {
          index: 0,
          roleLabel: "Recipient output",
          address: BOB_VERIFIED_ADDR,
          amountBtc: "0.05000000",
          isOwnChange: false,
        },
        {
          index: 1,
          roleLabel: "Change output",
          address: ALICE_CHANGE_ADDR,
          amountBtc: "0.44998500",
          isOwnChange: true,
          derivationPath: "m/84'/1'/0'/1/4",
        },
      ],
      actualFeeSats: 1500,
      actualFeeBtc: "0.00001500",
    },
    expectedDecision: "sign",
    successHeadline: "Verified clean PSBT — safe to unlock offline Vault and sign.",
    failureHeadline: "Wait: all outputs and fees actually matched Bob's address and own change.",
    explanation:
      "Output 0 pays Bob's exact verified address (0.05000000 BTC), Output 1 is explicitly recognized by Vault as Alice's own internal change branch (m/84'/1'/0'/1/4), and the 1,500 sat miner fee is normal.",
  },
  {
    id: "hijacked-change",
    label: "Attack 1: Malware hijacks change address",
    onlineClaim: {
      intendedRecipientName: "Bob",
      intendedRecipientAddress: BOB_VERIFIED_ADDR,
      claimedRecipientAmountBtc: "0.05000000",
      claimedChangeBtc: "0.44998500",
      claimedFeeSats: 1500,
      note: "Compromised online Node UI displays normal change returning to Alice, while rewriting Output 1 inside the PSBT bytes.",
    },
    usbPayload: {
      filename: "pay-bob-001.psbt",
      inputBtc: "0.50000000",
      outputs: [
        {
          index: 0,
          roleLabel: "Recipient output",
          address: BOB_VERIFIED_ADDR,
          amountBtc: "0.05000000",
          isOwnChange: false,
        },
        {
          index: 1,
          roleLabel: "Change output (?)",
          address: MALLORY_CHANGE_ADDR,
          amountBtc: "0.44998500",
          isOwnChange: false,
        },
      ],
      actualFeeSats: 1500,
      actualFeeBtc: "0.00001500",
    },
    expectedDecision: "reject",
    successHeadline: "Attack blocked — missing 'own address' marker exposed stolen change.",
    failureHeadline: "Fatal mistake — signing just sent 0.44998500 BTC change to Mallory.",
    explanation:
      "Offline Vault inspects Output 1 against Alice's own keys and shows NO internal derivation ('Not own address'). Never sign when a supposed change output belongs to another key.",
  },
  {
    id: "swapped-recipient",
    label: "Attack 2: Recipient address swapped on clipboard",
    onlineClaim: {
      intendedRecipientName: "Bob",
      intendedRecipientAddress: BOB_VERIFIED_ADDR,
      claimedRecipientAmountBtc: "0.05000000",
      claimedChangeBtc: "0.44998500",
      claimedFeeSats: 1500,
      note: "Clipboard malware on the online machine quietly swapped Bob's address right before generating the PSBT.",
    },
    usbPayload: {
      filename: "pay-bob-001.psbt",
      inputBtc: "0.50000000",
      outputs: [
        {
          index: 0,
          roleLabel: "Recipient output",
          address: MALLORY_RECIPIENT_ADDR,
          amountBtc: "0.05000000",
          isOwnChange: false,
        },
        {
          index: 1,
          roleLabel: "Change output",
          address: ALICE_CHANGE_ADDR,
          amountBtc: "0.44998500",
          isOwnChange: true,
          derivationPath: "m/84'/1'/0'/1/4",
        },
      ],
      actualFeeSats: 1500,
      actualFeeBtc: "0.00001500",
    },
    expectedDecision: "reject",
    successHeadline: "Attack blocked — full address comparison caught Mallory's substitution.",
    failureHeadline: "Fatal mistake — Vault cannot tell Bob's external address apart from Mallory's.",
    explanation:
      "Your offline Vault knows your own change path automatically, but it cannot verify an external recipient unless you compare Output 0 character by character against Bob's verified channel.",
  },
  {
    id: "fee-drain",
    label: "Attack 3: Hidden fee-drain griefing",
    onlineClaim: {
      intendedRecipientName: "Bob",
      intendedRecipientAddress: BOB_VERIFIED_ADDR,
      claimedRecipientAmountBtc: "0.05000000",
      claimedChangeBtc: "0.44998500",
      claimedFeeSats: 1500,
      note: "Compromised coordinator displays a 1,500 sat fee on screen, but shrank change to burn 0.40 BTC as miner fee.",
    },
    usbPayload: {
      filename: "pay-bob-001.psbt",
      inputBtc: "0.50000000",
      outputs: [
        {
          index: 0,
          roleLabel: "Recipient output",
          address: BOB_VERIFIED_ADDR,
          amountBtc: "0.05000000",
          isOwnChange: false,
        },
        {
          index: 1,
          roleLabel: "Change output",
          address: ALICE_CHANGE_ADDR,
          amountBtc: "0.04998500",
          isOwnChange: true,
          derivationPath: "m/84'/1'/0'/1/4",
        },
      ],
      actualFeeSats: 40001500,
      actualFeeBtc: "0.40001500",
    },
    expectedDecision: "reject",
    successHeadline: "Attack blocked — offline Vault exposed the 40,001,500 sat fee.",
    failureHeadline: "Fatal mistake — signing burned 0.40 BTC permanently to miners.",
    explanation:
      "Even when every address is valid, compromised software can drain change into the implicit miner fee. Always check the fee readout on the offline signer before unlocking.",
  },
]

export function evaluatePsbtDecision(
  scenarioId: PsbtScenarioId,
  decision: "sign" | "reject"
): { correct: boolean; headline: string; explanation: string } {
  const scenario =
    PSBT_SIMULATOR_SCENARIOS.find((item) => item.id === scenarioId) ??
    PSBT_SIMULATOR_SCENARIOS[0]
  const correct = decision === scenario.expectedDecision
  return {
    correct,
    headline: correct ? scenario.successHeadline : scenario.failureHeadline,
    explanation: scenario.explanation,
  }
}

/* ---------------- Simulator 3: SHA-256 vs. PGP Release Tamper Lab ---------------- */

export type TamperLabCaseId =
  | "authentic"
  | "corrupted"
  | "phishing-both-replaced"
  | "untrusted-signer"

export type TamperLabCase = {
  id: TamperLabCaseId
  label: string
  downloadSource: string
  sha256Output: string
  sha256Passed: boolean
  gpgOutput: string
  gpgSignatureValid: boolean
  trustedBuilderMatch: boolean
  expectedVerdict: "trust" | "stop"
  explanation: string
}

export const TAMPER_LAB_CASES: ReadonlyArray<TamperLabCase> = [
  {
    id: "authentic",
    label: "Scenario A: Clean release + verified builder signatures",
    downloadSource: "https://bitcoincore.org/bin/bitcoin-core-31.1/",
    sha256Output: "bitcoin-31.1-x86_64-linux-gnu.tar.gz: OK",
    sha256Passed: true,
    gpgOutput:
      'gpg: Good signature from "Gloria Zhao <gloria@bitcoin.org>"\nPrimary key fingerprint: 6B00 2C6E ... (matches independently verified guix.sigs record) + 4 additional builders',
    gpgSignatureValid: true,
    trustedBuilderMatch: true,
    expectedVerdict: "trust",
    explanation:
      "Both conditions hold: the archive matches the hash list byte-for-byte, AND valid PGP signatures trace that hash list to independently authenticated Bitcoin Core builders.",
  },
  {
    id: "corrupted",
    label: "Scenario B: Single corrupted archive byte",
    downloadSource: "https://bitcoincore.org/bin/bitcoin-core-31.1/",
    sha256Output:
      "bitcoin-31.1-x86_64-linux-gnu.tar.gz: FAILED\nsha256sum: WARNING: 1 computed checksum did NOT match",
    sha256Passed: false,
    gpgOutput: 'gpg: Good signature from "Bitcoin Core Release Builder"',
    gpgSignatureValid: true,
    trustedBuilderMatch: true,
    expectedVerdict: "stop",
    explanation:
      "The signed checksum list is genuine, so the FAILED sha256sum proves your downloaded tarball does not match the signed digest (partial download or file tampering). Delete and re-download.",
  },
  {
    id: "phishing-both-replaced",
    label: "Scenario C: Lookalike ad swapped BOTH binary and SHA256SUMS",
    downloadSource: "https://bitcoinc0re-download.com/31.1/",
    sha256Output: "bitcoin-31.1-x86_64-linux-gnu.tar.gz: OK",
    sha256Passed: true,
    gpgOutput:
      "gpg: BAD signature from ...\nOR SHA256SUMS.asc rejected by builder key verification",
    gpgSignatureValid: false,
    trustedBuilderMatch: false,
    expectedVerdict: "stop",
    explanation:
      "Classical phishing trap: sha256sum prints OK because the attacker generated a fresh SHA256SUMS matching their own backdoored tarball. Without builder PGP verification, SHA-256 proves nothing about authorship.",
  },
  {
    id: "untrusted-signer",
    label: "Scenario D: Good PGP signature from an unverified key",
    downloadSource: "https://mirror-fast-btc.example/core/",
    sha256Output: "bitcoin-31.1-x86_64-linux-gnu.tar.gz: OK",
    sha256Passed: true,
    gpgOutput:
      'gpg: Good signature from "Bitcoin Release Mirror <ops@mirror.example>"\nPrimary key fingerprint: DEAD BEEF 1337 ... (NOT present in independently checked guix.sigs)',
    gpgSignatureValid: true,
    trustedBuilderMatch: false,
    expectedVerdict: "stop",
    explanation:
      "Anyone can generate a fresh PGP key pair named 'Bitcoin Release' and create a mathematically 'Good signature'. Always check full key fingerprints against independent builder records.",
  },
]

export function evaluateTamperVerdict(
  caseId: TamperLabCaseId,
  verdict: "trust" | "stop"
): { correct: boolean; explanation: string } {
  const item =
    TAMPER_LAB_CASES.find((c) => c.id === caseId) ?? TAMPER_LAB_CASES[0]
  return {
    correct: verdict === item.expectedVerdict,
    explanation: item.explanation,
  }
}

/* ---------------- Simulator 4: Pure-TS SHA-256 & "Valid Checksum != Entropy" ---------------- */

const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1,
  0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3,
  0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786,
  0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147,
  0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13,
  0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b,
  0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a,
  0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208,
  0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
])

function rotr(value: number, bits: number): number {
  return (value >>> bits) | (value << (32 - bits))
}

export function sha256Bytes(data: Uint8Array): Uint8Array {
  const paddedLength = Math.ceil((data.length + 9) / 64) * 64
  const padded = new Uint8Array(paddedLength)
  padded.set(data)
  padded[data.length] = 0x80
  const bitLength = BigInt(data.length) * 8n
  const view = new DataView(padded.buffer)
  view.setBigUint64(paddedLength - 8, bitLength, false)

  const h = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ])
  const w = new Uint32Array(64)

  for (let offset = 0; offset < paddedLength; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false)
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3)
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10)
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0
    }
    let [a, b, c, d, e, f, g, hh] = h
    for (let i = 0; i < 64; i++) {
      const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)
      const ch = (e & f) ^ (~e & g)
      const temp1 = (hh + s1 + ch + SHA256_K[i] + w[i]) >>> 0
      const s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)
      const maj = (a & b) ^ (a & c) ^ (b & c)
      const temp2 = (s0 + maj) >>> 0
      hh = g
      g = f
      f = e
      e = (d + temp1) >>> 0
      d = c
      c = b
      b = a
      a = (temp1 + temp2) >>> 0
    }
    h[0] = (h[0] + a) >>> 0
    h[1] = (h[1] + b) >>> 0
    h[2] = (h[2] + c) >>> 0
    h[3] = (h[3] + d) >>> 0
    h[4] = (h[4] + e) >>> 0
    h[5] = (h[5] + f) >>> 0
    h[6] = (h[6] + g) >>> 0
    h[7] = (h[7] + hh) >>> 0
  }

  const digest = new Uint8Array(32)
  const outView = new DataView(digest.buffer)
  for (let i = 0; i < 8; i++) outView.setUint32(i * 4, h[i], false)
  return digest
}

export const FIRST_16_BIP39_WORDS = [
  "abandon",
  "ability",
  "able",
  "about",
  "above",
  "absent",
  "absorb",
  "abstract",
  "absurd",
  "abuse",
  "access",
  "accident",
  "account",
  "accuse",
  "achieve",
  "acid",
] as const

export const BIP39_PATTERNS: ReadonlyArray<{
  id: string
  word: string
  bip39Index: number
  description: string
}> = [
  {
    id: "abandon",
    word: "abandon",
    bip39Index: 0,
    description: "Zero-entropy 11× 'abandon' pattern (index 0) — the textbook first BIP-39 test vector.",
  },
  {
    id: "bacon",
    word: "bacon",
    bip39Index: 138,
    description: "Repeated 'bacon' (index 138) — valid checksum, trivial attacker guess in under 1 millisecond.",
  },
  {
    id: "galaxy",
    word: "galaxy",
    bip39Index: 765,
    description: "Repeated 'galaxy' (index 765) — 4 checksum bits never add real cryptographic randomness.",
  },
  {
    id: "velvet",
    word: "velvet",
    bip39Index: 1941,
    description: "Repeated 'velvet' (index 1941) — human repetition collapses 128-bit security to a dictionary check.",
  },
  {
    id: "zoo",
    word: "zoo",
    bip39Index: 2047,
    description: "Max-index 'zoo' (index 2047) — common edge-case test phrase already monitored by sweep bots.",
  },
]

export function computePatternChecksumWord(wordIndex: number, last7Bits = 0): {
  twelfthWordIndex: number
  checksumWord: string
  entropyHex: string
} {
  let bits = 0n
  for (let i = 0; i < 11; i++) {
    bits = (bits << 11n) | BigInt(wordIndex & 0x7ff)
  }
  const entropy128 = (bits << 7n) | BigInt(last7Bits & 0x7f)
  const bytes = new Uint8Array(16)
  for (let i = 15; i >= 0; i--) {
    const shift = BigInt((15 - i) * 8)
    bytes[i] = Number((entropy128 >> shift) & 0xffn)
  }
  const digest = sha256Bytes(bytes)
  const checksum4 = digest[0] >> 4
  return {
    twelfthWordIndex: checksum4,
    checksumWord: FIRST_16_BIP39_WORDS[checksum4],
    entropyHex: Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(""),
  }
}

/* ---------------- Simulator 5: Interactive Descriptor & Miniscript X-Ray ---------------- */

export type DescriptorTokenCategory =
  | "script"
  | "policy"
  | "origin"
  | "key"
  | "branch"
  | "timelock"
  | "checksum"

export type DescriptorXrayToken = {
  id: string
  text: string
  category: DescriptorTokenCategory
  label: string
  authority: string
  privacyBoundary: string
  recoveryImpact: string
}

export type DescriptorXrayPreset = {
  id: "single-sig-wpkh" | "multisig-2of3" | "miniscript-timelock" | "taproot-keypath"
  label: string
  summary: string
  tokens: DescriptorXrayToken[]
}

const KEY_A =
  "tpubDC5FSnBiZDMmhiuCmWAYsLwgLYrrT9rAqvTySfuCCrgsWz8wxMXUS9Tb9iVMvcRbvFcAHGkMD5Kx8koh4GquNGNTfohfk7pgjhaPCdXpoba"
const KEY_B =
  "tpubDFH9dgzveyD8zsvg2g2F4uR8F4Z5m5tS2rU7vW3xY8zA1bC4dE6fG8hJ2kL4mN6pQ8rS2tU4vW6xY8zA1bC3dE5fG7hJ9kL2mN4pQ6"
const KEY_C =
  "tpubDGr4K9n2P5xW8yZ3aB6cD9eF2gH4jK6mN8pQ1rS3tU5vW7xY9zA2bC4dE6fG8hJ1kL3mN5pQ7rS9tU2vW4xY6zA8bC1dE3fG5hJ7kL9"
const KEY_C_RECOVERY =
  "tpubDHs8L2m4P6rT9vW1xY3zA5bC7dE9fG2hJ4kL6mN8pQ1rS3tU5vW7xY9zA2bC4dE6fG8hJ1kL3mN5pQ7rS9tU2vW4xY6zA8bC1dE3fG"

function withVerifiedChecksum(
  id: DescriptorXrayPreset["id"],
  label: string,
  summary: string,
  tokens: Omit<DescriptorXrayToken, never>[]
): DescriptorXrayPreset {
  const body = tokens.map((t) => t.text).join("")
  const checksum = computeDescriptorChecksum(body)
  if (!checksum) throw new Error(`Invalid descriptor body in preset ${id}`)
  return {
    id,
    label,
    summary,
    tokens: [
      ...tokens,
      {
        id: `${id}-checksum`,
        text: `#${checksum}`,
        category: "checksum",
        label: "BIP-380 Error-Detection Checksum",
        authority: "Confirms no typo damaged the string when copying.",
        privacyBoundary: "Public integrity tag — contains zero secret material.",
        recoveryImpact: "Changing a single character invalidates the checksum immediately.",
      },
    ],
  }
}

export const DESCRIPTOR_XRAY_PRESETS: ReadonlyArray<DescriptorXrayPreset> = [
  withVerifiedChecksum(
    "single-sig-wpkh",
    "Single-Sig SegWit (Node Watch-Only)",
    "Standard Bitcoin Core native SegWit single-key policy exported from Vault to online Node.",
    [
      {
        id: "ss-script",
        text: "wpkh(",
        category: "script",
        label: "Native SegWit Key Output (P2WPKH)",
        authority: "Single-key signature check paying lower vByte fees (tb1q / bc1q addresses).",
        privacyBoundary: "Public script type.",
        recoveryImpact: "Tells Core exact address script template to derive and scan.",
      },
      {
        id: "ss-origin",
        text: "[b93dc346/84h/1h/0h]",
        category: "origin",
        label: "Master Fingerprint & BIP-84 Origin Path",
        authority: "Identifies which root key and account depth produced this xpub/tpub.",
        privacyBoundary: "Public metadata used for PSBT signing lookup; reveals derivation index.",
        recoveryImpact: "Offline signer uses fingerprint b93dc346 to match PSBT inputs automatically.",
      },
      {
        id: "ss-key",
        text: `${KEY_A}/<0;1>/*`,
        category: "key",
        label: "Public Key + Multipath External/Change Wildcard",
        authority: "Public key ONLY (tpub). Can observe balances and build unsigned PSBTs, NEVER spend.",
        privacyBoundary: "Privacy-sensitive: reveals every past and future receiving/change address in this account.",
        recoveryImpact: "Core watch-only rebuild requires this exact key + <0;1>/* multipath range; labels live separately in wallet.dat.",
      },
      {
        id: "ss-close",
        text: ")",
        category: "script",
        label: "Descriptor closing boundary",
        authority: "Closes wpkh(...) scope.",
        privacyBoundary: "Syntax marker.",
        recoveryImpact: "Must remain intact before the #checksum.",
      },
    ]
  ),
  withVerifiedChecksum(
    "multisig-2of3",
    "2-of-3 Sorted Multisig (Part III)",
    "Shared policy where any 2 of 3 independent signers can authorize a spend.",
    [
      {
        id: "ms-wsh",
        text: "wsh(sortedmulti(2,",
        category: "policy",
        label: "Witness Script Hash + Sorted 2-of-3 Threshold",
        authority: "Requires valid signatures from any 2 distinct signers below; keys are sorted deterministically.",
        privacyBoundary: "Public policy rule once spent on-chain.",
        recoveryImpact: "Without all three public keys inside sortedmulti(2,...), 2 surviving keys CANNOT compute the witness script.",
      },
      {
        id: "ms-a",
        text: `[a1b2c3d4/48h/1h/0h/2h]${KEY_A}/0/*,`,
        category: "key",
        label: "Signer A Public Descriptor Key",
        authority: "Provides 1 of 3 cosigner verification slots.",
        privacyBoundary: "Public key — does not hold signing capability by itself.",
        recoveryImpact: "Even if Signer A's private key is lost, this PUBLIC key string is still mandatory for B+C to spend.",
      },
      {
        id: "ms-b",
        text: `[e5f6a7b8/48h/1h/0h/2h]${KEY_B}/0/*,`,
        category: "key",
        label: "Signer B Public Descriptor Key",
        authority: "Provides 1 of 3 cosigner verification slots.",
        privacyBoundary: "Public key — watch-only visibility only.",
        recoveryImpact: "Must match exact path /0/* (or <0;1>/*) across all coordinators.",
      },
      {
        id: "ms-c",
        text: `[c9d0e1f2/48h/1h/0h/2h]${KEY_C}/0/*`,
        category: "key",
        label: "Signer C Public Descriptor Key",
        authority: "Provides 1 of 3 cosigner verification slots.",
        privacyBoundary: "Public key — cannot sign without its separate offline wallet.",
        recoveryImpact: "Back up the complete policy descriptor separately with each signer location.",
      },
      {
        id: "ms-close",
        text: "))",
        category: "script",
        label: "Closing wsh(sortedmulti(...)) scope",
        authority: "Finalizes witness script policy.",
        privacyBoundary: "Syntax marker.",
        recoveryImpact: "Verified by Core getdescriptorinfo.",
      },
    ]
  ),
  withVerifiedChecksum(
    "miniscript-timelock",
    "2-of-3 OR Delayed Recovery (older(6))",
    "Miniscript policy allowing normal 2-of-3 spending immediately, or a single delayed key after confirmation aging.",
    [
      {
        id: "tl-or",
        text: "wsh(or_d(",
        category: "branch",
        label: "Miniscript Choice Combinator (or_d)",
        authority: "Creates two spending branches: primary quorum first, alternate delayed recovery branch second.",
        privacyBoundary: "Script branch tree stays hashed behind P2WSH until spent.",
        recoveryImpact: "Losing the full Miniscript text breaks recovery on ANY path even if keys survive.",
      },
      {
        id: "tl-primary",
        text: `multi(2,[a1b2c3d4/48h/1h/0h/2h]${KEY_A}/0/*,[e5f6a7b8/48h/1h/0h/2h]${KEY_B}/0/*,[c9d0e1f2/48h/1h/0h/2h]${KEY_C}/0/*),`,
        category: "policy",
        label: "Primary Branch: Immediate 2-of-3 Quorum",
        authority: "Any two of A/B/C can spend right away with zero block delay.",
        privacyBoundary: "Same quorum visibility as standard multisig when triggered.",
        recoveryImpact: "Needs full descriptor to spend via PSBT.",
      },
      {
        id: "tl-recovery-key",
        text: `and_v(v:pk([c9d0e1f2/48h/1h/0h/2h]${KEY_C_RECOVERY}/2/*),`,
        category: "key",
        label: "Fallback Branch Key: Distinct Recovery Child",
        authority: "Uses a separate child public key (distinct from C's normal key, as Core forbids duplicate keys inside one policy).",
        privacyBoundary: "Public verification branch inside script leaf.",
        recoveryImpact: "Once UTXO age reaches the threshold, this single key + sequence satisfies the spend.",
      },
      {
        id: "tl-older",
        text: "older(6)))",
        category: "timelock",
        label: "Relative CSV Block Delay — older(6)",
        authority: "Enforces BIP-68/112 wait of 6 confirmations from each UTXO's confirmation height (short lab value, not inheritance delay).",
        privacyBoundary: "Forces transaction version & input nSequence check at spend time.",
        recoveryImpact: "Remember: after older(N) matures, this single recovery key can spend without A or B!",
      },
    ]
  ),
  withVerifiedChecksum(
    "taproot-keypath",
    "Taproot Key-Path Single Key (tr(...))",
    "Modern BIP-341 Taproot output showing why 'tr(...)' alone means single-key authority unless a script tree is attached.",
    [
      {
        id: "tr-wrap",
        text: "tr(",
        category: "script",
        label: "Taproot Output Envelope (P2TR)",
        authority: "Creates Bech32m addresses (tb1p / bc1p) with Schnorr key-path signing.",
        privacyBoundary: "Key-path spends look identical on-chain regardless of hidden script branches.",
        recoveryImpact: "Exact output descriptor needed so Core scans witness v1 P2TR outputs.",
      },
      {
        id: "tr-origin",
        text: `[b93dc346/86h/1h/0h]${KEY_A}/0/*)`,
        category: "key",
        label: "Single Internal Schnorr Key (No Script Tree)",
        authority: "Only this single key holds spend authority. Taproot by itself is NOT automatically multisig.",
        privacyBoundary: "Watch-only node scans this key's P2TR addresses without private keys.",
        recoveryImpact: "Recoverable from the private wallet + passphrase; missing key cannot be bypassed.",
      },
    ]
  ),
]

/* ---------------- Simulator 6: Targetedness & 40-Year Dependency Footprint ---------------- */

export type DependencyFootprintInput = {
  hardware: "home-shipped-hw" | "multi-vendor-3hw" | "cash-generic-laptop"
  software: "vendor-companion-apps" | "sparrow-plus-hw-firmware" | "debian-vault-bitcoin-core"
  backup: "plaintext-24word-steel" | "raw-cloud-wallet-dat" | "gpg-encrypted-core-backup"
  verification: "public-server" | "own-core-node-tor"
}

export type DependencyFootprintResult = {
  databaseTrailsCount: number
  physicalTargetScore: "High" | "Elevated" | "Low"
  fortyYearVendorCount: number
  attackerRoiLabel: string
  findings: string[]
}

export const FOOTPRINT_PRESETS: ReadonlyArray<{
  id: string
  label: string
  input: DependencyFootprintInput
}> = [
  {
    id: "recommended-core-vault",
    label: "Vault & Node / Generic Debian Core",
    input: {
      hardware: "cash-generic-laptop",
      software: "debian-vault-bitcoin-core",
      backup: "gpg-encrypted-core-backup",
      verification: "own-core-node-tor",
    },
  },
  {
    id: "single-hw-default",
    label: "Single Hardware Wallet + Steel Seed",
    input: {
      hardware: "home-shipped-hw",
      software: "vendor-companion-apps",
      backup: "plaintext-24word-steel",
      verification: "public-server",
    },
  },
  {
    id: "three-vendor-multisig",
    label: "3-Vendor Hardware Wallet Multisig",
    input: {
      hardware: "multi-vendor-3hw",
      software: "sparrow-plus-hw-firmware",
      backup: "plaintext-24word-steel",
      verification: "public-server",
    },
  },
]

export function evaluateDependencyFootprint(
  input: DependencyFootprintInput
): DependencyFootprintResult {
  let databaseTrailsCount = 0
  let fortyYearVendorCount = 0
  const findings: string[] = []

  if (input.hardware === "home-shipped-hw") {
    databaseTrailsCount += 2
    fortyYearVendorCount += 1
    findings.push(
      "Shipping a niche hardware wallet home puts your identity and delivery address on a dedicated Bitcoin-buyer list."
    )
  } else if (input.hardware === "multi-vendor-3hw") {
    databaseTrailsCount += 4
    fortyYearVendorCount += 3
    findings.push(
      "Three hardware vendors multiply shipping databases, packaging exposure, and decades-long firmware compatibility dependencies."
    )
  } else {
    findings.push(
      "Generic x86-64 hardware gives attackers poor economic ROI (~1 Bitcoin holder per 100 ordinary laptops vs ~100 per 100 hardware wallets)."
    )
  }

  if (input.software === "vendor-companion-apps") {
    databaseTrailsCount += 2
    fortyYearVendorCount += 1
    findings.push(
      "Vendor companion suites add closed firmware pipelines and update-server telemetry."
    )
  } else if (input.software === "sparrow-plus-hw-firmware") {
    fortyYearVendorCount += 2
    findings.push(
      "Desktop coordinator + proprietary HW firmware increases cross-stack upgrade surface."
    )
  } else {
    fortyYearVendorCount += 1
    findings.push(
      "Debian Stable + PGP-verified Bitcoin Core depends only on open consensus rules and standard GNU/PGP tooling."
    )
  }

  if (input.backup === "plaintext-24word-steel") {
    findings.push(
      "Plaintext 24-word metal plates remain immediately spendable by anyone who briefly sees or photographs them."
    )
  } else if (input.backup === "raw-cloud-wallet-dat") {
    databaseTrailsCount += 2
    findings.push(
      "Uploading an unwrapped wallet.dat without outer GPG exposes public descriptors, addresses, balances, and Bitcoin-holder identity to cloud breaches."
    )
  } else {
    findings.push(
      "Neutrally named .gpg envelope hides Bitcoin metadata while separating file storage from KeePassXC passphrases."
    )
  }

  if (input.verification === "public-server") {
    databaseTrailsCount += 2
    findings.push(
      "Querying third-party Electrum/web servers leaks address clusters and IP addresses and outsources transaction verification."
    )
  } else {
    findings.push(
      "Your own Core node routed via Tor validates every rule locally without exposing wallet queries to public servers."
    )
  }

  const physicalTargetScore: DependencyFootprintResult["physicalTargetScore"] =
    input.hardware === "cash-generic-laptop" &&
    input.backup === "gpg-encrypted-core-backup"
      ? "Low"
      : input.backup === "plaintext-24word-steel" ||
          input.hardware === "multi-vendor-3hw"
        ? "High"
        : "Elevated"

  const attackerRoiLabel =
    input.hardware === "cash-generic-laptop"
      ? "Low attacker ROI (~1% generic target density)"
      : "High targetedness (~100% Bitcoin-buyer signal)"

  return {
    databaseTrailsCount,
    physicalTargetScore,
    fortyYearVendorCount,
    attackerRoiLabel,
    findings,
  }
}

/* ---------------- Zero-Server Practice PSBT & Descriptor Inspector ---------------- */

export type ParsedPsbtInputSummary = {
  index: number
  hasNonWitnessUtxo: boolean
  witnessUtxoSats: bigint | null
  partialSigCount: number
  hasTaprootKeySig: boolean
  isFinalized: boolean
  bip32Fingerprints: string[]
}

export type ParsedPsbtOutputSummary = {
  index: number
  amountSats: bigint | null
  scriptType: string
  isOwnAddress: boolean
  derivationPaths: string[]
}

export type PracticeInspectionResult =
  | { kind: "empty" }
  | { kind: "rejected"; reason: string }
  | { kind: "error"; message: string }
  | {
      kind: "psbt"
      psbtVersion: 0 | 2
      txVersion: number | null
      inputCount: number
      outputCount: number
      totalInputSats: bigint | null
      totalOutputSats: bigint | null
      feeSats: bigint | null
      inputs: ParsedPsbtInputSummary[]
      outputs: ParsedPsbtOutputSummary[]
    }
  | {
      kind: "descriptor"
      body: string
      suppliedChecksum: string | null
      expectedChecksum: string | null
      checksumValid: boolean
      topLevelScript: string
      quorumLabel: string | null
      timelocks: string[]
      keyOrigins: string[]
      tpubCount: number
      hasWildcard: boolean
      hasMultipath: boolean
    }

function base64ToUint8Array(input: string): Uint8Array | null {
  const clean = input.replace(/\s+/g, "")
  if (!clean || !/^[A-Za-z0-9+/]+={0,2}$/.test(clean)) return null
  try {
    const bin = atob(clean)
    const out = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
    return out
  } catch {
    return null
  }
}

function hexToUint8Array(input: string): Uint8Array | null {
  const clean = input.replace(/\s+/g, "").toLowerCase()
  if (!clean || clean.length % 2 !== 0 || !/^[0-9a-f]+$/.test(clean)) return null
  const out = new Uint8Array(clean.length / 2)
  for (let i = 0; i < out.length; i++) {
    out[i] = Number.parseInt(clean.slice(i * 2, i * 2 + 2), 16)
  }
  return out
}

function readUint32LE(bytes: Uint8Array, offset: number): number {
  return (
    (bytes[offset] |
      (bytes[offset + 1] << 8) |
      (bytes[offset + 2] << 16) |
      (bytes[offset + 3] << 24)) >>>
    0
  )
}

function readUint64LE(bytes: Uint8Array, offset: number): bigint {
  let out = 0n
  for (let i = 7; i >= 0; i--) {
    out = (out << 8n) | BigInt(bytes[offset + i])
  }
  return out
}

function readCompactSize(
  bytes: Uint8Array,
  offset: number
): { value: number; next: number } | null {
  if (offset >= bytes.length) return null
  const first = bytes[offset]
  if (first < 0xfd) return { value: first, next: offset + 1 }
  if (first === 0xfd) {
    if (offset + 3 > bytes.length) return null
    return {
      value: bytes[offset + 1] | (bytes[offset + 2] << 8),
      next: offset + 3,
    }
  }
  if (first === 0xfe) {
    if (offset + 5 > bytes.length) return null
    return { value: readUint32LE(bytes, offset + 1), next: offset + 5 }
  }
  if (offset + 9 > bytes.length) return null
  return {
    value: Number(readUint64LE(bytes, offset + 1)),
    next: offset + 9,
  }
}

function formatBip32PathValue(val: Uint8Array): string {
  if (val.length < 4 || val.length % 4 !== 0) return "unknown"
  const fp = Array.from(val.subarray(0, 4), (b) =>
    b.toString(16).padStart(2, "0")
  ).join("")
  const steps: string[] = []
  for (let o = 4; o < val.length; o += 4) {
    const idx = readUint32LE(val, o)
    const hardened = (idx & 0x80000000) !== 0
    steps.push(`${idx & 0x7fffffff}${hardened ? "'" : ""}`)
  }
  return `[${fp}${steps.length ? "/" + steps.join("/") : ""}]`
}

function classifyScriptPubKey(script: Uint8Array): string {
  if (script.length === 22 && script[0] === 0x00 && script[1] === 0x14) {
    return "P2WPKH (SegWit v0 single-key)"
  }
  if (script.length === 34 && script[0] === 0x00 && script[1] === 0x20) {
    return "P2WSH (SegWit v0 script / multisig)"
  }
  if (script.length === 34 && script[0] === 0x51 && script[1] === 0x20) {
    return "P2TR (Taproot v1)"
  }
  if (
    script.length === 25 &&
    script[0] === 0x76 &&
    script[1] === 0xa9 &&
    script[2] === 0x14 &&
    script[23] === 0x88 &&
    script[24] === 0xac
  ) {
    return "P2PKH (Legacy)"
  }
  if (
    script.length === 23 &&
    script[0] === 0xa9 &&
    script[1] === 0x14 &&
    script[22] === 0x87
  ) {
    return "P2SH (Script hash)"
  }
  if (script.length > 0 && script[0] === 0x6a) return "OP_RETURN (Data)"
  return `Script (${script.length} bytes)`
}

function parseRawUnsignedTx(
  tx: Uint8Array
): {
  version: number
  inputCount: number
  outputs: Array<{ amountSats: bigint; scriptType: string }>
} | null {
  if (tx.length < 10) return null
  const version = readUint32LE(tx, 0)
  let o = 4
  let segwit = false
  if (tx[o] === 0x00 && tx[o + 1] === 0x01) {
    segwit = true
    o += 2
  }
  const vinCount = readCompactSize(tx, o)
  if (!vinCount) return null
  o = vinCount.next
  for (let i = 0; i < vinCount.value; i++) {
    if (o + 36 > tx.length) return null
    o += 36
    const scriptLen = readCompactSize(tx, o)
    if (!scriptLen) return null
    o = scriptLen.next + scriptLen.value + 4
    if (o > tx.length) return null
  }
  const voutCount = readCompactSize(tx, o)
  if (!voutCount) return null
  o = voutCount.next
  const outputs: Array<{ amountSats: bigint; scriptType: string }> = []
  for (let i = 0; i < voutCount.value; i++) {
    if (o + 8 > tx.length) return null
    const amountSats = readUint64LE(tx, o)
    o += 8
    const spkLen = readCompactSize(tx, o)
    if (!spkLen || spkLen.next + spkLen.value > tx.length) return null
    const spk = tx.subarray(spkLen.next, spkLen.next + spkLen.value)
    outputs.push({ amountSats, scriptType: classifyScriptPubKey(spk) })
    o = spkLen.next + spkLen.value
  }
  if (segwit && o >= tx.length) return null
  return { version, inputCount: vinCount.value, outputs }
}

function readKeyValueMap(
  bytes: Uint8Array,
  start: number
): { entries: Array<{ key: Uint8Array; value: Uint8Array }>; next: number } | null {
  const entries: Array<{ key: Uint8Array; value: Uint8Array }> = []
  let o = start
  while (o < bytes.length) {
    const kLen = readCompactSize(bytes, o)
    if (!kLen) return null
    o = kLen.next
    if (kLen.value === 0) {
      return { entries, next: o }
    }
    if (o + kLen.value > bytes.length) return null
    const key = bytes.subarray(o, o + kLen.value)
    o += kLen.value
    const vLen = readCompactSize(bytes, o)
    if (!vLen || vLen.next + vLen.value > bytes.length) return null
    const value = bytes.subarray(vLen.next, vLen.next + vLen.value)
    o = vLen.next + vLen.value
    entries.push({ key, value })
  }
  return null
}

function parsePsbtBytes(bytes: Uint8Array): PracticeInspectionResult {
  if (
    bytes.length < 6 ||
    bytes[0] !== 0x70 ||
    bytes[1] !== 0x73 ||
    bytes[2] !== 0x62 ||
    bytes[3] !== 0x74 ||
    bytes[4] !== 0xff
  ) {
    return { kind: "error", message: "Missing PSBT magic header (0x70736274ff)." }
  }

  const globalMap = readKeyValueMap(bytes, 5)
  if (!globalMap) {
    return { kind: "error", message: "Truncated PSBT global key-value map." }
  }

  let psbtVersion: 0 | 2 = 0
  let txVersion: number | null = null
  let inputCount = 0
  let outputCount = 0
  let v0Outputs: Array<{ amountSats: bigint; scriptType: string }> = []

  for (const { key, value } of globalMap.entries) {
    const keyType = key[0]
    if (keyType === 0xfb && value.length === 4) {
      const ver = readUint32LE(value, 0)
      if (ver === 2) psbtVersion = 2
    } else if (keyType === 0x00) {
      const parsedTx = parseRawUnsignedTx(value)
      if (parsedTx) {
        txVersion = parsedTx.version
        inputCount = parsedTx.inputCount
        outputCount = parsedTx.outputs.length
        v0Outputs = parsedTx.outputs
      }
    } else if (keyType === 0x02 && value.length === 4) {
      txVersion = readUint32LE(value, 0)
    } else if (keyType === 0x04) {
      const c = readCompactSize(value, 0)
      if (c) inputCount = c.value
    } else if (keyType === 0x05) {
      const c = readCompactSize(value, 0)
      if (c) outputCount = c.value
    }
  }

  let offset = globalMap.next
  const inputs: ParsedPsbtInputSummary[] = []
  for (let i = 0; i < inputCount; i++) {
    const map = readKeyValueMap(bytes, offset)
    if (!map) {
      return { kind: "error", message: `Truncated PSBT input map #${i}.` }
    }
    offset = map.next
    let hasNonWitnessUtxo = false
    let witnessUtxoSats: bigint | null = null
    let partialSigCount = 0
    let hasTaprootKeySig = false
    let isFinalized = false
    const bip32Fingerprints: string[] = []

    for (const { key, value } of map.entries) {
      const t = key[0]
      if (t === 0x00) hasNonWitnessUtxo = true
      else if (t === 0x01 && value.length >= 8) {
        witnessUtxoSats = readUint64LE(value, 0)
      } else if (t === 0x02) {
        partialSigCount++
      } else if (t === 0x06 || t === 0x16) {
        const formatted = formatBip32PathValue(value)
        if (!bip32Fingerprints.includes(formatted)) bip32Fingerprints.push(formatted)
      } else if (t === 0x07 || t === 0x08 || t === 0x17) {
        isFinalized = true
      } else if (t === 0x13) {
        hasTaprootKeySig = true
      }
    }
    inputs.push({
      index: i,
      hasNonWitnessUtxo,
      witnessUtxoSats,
      partialSigCount,
      hasTaprootKeySig,
      isFinalized,
      bip32Fingerprints,
    })
  }

  const outputs: ParsedPsbtOutputSummary[] = []
  for (let i = 0; i < outputCount; i++) {
    const map = readKeyValueMap(bytes, offset)
    if (!map) {
      return { kind: "error", message: `Truncated PSBT output map #${i}.` }
    }
    offset = map.next
    let amountSats: bigint | null = v0Outputs[i]?.amountSats ?? null
    let scriptType = v0Outputs[i]?.scriptType ?? "Unknown"
    const derivationPaths: string[] = []

    for (const { key, value } of map.entries) {
      const t = key[0]
      if (t === 0x03 && value.length === 8) {
        amountSats = readUint64LE(value, 0)
      } else if (t === 0x04) {
        scriptType = classifyScriptPubKey(value)
      } else if (t === 0x02 || t === 0x07) {
        derivationPaths.push(formatBip32PathValue(value))
      }
    }
    outputs.push({
      index: i,
      amountSats,
      scriptType,
      isOwnAddress: derivationPaths.length > 0,
      derivationPaths,
    })
  }

  const allInputsHaveAmount =
    inputs.length > 0 && inputs.every((inp) => inp.witnessUtxoSats !== null)
  const totalInputSats = allInputsHaveAmount
    ? inputs.reduce((acc, inp) => acc + (inp.witnessUtxoSats ?? 0n), 0n)
    : null
  const allOutputsHaveAmount =
    outputs.length > 0 && outputs.every((out) => out.amountSats !== null)
  const totalOutputSats = allOutputsHaveAmount
    ? outputs.reduce((acc, out) => acc + (out.amountSats ?? 0n), 0n)
    : null
  const feeSats =
    totalInputSats !== null && totalOutputSats !== null
      ? totalInputSats - totalOutputSats
      : null

  return {
    kind: "psbt",
    psbtVersion,
    txVersion,
    inputCount,
    outputCount,
    totalInputSats,
    totalOutputSats,
    feeSats,
    inputs,
    outputs,
  }
}

export function formatSatsAsBtc(sats: bigint): string {
  const whole = sats / 100000000n
  const frac = (sats < 0n ? -sats : sats) % 100000000n
  return `${whole}.${frac.toString().padStart(8, "0")} BTC`
}

export function inspectPracticeArtifact(rawInput: string): PracticeInspectionResult {
  const trimmed = rawInput.trim()
  if (!trimmed) return { kind: "empty" }

  if (/\b[xyztuv]prv[1-9A-HJ-NP-Za-km-z]{20,}/i.test(trimmed)) {
    return {
      kind: "rejected",
      reason:
        "Blocked private extended key (xprv/tprv/zprv). Never paste spending keys into a browser.",
    }
  }
  if (/\b(?:xpub|ypub|zpub)[1-9A-HJ-NP-Za-km-z]{20,}/.test(trimmed)) {
    return {
      kind: "rejected",
      reason:
        "Blocked mainnet extended public key (xpub/ypub/zpub). Keep mainnet wallet data out of the browser and inspect only Signet or Regtest test artifacts.",
    }
  }
  if (/\bbc1[ac-hj-np-z02-9]{20,}/i.test(trimmed)) {
    return {
      kind: "rejected",
      reason:
        "Blocked mainnet Bitcoin address (bc1...). Use only Signet/Regtest practice outputs here.",
    }
  }
  if (/\b[5KLc][1-9A-HJ-NP-Za-km-z]{50,51}\b/.test(trimmed)) {
    return {
      kind: "rejected",
      reason:
        "Blocked WIF private key. Never paste private keys into any web page.",
    }
  }

  const compactNoSpace = trimmed.replace(/\s+/g, "")
  if (compactNoSpace.startsWith("cHNidP")) {
    const bytes = base64ToUint8Array(compactNoSpace)
    if (!bytes) return { kind: "error", message: "Malformed Base64 PSBT input." }
    return parsePsbtBytes(bytes)
  }
  if (/^70736274ff/i.test(compactNoSpace)) {
    const bytes = hexToUint8Array(compactNoSpace)
    if (!bytes) return { kind: "error", message: "Malformed hex PSBT input." }
    return parsePsbtBytes(bytes)
  }

  const scriptMatch = trimmed.match(/^(wpkh|wsh|tr|pkh|sh|multi|sortedmulti|raw)\(/)
  if (scriptMatch) {
    const verified = verifyDescriptorString(trimmed)
    const quorumMatch = verified.body.match(/\b(?:sorted)?multi\((\d+),/)
    const tpubs = verified.body.match(/\btpub[1-9A-HJ-NP-Za-km-z]{20,}\b/g) ?? []
    const origins = verified.body.match(/\[[0-9a-fA-F]{8}(?:\/[0-9'hH]+)+\]/g) ?? []
    const timelocks = verified.body.match(/\b(?:older|after)\(\d+\)/g) ?? []
    return {
      kind: "descriptor",
      body: verified.body,
      suppliedChecksum: verified.suppliedChecksum,
      expectedChecksum: verified.expectedChecksum,
      checksumValid: verified.checksumValid,
      topLevelScript: scriptMatch[1],
      quorumLabel: quorumMatch
        ? `${quorumMatch[1]}-of-${Math.max(tpubs.length, Number(quorumMatch[1]))} threshold`
        : null,
      timelocks,
      keyOrigins: origins,
      tpubCount: tpubs.length,
      hasWildcard: verified.body.includes("/*"),
      hasMultipath: /<0;1>/.test(verified.body),
    }
  }

  return {
    kind: "error",
    message:
      "Unrecognized input. Paste a Base64 PSBT (starting with cHNidP), a hex PSBT (70736274ff...), or a Signet/Regtest public descriptor (wpkh(...), wsh(...), tr(...)).",
  }
}
