import { ArrowUp } from "lucide-react"
import { ReadingProgress } from "@/components/reading-progress"
import { EssaySectionHeading } from "@/components/essay-section-heading"
import { articleLinkProps, formatArticleHtml } from "@/article-links"
import { ArticleContents } from "@/components/article-contents"
import { ContextualNextSteps } from "@/components/contextual-next-steps"
import { CustodyFragilityCheck } from "@/components/custody-fragility-check"
import { EssayKeyTakeaways, EssayVisualBreak } from "@/essay-enhancements"
import { ZoomableImage } from "@/components/zoomable-image"
import { Fragment, useEffect, useState } from "react"
import { articles, findPublishedArticle } from "./published-articles/data"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import {
  ValueForValueCard,
  ValueForValueInlineNote,
  ValueForValueReaderBar,
} from "@/components/value-for-value"

type ContextualCta = {
  heading: string
  copy: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
  consultingQuestion: string
  consultingDetail: string
}

const defaultContextualCta: ContextualCta = {
  heading: "Put this reasoning into practice.",
  copy: "Walk through the self-custody curriculum using disposable wallets and test coins first. Master recovery on one machine before moving signing offline.",
  primaryLabel: "Open the self-custody curriculum →",
  primaryHref: "/bitcoin-core/self-custody/",
  secondaryLabel: "Download Vault and Node Debian images →",
  secondaryHref: "/bitcoin-core/debian-images/",
  consultingQuestion: "What would a simpler custody setup look like for you?",
  consultingDetail:
    "Bring your threat model, current wallet workflow, or recovery question. We can stress-test what actually protects your Bitcoin—and what just adds fragility.",
}

const contextualCtas: Record<string, ContextualCta> = {
  "en-core-hardware-wallets-backups": {
    heading: "Ready to leave seed-phrase anxiety behind?",
    copy: "Follow the migration lesson to move off a hardware-wallet BIP39 seed safely by sending on-chain, or inspect how encrypted Bitcoin Core wallet backups work in practice.",
    primaryLabel: "Read the migration lesson →",
    primaryHref:
      "/bitcoin-core/self-custody/#lesson/migrate-by-sending-not-importing-bip39",
    secondaryLabel: "See the step-by-step backup & restore guide →",
    secondaryHref: "/bitcoin-core/wallet-setup-backup-recovery/",
    consultingQuestion: "Would your backup actually restore under stress?",
    consultingDetail:
      "Walk through your backup files, passphrase separation, and restore process with me before trusting real funds to it.",
  },
  "en-core-economic-security": {
    heading: "Run the node that enforces your rules.",
    copy: "Full validation is not abstract philosophy. Start with a verified Bitcoin Core setup and see how independent verification and self-custody fit together.",
    primaryLabel: "Open the self-custody curriculum →",
    primaryHref: "/bitcoin-core/self-custody/",
    secondaryLabel: "Browse verified Vault and Node images →",
    secondaryHref: "/bitcoin-core/debian-images/",
    consultingQuestion: "Does your setup actually verify what you hold?",
    consultingDetail:
      "Talk through moving your personal or company treasury off third-party servers and onto your own Bitcoin Core node.",
  },
  "en-core-self-custody-got-weird": {
    heading: "Strip self-custody back to essentials.",
    copy: "Skip boutique signing gadgets and test a clean 15-minute Bitcoin Core workflow using disposable coins and standard computers.",
    primaryLabel: "Try the 15-min Core practice →",
    primaryHref: "/bitcoin-core/start-here/",
    secondaryLabel: "Start the full curriculum →",
    secondaryHref: "/bitcoin-core/self-custody/",
    consultingQuestion: "Has your custody setup grown more fragile than the threat?",
    consultingDetail:
      "Review your current devices, backups, and operational habits together so we can simplify away single points of failure.",
  },
  "en-core-single-sig-multisig": {
    heading: "Map authorization to real-world rules.",
    copy: "See how the curriculum builds clean single-signer recovery first, and when moving to a threshold policy or Vault + Node coordination actually earns its complexity.",
    primaryLabel: "Open the self-custody curriculum →",
    primaryHref: "/bitcoin-core/self-custody/",
    secondaryLabel: "Follow the Vault and Node walkthrough →",
    secondaryHref:
      "/bitcoin-core/self-custody/?setup=vault-node#lesson/prepare-offline-signer",
    consultingQuestion: "Do you need multisig, or clearer recovery?",
    consultingDetail:
      "Bring your family, partner, or treasury governance requirements so we can match the signing structure to the actual risk.",
  },
  "en-core-hardware-wallet-detour": {
    heading: "Test plain Bitcoin Core instead.",
    copy: "Before buying another dedicated signing device, spend 15 minutes running Bitcoin Core directly on ordinary hardware and judge the difference yourself.",
    primaryLabel: "Run the 15-min Core practice →",
    primaryHref: "/bitcoin-core/start-here/",
    secondaryLabel: "Inspect the Debian Vault & Node images →",
    secondaryHref: "/bitcoin-core/debian-images/",
    consultingQuestion: "Want out of proprietary hardware-wallet lock-in?",
    consultingDetail:
      "Plan a clean transition from a legacy hardware-wallet setup to verified Bitcoin Core without rushing or risking your UTXOs.",
  },
  "en-core-self-custody-harder": {
    heading: "Build a process someone else can follow.",
    copy: "Self-custody fails when it becomes fragile trivia. Work through the curriculum's recovery drills and plain-English backups so your family isn't left guessing.",
    primaryLabel: "Open the self-custody curriculum →",
    primaryHref: "/bitcoin-core/self-custody/",
    secondaryLabel: "Practice backup & recovery step by step →",
    secondaryHref: "/bitcoin-core/wallet-setup-backup-recovery/",
    consultingQuestion: "Could your family recover your Bitcoin without you?",
    consultingDetail:
      "Bring your inheritance assumptions, passphrase strategy, and documentation gaps for a focused, practical review.",
  },
}

