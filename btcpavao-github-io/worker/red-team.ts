import { evaluateCustodyArchitecture } from "../src/red-team/failure-engine"
import {
  scanForSensitiveData,
  validateFollowUpAnswers,
  validateRedTeamIntake,
} from "../src/red-team/privacy-guard"
import type {
  BlueprintDocumentPack,
  DeterministicAudit,
  FollowUpAnswer,
  FollowUpQuestion,
  RedTeamIntake,
} from "../src/red-team/types"
import { callGeminiBlueprint, callGeminiFollowups } from "./red-team-ai"
import {
  mintCapabilityToken,
  verifyCapabilityToken,
  verifyOpenNodeWebhookSignature,
  verifyStripeWebhookSignature,
} from "./red-team-token"

const MAX_BODY_BYTES = 32768
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000

export type RedTeamWorkerEnv = AskPavaoEnv & {
  GEMINI_API_KEY?: string
  RED_TEAM_TOKEN_SECRET?: string
  OPENNODE_WEBHOOK_SECRET?: string
  STRIPE_WEBHOOK_SECRET?: string
}

export type RedTeamDependencies = {
  local?: boolean
  generateFollowups?: (
    apiKey: string,
    intake: RedTeamIntake,
    audit: DeterministicAudit
  ) => Promise<FollowUpQuestion[]>
  generateBlueprint?: (
    apiKey: string,
    intake: RedTeamIntake,
    audit: DeterministicAudit,
    answers: readonly FollowUpAnswer[]
  ) => Promise<BlueprintDocumentPack>
}

function jsonReply(
  status: number,
  body: Record<string, unknown>,
  extraHeaders?: Record<string, string>
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...(status === 429 ? { "Retry-After": "60" } : {}),
      ...(status === 405 ? { Allow: "POST" } : {}),
      ...extraHeaders,
    },
  })
}

function errorReply(status: number, code: string, message?: string) {
  return jsonReply(status, {
    ok: false,
    code,
    ...(message ? { message } : {}),
  })
}

async function readRawBody(request: Request): Promise<string> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) {
    throw new RangeError()
  }
  if (!request.body) throw new SyntaxError()
  const reader = request.body.getReader()
  let bytes = 0
  let text = ""
  const decoder = new TextDecoder()
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel()
        throw new RangeError()
      }
      text += decoder.decode(value, { stream: true })
    }
    return text + decoder.decode()
  } finally {
    reader.releaseLock()
  }
}

function isJsonRequest(request: Request): boolean {
  return (
    request.headers
      .get("Content-Type")
      ?.split(";")[0]
      .trim()
      .toLowerCase() === "application/json"
  )
}

async function enforceRateLimit(
  env: RedTeamWorkerEnv,
  key: string
): Promise<Response | null> {
  if (!env.RED_TEAM_LIMITER) return null
  try {
    const { success } = await env.RED_TEAM_LIMITER.limit({ key })
    if (!success) return errorReply(429, "rate_limited")
    return null
  } catch {
    return errorReply(503, "unavailable")
  }
}

