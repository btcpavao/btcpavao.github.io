export interface WaitlistEnv {
  WAITLIST_KV: KVNamespace
  ADMIN_EXPORT_TOKEN: string
  RATE_LIMIT_SALT: string
}

const MAX_BODY_BYTES = 16384
const MAX_PER_HOUR = 5
const ALLOWED_INTERESTS = new Set(["", "cohort", "both"])

const EMAIL_RE =
  /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,63}$/
const SECRET_RE =
  /(?:-----BEGIN PGP |\b(?:[xyzltuv]pub|[xyzltuv]prv)[1-9A-HJ-NP-Za-km-z]{20,}\b|\b(?:bc1|tb1|bcrt1)[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{20,}\b|\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b|\b[5KL][1-9A-HJ-NP-Za-km-z]{50,51}\b)/i
const AMOUNT_RE =
  /(?:\$\s*\d[\d,.]*(?:\s*[kmb])?\b|\b\d+(?:[.,]\d+)?\s*(?:btc|bitcoin|sats|satoshis)\b)/i

function isAllowedOrigin(origin: string | null): origin is string {
  if (!origin) return false
  if (
    origin === "https://btcpavao.com" ||
    origin === "https://www.btcpavao.com" ||
    origin === "https://btcpavao-staging.pages.dev" ||
    origin.startsWith("http://localhost:") ||
    origin.startsWith("http://127.0.0.1:")
  ) {
    return true
  }
  try {
    const parsed = new URL(origin)
    return (
      parsed.protocol === "https:" &&
      parsed.hostname.endsWith(".btcpavao-staging.pages.dev")
    )
  } catch {
    return false
  }
}

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("Origin")
  if (isAllowedOrigin(origin)) {
    return {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, Accept",
      Vary: "Origin",
    }
  }
  return {}
}

function jsonReply(
  request: Request,
  status: number,
  body: Record<string, unknown>
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...corsHeaders(request),
      ...(status === 429 ? { "Retry-After": "3600" } : {}),
    },
  })
}

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input)
  const digest = await crypto.subtle.digest("SHA-256", bytes)
  return [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
}

async function timingSafeTokenEqual(a: string, b: string): Promise<boolean> {
  const [da, db] = await Promise.all([sha256Hex(a), sha256Hex(b)])
  let diff = 0
  for (let i = 0; i < da.length; i++) {
    diff |= da.charCodeAt(i) ^ db.charCodeAt(i)
  }
  return diff === 0 && a.length > 0 && b.length > 0
}

function hasControlChars(value: string, allowNewlines: boolean): boolean {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i)
    if (
      (code < 32 || code === 127) &&
      !(allowNewlines && (code === 9 || code === 10 || code === 13))
    ) {
      return true
    }
  }
  return false
}

function isValidContact(contact: string): boolean {
  if (contact.length < 3 || contact.length > 180) return false
  if (hasControlChars(contact, false)) return false
  if (SECRET_RE.test(contact) || /^npub1/i.test(contact)) return false
  if (EMAIL_RE.test(contact)) return true
  return !/\s/.test(contact)
}

function escapeCsvCell(value: string): string {
  const clean = value.replace(/\r?\n/g, " ")
  const safe = /^[=+\-@\t\r]/.test(clean) ? "'" + clean : clean
  return `"${safe.replace(/"/g, '""')}"`
}

async function parseSubmission(
  request: Request
): Promise<Record<string, string> | null> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) {
    throw new RangeError()
  }
  const contentType =
    request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() ??
    ""

  if (contentType === "multipart/form-data") {
    const fd = await request.formData()
    const out: Record<string, string> = {}
    let totalLen = 0
    for (const [k, v] of fd.entries()) {
      if (typeof v !== "string") return null
      totalLen += v.length
      if (totalLen > MAX_BODY_BYTES) throw new RangeError()
      out[k] = v
    }
    return out
  }

  if (!request.body) return null
  const reader = request.body.getReader()
  let bytes = 0
  let raw = ""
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
      raw += decoder.decode(value, { stream: true })
    }
    raw += decoder.decode()
  } finally {
    reader.releaseLock()
  }

  if (contentType === "application/json") {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null
    }
    const out: Record<string, string> = {}
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v !== "string") return null
      out[k] = v
    }
    return out
  }

  if (contentType === "application/x-www-form-urlencoded") {
    const params = new URLSearchParams(raw)
    const out: Record<string, string> = {}
    for (const [k, v] of params.entries()) out[k] = v
    return out
  }

  return null
}

function resolveReturnOrigin(request: Request): string {
  const origin = request.headers.get("Origin")
  if (isAllowedOrigin(origin)) return origin
  const referer = request.headers.get("Referer")
  if (referer) {
    try {
      const refOrigin = new URL(referer).origin
      if (isAllowedOrigin(refOrigin)) return refOrigin
    } catch {
      // fall through
    }
  }
  return "https://btcpavao.com"
}

