const vaultRepo = "https://github.com/btcpavao/bitcoin-core-vault-releases"
const vaultTag = "v0.9.0"
const vaultRevision = "58f873fa727054f262b2f99bf742aff251cc5672"
const vaultIsoName = `bitcoin-core-vault-${vaultTag}-amd64.iso`
const vaultAssets = `${vaultRepo}/releases/download/${vaultTag}/`

export const vaultBuild = {
  tag: vaultTag,
  repo: vaultRepo,
  revision: vaultRevision,
  sha256: "615067c09f573a4476c7039adc90e58f75a46bdf20a028fd3c58f3e300c832fe",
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

const nodeTag = "v0.1.0-rc.5"
const nodeReleaseRevision = nodeTag
const nodeAssets = `${repo}/releases/download/${nodeTag}/`
const nodeIsoName = `bitcoin-core-node-${nodeTag}-core32.1-amd64.iso`

export const nodeBuild = {
  tag: nodeTag,
  repo,
  revision: "f6d66307bbe46a95886168f6e1c636d3fcbb1d97",
  releaseRevision: nodeReleaseRevision,
  isoName: nodeIsoName,
  bytes: 1800142848,
  downloadSize: "1.80 GB",
  sha256: "57986619b80e490311e770a23fe761f8193f41fafc2a8f875620c2b826804f58",
  /* <!-- CONFIG: Node .asc OpenPGP manifest status — change "pending" to "signed" (and update nodeTag / sha256 if promoting to final v0.1.0) once SHA256SUMS.asc is published on GitHub Releases --> */
  signatureStatus: "pending" as "pending" | "signed",
  isoUrl: nodeAssets + nodeIsoName,
  manifestUrl: nodeAssets + "SHA256SUMS",
  /* <!-- CONFIG: Final Node v0.1.0 detached OpenPGP manifest (.asc) asset URL --> */
  signatureUrl: nodeAssets + "SHA256SUMS.asc",
  releaseUrl: `${repo}/releases/tag/${nodeTag}`,
  sourceUrl: nodeAssets + `bitcoin-core-node-${nodeTag}-source.tar.gz`,
  sourceSha256: "18e6226a76a4d52f5a0b0c5468023fbfced6c300479fbb7aadeff0a6a08bc721",
  sourceCommitUrl: nodeAssets + "SOURCE-COMMIT.txt",
  recipeUrl: nodeAssets + `bitcoin-core-node-${nodeTag}-recipe-and-validation.tar.gz`,
  instructionsUrl: `${repo}/blob/${nodeReleaseRevision}/docs/RELEASE-${nodeTag}.md`,
  proofUrl: nodeAssets + "SOURCE-PROVENANCE.json",
  buildInfoUrl: nodeAssets + "BUILD-INFO.json",
  acceptanceUrl: nodeAssets + "ACCEPTANCE.json",
  limitsUrl: nodeAssets + "TEST-SCOPE-LIMITS.json",
} as const