export function PublishedArticlePage({
  article,
}: {
  article: (typeof articles)[number]
}) {
  useEffect(() => {
    document.documentElement.lang = "en"
    document.title = `${article.title} | BTC Pavao`
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", article.description)
  }, [article])

  const cta = contextualCtas[article.id] ?? defaultContextualCta

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <ReadingProgress />
      <main id="main-content" className="published-article-page">
        <article>
          <header className="published-article-header">
            <a
              className="published-article-back"
              href="/bitcoin-core/#essays"
            >
              ← Bitcoin Core essays
            </a>
            <p className="published-article-meta">
              Bitcoin Core ·{" "}
              <time dateTime={article.date}>
                {new Date(`${article.date}T12:00:00Z`).toLocaleDateString(
                  "en-US",
                  {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                    timeZone: "UTC",
                  }
                )}
              </time>{" "}
              · {article.readingMinutes} min read
            </p>
            <h1>{article.title}</h1>
            {!article.hideDescription && (
              <p className="published-article-description">
                {article.description}
              </p>
            )}
            <p className="published-article-source">
              By btcpavao ·{" "}
              <a
                {...articleLinkProps(article.sourceUrl)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Originally published on X ↗
              </a>
            </p>
            <ZoomableImage
              className="published-article-cover"
              src={article.hero.src}
              srcSet={article.hero.smallSrc !== article.hero.src ? `${article.hero.smallSrc} ${article.hero.smallWidth}w, ${article.hero.src} ${article.hero.width}w` : undefined}
              sizes="(max-width: 1200px) calc(100vw - 32px), 1120px"
              alt={article.hero.alt}
              width={article.hero.width}
              height={article.hero.height}
              fetchPriority="high"
            />
          </header>
          <div className="published-article-reading">
            {(() => {
              const hasDeckHeading =
                article.id === "en-core-hardware-wallet-detour" ||
                article.id === "en-core-self-custody-harder"
              const headingsForToc = hasDeckHeading
                ? article.headings.slice(1)
                : article.headings
              const midpointTarget = Math.floor(article.blocks.length * 0.48)
              const midpointHeadingIndex = article.blocks.findIndex(
                (block, idx) =>
                  block.type === "heading" &&
                  idx >= midpointTarget &&
                  !(hasDeckHeading && idx === 0)
              )
              const fallbackMidpointIndex =
                midpointHeadingIndex !== -1
                  ? midpointHeadingIndex
                  : article.blocks.findIndex(
                      (block, idx) =>
                        block.type === "heading" && !(hasDeckHeading && idx === 0)
                    )

              return (
                <>
                  <ArticleContents headings={headingsForToc} />
                  <EssayKeyTakeaways essayId={article.id} className="mb-10" />
                  <div data-reading-content className="published-article-body essay-prose">
                    {article.blocks.map((block, index) => {
                      const key = `${block.type}-${index}`
                      if (
                        article.id === "en-core-self-custody-got-weird" &&
                        index === 0 &&
                        block.type === "paragraph"
                      ) {
                        return null
                      }
                      if (
                        article.id === "en-core-self-custody-harder" &&
                        index === 1 &&
                        block.type === "divider"
                      ) {
                        return null
                      }
                      if (hasDeckHeading && index === 0 && block.type === "heading") {
                        return (
                          <p
                            key={key}
                            id={block.id ?? ""}
                            className="essay-lead-deck"
                            dangerouslySetInnerHTML={{
                              __html: formatArticleHtml(block.html ?? ""),
                            }}
                          />
                        )
                      }
                      if (block.type === "table")
                  return (
                    <div
                      key={key}
                      className="published-article-table"
                      dangerouslySetInnerHTML={{ __html: block.html ?? "" }}
                    />
                  )
                if (block.type === "image")
                  return (
                    <figure key={key}>
                      <ZoomableImage
                        src={block.src}
                        srcSet={block.smallSrc !== block.src ? `${block.smallSrc} ${block.smallWidth}w, ${block.src} ${block.width}w` : undefined}
                        sizes="(max-width: 840px) calc(100vw - 32px), 800px"
                        alt={block.alt}
                        width={block.width}
                        height={block.height}
                        loading="lazy"
                        decoding="async"
                      />
                      {block.caption && (
                        <figcaption>{block.caption}</figcaption>
                      )}
                    </figure>
                  )
                if (block.type === "heading") {
                  let previousHeadingId = ""
                  for (let i = index - 1; i >= 0; i--) {
                    const prev = article.blocks[i]
                    if (prev?.type === "heading" && !(hasDeckHeading && i === 0)) {
                      previousHeadingId = prev.id ?? ""
                      break
                    }
                  }
                  const showMidpointNote = index === fallbackMidpointIndex
                  return (
                    <Fragment key={key}>
                      {previousHeadingId ? (
                        <EssayVisualBreak
                          essayId={article.id}
                          afterHeadingId={previousHeadingId}
                        />
                      ) : null}
                      {showMidpointNote ? <ValueForValueInlineNote /> : null}
                      <EssaySectionHeading
                        id={block.id ?? ""}
                        html={block.html ?? ""}
                      />
                    </Fragment>
                  )
                }
                if (block.type === "divider") return <hr key={key} />
                if (block.type === "quote")
                  return (
                    <blockquote
                      key={key}
                      dangerouslySetInnerHTML={{
                        __html: formatArticleHtml(block.html ?? ""),
                      }}
                    />
                  )
                if (block.type === "list-item") {
                  if (article.blocks[index - 1]?.type === "list-item")
                    return null
                  const items = []
                  for (
                    let i = index;
                    article.blocks[i]?.type === "list-item";
                    i++
                  )
                    items.push(article.blocks[i])
                  return (
                    <ul className="essay-list" key={key}>
                      {items.map((item, i) => (
                        <li
                          key={i}
                          dangerouslySetInnerHTML={{
                            __html: formatArticleHtml(item.html ?? ""),
                          }}
                        />
                      ))}
                    </ul>
                  )
                }
                return (
                  <p
                    key={key}
                    dangerouslySetInnerHTML={{
                      __html: formatArticleHtml(block.html ?? ""),
                    }}
                  />
                )
              })}
            </div>
                </>
              )
            })()}
            <ContextualNextSteps
              variant="custody-and-vault"
              className="mt-14"
              selfGuidedHeading={cta.heading}
              selfGuidedCopy={cta.copy}
              selfGuidedPrimary={{
                label: cta.primaryLabel,
                href: cta.primaryHref,
              }}
              selfGuidedSecondary={{
                label: cta.secondaryLabel,
                href: cta.secondaryHref,
              }}
              guidedEyebrow="Work With Me · Settled in BTC"
              guidedHeading={cta.consultingQuestion}
              guidedCopy={cta.consultingDetail}
              guidedPrimary={{
                label:
                  article.id === "en-core-self-custody-got-weird" ||
                  article.id === "en-core-single-sig-multisig"
                    ? "Book a 75-min custody diagnostic"
                    : "Private 1-on-1 Vault & Heir Implementation",
                href:
                  article.id === "en-core-self-custody-got-weird" ||
                  article.id === "en-core-single-sig-multisig"
                    ? "/work-with-me/#diagnostic"
                    : "/work-with-me/#private-vault",
              }}
              guidedSecondary={{
                label:
                  article.id === "en-core-self-custody-got-weird" ||
                  article.id === "en-core-single-sig-multisig"
                    ? "Private 1-on-1 Vault & Heir Implementation →"
                    : article.id === "en-core-hardware-wallets-backups" ||
                        article.id === "en-core-self-custody-harder"
                      ? "Book a 75-min custody diagnostic →"
                      : "Join the 12-seat Live Cohort Waitlist →",
                href:
                  article.id === "en-core-self-custody-got-weird" ||
                  article.id === "en-core-single-sig-multisig"
                    ? "/work-with-me/#private-vault"
                    : article.id === "en-core-hardware-wallets-backups" ||
                        article.id === "en-core-self-custody-harder"
                      ? "/work-with-me/#diagnostic"
                      : "/work-with-me/#cohort",
              }}
            />
            <CustodyFragilityCheck className="mt-14" />
            <ValueForValueCard className="mt-14" />
            <nav
              className="published-related"
              aria-label="More Bitcoin Core essays"
            >
              <h2>Keep reading</h2>
              {articles
                .filter((other) => other.id !== article.id)
                .slice(0, 3)
                .map((other) => (
                  <a key={other.id} {...articleLinkProps(other.path)}>
                    {other.title}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              <a href="/bitcoin-core/#essays">
                All Bitcoin Core essays<span aria-hidden="true">→</span>
              </a>
            </nav>
          </div>
        </article>
      </main>
      <SiteFooter />
      <ValueForValueReaderBar />
      <PublishedArticleBackToTop />
    </div>
  )
}

function PublishedArticleBackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const sync = () => setVisible(window.scrollY > 640)
    sync()
    window.addEventListener("scroll", sync, { passive: true })
    return () => window.removeEventListener("scroll", sync)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed right-4 bottom-4 z-40 inline-flex size-11 items-center justify-center rounded-full border border-border/80 bg-background/92 text-foreground shadow-[0_14px_32px_rgba(33,26,20,0.14)] backdrop-blur-md transition-[transform,background-color] duration-200 hover:bg-card active:scale-[0.96] sm:right-6 sm:bottom-6 dark:bg-card/90"
    >
      <ArrowUp className="size-4" aria-hidden="true" />
    </button>
  )
}

export function PublishedArticleRoute({ path }: { path: string }) {
  const article = findPublishedArticle(path)
  return article ? <PublishedArticlePage article={article} /> : null
}
