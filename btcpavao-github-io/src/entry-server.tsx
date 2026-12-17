import { PublishedArticlePage } from "./published-article"
import { DebianImageReviewPage } from "./debian-image-review"
import { DebianImagesPage } from "./debian-images"
import { DEBIAN_IMAGES_PATH } from "./components/debian-images-notice"
import { findPublishedArticle } from "./published-articles/data"
import { StrictMode } from "react"
import { renderToString } from "react-dom/server"

import App from "./App.tsx"
import { BitcoinCoreCurriculumEnPage } from "./bitcoin-core-curriculum-en.tsx"
import { BitcoinCoreStartPage } from "./bitcoin-core-start.tsx"
import { BitcoinCoreWalletGuidePage } from "./bitcoin-core-wallet-guide.tsx"
import bitcoinCoreArticleEnglishSource from "./bitcoin-core-article-en.txt?raw"
import bip39ArticleSource from "./bip39-wrong-thing-human-readable.md?raw"
import { ThemeProvider } from "./components/theme-provider.tsx"
import { Homepage } from "./homepage.tsx"
import { MediaPage } from "./media.tsx"
import { RedTeamPage } from "./red-team/red-team-page.tsx"
import { SupportThankYouPage } from "./support-thank-you.tsx"
import { SupportPage } from "./support.tsx"
import { WorkWithMePage } from "./work-with-me.tsx"
import { NotFoundPage } from "./not-found.tsx"
import longRoadArticleSource from "./long-road-back-to-bitcoin-core.md?raw"
import {
  DEBIAN_IMAGE_VERIFICATION_PATH,
  BITCOIN_CORE_WALLET_GUIDE_PATH,
  EN_BITCOIN_CORE_CURRICULUM_PATH,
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
} from "./routes.ts"

export function renderPage(pathname: string) {
  const initialPath = normalizePath(pathname)
  const publishedArticle = findPublishedArticle(initialPath)
  const page = publishedArticle ? (
    <PublishedArticlePage article={publishedArticle} />
  ) : initialPath === DEBIAN_IMAGE_VERIFICATION_PATH ? (
    <DebianImageReviewPage />
  ) : initialPath === DEBIAN_IMAGES_PATH ? (
    <DebianImagesPage />
  ) : initialPath === "/" ? (
    <Homepage />
  ) : initialPath === WORK_WITH_ME_PATH ? (
    <WorkWithMePage />
  ) : initialPath === MEDIA_PATH ? (
    <MediaPage />
  ) : initialPath === EN_BITCOIN_CORE_CURRICULUM_PATH ? (
    <BitcoinCoreCurriculumEnPage />
  ) : initialPath === START_HERE_PATH ? (
    <BitcoinCoreStartPage />
  ) : initialPath === RED_TEAM_PATH ? (
    <RedTeamPage />
  ) : initialPath === BITCOIN_CORE_WALLET_GUIDE_PATH ? (
    <BitcoinCoreWalletGuidePage />
  ) : initialPath === SUPPORT_THANK_YOU_PATH ? (
    <SupportThankYouPage />
  ) : initialPath === SUPPORT_PATH ? (
    <SupportPage />
  ) : initialPath === NOT_FOUND_PATH ? (
    <NotFoundPage />
  ) : (
    <App
      initialPath={initialPath}
      initialBitcoinCoreArticleSource={
        needsBitcoinCoreArticleSource(initialPath)
          ? bitcoinCoreArticleEnglishSource
          : ""
      }
      initialLongRoadArticleSource={
        needsLongRoadArticleSource(initialPath) ? longRoadArticleSource : ""
      }
      initialBip39ArticleSource={
        needsBip39ArticleSource(initialPath) ? bip39ArticleSource : ""
      }
    />
  )

  return renderToString(
    <StrictMode>
      <ThemeProvider>{page}</ThemeProvider>
    </StrictMode>
  )
}
