import { BIP39_WORDS } from "./bip39-words"
import type {
  BackupDistributionOption,
  FamilyContinuityOption,
  FollowUpAnswer,
  HardwareEnvironmentOption,
  MultisigAndMetadataOption,
  PassphraseHandlingOption,
  RecoveryProofOption,
  RedTeamIntake,
  RootSecretOption,
  TargetednessAndSupplyChainOption,
  TrustedPersonOption,
  VerificationAndNodeOption,
} from "./types"

export type SensitivityScanResult =
  | { ok: true }
  | { ok: false; code: string; message: string }

const EXTENDED_KEY_RE = /\b([xyzltuv]pub|[xyzltuv]prv)[1-9A-HJ-NP-Za-km-z]{20,}\b/i
const BECH32_ADDRESS_RE = /\b(bc1|tb1|bcrt1)[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{20,}\b/i
const BASE58_ADDRESS_RE = /\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b/
const WIF_KEY_RE = /\b[5KL][1-9A-HJ-NP-Za-km-z]{50,51}\b/
const PGP_ARMOR_RE = /-----BEGIN PGP /i
const EMAIL_RE = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i
const STREET_ADDRESS_RE =
  /\b\d{1,5}\s+[A-Za-z0-9.\s]{2,30}\b(?:street|st\.?|avenue|ave\.?|road|rd\.?|boulevard|blvd\.?|lane|ln\.?|drive|dr\.?|apt\.?|apartment)\b/i
const PHONE_RE = /(?:\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b/
const HOLDINGS_AMOUNT_RE =
  /(?:\$\s*\d[\d,.]*(?:\s*[kmb])?\b|\b\d+(?:[.,]\d+)?\s*(?:btc|bitcoin|sats|satoshis)\b)/i
const PLACEHOLDER_TOKEN_RE = /\[[A-Z0-9_]+\]/g

function hasConsecutiveBip39Words(text: string): boolean {
  const withoutPlaceholders = text.replace(PLACEHOLDER_TOKEN_RE, " ")
  const tokens = withoutPlaceholders.toLowerCase().match(/[a-z]+/g) ?? []
  let streak = 0
  for (const token of tokens) {
    if (BIP39_WORDS.has(token)) {
      streak += 1
      if (streak >= 3) return true
    } else {
      streak = 0
    }
  }
  return false
}

function scanString(text: string): SensitivityScanResult {
  if (PGP_ARMOR_RE.test(text)) {
    return {
      ok: false,
      code: "pgp_material_blocked",
      message:
        "Remove any OpenPGP key or armored block. Only architectural descriptions and placeholders are allowed.",
    }
  }
  if (EXTENDED_KEY_RE.test(text)) {
    return {
      ok: false,
      code: "extended_key_blocked",
      message:
        "Extended keys (xpub/ypub/zpub/xprv) are blocked. Use placeholders such as [DESCRIPTOR_BACKUP_A].",
    }
  }
  if (WIF_KEY_RE.test(text)) {
    return {
      ok: false,
      code: "private_key_blocked",
      message:
        "Private key material (WIF) is blocked. Never paste keys into any web form.",
    }
  }
  if (BECH32_ADDRESS_RE.test(text) || BASE58_ADDRESS_RE.test(text)) {
    return {
      ok: false,
      code: "bitcoin_address_blocked",
      message:
        "Bitcoin addresses are blocked to protect your privacy. Use placeholders instead.",
    }
  }
  if (EMAIL_RE.test(text)) {
    return {
      ok: false,
      code: "email_blocked",
      message:
        "Email addresses are blocked. Keep personally identifying details out of the intake.",
    }
  }
  if (STREET_ADDRESS_RE.test(text) || PHONE_RE.test(text)) {
    return {
      ok: false,
      code: "physical_identity_blocked",
      message:
        "Street addresses and phone numbers are blocked. Use placeholders like [LOCATION_A] and [TRUSTED_PERSON_1].",
    }
  }
  if (HOLDINGS_AMOUNT_RE.test(text)) {
    return {
      ok: false,
      code: "holdings_amount_blocked",
      message:
        "Do not disclose dollar or BTC balances. The architecture audit never depends on holdings size.",
    }
  }
  if (hasConsecutiveBip39Words(text)) {
    return {
      ok: false,
      code: "bip39_sequence_blocked",
      message:
        "Three or more consecutive BIP39 wordlist tokens were detected. Never paste seed words or word fragments.",
    }
  }
  return { ok: true }
}

export function scanForSensitiveData(value: unknown): SensitivityScanResult {
  if (typeof value === "string") {
    return scanString(value)
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      const result = scanForSensitiveData(item)
      if (!result.ok) return result
    }
    return { ok: true }
  }
  if (value && typeof value === "object") {
    for (const entry of Object.values(value)) {
      const result = scanForSensitiveData(entry)
      if (!result.ok) return result
    }
  }
  return { ok: true }
}

const ROOT_SECRETS = new Set<RootSecretOption>([
  "bip39_paper_or_metal",
  "bip39_plus_passphrase",
  "bitcoin_core_gpg_wallet",
  "exchange_or_custodial",
  "unclear_or_mixed",
])

const HARDWARE_ENVIRONMENTS = new Set<HardwareEnvironmentOption>([
  "single_hardware_wallet",
  "multi_vendor_hardware_wallets",
  "everyday_computer",
  "dedicated_generic_linux_core",
  "debian_vault_and_node",
])

const VERIFICATION_AND_NODE = new Set<VerificationAndNodeOption>([
  "own_verified_core_node",
  "third_party_or_vendor_server",
  "exchange_only",
  "unverified_software",
])

const TARGETEDNESS_SUPPLY_CHAIN = new Set<TargetednessAndSupplyChainOption>([
  "shipped_home_visible_items",
  "shipped_home_hidden_items",
  "commodity_hardware_minimal_signal",
  "custodial_kyc_only",
])

const MULTISIG_METADATA = new Set<MultisigAndMetadataOption>([
  "singlesig_simple",
  "multisig_descriptor_missing_or_with_seed",
  "multisig_descriptor_in_password_manager",
  "multisig_independent_verified_backups",
])

const BACKUP_DISTRIBUTION = new Set<BackupDistributionOption>([
  "none",
  "single_location",
  "two_plus_locations",
])

const PASSPHRASE_HANDLING = new Set<PassphraseHandlingOption>([
  "none",
  "memorized_only",
  "separated_physical_or_encrypted",
  "stored_with_seed",
])

const RECOVERY_PROOF = new Set<RecoveryProofOption>([
  "never_tested",
  "tested_partial_only",
  "tested_full_clean_restore",
])

const FAMILY_CONTINUITY = new Set<FamilyContinuityOption>([
  "none",
  "verbal_only",
  "secret_in_will_or_notes",
  "zero_secret_written_playbook",
])

const TRUSTED_PERSON = new Set<TrustedPersonOption>([
  "non_technical_partner",
  "moderately_technical_family",
  "technical_executor",
  "no_designated_person",
])

const INTAKE_KEYS = new Set([
  "rootSecret",
  "hardwareEnvironment",
  "verificationAndNode",
  "targetednessAndSupplyChain",
  "multisigAndMetadata",
  "backupDistribution",
  "passphraseHandling",
  "recoveryProof",
  "familyContinuity",
  "trustedPerson",
  "additionalNotes",
])

function hasDisallowedControlChars(text: string): boolean {
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i)
    if ((code < 32 && code !== 9 && code !== 10 && code !== 13) || code === 127) {
      return true
    }
  }
  return false
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value)
}

