import { randomBytes, webcrypto } from "node:crypto"

function parseArgs(argv) {
  let days = 30
  let tier = "early_access"
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--days" && argv[i + 1]) {
      days = Number(argv[++i])
    } else if (argv[i] === "--tier" && argv[i + 1]) {
      tier = argv[++i]
    }
  }
  if (!Number.isFinite(days) || days <= 0 || days > 365) {
    throw new Error("--days must be between 1 and 365")
  }
  if (tier !== "early_access" && tier !== "blueprint") {
    throw new Error("--tier must be early_access or blueprint")
  }
  return { days, tier }
}

function toBase64Url(bytes) {
  return Buffer.from(bytes)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "")
}

const secret = process.env.RED_TEAM_TOKEN_SECRET
if (!secret) {
  console.error(
    "Missing RED_TEAM_TOKEN_SECRET environment variable.\nExample:\n  RED_TEAM_TOKEN_SECRET=local-dev-red-team-secret-only node scripts/mint-red-team-token.mjs --days 30 --tier early_access"
  )
  process.exit(1)
}

const { days, tier } = parseArgs(process.argv.slice(2))
const id = randomBytes(12).toString("hex")
const exp = Date.now() + days * 24 * 60 * 60 * 1000
const payload = { id, exp, tier }
const encodedPayload = toBase64Url(Buffer.from(JSON.stringify(payload), "utf8"))
const signingInput = `RT1.${encodedPayload}`

const key = await webcrypto.subtle.importKey(
  "raw",
  new TextEncoder().encode(secret),
  { name: "HMAC", hash: "SHA-256" },
  false,
  ["sign"]
)
const signature = await webcrypto.subtle.sign(
  "HMAC",
  key,
  new TextEncoder().encode(signingInput)
)
const token = `${signingInput}.${toBase64Url(new Uint8Array(signature))}`

console.log(token)
console.log(
  JSON.stringify(
    {
      id,
      tier,
      expiresAtIso: new Date(exp).toISOString(),
    },
    null,
    2
  )
)
