const vaultRepo = "https://github.com/btcpavao/bitcoin-core-vault-releases"
const vaultTag = "v1.0.0"
const vaultRevision = "17b54ad60a8b141596bc31ae240de4c065c74a8a"
const vaultIsoName = `bitcoin-core-vault-${vaultTag}-amd64.iso`
const vaultAssets = `${vaultRepo}/releases/download/${vaultTag}/`

export const vaultBuild = {
  tag: vaultTag,
  repo: vaultRepo,
  revision: vaultRevision,
  sha256: "ecb9a9a75902061b5a689740f152b4dbab2da684eca7ddf6200737aaf1dcf137",
  isoName: vaultIsoName,
  isoUrl: vaultAssets + vaultIsoName,
  releaseUrl: `${vaultRepo}/releases/tag/${vaultTag}`,
  signingKeyUrl: vaultAssets + "btcpavao-pgp.asc",
  manifestUrl: vaultAssets + "SHA256SUMS",
  signatureUrl: vaultAssets + "SHA256SUMS.asc",
  instructionsUrl: `${vaultRepo}/blob/${vaultRevision}/docs/REBUILD.md`,
  proofUrl: vaultAssets + "BUILD-PROVENANCE.json",
  sourceUrl: vaultAssets + `bitcoin-core-vault-${vaultTag}-source.tar.gz`,
  downloadSize: "1.13 GB",
} as const

// Vault v0.9.0 screenshot evidence recorded in docs/debian-images/screenshots-2026-11-26.json and screenshots-2026-12-18.json.
export const vaultV09Build = {
  tag: "v0.9.0",
  repo: vaultRepo,
  isoName: "bitcoin-core-vault-v0.9.0-amd64.iso",
  sha256: "615067c09f573a4476c7039adc90e58f75a46bdf20a028fd3c58f3e300c832fe",
} as const

const repo = "https://github.com/btcpavao/bitcoin-core-node-releases"
const revision = "dc82242379bc9c6f8c7d7c60d94a0dbb69bdd1e0"
const tag = "v0.1.0-rc.3"
const assetBase = repo + "/releases/download/" + tag + "/"
const isoName = "bitcoin-core-node-" + tag + "-core32.1-amd64.iso"

// Historical RC3 evidence belongs to that exact ISO, not the current download.
export const nodeRc3Build = {
  tag,
  revision,
  repo,
  isoName,
  downloadSize: "1.29 GB",
  sha256: "39e9b5b76dce7d9854989365d389caa50d55f0b0c5654602eafc7e12904b6675",
  isoUrl: assetBase + isoName,
  manifestUrl: assetBase + "SHA256SUMS",
  signatureUrl: assetBase + "SHA256SUMS.asc",
  releaseUrl: repo + "/releases/tag/" + tag,
  sourceUrl: assetBase + "bitcoin-core-node-" + tag + "-source.tar.gz",
  instructionsUrl: repo + "/blob/" + revision + "/docs/REBUILD.md",
  proofUrl: repo + "/actions/runs/44714236174/job/136224300463",
} as const

// RC4 screenshot evidence recorded in docs/debian-images/screenshots-2026-11-26.json.
export const nodeRc4Build = {
  tag: "v0.1.0-rc.4",
  repo,
  isoName: "bitcoin-core-node-v0.1.0-rc.4-core32.1-amd64.iso",
  sha256: "b25093180bb9b8f57adf2163634be3473fbc0f5163e9fcb05008651f2e0f6da7",
} as const

const nodeTag = "v1.0.0"
const nodeReleaseRevision = nodeTag
const nodeAssets = `${repo}/releases/download/${nodeTag}/`
const nodeIsoName = `bitcoin-core-node-${nodeTag}-core32.1-amd64.iso`

export const nodeBuild = {
  tag: nodeTag,
  repo,
  revision: "af298f99be2b2a63178dab05a23d678e0920104b",
  releaseRevision: nodeReleaseRevision,
  isoName: nodeIsoName,
  bytes: 1810169856,
  downloadSize: "1.81 GB",
  sha256: "b5e28200f0f14baa0f46e1f5aa1b2517d069f6f22fedb04cba496089eca946b1",
  signatureStatus: "signed" as "pending" | "signed",
  isoUrl: nodeAssets + nodeIsoName,
  manifestUrl: nodeAssets + "SHA256SUMS",
  signatureUrl: nodeAssets + "SHA256SUMS.asc",
  releaseUrl: `${repo}/releases/tag/${nodeTag}`,
  sourceUrl: nodeAssets + `bitcoin-core-node-${nodeTag}-source.tar.gz`,
  sourceSha256: "0c1dfcef2681965380699a74ab10eaf58c85459dd50d4710df69c55dd5e582cc",
  sourceCommitUrl: nodeAssets + "SOURCE-COMMIT.txt",
  recipeUrl: `${repo}/blob/${nodeReleaseRevision}/docs/RELEASE-${nodeTag}.md`,
  instructionsUrl: `${repo}/blob/${nodeReleaseRevision}/docs/RELEASE-${nodeTag}.md`,
  proofUrl: nodeAssets + "SOURCE-PROVENANCE.json",
  buildInfoUrl: nodeAssets + "BUILD-INFO.json",
  acceptanceUrl: nodeAssets + "ACCEPTANCE.json",
  limitsUrl: nodeAssets + "TEST-SCOPE-LIMITS.json",
} as const