function normalizeNotes(raw: unknown): string | null {
  if (raw === undefined) return ""
  if (typeof raw !== "string") return null
  if (hasDisallowedControlChars(raw)) return null
  const trimmed = raw.trim()
  if (trimmed.length > 600) return null
  return trimmed
}

export function validateRedTeamIntake(input: unknown): RedTeamIntake | null {
  if (!isPlainObject(input)) return null
  const keys = Object.keys(input)
  for (const key of keys) {
    if (!INTAKE_KEYS.has(key)) return null
  }
  const additionalNotes = normalizeNotes(input.additionalNotes)
  if (additionalNotes === null) return null

  if (
    !ROOT_SECRETS.has(input.rootSecret as RootSecretOption) ||
    !HARDWARE_ENVIRONMENTS.has(
      input.hardwareEnvironment as HardwareEnvironmentOption
    ) ||
    !VERIFICATION_AND_NODE.has(
      input.verificationAndNode as VerificationAndNodeOption
    ) ||
    !TARGETEDNESS_SUPPLY_CHAIN.has(
      input.targetednessAndSupplyChain as TargetednessAndSupplyChainOption
    ) ||
    !MULTISIG_METADATA.has(
      input.multisigAndMetadata as MultisigAndMetadataOption
    ) ||
    !BACKUP_DISTRIBUTION.has(
      input.backupDistribution as BackupDistributionOption
    ) ||
    !PASSPHRASE_HANDLING.has(
      input.passphraseHandling as PassphraseHandlingOption
    ) ||
    !RECOVERY_PROOF.has(input.recoveryProof as RecoveryProofOption) ||
    !FAMILY_CONTINUITY.has(input.familyContinuity as FamilyContinuityOption) ||
    !TRUSTED_PERSON.has(input.trustedPerson as TrustedPersonOption)
  ) {
    return null
  }

  return {
    rootSecret: input.rootSecret as RootSecretOption,
    hardwareEnvironment: input.hardwareEnvironment as HardwareEnvironmentOption,
    verificationAndNode: input.verificationAndNode as VerificationAndNodeOption,
    targetednessAndSupplyChain:
      input.targetednessAndSupplyChain as TargetednessAndSupplyChainOption,
    multisigAndMetadata: input.multisigAndMetadata as MultisigAndMetadataOption,
    backupDistribution: input.backupDistribution as BackupDistributionOption,
    passphraseHandling: input.passphraseHandling as PassphraseHandlingOption,
    recoveryProof: input.recoveryProof as RecoveryProofOption,
    familyContinuity: input.familyContinuity as FamilyContinuityOption,
    trustedPerson: input.trustedPerson as TrustedPersonOption,
    additionalNotes,
  }
}

export function validateFollowUpAnswers(
  input: unknown
): FollowUpAnswer[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > 6) {
    return null
  }
  const normalized: FollowUpAnswer[] = []
  for (const item of input) {
    if (!isPlainObject(item)) return null
    const keys = Object.keys(item)
    if (keys.some((k) => k !== "id" && k !== "answer")) return null
    if (typeof item.id !== "string" || typeof item.answer !== "string") {
      return null
    }
    const id = item.id.trim()
    const answer = item.answer.trim()
    if (!id || id.length > 64 || hasDisallowedControlChars(id)) return null
    if (!answer || answer.length > 800 || hasDisallowedControlChars(answer)) {
      return null
    }
    normalized.push({ id, answer })
  }
  return normalized
}