export function createRedTeamHandler(dependencies: RedTeamDependencies = {}) {
  const generateFollowups =
    dependencies.generateFollowups ?? callGeminiFollowups
  const generateBlueprint =
    dependencies.generateBlueprint ?? callGeminiBlueprint

  return async function handleRedTeam(
    request: Request,
    env: RedTeamWorkerEnv
  ): Promise<Response> {
    const url = new URL(request.url)

    if (
      url.pathname !== "/api/red-team/verify-token" &&
      url.pathname !== "/api/red-team/followups" &&
      url.pathname !== "/api/red-team/blueprint" &&
      url.pathname !== "/api/red-team/webhooks/opennode" &&
      url.pathname !== "/api/red-team/webhooks/stripe"
    ) {
      return errorReply(404, "not_found")
    }

    if (request.method !== "POST") {
      return errorReply(405, "method_not_allowed")
    }

    if (url.pathname === "/api/red-team/webhooks/opennode") {
      if (!env.OPENNODE_WEBHOOK_SECRET || !env.RED_TEAM_TOKEN_SECRET) {
        return errorReply(503, "unavailable")
      }
      let rawBody: string
      try {
        rawBody = await readRawBody(request)
      } catch (e) {
        return errorReply(
          e instanceof RangeError ? 413 : 400,
          "invalid_payload"
        )
      }
      let payload: Record<string, unknown>
      try {
        if (isJsonRequest(request)) {
          payload = JSON.parse(rawBody) as Record<string, unknown>
        } else {
          const params = new URLSearchParams(rawBody)
          payload = Object.fromEntries(params.entries())
        }
      } catch {
        return errorReply(400, "invalid_payload")
      }
      const chargeId = typeof payload.id === "string" ? payload.id : ""
      const hashedOrder =
        typeof payload.hashed_order === "string" ? payload.hashed_order : ""
      const valid = await verifyOpenNodeWebhookSignature(
        env.OPENNODE_WEBHOOK_SECRET,
        chargeId,
        hashedOrder
      )
      if (!valid) return errorReply(401, "invalid_signature")
      if (payload.status !== "paid") {
        return jsonReply(200, { ok: true, issued: false })
      }
      const expiresAt = Date.now() + THIRTY_DAYS_MS
      await mintCapabilityToken(env.RED_TEAM_TOKEN_SECRET, {
        id: crypto.randomUUID().replace(/-/g, "").slice(0, 24),
        exp: expiresAt,
        tier: "blueprint",
      })
      return jsonReply(200, { ok: true, issued: true, expiresAt })
    }

    if (url.pathname === "/api/red-team/webhooks/stripe") {
      if (!env.STRIPE_WEBHOOK_SECRET || !env.RED_TEAM_TOKEN_SECRET) {
        return errorReply(503, "unavailable")
      }
      let rawBody: string
      try {
        rawBody = await readRawBody(request)
      } catch (e) {
        return errorReply(
          e instanceof RangeError ? 413 : 400,
          "invalid_payload"
        )
      }
      const sigHeader = request.headers.get("Stripe-Signature") ?? ""
      const valid = await verifyStripeWebhookSignature(
        env.STRIPE_WEBHOOK_SECRET,
        rawBody,
        sigHeader
      )
      if (!valid) return errorReply(401, "invalid_signature")
      let event: { type?: unknown }
      try {
        event = JSON.parse(rawBody) as { type?: unknown }
      } catch {
        return errorReply(400, "invalid_payload")
      }
      if (event.type !== "checkout.session.completed") {
        return jsonReply(200, { ok: true, issued: false })
      }
      const expiresAt = Date.now() + THIRTY_DAYS_MS
      await mintCapabilityToken(env.RED_TEAM_TOKEN_SECRET, {
        id: crypto.randomUUID().replace(/-/g, "").slice(0, 24),
        exp: expiresAt,
        tier: "blueprint",
      })
      return jsonReply(200, { ok: true, issued: true, expiresAt })
    }

    // Interactive browser endpoints enforce same-origin and JSON payload rules.
    if (request.headers.get("Origin") !== env.APP_ORIGIN) {
      return errorReply(403, "origin_rejected")
    }
    if (!isJsonRequest(request)) {
      return errorReply(415, "invalid_payload")
    }

    let parsedBody: unknown
    try {
      parsedBody = JSON.parse(await readRawBody(request))
    } catch (e) {
      return errorReply(e instanceof RangeError ? 413 : 400, "invalid_payload")
    }

    if (
      !parsedBody ||
      typeof parsedBody !== "object" ||
      Array.isArray(parsedBody)
    ) {
      return errorReply(400, "invalid_payload")
    }

    const body = parsedBody as Record<string, unknown>
    const tokenSecret = env.RED_TEAM_TOKEN_SECRET
    if (!tokenSecret) {
      return errorReply(503, "unavailable")
    }

    const ip =
      request.headers.get("CF-Connecting-IP") ||
      (dependencies.local ? "local-preview" : "unknown")
    const token = typeof body.token === "string" ? body.token : ""
    const tokenPayload = await verifyCapabilityToken(tokenSecret, token)
    if (!tokenPayload) {
      const rateResp = await enforceRateLimit(env, `red-team:unauth:${ip}`)
      if (rateResp) return rateResp
      return errorReply(
        401,
        "invalid_token",
        "Capability token is missing, invalid, or expired."
      )
    }

    const rateResp = await enforceRateLimit(
      env,
      `red-team:${tokenPayload.id}`
    )
    if (rateResp) return rateResp

    if (url.pathname === "/api/red-team/verify-token") {
      return jsonReply(200, {
        ok: true,
        tier: tokenPayload.tier,
        expiresAt: tokenPayload.exp,
      })
    }

    const intake = validateRedTeamIntake(body.intake)
    if (!intake) {
      return errorReply(400, "invalid_intake")
    }

    const intakeScan = scanForSensitiveData(intake)
    if (!intakeScan.ok) {
      return errorReply(422, intakeScan.code, intakeScan.message)
    }

    const deterministicAudit = evaluateCustodyArchitecture(intake)

    if (url.pathname === "/api/red-team/followups") {
      const apiKey = env.GEMINI_API_KEY ?? ""
      if (!apiKey && !dependencies.generateFollowups) {
        return errorReply(503, "ai_unavailable")
      }
      try {
        const questions = await generateFollowups(
          apiKey,
          intake,
          deterministicAudit
        )
        return jsonReply(200, {
          ok: true,
          deterministicAudit,
          questions,
        })
      } catch {
        return errorReply(502, "ai_generation_failed")
      }
    }

    const followUpAnswers = validateFollowUpAnswers(body.followUpAnswers)
    if (!followUpAnswers) {
      return errorReply(400, "invalid_followup_answers")
    }

    const answerScan = scanForSensitiveData(followUpAnswers)
    if (!answerScan.ok) {
      return errorReply(422, answerScan.code, answerScan.message)
    }

    const apiKey = env.GEMINI_API_KEY ?? ""
    if (!apiKey && !dependencies.generateBlueprint) {
      return errorReply(503, "ai_unavailable")
    }
    try {
      const blueprint = await generateBlueprint(
        apiKey,
        intake,
        deterministicAudit,
        followUpAnswers
      )
      return jsonReply(200, {
        ok: true,
        deterministicAudit,
        blueprint,
      })
    } catch {
      return errorReply(502, "ai_generation_failed")
    }
  }
}
