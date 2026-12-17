import { BIP39_WORDS } from "../src/red-team/bip39-words"

const DESTINATION = "pavao@hey.com"
const SENDER = "curriculum@btcpavao.com"
const MAX_BODY_BYTES = 16384

const ALLOWED_KEYS = new Set([
  "contact",
  "interest",
  "notes",
  "source_page",
  "website_url",
])
const ALLOWED_INTERESTS = new Set(["", "cohort", "both"])
const ALLOWED_SOURCE_PAGES = new Set([
  "/work-with-me/",
  "/",
  "/bitcoin-core/",
  "/bitcoin-core/self-custody/",
  "/bitcoin-core/debian-images/",
  "/bitcoin-core/wallet-setup-backup-recovery/",
])

const EMAIL_RE =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,63}$/
const EXTENDED_KEY_RE =
  /\b([xyzltuv]pub|[xyzltuv]prv)[1-9A-HJ-NP-Za-km-z]{20,}\b/i
const BECH32_ADDRESS_RE =
  /\b(bc1|tb1|bcrt1)[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{20,}\b/i
const BASE58_ADDRESS_RE = /\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b/
const WIF_KEY_RE = /\b[5KL][1-9A-HJ-NP-Za-km-z]{50,51}\b/
const PGP_ARMOR_RE = /-----BEGIN PGP /i
const HOLDINGS_AMOUNT_RE =
  /(?:\$\s*\d[\d,.]*(?:\s*[kmb])?\b|\b\d+(?:[.,]\d+)?\s*(?:btc|bitcoin|sats|satoshis)\b)/i

export type CohortWaitlistSubmission = {
  contact: string
  interest: "cohort" | "both"
  notes: string
  sourcePage: string
  websiteUrl: string
}

export type CohortWaitlistDependencies = {
  deliver?: (env: AskPavaoEnv, message: EmailMessageBuilder) => Promise<void>
  local?: boolean
}

function hasControlChars(value: string, allowWhitespaceControls: boolean) {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i)
    if (
      (code < 32 || code === 127) &&
      !(allowWhitespaceControls && (code === 9 || code === 10 || code === 13))
    ) {
      return true
    }
  }
  return false
}

function hasBip39Phrase(value: string) {
  const tokens = value.toLowerCase().match(/[a-z]+/g) ?? []
  let streak = 0
  for (const token of tokens) {
    if (BIP39_WORDS.has(token)) {
      streak += 1
      if (streak >= 4) return true
    } else {
      streak = 0
    }
  }
  return false
}

function containsSensitiveSecret(
  value: string,
  options: { blockAmounts: boolean }
) {
  if (
    PGP_ARMOR_RE.test(value) ||
    EXTENDED_KEY_RE.test(value) ||
    WIF_KEY_RE.test(value) ||
    BECH32_ADDRESS_RE.test(value) ||
    BASE58_ADDRESS_RE.test(value) ||
    hasBip39Phrase(value)
  ) {
    return true
  }
  if (options.blockAmounts && HOLDINGS_AMOUNT_RE.test(value)) {
    return true
  }
  return false
}

