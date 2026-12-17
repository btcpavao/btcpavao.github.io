import { evaluateCustodyArchitecture } from "./failure-engine"
import type {
  BlueprintDocumentPack,
  DeterministicAudit,
  FollowUpQuestion,
  RedTeamIntake,
} from "./types"

export const SAMPLE_INTAKE: RedTeamIntake = {
  rootSecret: "bip39_plus_passphrase",
  hardwareEnvironment: "multi_vendor_hardware_wallets",
  verificationAndNode: "third_party_or_vendor_server",
  targetednessAndSupplyChain: "shipped_home_visible_items",
  multisigAndMetadata: "multisig_descriptor_in_password_manager",
  backupDistribution: "two_plus_locations",
  passphraseHandling: "memorized_only",
  recoveryProof: "never_tested",
  familyContinuity: "verbal_only",
  trustedPerson: "non_technical_partner",
  additionalNotes:
    "2-of-3 quorum across [DEVICE_1], [DEVICE_2], and [DEVICE_3]. Descriptor backed up in password manager; metal plates at [LOCATION_A] and [LOCATION_B].",
}

export const SAMPLE_DETERMINISTIC_AUDIT: DeterministicAudit =
  evaluateCustodyArchitecture(SAMPLE_INTAKE)

export const SAMPLE_FOLLOWUP_QUESTIONS: readonly FollowUpQuestion[] = [
  {
    id: "q_descriptor_spof",
    axis: "Multisig & Metadata Dependencies",
    contradiction:
      "You built a 2-of-3 quorum to avoid single points of failure, yet the output descriptor sits in a single password manager.",
    question:
      "If you are incapacitated tonight, how does [TRUSTED_PERSON_1] unlock that password manager and export the descriptor without calling you?",
  },
  {
    id: "q_memorized_passphrase",
    axis: "Passphrase & Human Memory",
    contradiction:
      "You rely on a memorized passphrase across a multi-year holding horizon without testing a full restore.",
    question:
      "If your passphrase is never written down apart from the seed plates, what exact mechanism prevents permanent loss if you suffer a medical event or forget one character after 5 years?",
  },
  {
    id: "q_untested_interop",
    axis: "Proven Recovery",
    contradiction:
      "Three hardware vendors must interoperate during recovery, yet you have never executed a clean wipe-and-restore test.",
    question:
      "Which software coordinator is expected to reconstruct the 2-of-3 wallet if one hardware vendor disappears or bricks a device during a firmware update?",
  },
  {
    id: "q_targetedness_shipping",
    axis: "Targetedness & Supply Chain",
    contradiction:
      "Hardware devices and metal seed plates were ordered to your residence, leaving vendor and shipping metadata.",
    question:
      "What in your physical environment separates ordinary household items from high-signal Bitcoin artifacts if your home is burgled or inspected?",
  },
]

