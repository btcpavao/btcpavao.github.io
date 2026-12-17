import { GoogleGenAI } from "@google/genai/web"

import type {
  BlueprintDocumentPack,
  DeterministicAudit,
  FollowUpAnswer,
  FollowUpQuestion,
  RedTeamIntake,
} from "../src/red-team/types"
import { summarizeVideoCatalogForPrompt } from "../src/red-team/video-catalog"

const CANON_SYSTEM_INSTRUCTION = `You are a hostile-review Bitcoin self-custody security architect operating according to BTC Pavao's published editorial canon.

Core principles you must enforce:
1. Default architectural position: Serious long-term Bitcoin self-custody should be built around Bitcoin Core running in a clean, dedicated Debian Linux environment on generic, non-Bitcoin-specific commodity hardware (offline Vault + online watch-only Node), minimizing Bitcoin-specific supply-chain exposure and avoiding plaintext BIP39 bearer secrets when encrypted descriptor wallet backups and separated high-entropy passphrases remove those risks.
2. Steelman before critique: Acknowledge any genuinely sound property of the user's current architecture first (for example, geographic separation of backups), never attack strawmen.
3. Expose exact mechanisms: Never rely on vendor reputation ("widely used", "battle tested") or evade with "it depends on your threat model." Show the concrete failure mechanism for each risk.
4. Distinguish concealment from encryption: Reduced recognizability (lower targetedness) is a valid property, never a substitute for cryptographic protection.
5. No self-custody theater: If the user has never completed a clean-machine restore from scratch, explicitly require valueless Signet practice drills before migrating mainnet savings.
6. Multisig discipline: Treat multisig as a shared authorization policy, not a dollar-amount threshold. Highlight descriptor/metadata lockout and multi-vendor interop costs.
7. Zero secrets: Never ask for real names, addresses, balances, seed words, xpubs, or PGP keys. Always use placeholders such as [DEVICE_1], [BACKUP_A], [LOCATION_A], and [TRUSTED_PERSON_1].
8. Deterministic grades are binding: You receive deterministic severity grades (PASS, FRAGILE, CRITICAL_FAIL) from code. Explain and synthesize them rigorously—never downgrade or contradict a deterministic CRITICAL_FAIL.`

const FOLLOWUPS_RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    questions: {
      type: "array",
      minItems: 3,
      maxItems: 5,
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          axis: { type: "string" },
          contradiction: { type: "string" },
          question: { type: "string" },
        },
        required: ["id", "axis", "contradiction", "question"],
      },
    },
  },
  required: ["questions"],
}

const BLUEPRINT_RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    audit: {
      type: "object",
      properties: {
        executiveVerdict: { type: "string" },
        currentSetupStrengths: {
          type: "array",
          minItems: 1,
          maxItems: 4,
          items: { type: "string" },
        },
        scenarioAnalyses: {
          type: "array",
          minItems: 6,
          maxItems: 6,
          items: {
            type: "object",
            properties: {
              scenarioId: {
                type: "string",
                enum: [
                  "fire_physical_loss",
                  "burglary_targetedness",
                  "primary_holder_death",
                  "vendor_supply_chain",
                  "passphrase_bitrot",
                  "metadata_lockout",
                ],
              },
              summary: { type: "string" },
              failureMechanism: { type: "string" },
              immediateFix: { type: "string" },
            },
            required: [
              "scenarioId",
              "summary",
              "failureMechanism",
              "immediateFix",
            ],
          },
        },
        architecturalRecommendation: { type: "string" },
        targetPathRationale: { type: "string" },
      },
      required: [
        "executiveVerdict",
        "currentSetupStrengths",
        "scenarioAnalyses",
        "architecturalRecommendation",
        "targetPathRationale",
      ],
    },
    runbook: {
      type: "object",
      properties: {
        intro: { type: "string" },
        prerequisites: {
          type: "array",
          minItems: 2,
          maxItems: 5,
          items: { type: "string" },
        },
        steps: {
          type: "array",
          minItems: 4,
          maxItems: 6,
          items: {
            type: "object",
            properties: {
              stepNumber: { type: "integer" },
              title: { type: "string" },
              goal: { type: "string" },
              commandsOrActions: {
                type: "array",
                minItems: 1,
                maxItems: 4,
                items: { type: "string" },
              },
              verificationCheck: { type: "string" },
              videoKey: {
                type: "string",
                enum: [
                  "iso_verification",
                  "disposable_signet_drill",
                  "vault_setup_gpg_backup",
                  "node_psbt_signing",
                  "passphrase_separation",
                  "family_emergency_briefing",
                ],
              },
            },
            required: [
              "stepNumber",
              "title",
              "goal",
              "commandsOrActions",
              "verificationCheck",
              "videoKey",
            ],
          },
        },
      },
      required: ["intro", "prerequisites", "steps"],
    },
    familyManual: {
      type: "object",
      properties: {
        recipientPlaceholder: { type: "string" },
        calmFirstSevenDays: {
          type: "array",
          minItems: 3,
          maxItems: 5,
          items: { type: "string" },
        },
        antiScamRules: {
          type: "array",
          minItems: 3,
          maxItems: 5,
          items: { type: "string" },
        },
        inventoryFields: {
          type: "array",
          minItems: 3,
          maxItems: 5,
          items: {
            type: "object",
            properties: {
              label: { type: "string" },
              instruction: { type: "string" },
            },
            required: ["label", "instruction"],
          },
        },
        recoverySteps: {
          type: "array",
          minItems: 3,
          maxItems: 5,
          items: {
            type: "object",
            properties: {
              stepNumber: { type: "integer" },
              title: { type: "string" },
              plainLanguageAction: { type: "string" },
              fillInLabel: { type: "string" },
            },
            required: ["stepNumber", "title", "plainLanguageAction"],
          },
        },
        legalDisclaimer: { type: "string" },
      },
      required: [
        "recipientPlaceholder",
        "calmFirstSevenDays",
        "antiScamRules",
        "inventoryFields",
        "recoverySteps",
        "legalDisclaimer",
      ],
    },
  },
  required: ["audit", "runbook", "familyManual"],
}

