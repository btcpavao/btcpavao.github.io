import type {
  DeterministicAudit,
  FailureFinding,
  FragilityCheckAnswers,
  FragilityCheckResult,
  RedTeamIntake,
  SeverityGrade,
  TargetTrack,
} from "./types"

function worstGrade(grades: readonly SeverityGrade[]): SeverityGrade {
  if (grades.includes("CRITICAL_FAIL")) return "CRITICAL_FAIL"
  if (grades.includes("FRAGILE")) return "FRAGILE"
  return "PASS"
}

export function evaluateFragilityCheck(
  answers: FragilityCheckAnswers
): FragilityCheckResult {
  const blindSpots: string[] = []
  let primaryFailureMode = "Unverified Recovery Assumptions"
  let riskLevel: "CRITICAL" | "FRAGILE" | "SOLID" = "FRAGILE"

  if (answers.custodyModel === "exchange") {
    riskLevel = "CRITICAL"
    primaryFailureMode = "Counterparty & Custody Theater Risk"
    blindSpots.push(
      "You hold an IOU rather than keys. Before moving to self-custody, prove recovery on valueless Signet test coins so you do not trade counterparty risk for permanent self-loss."
    )
  }

  if (answers.restoreDrill === "never") {
    riskLevel = "CRITICAL"
    primaryFailureMode = "Untested Restore Assumption (Unproven Custody)"
    blindSpots.push(
      "You have never wiped and restored your setup from scratch on a clean machine. An untested backup is an unproven assumption, not a backup."
    )
  } else if (answers.restoreDrill === "partial") {
    blindSpots.push(
      "Checking individual seed words or viewing a balance is not a full restore drill. Signing authority and metadata must be proven end-to-end."
    )
  }

  if (
    answers.backupFormat === "plaintext_bip39" &&
    answers.backupLocations === "single"
  ) {
    riskLevel = "CRITICAL"
    if (primaryFailureMode === "Unverified Recovery Assumptions") {
      primaryFailureMode = "Single-Location Plaintext Bearer Secret"
    }
    blindSpots.push(
      "A single-location plaintext BIP39 copy turns one fire or burglary into total loss—and stamped metal screams Bitcoin the moment an intruder sees it."
    )
  }

  if (answers.custodyModel === "multisig_hw") {
    blindSpots.push(
      "Multi-vendor multisig adds descriptor and interoperability dependencies. Without redundant descriptor backups and cross-device recovery tests, keys alone cannot spend."
    )
  }

  if (answers.passphraseRisk === "memorized_only") {
    riskLevel = "CRITICAL"
    if (primaryFailureMode === "Unverified Recovery Assumptions") {
      primaryFailureMode = "Single Human Memory Point of Failure"
    }
    blindSpots.push(
      "A memorized-only passphrase locks your heirs out permanently and degrades silently under stress or trauma."
    )
  }

  if (answers.targetedness === "shipped_hw_metal") {
    blindSpots.push(
      "Ordering Bitcoin hardware wallets and metal seed plates to your home creates shipping metadata and recognizable physical targets inside the home."
    )
  }

  if (answers.nodeValidation === "third_party") {
    blindSpots.push(
      "Relying on vendor servers or public explorers leaks your UTXO cluster and forces you to trust third-party transaction validation."
    )
  }

  if (
    answers.familyPlan === "none_or_verbal" ||
    answers.familyPlan === "secrets_exposed"
  ) {
    if (answers.familyPlan === "none_or_verbal") {
      riskLevel = "CRITICAL"
    }
    blindSpots.push(
      answers.familyPlan === "secrets_exposed"
        ? "Putting raw secrets in a will or shared document exposes funds to lawyers, relatives, or cloud leaks before you are even gone."
        : "Without a calm, secret-free family continuity manual, your partner faces irreversible lockout or scam vulnerability within days."
    )
  }

  if (blindSpots.length === 0) {
    riskLevel = "SOLID"
    primaryFailureMode = "Low Structural Fragility (Verify Annual Drills)"
    blindSpots.push(
      "Your baseline avoids common hardware-wallet and plaintext-mnemonic traps. Focus on annual clean-machine restore drills and keeping family instructions current."
    )
  }

  const presetIntake: Partial<RedTeamIntake> = {
    rootSecret:
      answers.custodyModel === "exchange"
        ? "exchange_or_custodial"
        : answers.backupFormat === "encrypted_wallet_gpg"
          ? "bitcoin_core_gpg_wallet"
          : answers.passphraseRisk !== "none"
            ? "bip39_plus_passphrase"
            : "bip39_paper_or_metal",
    hardwareEnvironment:
      answers.custodyModel === "exchange"
        ? "everyday_computer"
        : answers.custodyModel === "single_hw"
          ? "single_hardware_wallet"
          : answers.custodyModel === "multisig_hw"
            ? "multi_vendor_hardware_wallets"
            : "dedicated_generic_linux_core",
    verificationAndNode:
      answers.custodyModel === "exchange"
        ? "exchange_only"
        : answers.nodeValidation === "own_node"
          ? "own_verified_core_node"
          : "third_party_or_vendor_server",
    targetednessAndSupplyChain:
      answers.custodyModel === "exchange"
        ? "custodial_kyc_only"
        : answers.targetedness === "shipped_hw_metal"
          ? "shipped_home_visible_items"
          : "commodity_hardware_minimal_signal",
    multisigAndMetadata:
      answers.custodyModel === "multisig_hw"
        ? "multisig_descriptor_in_password_manager"
        : "singlesig_simple",
    backupDistribution:
      answers.backupLocations === "none"
        ? "none"
        : answers.backupLocations === "single"
          ? "single_location"
          : "two_plus_locations",
    passphraseHandling:
      answers.passphraseRisk === "none"
        ? "none"
        : answers.passphraseRisk === "memorized_only"
          ? "memorized_only"
          : "separated_physical_or_encrypted",
    recoveryProof:
      answers.restoreDrill === "never"
        ? "never_tested"
        : answers.restoreDrill === "partial"
          ? "tested_partial_only"
          : "tested_full_clean_restore",
    familyContinuity:
      answers.familyPlan === "none_or_verbal"
        ? "none"
        : answers.familyPlan === "secrets_exposed"
          ? "secret_in_will_or_notes"
          : "zero_secret_written_playbook",
  }

  const headline =
    riskLevel === "CRITICAL"
      ? "Critical architectural flaw detected"
      : riskLevel === "FRAGILE"
        ? "Fragile assumptions present in your setup"
        : "Sound foundation—ready for continuity hardening"

  return {
    riskLevel,
    headline,
    dominantFailureMode: primaryFailureMode,
    blindSpots: blindSpots.slice(0, 3),
    presetIntake,
  }
}