export const SAMPLE_BLUEPRINT_PACK: BlueprintDocumentPack = {
  audit: {
    executiveVerdict:
      "I would not entrust meaningful long-term Bitcoin savings to this architecture in its current state. While distributing steel backups across two locations lowers single-building fire risk, the combination of a memorized passphrase, a password-manager-only multisig descriptor, three vendor supply chains, and zero clean restore drills makes accidental family lockout far more likely than external theft.",
    currentSetupStrengths: [
      "Backup material is split across two physical locations ([LOCATION_A] and [LOCATION_B]), avoiding single-building fire destruction.",
      "You thought about separating a passphrase from the underlying mnemonic material rather than leaving a bare single-factor sheet on a desk.",
    ],
    scenarioAnalyses: [
      {
        scenarioId: "fire_physical_loss",
        summary:
          "Two separated locations mitigate total fire loss, but plaintext BIP39 plates still carry bearer-instrument risk if either location is compromised.",
        failureMechanism:
          "If [LOCATION_A] is destroyed, recovery depends completely on [LOCATION_B] plus your memorized passphrase and password-manager descriptor.",
        immediateFix:
          "Do not move mainnet coins yet. First eliminate single-point dependencies on memory and password managers during a valueless practice cycle.",
      },
      {
        scenarioId: "burglary_targetedness",
        summary:
          "Dedicated hardware wallets, steel seed plates, and vendor shipping records raise Bitcoin-specific targetedness.",
        failureMechanism:
          "A Bitcoin-branded hardware wallet or stamped metal plate immediately announces what it protects, narrowing an attacker's search even when hidden.",
        immediateFix:
          "Keep custody artifacts generic and non-obvious; replace stamped metal mnemonics with encrypted backups whose ciphertext looks like ordinary data.",
      },
      {
        scenarioId: "primary_holder_death",
        summary:
          "CRITICAL FAIL: A memorized passphrase combined with verbal-only continuity guarantees permanent family lockout.",
        failureMechanism:
          "[TRUSTED_PERSON_1] lacks both the memorized passphrase and an independent, tested path to recover the multisig descriptor from your password manager.",
        immediateFix:
          "Write down zero-secret operational instructions and separate the unlocking credential physically from the encrypted wallet backup before any other change.",
      },
      {
        scenarioId: "vendor_supply_chain",
        summary:
          "Three Bitcoin-specific hardware vendors plus third-party validation servers expand trust assumptions you cannot inspect.",
        failureMechanism:
          "Multi-vendor multisig replaces one vendor relationship with three firmware stacks, three shipping trails, and companion software dependencies.",
        immediateFix:
          "Verify every software download with OpenPGP signatures and validate transactions against your own Bitcoin Core node.",
      },
      {
        scenarioId: "passphrase_bitrot",
        summary:
          "CRITICAL FAIL: Recovery has never been tested from scratch on a clean machine.",
        failureMechanism:
          "An untested backup is an unproven assumption. A single typo in the memorized passphrase or an outdated coordinator format turns recovery into guesswork.",
        immediateFix:
          "Run a disposable Signet create-encrypt-wipe-restore cycle until restoring a wallet from scratch is routine.",
      },
      {
        scenarioId: "metadata_lockout",
        summary:
          "CRITICAL FAIL: A 2-of-3 quorum without redundant offline descriptor backups fails even if two seed plates survive.",
        failureMechanism:
          "Without the exact output descriptor, two BIP39 seeds cannot deterministically locate multisig UTXOs or verify change outputs.",
        immediateFix:
          "Remove descriptor complexity unless you have an explicit multi-party authorization problem that requires threshold spending.",
      },
    ],
    architecturalRecommendation:
      "For serious long-term Bitcoin self-custody, move away from multi-vendor hardware-wallet ceremonies toward plain Bitcoin Core running on clean, dedicated Debian GNU/Linux hardware (offline Vault + online watch-only Node), protected by OpenPGP-encrypted descriptor wallet backups in two locations and a physically separated high-entropy passphrase.",
    targetPathRationale:
      "Because you have never executed a full clean-machine restore, you must start with valueless Signet practice drills—never mainnet migration—until you can verify checksums, encrypt a wallet, delete it, and restore it cleanly under zero stress.",
  },
  runbook: {
    intro:
      "Do not touch mainnet funds during Phase 1. Complete every disposable Signet drill on generic hardware first so your hands know the recovery workflow before real savings enter.",
    prerequisites: [
      "One generic non-Bitcoin-specific computer for practice (or dual-machine Vault + Node setup when ready for mainnet).",
      "Fresh USB drives and a second verification machine or clean OS to verify SHA-256 and OpenPGP signatures.",
      "Zero real bitcoin on any wallet created during Steps 1–4; use Signet test coins only.",
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Verify Debian Vault & Node images before flashing",
        goal: "Remove blind binary trust by confirming Pavao's OpenPGP manifest and SHA-256 checksums independently.",
        commandsOrActions: [
          "Download the ISO, SHA256SUMS manifest, and .asc signature onto a clean machine.",
          "Import and confirm the signing key fingerprint, then run gpg --verify and sha256sum -c.",
        ],
        verificationCheck:
          "gpg outputs 'Good signature' from the confirmed key and sha256sum prints 'OK' for the ISO.",
        videoKey: "iso_verification",
      },
      {
        stepNumber: 2,
        title: "Master disposable Signet wallet backup, wipe, and restore",
        goal: "Prove full recovery competence on valueless Signet coins before touching your existing 2-of-3 mainnet stash.",
        commandsOrActions: [
          "Launch Bitcoin Core on Signet, create an encrypted descriptor wallet, receive test coins, and back up wallet.dat.",
          "Delete the wallet directory completely, then restore from your backup and send a second Signet transaction.",
        ],
        verificationCheck:
          "Restored wallet displays exact expected balance and signs an outgoing Signet spend with the encrypted passphrase.",
        videoKey: "disposable_signet_drill",
      },
      {
        stepNumber: 3,
        title: "Build two-layer GPG wallet backups and separate your passphrase",
        goal: "Replace plaintext BIP39 metal plates and memorized passphrases with encrypted artifacts and separated credentials.",
        commandsOrActions: [
          "Generate an 8-word high-entropy passphrase using an auditable uniform selection method (never human-invented patterns).",
          "Store the OpenPGP-encrypted backup copies at [LOCATION_A] and [LOCATION_B], and keep the unlocking credential physically apart.",
        ],
        verificationCheck:
          "Test decrypting the GPG backup on an offline machine and confirm neither artifact alone can unlock funds.",
        videoKey: "vault_setup_gpg_backup",
      },
      {
        stepNumber: 4,
        title: "Practice Watch-Only Node + Offline Vault PSBT signing",
        goal: "Keep private keys permanently offline while verifying every receive address and fee on your own validating node.",
        commandsOrActions: [
          "Import descriptors into the online watch-only Node and construct an unsigned PSBT.",
          "Transfer the PSBT to the offline Vault, inspect outputs, sign, and broadcast back through the Node.",
        ],
        verificationCheck:
          "Transaction confirms on Signet first, then repeat with a small staged mainnet test before retiring legacy devices.",
        videoKey: "node_psbt_signing",
      },
      {
        stepNumber: 5,
        title: "Complete and file the Zero-Secret Family Continuity Manual",
        goal: "Ensure [TRUSTED_PERSON_1] can execute recovery without exposing secrets in legal documents or cloud notes.",
        commandsOrActions: [
          "Print Document 3 (Family Continuity Manual) and hand-write exact physical locations with a pen only after printing.",
          "Walk [TRUSTED_PERSON_1] through the first-7-days rule and anti-scam rules once calmly.",
        ],
        verificationCheck:
          "No digital copy of the completed physical-location sheet exists on any computer, phone, or cloud account.",
        videoKey: "family_emergency_briefing",
      },
    ],
  },
  familyManual: {
    recipientPlaceholder: "[TRUSTED_PERSON_1]",
    calmFirstSevenDays: [
      "Do nothing for the first 7 days. Bitcoin does not expire, freeze, or require urgent transfers during bereavement.",
      "Do not tell friends, extended acquaintances, or social media contacts that Bitcoin is involved.",
      "Never plug in unknown USB drives or follow unsolicited recovery advice from anyone claiming to 'help unlock wallets.'",
    ],
    antiScamRules: [
      "No legitimate advisor, lawyer, or Bitcoin developer will ever ask you to send wallet files, passphrases, or photos of backup sheets.",
      "Never enter seed words, passphrases, or decrypted files into any website, browser extension, or AI chat.",
      "Never rush a transaction under pressure; any transfer is permanent once broadcast.",
    ],
    inventoryFields: [
      {
        label: "Primary Backup Artifact ([BACKUP_A]) Physical Location",
        instruction:
          "Write the exact room, safe, or off-site storage location in pen ONLY after printing.",
      },
      {
        label: "Secondary Backup Artifact ([BACKUP_B]) Physical Location",
        instruction:
          "Write the separate off-site location in pen ONLY after printing.",
      },
      {
        label: "Unlocking Passphrase Card Location",
        instruction:
          "Write where the physically separated passphrase card or sealed envelope is stored (never stored beside [BACKUP_A]).",
      },
      {
        label: "Offline Signing Machine ([DEVICE_1]) Location",
        instruction:
          "Note which dedicated computer is used offline and where it is kept.",
      },
    ],
    recoverySteps: [
      {
        stepNumber: 1,
        title: "Locate the two separate physical items",
        plainLanguageAction:
          "Gather the encrypted wallet backup and the separate passphrase envelope using the handwritten fields above. Take your time and verify both items match the descriptions.",
        fillInLabel: "Contact / Trusted Technical Helper (Name & Phone, handwritten only)",
      },
      {
        stepNumber: 2,
        title: "Watch the calm orientation briefing before touching hardware",
        plainLanguageAction:
          "Scan the QR code below on an ordinary phone to review the 5-minute family briefing so you know what to expect before opening any laptop.",
      },
      {
        stepNumber: 3,
        title: "Execute recovery only with trusted, verified tools",
        plainLanguageAction:
          "Follow the documented Bitcoin Core restore steps on an offline machine. Never type passphrases into an everyday internet-connected browser.",
      },
    ],
    legalDisclaimer:
      "Notice: This Zero-Secret Family Continuity Manual is a technical and operational access aid. It does not constitute legal, tax, or estate-planning advice and does not replace a valid will, trust, or probate instrument in your jurisdiction.",
  },
}