async function readBoundedText(request: Request): Promise<string> {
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

function redirectReply(location: string) {
  return new Response(null, {
    status: 303,
    headers: {
      Location: location,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  })
}

function waitlistEmail(data: CohortWaitlistSubmission): EmailMessageBuilder {
  const interestLabel =
    data.interest === "both"
      ? "Live Cohort Bootcamp + considering Private 1-on-1 Vault Implementation"
      : "Live Cohort Bootcamp ($950–$1,250 benchmark in BTC)"
  const replyTo = EMAIL_RE.test(data.contact) ? data.contact : undefined

  return {
    to: DESTINATION,
    from: SENDER,
    subject: `[Cohort Waitlist] ${data.interest === "both" ? "Cohort + 1-on-1 Vault" : "Live Cohort Bootcamp"}`,
    ...(replyTo ? { replyTo } : {}),
    text: [
      "New Sovereign Core Live Cohort Waitlist submission",
      "",
      `Contact handle: ${data.contact}`,
      `Preferred path: ${interestLabel}`,
      `Source page: ${data.sourcePage}`,
      "",
      "NOTES",
      data.notes || "Not provided",
      "",
      "---",
      "Submitted through /api/cohort-waitlist on btcpavao.com.",
    ].join("\n"),
  }
}

function isAllowedOrigin(
  request: Request,
  appOrigin: string,
  isFormPost: boolean
) {
  const origin = request.headers.get("Origin")
  if (origin !== null) {
    return origin === appOrigin
  }
  if (!isFormPost) {
    return false
  }
  const secFetchSite = request.headers.get("Sec-Fetch-Site")
  if (secFetchSite === "same-origin") {
    return true
  }
  const referer = request.headers.get("Referer")
  return Boolean(referer && referer.startsWith(`${appOrigin}/`))
}

function parseRawPayload(
  rawText: string,
  mediaType: string
): Record<string, unknown> | null {
  if (mediaType === "application/json") {
    const parsed: unknown = JSON.parse(rawText)
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null
    }
    return parsed as Record<string, unknown>
  }
  const params = new URLSearchParams(rawText)
  const record: Record<string, string> = {}
  for (const [key, value] of params.entries()) {
    record[key] = value
  }
  return record
}

export function createCohortWaitlistHandler(
  dependencies: CohortWaitlistDependencies = {}
) {
  return async function handleCohortWaitlist(
    request: Request,
    env: AskPavaoEnv
  ): Promise<Response> {
    if (request.method !== "POST") {
      return jsonReply(405, { ok: false, code: "method_not_allowed" })
    }

    const mediaType =
      request.headers
        .get("Content-Type")
        ?.split(";")[0]
        .trim()
        .toLowerCase() ?? ""

    const isJson = mediaType === "application/json"
    const isForm = mediaType === "application/x-www-form-urlencoded"

    if (!isJson && !isForm) {
      return jsonReply(415, { ok: false, code: "invalid_payload" })
    }

    if (!isAllowedOrigin(request, env.APP_ORIGIN, isForm)) {
      return jsonReply(403, { ok: false, code: "origin_rejected" })
    }

    let rawText: string
    try {
      rawText = await readBoundedText(request)
    } catch (e) {
      return jsonReply(e instanceof RangeError ? 413 : 400, {
        ok: false,
        code: "invalid_payload",
      })
    }

    let record: Record<string, unknown> | null
    try {
      record = parseRawPayload(rawText, mediaType)
    } catch {
      return jsonReply(400, { ok: false, code: "invalid_payload" })
    }

    if (
      !record ||
      Object.keys(record).some((key) => !ALLOWED_KEYS.has(key))
    ) {
      return jsonReply(400, { ok: false, code: "invalid_payload" })
    }

    const websiteUrl =
      record.website_url === undefined ? "" : record.website_url
    const rawSourcePage =
      record.source_page === undefined ? "" : record.source_page
    if (
      typeof websiteUrl !== "string" ||
      websiteUrl.length > 200 ||
      typeof rawSourcePage !== "string" ||
      rawSourcePage.length > 180
    ) {
      return jsonReply(400, { ok: false, code: "invalid_payload" })
    }

    const sourcePage = ALLOWED_SOURCE_PAGES.has(rawSourcePage.trim())
      ? rawSourcePage.trim()
      : "/work-with-me/"

    if (websiteUrl.trim()) {
      return isForm
        ? redirectReply(`${env.APP_ORIGIN}${sourcePage}?waitlist=confirmed#cohort`)
        : jsonReply(200, { ok: true })
    }

    const rawContact = record.contact === undefined ? "" : record.contact
    const rawInterest = record.interest === undefined ? "" : record.interest
    const rawNotes = record.notes === undefined ? "" : record.notes

    if (
      typeof rawContact !== "string" ||
      typeof rawInterest !== "string" ||
      typeof rawNotes !== "string"
    ) {
      return jsonReply(400, { ok: false, code: "invalid_payload" })
    }

    const contact = rawContact.trim()
    const interestValue = rawInterest.trim()
    const notes = rawNotes.trim()

    if (
      contact.length < 3 ||
      contact.length > 180 ||
      hasControlChars(contact, false) ||
      !ALLOWED_INTERESTS.has(interestValue) ||
      notes.length > 400 ||
      hasControlChars(notes, true)
    ) {
      return jsonReply(400, {
        ok: false,
        code: "invalid_payload",
        message: "Please provide a valid contact handle (3–180 characters).",
      })
    }

    if (containsSensitiveSecret(contact, { blockAmounts: false })) {
      return jsonReply(422, {
        ok: false,
        code: "sensitive_data_blocked",
        message: "Never enter wallet keys, seed words, or Bitcoin addresses.",
      })
    }

    if (notes && containsSensitiveSecret(notes, { blockAmounts: true })) {
      return jsonReply(422, {
        ok: false,
        code: "sensitive_data_blocked",
        message:
          "Please omit stack sizes, balances, addresses, or seed words from optional notes.",
      })
    }

    const ip =
      request.headers.get("CF-Connecting-IP") ||
      (dependencies.local ? "local-preview" : "")
    if (!ip) {
      return jsonReply(403, { ok: false, code: "origin_rejected" })
    }

    try {
      if (
        !(await env.ASK_PAVAO_LIMITER.limit({ key: `cohort-waitlist:${ip}` }))
          .success
      ) {
        return jsonReply(429, {
          ok: false,
          code: "rate_limited",
          message: "Too many submissions. Please wait a minute and try again.",
        })
      }
    } catch {
      return jsonReply(503, { ok: false, code: "unavailable" })
    }

    const submission: CohortWaitlistSubmission = {
      contact,
      interest: interestValue === "both" ? "both" : "cohort",
      notes,
      sourcePage,
      websiteUrl: "",
    }

    try {
      const message = waitlistEmail(submission)
      if (dependencies.deliver) await dependencies.deliver(env, message)
      else await env.ASK_PAVAO_EMAIL.send(message)

      return isForm
        ? redirectReply(`${env.APP_ORIGIN}${sourcePage}?waitlist=confirmed#cohort`)
        : jsonReply(200, { ok: true })
    } catch {
      return jsonReply(502, {
        ok: false,
        code: "delivery_failed",
        message:
          "Could not deliver your waitlist request right now. Please try the direct email link.",
      })
    }
  }
}
