import publishedArticlePaths from "./published-articles/paths.json"
import { DEBIAN_IMAGES_PATH } from "./components/debian-images-notice"
import { StrictMode, type ReactNode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"

import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import {
  BIP39_WRONG_THING_ARTICLE_PATH,
  BITCOIN_CORE_WALLET_GUIDE_PATH,
  DEBIAN_IMAGE_VERIFICATION_PATH,
  EN_BITCOIN_CORE_CURRICULUM_PATH,
  EN_BITCOIN_CORE_ENTROPY_ARTICLE_PATH,
  EN_BITCOIN_CORE_SERIES_PATH,
  LONG_ROAD_BITCOIN_CORE_ARTICLE_PATH,
  MULTISIG_NOT_DOLLAR_AMOUNT_ARTICLE_PATH,
  needsBitcoinCoreArticleSource,
  needsLongRoadArticleSource,
  needsBip39ArticleSource,
  normalizePath,
  MEDIA_PATH,
  RED_TEAM_PATH,
  START_HERE_PATH,
  SUPPORT_PATH,
  SUPPORT_THANK_YOU_PATH,
  WORK_WITH_ME_PATH,
  NOT_FOUND_PATH,
} from "@/routes"

const appRoutes = new Set([
  EN_BITCOIN_CORE_SERIES_PATH,
  EN_BITCOIN_CORE_ENTROPY_ARTICLE_PATH,
  LONG_ROAD_BITCOIN_CORE_ARTICLE_PATH,
  MULTISIG_NOT_DOLLAR_AMOUNT_ARTICLE_PATH,
  BIP39_WRONG_THING_ARTICLE_PATH,
])

async function startApp() {
  const root = document.getElementById("root")!
  const initialPath = normalizePath(window.location.pathname)
  let initialBitcoinCoreArticleSource = ""
  let initialLongRoadArticleSource = ""
  let initialBip39ArticleSource = ""

  if (needsBitcoinCoreArticleSource(initialPath)) {
    initialBitcoinCoreArticleSource = (
      await import("./bitcoin-core-article-en.txt?raw")
    ).default
  }

  if (needsLongRoadArticleSource(initialPath)) {
    initialLongRoadArticleSource = (
      await import("./long-road-back-to-bitcoin-core.md?raw")
    ).default
  }

  if (needsBip39ArticleSource(initialPath)) {
    initialBip39ArticleSource = (
      await import("./bip39-wrong-thing-human-readable.md?raw")
    ).default
  }

  let routedPage: ReactNode
  if (publishedArticlePaths.includes(initialPath)) {
    const { PublishedArticleRoute } = await import("./published-article")
    routedPage = <PublishedArticleRoute path={initialPath} />
  } else if (initialPath === DEBIAN_IMAGE_VERIFICATION_PATH) {
    const { DebianImageReviewPage } = await import("./debian-image-review")
    routedPage = <DebianImageReviewPage />
  } else if (initialPath === DEBIAN_IMAGES_PATH) {
    const { DebianImagesPage } = await import("./debian-images")
    routedPage = <DebianImagesPage />
  } else if (initialPath === "/") {
    const { Homepage } = await import("./homepage")
    routedPage = <Homepage />
  } else if (initialPath === WORK_WITH_ME_PATH) {
    const { WorkWithMePage } = await import("./work-with-me")
    routedPage = <WorkWithMePage />
  } else if (initialPath === MEDIA_PATH) {
    const { MediaPage } = await import("./media")
    routedPage = <MediaPage />
  } else if (initialPath === EN_BITCOIN_CORE_CURRICULUM_PATH) {
    const { BitcoinCoreCurriculumEnPage } =
      await import("./bitcoin-core-curriculum-en")
    routedPage = <BitcoinCoreCurriculumEnPage />
  } else if (initialPath === START_HERE_PATH) {
    const { BitcoinCoreStartPage } = await import("./bitcoin-core-start")
    routedPage = <BitcoinCoreStartPage />
  } else if (initialPath === RED_TEAM_PATH) {
    const { RedTeamPage } = await import("./red-team/red-team-page")
    routedPage = <RedTeamPage />
  } else if (initialPath === BITCOIN_CORE_WALLET_GUIDE_PATH) {
    const { BitcoinCoreWalletGuidePage } =
      await import("./bitcoin-core-wallet-guide")
    routedPage = <BitcoinCoreWalletGuidePage />
  } else if (initialPath === SUPPORT_THANK_YOU_PATH) {
    const { SupportThankYouPage } = await import("./support-thank-you")
    routedPage = <SupportThankYouPage />
  } else if (initialPath === SUPPORT_PATH) {
    const { SupportPage } = await import("./support")
    routedPage = <SupportPage />
  } else if (initialPath === NOT_FOUND_PATH || !appRoutes.has(initialPath)) {
    const { NotFoundPage } = await import("./not-found")
    routedPage = <NotFoundPage />
  } else {
    const { default: App } = await import("./App.tsx")
    routedPage = (
      <App
        initialPath={initialPath}
        initialBitcoinCoreArticleSource={initialBitcoinCoreArticleSource}
        initialLongRoadArticleSource={initialLongRoadArticleSource}
        initialBip39ArticleSource={initialBip39ArticleSource}
      />
    )
  }

  const app = (
    <StrictMode>
      <ThemeProvider>{routedPage}</ThemeProvider>
    </StrictMode>
  )

  if (root.hasChildNodes()) {
    hydrateRoot(root, app)
    return
  }

  createRoot(root).render(app)
}

void startApp()
