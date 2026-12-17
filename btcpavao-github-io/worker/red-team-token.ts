export type CapabilityTier = "blueprint" | "early_access"

export type CapabilityTokenPayload = {
  id: string
  exp: number
  tier: CapabilityTier
}

const TOKEN_PREFIX = "RT1"

function toBase64Url(bytes: Uint8Array): string {
  let binary = ""
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")
}

function fromBase64Url(value: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(value)) return null
  const padded = value.replace(/-/g, "+").replace(/_/g, "/")
  const padLen = (4 - (padded.length % 4)) % 4
  const base64 = padded + "=".repeat(padLen)
  try {
    const binary = atob(base64)
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i)
    }
    return bytes
  } catch {
    return null
  }
}

async function importHmacKey(
  secret: string,
  usage: "sign" | "verify"
): Promise<CryptoKey> {
  const keyBytes = new TextEncoder().encode(secret)
  return crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "HMAC", hash: "SHA-256" },
    false,
    [usage]
  )
}

export async function mintCapabilityToken(
  secret: string,
  payload: CapabilityTokenPayload
): Promise<string> {
  const encodedPayload = toBase64Url(
    new TextEncoder().encode(JSON.stringify(payload))
  )
  const signingInput = `${TOKEN_PREFIX}.${encodedPayload}`
  const key = await importHmacKey(secret, "sign")
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(signingInput)
  )
  return `${signingInput}.${toBase64Url(new Uint8Array(signature))}`
}

export async function verifyCapabilityToken(
  secret: string,
  token: string,
  nowMs: number = Date.now()
): Promise<CapabilityTokenPayload | null> {
  if (!secret || typeof token !== "string") return null
  const trimmed = token.trim()
  const parts = trimmed.split(".")
  if (parts.length !== 3 || parts[0] !== TOKEN_PREFIX) return null

  const [, encodedPayload, encodedSig] = parts
  const sigBytes = fromBase64Url(encodedSig)
  const payloadBytes = fromBase64Url(encodedPayload)
  if (!sigBytes || !payloadBytes) return null

  const signingInput = `${TOKEN_PREFIX}.${encodedPayload}`
  const key = await importHmacKey(secret, "verify")
  const valid = await crypto.subtle.verify(
    "HMAC",
    key,
    sigBytes,
    new TextEncoder().encode(signingInput)
  )
  if (!valid) return null

  try {
    const parsed: unknown = JSON.parse(new TextDecoder().decode(payloadBytes))
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null
    }
    const candidate = parsed as Record<string, unknown>
    if (
      typeof candidate.id !== "string" ||
      !/^[a-zA-Z0-9_-]{8,64}$/.test(candidate.id)
    ) {
      return null
    }
    if (
      typeof candidate.exp !== "number" ||
      !Number.isFinite(candidate.exp) ||
      candidate.exp <= nowMs
    ) {
      return null
    }
    if (candidate.tier !== "blueprint" && candidate.tier !== "early_access") {
      return null
    }
    return {
      id: candidate.id,
      exp: candidate.exp,
      tier: candidate.tier,
    }
  } catch {
    return null
  }
}

function hexToBytes(hex: string): Uint8Array | null {
  if (!/^[0-9a-f]+$/i.test(hex) || hex.length % 2 !== 0) return null
  const out = new Uint8Array(hex.length / 2)
  for (let i = 0; i < out.length; i++) {
    out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16)
  }
  return out
}

export async function verifyOpenNodeWebhookSignature(
  secret: string,
  chargeId: string,
  hashedOrderHex: string
): Promise<boolean> {
  if (!secret || !chargeId || !hashedOrderHex) return false
  const sigBytes = hexToBytes(hashedOrderHex.trim())
  if (!sigBytes) return false
  const key = await importHmacKey(secret, "verify")
  return crypto.subtle.verify(
    "HMAC",
    key,
    sigBytes,
    new TextEncoder().encode(chargeId)
  )
}

export async function verifyStripeWebhookSignature(
  secret: string,
  rawBody: string,
  signatureHeader: string,
  nowSeconds: number = Math.floor(Date.now() / 1000)
): Promise<boolean> {
  if (!secret || !rawBody || !signatureHeader) return false
  const parts = signatureHeader.split(",").map((entry) => entry.trim())
  const timestampStr = parts.find((p) => p.startsWith("t="))?.slice(2)
  const v1Hexes = parts
    .filter((p) => p.startsWith("v1="))
    .map((p) => p.slice(3))

  if (!timestampStr || v1Hexes.length === 0) return false
  const timestamp = Number(timestampStr)
  if (!Number.isFinite(timestamp) || Math.abs(nowSeconds - timestamp) > 300) {
    return false
  }

  const key = await importHmacKey(secret, "verify")
  const signedPayload = new TextEncoder().encode(`${timestampStr}.${rawBody}`)
  for (const hex of v1Hexes) {
    const sigBytes = hexToBytes(hex)
    if (!sigBytes) continue
    const valid = await crypto.subtle.verify("HMAC", key, sigBytes, signedPayload)
    if (valid) return true
  }
  return false
}
