export type ScenarioId =
  | "fire_physical_loss"
  | "burglary_targetedness"
  | "primary_holder_death"
  | "vendor_supply_chain"
  | "passphrase_bitrot"
  | "metadata_lockout"

export type SeverityGrade = "PASS" | "FRAGILE" | "CRITICAL_FAIL"

export type VideoCatalogKey =
  | "iso_verification"
  | "disposable_signet_drill"
  | "vault_setup_gpg_backup"
  | "node_psbt_signing"
  | "passphrase_separation"
  | "family_emergency_briefing"

export type RootSecretOption =
  | "bip39_paper_or_metal"
  | "bip39_plus_passphrase"
  | "bitcoin_core_gpg_wallet"
  | "exchange_or_custodial"
  | "unclear_or_mixed"

export type HardwareEnvironmentOption =
  | "single_hardware_wallet"
  | "multi_vendor_hardware_wallets"
  | "everyday_computer"
  | "dedicated_generic_linux_core"
  | "debian_vault_and_node"

export type VerificationAndNodeOption =
  | "own_verified_core_node"
  | "third_party_or_vendor_server"
  | "exchange_only"
  | "unverified_software"

export type TargetednessAndSupplyChainOption =
  | "shipped_home_visible_items"
  | "shipped_home_hidden_items"
  | "commodity_hardware_minimal_signal"
  | "custodial_kyc_only"

export type MultisigAndMetadataOption =
  | "singlesig_simple"
  | "multisig_descriptor_missing_or_with_seed"
  | "multisig_descriptor_in_password_manager"
  | "multisig_independent_verified_backups"

export type BackupDistributionOption =
  | "none"
  | "single_location"
  | "two_plus_locations"

export type PassphraseHandlingOption =
  | "none"
  | "memorized_only"
  | "separated_physical_or_encrypted"
  | "stored_with_seed"

export type RecoveryProofOption =
  | "never_tested"
  | "tested_partial_only"
  | "tested_full_clean_restore"

export type FamilyContinuityOption =
  | "none"
  | "verbal_only"
  | "secret_in_will_or_notes"
  | "zero_secret_written_playbook"

export type TrustedPersonOption =
  | "non_technical_partner"
  | "moderately_technical_family"
  | "technical_executor"
  | "no_designated_person"

export type RedTeamIntake = {
  rootSecret: RootSecretOption
  hardwareEnvironment: HardwareEnvironmentOption
  verificationAndNode: VerificationAndNodeOption
  targetednessAndSupplyChain: TargetednessAndSupplyChainOption
  multisigAndMetadata: MultisigAndMetadataOption
  backupDistribution: BackupDistributionOption
  passphraseHandling: PassphraseHandlingOption
  recoveryProof: RecoveryProofOption
  familyContinuity: FamilyContinuityOption
  trustedPerson: TrustedPersonOption
  additionalNotes: string
}

export type FragilityCheckAnswers = {
  custodyModel:
    | "exchange"
    | "single_hw"
    | "multisig_hw"
    | "generic_linux_core"
  backupFormat: "none" | "plaintext_bip39" | "encrypted_wallet_gpg"
  backupLocations: "single" | "multiple" | "none"
  passphraseRisk: "none" | "memorized_only" | "separated_artifact"
  restoreDrill: "never" | "partial" | "full_clean_restore"
  nodeValidation: "third_party" | "own_node"
  targetedness: "shipped_hw_metal" | "generic_commodity"
  familyPlan: "none_or_verbal" | "secrets_exposed" | "zero_secret_manual"
}

export type FragilityCheckResult = {
  riskLevel: "CRITICAL" | "FRAGILE" | "SOLID"
  headline: string
  dominantFailureMode: string
  blindSpots: readonly string[]
  presetIntake: Partial<RedTeamIntake>
}

export type FailureFinding = {
  scenarioId: ScenarioId
  title: string
  grade: SeverityGrade
  reasonCodes: readonly string[]
  mechanism: string
}

export type TargetTrack =
  | "vault_node_migration"
  | "practice_first_signet"
  | "harden_core_continuity"

export type DeterministicAudit = {
  overallVerdict: SeverityGrade
  primaryFailureMode: string
  findings: readonly FailureFinding[]
  reasonCodes: readonly string[]
  recommendedTargetTrack: TargetTrack
}

export type FollowUpQuestion = {
  id: string
  axis: string
  contradiction: string
  question: string
}

export type FollowUpAnswer = {
  id: string
  answer: string
}

export type BlueprintDocumentPack = {
  audit: {
    executiveVerdict: string
    currentSetupStrengths: string[]
    scenarioAnalyses: Array<{
      scenarioId: ScenarioId
      summary: string
      failureMechanism: string
      immediateFix: string
    }>
    architecturalRecommendation: string
    targetPathRationale: string
  }
  runbook: {
    intro: string
    prerequisites: string[]
    steps: Array<{
      stepNumber: number
      title: string
      goal: string
      commandsOrActions: string[]
      verificationCheck: string
      videoKey: VideoCatalogKey
    }>
  }
  familyManual: {
    recipientPlaceholder: string
    calmFirstSevenDays: string[]
    antiScamRules: string[]
    inventoryFields: Array<{
      label: string
      instruction: string
    }>
    recoverySteps: Array<{
      stepNumber: number
      title: string
      plainLanguageAction: string
      fillInLabel?: string
    }>
    legalDisclaimer: string
  }
}