export default {
  async fetch(request: Request, env: WaitlistEnv): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          ...corsHeaders(request),
          "Cache-Control": "no-store",
        },
      })
    }

    if (request.method === "GET") {
      const auth = request.headers.get("Authorization") || ""
      const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : ""
      if (!(await timingSafeTokenEqual(token, env.ADMIN_EXPORT_TOKEN))) {
        return jsonReply(request, 401, { ok: false, code: "unauthorized" })
      }
      const list = await env.WAITLIST_KV.list({ prefix: "entry:" })
      const entries = (
        await Promise.all(
          list.keys.map((k) => env.WAITLIST_KV.get(k.name, "json"))
        )
      ).filter(Boolean) as Array<Record<string, string>>

      const format = new URL(request.url).searchParams.get("format") || "json"
      if (format === "csv") {
        const header = "submitted_at,contact,interest,notes,source_page"
        const lines = entries.map((e) =>
          [
            e.submitted_at || "",
            e.contact || "",
            e.interest || "cohort",
            e.notes || "",
            e.source_page || "",
          ]
            .map(escapeCsvCell)
            .join(",")
        )
        return new Response([header, ...lines].join("\n") + "\n", {
          status: 200,
          headers: {
            "Content-Type": "text/csv; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
          },
        })
      }
      return jsonReply(request, 200, {
        ok: true,
        count: entries.length,
        entries,
      })
    }

    if (request.method === "DELETE") {
      const auth = request.headers.get("Authorization") || ""
      const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : ""
      if (!(await timingSafeTokenEqual(token, env.ADMIN_EXPORT_TOKEN))) {
        return jsonReply(request, 401, { ok: false, code: "unauthorized" })
      }
      const contact = new URL(request.url).searchParams.get("contact")?.trim()
      if (!contact) return jsonReply(request, 400, { ok: false })
      const keyHash = await sha256Hex(contact.toLowerCase())
      await env.WAITLIST_KV.delete(`entry:${keyHash}`)
      return jsonReply(request, 200, { ok: true })
    }

    if (request.method !== "POST") {
      return jsonReply(request, 405, { ok: false, code: "method_not_allowed" })
    }

    const contentType =
      request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() ??
      ""
    const isJson = contentType === "application/json"
    const origin = request.headers.get("Origin")
    if (origin && !isAllowedOrigin(origin)) {
      return jsonReply(request, 403, { ok: false, code: "origin_rejected" })
    }
    if (isJson && !isAllowedOrigin(origin)) {
      return jsonReply(request, 403, { ok: false, code: "origin_rejected" })
    }

    let data: Record<string, string> | null
    try {
      data = await parseSubmission(request)
    } catch (e) {
      return jsonReply(request, e instanceof RangeError ? 413 : 400, {
        ok: false,
        code: "invalid_payload",
      })
    }
    if (!data) {
      return jsonReply(request, 400, { ok: false, code: "invalid_payload" })
    }

    const returnOrigin = resolveReturnOrigin(request)
    const honeypot = (data.website_url || "").trim()
    if (honeypot) {
      return isJson
        ? jsonReply(request, 200, { ok: true })
        : Response.redirect(
            `${returnOrigin}/work-with-me/?waitlist=confirmed#cohort`,
            303
          )
    }

    const contact = (data.contact || "").trim()
    const interest = (data.interest || "cohort").trim()
    const notes = (data.notes || "").trim()
    const sourcePage = (data.source_page || "/work-with-me/")
      .trim()
      .slice(0, 120)

    if (
      !isValidContact(contact) ||
      !ALLOWED_INTERESTS.has(interest) ||
      notes.length > 400 ||
      hasControlChars(notes, true)
    ) {
      return jsonReply(request, 400, {
        ok: false,
        code: "invalid_payload",
        message: "Please enter a valid email address or Signal handle.",
      })
    }

    if (SECRET_RE.test(notes) || AMOUNT_RE.test(notes)) {
      return jsonReply(request, 422, {
        ok: false,
        code: "sensitive_data_blocked",
        message:
          "Please omit wallet keys, addresses, seed words, or stack sizes from notes.",
      })
    }

    const ip = request.headers.get("CF-Connecting-IP") || "unknown"
    const ipHash = await sha256Hex(`${env.RATE_LIMIT_SALT}:${ip}`)
    const rlKey = `rl:${ipHash}`
    const currentCount = Number((await env.WAITLIST_KV.get(rlKey)) || "0")
    if (currentCount >= MAX_PER_HOUR) {
      return jsonReply(request, 429, {
        ok: false,
        code: "rate_limited",
        message: "Too many requests. Please wait an hour and try again.",
      })
    }
    await env.WAITLIST_KV.put(rlKey, String(currentCount + 1), {
      expirationTtl: 3600,
    })

    const contactHash = await sha256Hex(contact.toLowerCase())
    const entry = {
      submitted_at: new Date().toISOString(),
      contact,
      interest: interest === "both" ? "both" : "cohort",
      notes,
      source_page: sourcePage,
    }
    await env.WAITLIST_KV.put(`entry:${contactHash}`, JSON.stringify(entry))

    if (isJson) {
      return jsonReply(request, 200, { ok: true })
    }
    return Response.redirect(
      `${returnOrigin}/work-with-me/?waitlist=confirmed#cohort`,
      303
    )
  },
}