export function evaluateCustodyArchitecture(
  intake: RedTeamIntake
): DeterministicAudit {
  const allCodes = new Set<string>()
  const findings: FailureFinding[] = []

  const isExchange =
    intake.rootSecret === "exchange_or_custodial" ||
    intake.verificationAndNode === "exchange_only"

  const isPlaintextBip39 =
    intake.rootSecret === "bip39_paper_or_metal" ||
    intake.rootSecret === "bip39_plus_passphrase"

  const isHardwareWallet =
    intake.hardwareEnvironment === "single_hardware_wallet" ||
    intake.hardwareEnvironment === "multi_vendor_hardware_wallets"

  const isMultisig = intake.multisigAndMetadata !== "singlesig_simple"

  // 1. Fire / single-location physical loss
  {
    const codes: string[] = []
    let grade: SeverityGrade = "PASS"
    let mechanism =
      "Protected backups are distributed across two or more physically separated locations."

    if (intake.backupDistribution === "none" || isExchange) {
      grade = "CRITICAL_FAIL"
      codes.push("NO_OFFLINE_BACKUP")
      mechanism =
        "No independent offline backup exists; loss of the active device or custodian access permanently severs recovery."
    } else if (intake.backupDistribution === "single_location") {
      grade = "CRITICAL_FAIL"
      codes.push("SINGLE_LOCATION_BACKUP")
      if (isPlaintextBip39) codes.push("PLAINTEXT_BEARER_SECRET")
      mechanism =
        "All recovery artifacts sit in one physical location. A single fire, flood, or structural disaster destroys the entire custody system."
    } else if (
      intake.passphraseHandling === "separated_physical_or_encrypted" &&
      intake.rootSecret === "bitcoin_core_gpg_wallet"
    ) {
      grade = "PASS"
      mechanism =
        "Two-layer encrypted wallet backups and separated passphrase credentials survive loss of any single location."
    } else if (isPlaintextBip39 && intake.passphraseHandling === "none") {
      grade = "FRAGILE"
      codes.push("PLAINTEXT_BEARER_SECRET")
      mechanism =
        "Multiple locations reduce fire risk, but every plaintext mnemonic copy is a full bearer secret that expands theft surface."
    }

    codes.forEach((c) => allCodes.add(c))
    findings.push({
      scenarioId: "fire_physical_loss",
      title: "Fire or single-location physical destruction",
      grade,
      reasonCodes: codes,
      mechanism,
    })
  }

  // 2. Burglary / physical discovery & targetedness
  {
    const codes: string[] = []
    let grade: SeverityGrade = "PASS"
    let mechanism =
      "Generic hardware and encrypted/non-obvious backups minimize Bitcoin-specific targetedness during casual or opportunistic physical access."

    if (
      isPlaintextBip39 &&
      intake.passphraseHandling !== "separated_physical_or_encrypted"
    ) {
      grade = "CRITICAL_FAIL"
      codes.push("PLAINTEXT_BEARER_SECRET")
      if (
        intake.targetednessAndSupplyChain === "shipped_home_visible_items" ||
        isHardwareWallet
      ) {
        codes.push("HIGH_BITCOIN_TARGETEDNESS")
      }
      mechanism =
        "Plaintext BIP39 words act as an immediately recognizable bearer instrument: anyone who photographs or transcribes the words steals funds on the spot."
    } else if (
      intake.targetednessAndSupplyChain === "shipped_home_visible_items" ||
      isHardwareWallet
    ) {
      grade = "FRAGILE"
      codes.push("HIGH_BITCOIN_TARGETEDNESS")
      if (intake.targetednessAndSupplyChain === "shipped_home_visible_items") {
        codes.push("SHIPPING_METADATA_EXPOSURE")
      }
      mechanism =
        "Bitcoin-specific hardware devices, metal seed plates, or vendor shipping records advertise custody intent and focus physical coercion or burglary."
    } else if (intake.hardwareEnvironment === "everyday_computer") {
      grade = "FRAGILE"
      codes.push("GENERAL_PURPOSE_HOST_EXPOSURE")
      mechanism =
        "An everyday general-purpose computer mixes personal browsing and untrusted software with custody operations."
    }

    if (intake.familyContinuity === "secret_in_will_or_notes") {
      grade = "CRITICAL_FAIL"
      codes.push("SECRET_EXPOSED_IN_ESTATE_DOCS")
      mechanism =
        "Storing raw secrets inside a will, cloud note, or shared document exposes custody before death to third parties, legal filings, or compromise."
    }

    codes.forEach((c) => allCodes.add(c))
    findings.push({
      scenarioId: "burglary_targetedness",
      title: "Burglary, physical discovery, and targetedness",
      grade,
      reasonCodes: codes,
      mechanism,
    })
  }

  // 3. Sudden death / incapacitation of primary holder
  {
    const codes: string[] = []
    let grade: SeverityGrade = "PASS"
    let mechanism =
      "Written zero-secret recovery instructions enable [TRUSTED_PERSON_1] to locate artifacts and restore access without relying on your memory."

    if (
      intake.familyContinuity === "none" ||
      intake.familyContinuity === "verbal_only" ||
      intake.trustedPerson === "no_designated_person"
    ) {
      grade = "CRITICAL_FAIL"
      codes.push("NO_CONTINUITY_PROCEDURE")
      mechanism =
        "Without a clear, secret-free written playbook for [TRUSTED_PERSON_1], sudden incapacitation forces your family into guesswork or irreversible loss."
    }
    if (intake.passphraseHandling === "memorized_only") {
      grade = "CRITICAL_FAIL"
      codes.push("SINGLE_HUMAN_MEMORY_SPOF")
      mechanism =
        "A memorized-only passphrase dies with the primary holder; no heir can brute-force a strong passphrase."
    }
    if (intake.recoveryProof === "never_tested") {
      grade = "CRITICAL_FAIL"
      codes.push("UNVERIFIED_BACKUP")
      mechanism =
        "An untested recovery flow virtually guarantees failure when a non-technical heir attempts recovery under grief and stress."
    } else if (
      grade === "PASS" &&
      intake.recoveryProof === "tested_partial_only"
    ) {
      grade = "FRAGILE"
      codes.push("PARTIAL_RESTORE_ONLY")
      mechanism =
        "Only partial verification was performed; an end-to-end clean-environment restore is required to prove family continuity."
    }

    codes.forEach((c) => allCodes.add(c))
    findings.push({
      scenarioId: "primary_holder_death",
      title: "Sudden death or incapacitation of primary operator",
      grade,
      reasonCodes: codes,
      mechanism,
    })
  }

  // 4. Vendor / firmware / Bitcoin-specific supply-chain compromise
  {
    const codes: string[] = []
    let grade: SeverityGrade = "PASS"
    let mechanism =
      "Commodity generic hardware running verified Debian Linux and Bitcoin Core avoids Bitcoin-specific hardware supply chains and vendor servers."

    if (isExchange) {
      grade = "CRITICAL_FAIL"
      codes.push("CUSTODIAL_COUNTERPARTY_RISK")
      mechanism =
        "Funds remain under third-party custodial control subject to freezes, insolvency, and policy changes."
    } else if (intake.hardwareEnvironment === "multi_vendor_hardware_wallets") {
      grade = "FRAGILE"
      codes.push("BITCOIN_SPECIFIC_SUPPLY_CHAIN")
      codes.push("MULTI_VENDOR_INTEROP_RISK")
      mechanism =
        "Combining multiple hardware-wallet vendors multiplies firmware stacks, companion software, and Bitcoin-specific supply chains you cannot personally verify."
    } else if (intake.hardwareEnvironment === "single_hardware_wallet") {
      grade = "FRAGILE"
      codes.push("BITCOIN_SPECIFIC_SUPPLY_CHAIN")
      mechanism =
        "A dedicated Bitcoin hardware wallet concentrates attack incentives on vendor manufacturing, shipping, firmware updates, and companion software."
    }

    if (
      intake.verificationAndNode === "third_party_or_vendor_server" ||
      intake.verificationAndNode === "unverified_software"
    ) {
      if (grade === "PASS") grade = "FRAGILE"
      codes.push("THIRD_PARTY_VALIDATION_DEPENDENCY")
      if (intake.verificationAndNode === "unverified_software") {
        grade = "CRITICAL_FAIL"
        codes.push("UNVERIFIED_SOFTWARE_SIGNATURES")
      }
      mechanism =
        "Unverified software binaries or third-party servers compromise transaction validation and expose wallet UTXO privacy."
    }

    codes.forEach((c) => allCodes.add(c))
    findings.push({
      scenarioId: "vendor_supply_chain",
      title: "Vendor firmware, server, and supply-chain exposure",
      grade,
      reasonCodes: codes,
      mechanism,
    })
  }

  // 5. Forgotten passphrase / bit-rot over 5+ years
  {
    const codes: string[] = []
    let grade: SeverityGrade = "PASS"
    let mechanism =
      "Open, long-lived Bitcoin Core standards paired with a proven clean-machine restore survive multi-year dormancy."

    if (intake.recoveryProof === "never_tested") {
      grade = "CRITICAL_FAIL"
      codes.push("UNVERIFIED_BACKUP")
      mechanism =
        "Recovery has never been tested from zero on a clean environment. Typos, encryption password drift, or missing assumptions surface only when funds are needed."
    }
    if (intake.passphraseHandling === "memorized_only") {
      grade = "CRITICAL_FAIL"
      codes.push("SINGLE_HUMAN_MEMORY_SPOF")
      mechanism =
        "Human memory fails over multi-year timelines or after medical events; passphrases must be backed up physically apart from the encrypted artifact."
    }
    if (
      grade === "PASS" &&
      intake.recoveryProof === "tested_partial_only"
    ) {
      grade = "FRAGILE"
      codes.push("PARTIAL_RESTORE_ONLY")
      mechanism =
        "Only partial restore checks were run; schedule a full clean-environment restore test on valueless test coins."
    }

    codes.forEach((c) => allCodes.add(c))
    findings.push({
      scenarioId: "passphrase_bitrot",
      title: "Forgotten passphrase or silent backup decay over 5+ years",
      grade,
      reasonCodes: codes,
      mechanism,
    })
  }

  // 6. Metadata / descriptor lockout
  {
    const codes: string[] = []
    let grade: SeverityGrade = "PASS"
    let mechanism =
      "Single-sig Bitcoin Core encrypted descriptor backups preserve full derivation and script metadata inside standard open artifacts."

    if (intake.multisigAndMetadata === "multisig_descriptor_missing_or_with_seed") {
      grade = "CRITICAL_FAIL"
      codes.push("MULTISIG_DESCRIPTOR_SPOF")
      mechanism =
        "Multisig seeds without redundant output descriptors cannot reconstruct the quorum or change addresses reliably—even if 2 of 3 signers survive."
    } else if (
      intake.multisigAndMetadata === "multisig_descriptor_in_password_manager"
    ) {
      grade = "CRITICAL_FAIL"
      codes.push("MULTISIG_DESCRIPTOR_SPOF")
      mechanism =
        "Keeping the multisig output descriptor solely inside a password manager creates a single point of failure for inheritance and disaster recovery."
    } else if (
      intake.multisigAndMetadata === "multisig_independent_verified_backups"
    ) {
      grade = "FRAGILE"
      codes.push("MULTI_VENDOR_INTEROP_RISK")
      mechanism =
        "Even with independent descriptor backups, multisig multiplies signing and coordination complexity compared with hardened single-sig."
    } else if (isPlaintextBip39) {
      grade = "FRAGILE"
      codes.push("IMPLICIT_DERIVATION_ASSUMPTIONS")
      mechanism =
        "Bare mnemonic words omit script type, derivation paths, and passphrase presence; recovery depends on wallet archaeology unless explicitly documented."
    }

    codes.forEach((c) => allCodes.add(c))
    findings.push({
      scenarioId: "metadata_lockout",
      title: "Metadata, derivation path, and descriptor lockout",
      grade,
      reasonCodes: codes,
      mechanism,
    })
  }

  const overallVerdict = worstGrade(findings.map((f) => f.grade))

  let recommendedTargetTrack: TargetTrack = "vault_node_migration"
  if (
    intake.recoveryProof === "never_tested" ||
    isExchange ||
    intake.rootSecret === "unclear_or_mixed"
  ) {
    recommendedTargetTrack = "practice_first_signet"
  } else if (
    (intake.hardwareEnvironment === "debian_vault_and_node" ||
      intake.hardwareEnvironment === "dedicated_generic_linux_core") &&
    intake.rootSecret === "bitcoin_core_gpg_wallet" &&
    overallVerdict !== "CRITICAL_FAIL"
  ) {
    recommendedTargetTrack = "harden_core_continuity"
  }

  const firstCritical = findings.find((f) => f.grade === "CRITICAL_FAIL")
  const firstFragile = findings.find((f) => f.grade === "FRAGILE")
  const primaryFailureMode =
    firstCritical?.title ??
    firstFragile?.title ??
    "Verified architecture — maintain annual recovery drills"

  if (isMultisig && !allCodes.has("MULTISIG_ACTIVE")) {
    allCodes.add("MULTISIG_ACTIVE")
  }

  return {
    overallVerdict,
    primaryFailureMode,
    findings,
    reasonCodes: [...allCodes],
    recommendedTargetTrack,
  }
}