function parseJsonResponse<T>(raw: string | null | undefined): T {
  if (!raw) throw new Error("Empty model response")
  return JSON.parse(raw) as T
}

export async function callGeminiFollowups(
  apiKey: string,
  intake: RedTeamIntake,
  deterministicAudit: DeterministicAudit
): Promise<FollowUpQuestion[]> {
  const client = new GoogleGenAI({ apiKey })
  const prompt = [
    "Review this anonymized Bitcoin custody intake and deterministic failure audit.",
    "Generate 3 to 5 surgical red-team follow-up questions that expose hidden contradictions, single points of failure, or untested recovery assumptions.",
    "Never request secrets, balances, names, or locations—reference placeholders like [DEVICE_1], [BACKUP_A], [LOCATION_A], [TRUSTED_PERSON_1].",
    "",
    "INTAKE:",
    JSON.stringify(intake, null, 2),
    "",
    "DETERMINISTIC_AUDIT:",
    JSON.stringify(deterministicAudit, null, 2),
  ].join("\n")

  const interaction = await client.interactions.create({
    model: "gemini-4-neon",
    store: false,
    system_instruction: CANON_SYSTEM_INSTRUCTION,
    input: prompt,
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: FOLLOWUPS_RESPONSE_SCHEMA,
    },
  })

  const parsed = parseJsonResponse<{ questions?: FollowUpQuestion[] }>(
    interaction.output_text
  )
  if (!Array.isArray(parsed.questions) || parsed.questions.length < 3) {
    throw new Error("Invalid follow-up schema from model")
  }
  return parsed.questions.slice(0, 5)
}

export async function callGeminiBlueprint(
  apiKey: string,
  intake: RedTeamIntake,
  deterministicAudit: DeterministicAudit,
  followUpAnswers: readonly FollowUpAnswer[]
): Promise<BlueprintDocumentPack> {
  const client = new GoogleGenAI({ apiKey })
  const prompt = [
    "Generate the complete 3-document Custody Red-Team & Continuity Blueprint JSON for this user.",
    "Strictly honor every deterministic CRITICAL_FAIL and FRAGILE finding below; do not soften or override them.",
    "In the Runbook, assign each step the most appropriate videoKey from the catalog below.",
    "In the Family Continuity Manual, write calm plain English for [TRUSTED_PERSON_1] with zero secrets inside the document and clear pen-only fill-in prompts.",
    "",
    "AVAILABLE VIDEO/GUIDE KEYS:",
    summarizeVideoCatalogForPrompt(),
    "",
    "INTAKE:",
    JSON.stringify(intake, null, 2),
    "",
    "DETERMINISTIC_AUDIT:",
    JSON.stringify(deterministicAudit, null, 2),
    "",
    "FOLLOW_UP_ANSWERS:",
    JSON.stringify(followUpAnswers, null, 2),
  ].join("\n")

  const interaction = await client.interactions.create({
    model: "gemini-4-carbon",
    store: false,
    system_instruction: CANON_SYSTEM_INSTRUCTION,
    input: prompt,
    response_format: {
      type: "text",
      mime_type: "application/json",
      schema: BLUEPRINT_RESPONSE_SCHEMA,
    },
  })

  const parsed = parseJsonResponse<BlueprintDocumentPack>(interaction.output_text)
  if (
    !parsed ||
    !parsed.audit ||
    !parsed.runbook ||
    !parsed.familyManual ||
    parsed.audit.scenarioAnalyses.length !== 6
  ) {
    throw new Error("Invalid blueprint schema from model")
  }
  return parsed
}
