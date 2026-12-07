import { ReadingProgress } from "@/components/reading-progress"
import { EssaySectionHeading } from "@/components/essay-section-heading"
import { articleLinkProps, formatArticleHtml } from "@/article-links"
import { ArticleContents } from "@/components/article-contents"
import { ConsultingInvitation } from "@/components/consulting-invitation"
import { ZoomableImage } from "@/components/zoomable-image"
import { useEffect } from "react"
import { articles, findPublishedArticle } from "./published-articles/data"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ValueForValueCard } from "@/components/value-for-value"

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
      "Walk through your backup artifacts, passphrase separation, and restore process with Pavao before trusting real funds to it.",
  },
  "en-core-economic-security": {
    heading: "Run the node that enforces your rules.",
    copy: "Full validation isn't abstract philosophy—start with a verified Bitcoin Core setup and see how independent verification and self-custody fit together.",
    primaryLabel: "Open the self-custody curriculum →",
    primaryHref: "/bitcoin-core/self-custody/",
    secondaryLabel: "Browse verified Vault and Node images →",
    secondaryHref: "/bitcoin-core/debian-images/",
    consultingQuestion: "Does your setup actually verify what you hold?",
    consultingDetail:
      "Discuss moving your personal or company treasury off third-party servers and onto your own Bitcoin Core node.",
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
      "Review your current devices, backups, and operational habits to simplify away single points of failure.",
  },
  "en-core-single-sig-multisig": {
    heading: "Map authorization to real-world rules.",
    copy: "See how the curriculum builds clean single-signer recovery first—and when moving to a threshold policy or Vault + Node coordination actually earns its complexity.",
    primaryLabel: "Open the self-custody curriculum →",
    primaryHref: "/bitcoin-core/self-custody/",
    secondaryLabel: "Follow the Vault and Node walkthrough →",
    secondaryHref:
      "/bitcoin-core/self-custody/?setup=vault-node#lesson/prepare-offline-signer",
    consultingQuestion: "Do you need multisig—or clearer recovery?",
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
            <ArticleContents headings={article.headings} />
            <div data-reading-content className="published-article-body essay-prose">
              {article.blocks.map((block, index) => {
                const key = `${block.type}-${index}`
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
                if (block.type === "heading")
                  return (
                    <EssaySectionHeading
                      key={key}
                      id={block.id ?? ""}
                      html={block.html ?? ""}
                    />
                  )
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
            <aside className="article-next-step">
              <h2>{cta.heading}</h2>
              <p>{cta.copy}</p>
              <a {...articleLinkProps(cta.primaryHref)}>
                {cta.primaryLabel}
              </a>
              <a {...articleLinkProps(cta.secondaryHref)}>
                {cta.secondaryLabel}
              </a>
            </aside>
            <ConsultingInvitation
              className="mt-14"
              question={cta.consultingQuestion}
              detail={cta.consultingDetail}
            />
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
    </div>
  )
}

export function PublishedArticleRoute({ path }: { path: string }) {
  const article = findPublishedArticle(path)
  return article ? <PublishedArticlePage article={article} /> : null
}
