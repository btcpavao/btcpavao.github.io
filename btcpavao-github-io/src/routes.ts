export const EN_BITCOIN_CORE_SERIES_PATH = "/bitcoin-core/"
export const EN_BITCOIN_CORE_CURRICULUM_PATH = "/bitcoin-core/self-custody/"
export const DEBIAN_IMAGE_VERIFICATION_PATH = "/bitcoin-core/debian-images/verification/"
export const START_HERE_PATH = "/bitcoin-core/start-here/"
export const RED_TEAM_PATH = "/bitcoin-core/red-team/"
export const WORK_WITH_ME_PATH = "/work-with-me/"
export const MEDIA_PATH = "/media/"
export const SUPPORT_PATH = "/support/"
export const SUPPORT_THANK_YOU_PATH = "/support/thank-you/"
export const NOT_FOUND_PATH = "/404/"
export const BITCOIN_CORE_WALLET_GUIDE_PATH =
  "/bitcoin-core/wallet-setup-backup-recovery/"
export const EN_BITCOIN_CORE_ENTROPY_ARTICLE_PATH =
  "/bitcoin-core/how-bitcoin-core-generates-entropy-when-you-create-a-new-wallet/"
export const BIP39_WRONG_THING_ARTICLE_PATH =
  "/bitcoin-core/bip39-made-the-wrong-thing-human-readable/"
export const LONG_ROAD_BITCOIN_CORE_ARTICLE_PATH =
  "/bitcoin-core/the-long-road-back-to-bitcoin-core/"
export const MULTISIG_NOT_DOLLAR_AMOUNT_ARTICLE_PATH =
  "/bitcoin-core/multisig-is-not-a-dollar-amount/"
export const HARDWARE_WALLETS_ECONOMIC_SECURITY_PATH =
  "/bitcoin-core/hardware-wallets-are-an-economic-security-failure/"

export function normalizePath(pathname: string) {
  if (pathname === "/") {
    return pathname
  }

  return pathname.endsWith("/") ? pathname : `${pathname}/`
}

export function needsBitcoinCoreArticleSource(pathname: string) {
  return normalizePath(pathname) === EN_BITCOIN_CORE_ENTROPY_ARTICLE_PATH
}

export function needsLongRoadArticleSource(pathname: string) {
  return normalizePath(pathname) === LONG_ROAD_BITCOIN_CORE_ARTICLE_PATH
}

export function needsBip39ArticleSource(pathname: string) {
  return normalizePath(pathname) === BIP39_WRONG_THING_ARTICLE_PATH
}
