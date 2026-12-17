export type SocialCardImageKey =
  | "homepage"
  | "workWithMe"
  | "media"
  | "hardwareWalletsBackups"
    | "xArticle0"
    | "xArticle1"
    | "xArticle2"
    | "xArticle3"
    | "xArticle4"

  | "default"
  | "workflow"
  | "learning"
  | "debianImages"
  | "bitcoinCore"
  | "longRoad"
  | "walletGuide"
  | "bip39"
  | "multisig"
  | "support"
  | "startHere"

declare const __SOCIAL_CARD_URLS__: Record<SocialCardImageKey, string>

export const SOCIAL_CARD_IMAGES = __SOCIAL_CARD_URLS__
