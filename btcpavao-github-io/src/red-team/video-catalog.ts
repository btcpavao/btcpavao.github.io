import type { VideoCatalogKey } from "./types"

export type VideoCatalogEntry = {
  key: VideoCatalogKey
  title: string
  description: string
  fallbackPath: string
  fallbackLabel: string
  videoUrl: string | null
  timestampSeconds: number
}

const SITE_ORIGIN = "https://btcpavao.com"

export const VIDEO_CATALOG: Record<VideoCatalogKey, VideoCatalogEntry> = {
  iso_verification: {
    key: "iso_verification",
    title: "Verify Debian Vault & Node Images (PGP + SHA-256)",
    description:
      "Confirm signed checksums against Pavao's verified OpenPGP key before flashing any USB installer.",
    fallbackPath: "/bitcoin-core/debian-images/verification/",
    fallbackLabel: "Debian image verification guide",
    videoUrl: null,
    timestampSeconds: 0,
  },
  disposable_signet_drill: {
    key: "disposable_signet_drill",
    title: "Disposable Signet Wallet: Back Up, Wipe, and Restore",
    description:
      "Prove full recovery from scratch on valueless Signet coins before any real savings enter the system.",
    fallbackPath:
      "/bitcoin-core/self-custody/#lesson/back-up-remove-test-wallet-and-restore",
    fallbackLabel: "Lesson: Back up, wipe, and restore on Signet",
    videoUrl: null,
    timestampSeconds: 0,
  },
  vault_setup_gpg_backup: {
    key: "vault_setup_gpg_backup",
    title: "Bitcoin Core Encrypted Wallet & Two-Layer GPG Backups",
    description:
      "Create an encrypted descriptor wallet and separate the encrypted wallet backup from its unlocking credential.",
    fallbackPath: "/bitcoin-core/wallet-setup-backup-recovery/",
    fallbackLabel: "Wallet setup, backup & recovery guide",
    videoUrl: null,
    timestampSeconds: 0,
  },
  node_psbt_signing: {
    key: "node_psbt_signing",
    title: "Watch-Only Node + Offline Vault PSBT Signing Flow",
    description:
      "Construct unsigned PSBTs on the online Node, inspect and sign on the offline Vault, and broadcast cleanly.",
    fallbackPath:
      "/bitcoin-core/self-custody/#lesson/first-offline-signed-transaction",
    fallbackLabel: "Lesson: First offline-signed transaction",
    videoUrl: null,
    timestampSeconds: 0,
  },
  passphrase_separation: {
    key: "passphrase_separation",
    title: "Generate and Separate High-Entropy Passphrases",
    description:
      "Replace fragile human memory with high-entropy word selection kept physically separate from encrypted backups.",
    fallbackPath: "/bitcoin-core/self-custody/#lesson/generate-passphrase",
    fallbackLabel: "Lesson: Generate and separate your passphrase",
    videoUrl: null,
    timestampSeconds: 0,
  },
  family_emergency_briefing: {
    key: "family_emergency_briefing",
    title: "Family Emergency Briefing & Continuity Without Secrets",
    description:
      "Calm orientation for [TRUSTED_PERSON_1]: what not to touch in week one, anti-scam rules, and how to use the printed manual.",
    fallbackPath:
      "/bitcoin-core/self-custody/#lesson/inheritance-and-other-people",
    fallbackLabel: "Lesson: Inheritance and other people",
    videoUrl: null,
    timestampSeconds: 0,
  },
}

export function resolveVideoOrGuideUrl(key: VideoCatalogKey): {
  url: string
  label: string
  isVideo: boolean
} {
  const entry = VIDEO_CATALOG[key]
  if (entry.videoUrl) {
    const separator = entry.videoUrl.includes("?") ? "&" : "?"
    const stamped =
      entry.timestampSeconds > 0
        ? `${entry.videoUrl}${separator}t=${entry.timestampSeconds}`
        : entry.videoUrl
    return {
      url: stamped,
      label: `Video walkthrough: ${entry.title}`,
      isVideo: true,
    }
  }

  return {
    url: `${SITE_ORIGIN}${entry.fallbackPath}`,
    label: entry.fallbackLabel,
    isVideo: false,
  }
}

export function summarizeVideoCatalogForPrompt(): string {
  return Object.values(VIDEO_CATALOG)
    .map((entry) => `- "${entry.key}": ${entry.title} — ${entry.description}`)
    .join("\n")
}
