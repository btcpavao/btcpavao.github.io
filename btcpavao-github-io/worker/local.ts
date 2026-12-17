// Deliberately separate from the deployed entry point. No email binding, logs,
// persistence or network Siteverify calls: use only synthetic local questions.
import {
  SAMPLE_BLUEPRINT_PACK,
  SAMPLE_FOLLOWUP_QUESTIONS,
} from "../src/red-team/sample-blueprint"
import { createAskPavaoHandler } from "./index"
import { callGeminiBlueprint, callGeminiFollowups } from "./red-team-ai"
import type { RedTeamWorkerEnv } from "./red-team"

const handler = createAskPavaoHandler({
  local: true,
  siteverify: async (_url, options) => {
    const { response } = JSON.parse(String(options?.body))
    return Response.json({
      success: response === "XXXX.DUMMY.TOKEN.XXXX",
      hostname: "127.0.0.1",
      action: "ask_pavao",
    })
  },
  deliver: async () => {},
  redTeam: {
    generateFollowups: async (apiKey, intake, audit) => {
      if (apiKey) return callGeminiFollowups(apiKey, intake, audit)
      return [...SAMPLE_FOLLOWUP_QUESTIONS]
    },
    generateBlueprint: async (apiKey, intake, audit, answers) => {
      if (apiKey) return callGeminiBlueprint(apiKey, intake, audit, answers)
      return {
        ...SAMPLE_BLUEPRINT_PACK,
        audit: {
          ...SAMPLE_BLUEPRINT_PACK.audit,
          executiveVerdict: `Local preview verdict (${audit.overallVerdict}): ${audit.primaryFailureMode}. Add GEMINI_API_KEY in .dev.vars to generate live Gemini 4 Carbon output.`,
        },
      }
    },
  },
})
export default { fetch: handler } satisfies ExportedHandler<RedTeamWorkerEnv>
