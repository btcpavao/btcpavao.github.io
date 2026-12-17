import { mkdir, readFile, writeFile } from "node:fs/promises"

import {
  SITE_URL,
  contentRegistry,
  getPublishedContent,
} from "../content/content-registry.mjs"
import { renderPage } from "../dist-ssr/entry-server.js"

const distIndexUrl = new URL("../dist/index.html", import.meta.url)
const socialCards = JSON.parse(
  await readFile(
    new URL("../.cache/social-card-manifest.json", import.meta.url),
    "utf8"
  )
).urls

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}

function escapeXml(value = "") {
  return escapeHtml(value).replaceAll("'", "&apos;")
}

function absolute(path) {
  return new URL(path, `${SITE_URL}/`).href
}

function replaceMeta(html, selector, replacement) {
  if (selector.test(html)) {
    return html.replace(selector, replacement)
  }

  return html.replace("</head>", `  ${replacement}\n  </head>`)
}

function cardFor(entry) {
  return socialCards[entry.socialCardKey] ?? socialCards.default
}

function alternatesFor(entry) {
  const alternates = [{ locale: entry.locale, path: entry.path }]
  if (entry.translationPath) {
    const translation = contentRegistry.find(
      (candidate) => candidate.path === entry.translationPath
    )
    if (translation) {
      alternates.push({ locale: translation.locale, path: translation.path })
    }
  }
  return alternates
}

function headExtras(entry) {
  const alternates = alternatesFor(entry)
  const alternateTags = alternates
    .map(
      ({ locale, path }) =>
        `<link rel="alternate" hreflang="${locale}" href="${absolute(path)}" />`
    )
    .join("\n    ")
  const xDefault =
    alternates.find(({ locale }) => locale === "en")?.path ?? entry.path
  const robots = entry.indexable
    ? "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"
    : "noindex,nofollow"
  const dates = entry.publishedAt
    ? `\n    <meta property="article:published_time" content="${entry.publishedAt}" />${
        entry.updatedAt
          ? `\n    <meta property="article:modified_time" content="${entry.updatedAt}" />`
          : ""
      }`
    : ""
  const articleSection =
    entry.contentType === "article"
      ? `\n    <meta property="article:section" content="${
          entry.section.startsWith("core") ? "Bitcoin Core" : "Writing"
        }" />`
      : ""

  const structuredData =
    entry.path === "/work-with-me/"
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": `${SITE_URL}/#person`,
              name: "BTC Pavao",
              alternateName: "btcpavao",
              image:
                "https://btcpavao.com/social-cards/btcpavao-home-share-v3.71f48f2146bd.jpg",
              jobTitle:
                "Bitcoin Standard Advisor & Sovereign Bitcoin Core Educator",
              url: `${SITE_URL}/`,
              sameAs: [
                "https://x.com/btcpavao",
                "https://github.com/btcpavao",
                "https://primal.net/btcpavao",
              ],
            },
            {
              "@type": "ProfessionalService",
              "@id": `${SITE_URL}/work-with-me/#service`,
              name: "BTC Pavao — Sovereign Bitcoin Core Self-Custody & Bitcoin Standard Advisory",
              url: absolute(entry.path),
              description: entry.description,
              provider: { "@id": `${SITE_URL}/#person` },
              areaServed: ["US", "CA", "GB", "EU", "AU", "Worldwide"],
              currenciesAccepted: "BTC",
              paymentAccepted: "Bitcoin (On-Chain & Lightning)",
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Sovereign Bitcoin Advisory & Implementation",
                itemListElement: [
                  {
                    "@type": "Offer",
                    name: "Private 1-on-1 Sovereign Vault, Node & Heir Recovery Implementation",
                    description:
                      "3-session guided deployment of two-machine Debian Vault + Node Bitcoin Core custody, AES-256 OpenPGP wallet backups (with optional second GPG layer) and KeePassXC-generated passphrases, clean-hardware disaster recovery drill, and Spouse/Heir Recovery Protocol.",
                  },
                  {
                    "@type": "Offer",
                    name: "1-on-1 Custody & Bitcoin Standard Diagnostic (75 Minutes)",
                    description:
                      "Independent custody audit, hardware-wallet exit strategy, UTXO privacy plan, or practical debt-free Bitcoin Standard roadmap delivered within 24 hours.",
                  },
                  {
                    "@type": "Offer",
                    name: "Live Cohort Bootcamp — Build & Verify Your Sovereign Core Vault",
                    description:
                      "Small-group 3–4 week live cohort strictly capped at 12 participants building and recovery-testing open-source Debian Vault & Node on generic hardware.",
                  },
                ],
              },
            },
            {
              "@type": "WebPage",
              headline: entry.title,
              description: entry.description,
              url: absolute(entry.path),
              inLanguage: "en-US",
              ...(entry.updatedAt ? { dateModified: entry.updatedAt } : {}),
              mainEntity: { "@id": `${SITE_URL}/work-with-me/#service` },
            },
          ],
        }
      : {
          "@context": "https://schema.org",
          "@type": entry.contentType === "article" ? "Article" : "WebPage",
          headline: entry.title,
          description: entry.description,
          url: absolute(entry.path),
          inLanguage: "en-US",
          ...(entry.publishedAt ? { datePublished: entry.publishedAt } : {}),
          ...(entry.updatedAt ? { dateModified: entry.updatedAt } : {}),
          author: {
            "@type": "Person",
            name: "BTC Pavao",
            image:
              "https://btcpavao.com/social-cards/btcpavao-home-share-v3.71f48f2146bd.jpg",
            jobTitle:
              "Bitcoin Standard Advisor & Sovereign Bitcoin Core Educator",
            url: `${SITE_URL}/`,
          },
        }

  return `
    <meta name="robots" content="${robots}" />
    ${alternateTags}
    <link rel="alternate" hreflang="x-default" href="${absolute(xDefault)}" />${dates}${articleSection}
    <script type="application/ld+json">${JSON.stringify(structuredData).replaceAll("<", "\\u003c")}</script>`
}

function renderRoot(html, path) {
  return html.replace(
    '<div id="root"></div>',
    `<div id="root">${renderPage(path)}</div>`
  )
}

function renderRoute(baseHtml, entry) {
  const image = cardFor(entry)
  const imageType = image.endsWith(".webp")
    ? "image/webp"
    : image.endsWith(".png")
      ? "image/png"
      : "image/jpeg"
  const type = entry.contentType === "article" ? "article" : "website"
  let html = renderRoot(baseHtml, entry.path)
  if (entry.path === "/") {
    html = html.replace("</head>", `<link
      rel="preload"
      as="image"
      href="/homepage-hero-v2.webp"
      type="image/webp"
      imagesrcset="/homepage-hero-v2-840.webp 840w, /homepage-hero-v2.webp 1774w"
      imagesizes="100vw"
      fetchpriority="high"
    />\n  </head>`)
  }

  html = html.replace(/<html lang="[^"]*">/, `<html lang="${entry.locale}">`)
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(entry.title)}</title>`)
  html = replaceMeta(html, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(entry.description)}" />`)
  html = replaceMeta(html, /<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${absolute(entry.path)}" />`)
  html = replaceMeta(html, /<meta\s+property="og:type"[^>]*>/, `<meta property="og:type" content="${type}" />`)
  html = replaceMeta(html, /<meta\s+property="og:title"[^>]*>/, `<meta property="og:title" content="${escapeHtml(entry.title)}" />`)
  html = replaceMeta(html, /<meta\s+property="og:description"[^>]*>/, `<meta property="og:description" content="${escapeHtml(entry.description)}" />`)
  html = replaceMeta(html, /<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${absolute(entry.path)}" />`)
  html = replaceMeta(
    html,
    /<meta\s+property="og:locale"[^>]*>/,
    '<meta property="og:locale" content="en_US" />'
  )
  html = html.replace(/\s*<meta\s+property="og:locale:alternate"[^>]*>/g, "")
  html = replaceMeta(html, /<meta\s+property="og:image"[^>]*>/, `<meta property="og:image" content="${image}" />`)
  html = replaceMeta(html, /<meta\s+property="og:image:type"[^>]*>/, `<meta property="og:image:type" content="${imageType}" />`)
  html = replaceMeta(html, /<meta\s+property="og:image:width"[^>]*>/, `<meta property="og:image:width" content="${entry.imageWidth}" />`)
  html = replaceMeta(html, /<meta\s+property="og:image:height"[^>]*>/, `<meta property="og:image:height" content="${entry.imageHeight}" />`)
  html = replaceMeta(html, /<meta\s+property="og:image:alt"[^>]*>/, `<meta property="og:image:alt" content="${escapeHtml(entry.imageAlt)}" />`)
  html = replaceMeta(html, /<meta\s+name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${escapeHtml(entry.title)}" />`)
  html = replaceMeta(html, /<meta\s+name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${escapeHtml(entry.description)}" />`)
  html = replaceMeta(html, /<meta\s+name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${image}" />`)
  html = replaceMeta(html, /<meta\s+name="twitter:image:alt"[^>]*>/, `<meta name="twitter:image:alt" content="${escapeHtml(entry.imageAlt)}" />`)
  html = html.replace(/\s*<meta\s+name="robots"[^>]*>/g, "")
  html = html.replace(/\s*<link\s+rel="alternate"\s+hreflang[^>]*>/g, "")
  return html.replace("</head>", `${headExtras(entry)}\n  </head>`)
}

function sitemapXml(entries) {
  const urls = entries.filter((entry) => entry.indexable).map((entry) => {
    const alternates = alternatesFor(entry).map(({ locale, path }) => `<xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(absolute(path))}" />`).join("")
    const xDefault = alternatesFor(entry).find(({ locale }) => locale === "en")?.path ?? entry.path
    const image = entry.heroImage ? `<image:image><image:loc>${escapeXml(absolute(entry.heroImage))}</image:loc><image:caption>${escapeXml(entry.imageAlt)}</image:caption></image:image>` : ""
    return `<url><loc>${escapeXml(absolute(entry.path))}</loc>${entry.updatedAt ? `<lastmod>${entry.updatedAt}</lastmod>` : ""}${alternates}<xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(absolute(xDefault))}" />${image}</url>`
  }).join("")
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls}</urlset>\n`
}

function rssXml(entries) {
  const items = entries.filter((entry) => entry.rss && entry.indexable).sort((a, b) => String(b.updatedAt ?? b.publishedAt ?? "").localeCompare(String(a.updatedAt ?? a.publishedAt ?? ""))).map((entry) => `<item><title>${escapeXml(entry.title.replace(/\s+\|\s+BTC Pavao$/, ""))}</title><link>${escapeXml(absolute(entry.path))}</link><guid isPermaLink="true">${escapeXml(absolute(entry.path))}</guid><description>${escapeXml(entry.description)}</description>${entry.publishedAt ? `<pubDate>${new Date(`${entry.publishedAt}T12:00:00Z`).toUTCString()}</pubDate>` : ""}</item>`).join("")
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>BTC Pavao — Bitcoin Core Self-Custody &amp; Bitcoin Standard Advisory</title><link>${SITE_URL}/</link><description>Own Bitcoin without turning your life into a hardware project. First-principles Bitcoin Core self-custody education and practical Bitcoin Standard advisory.</description><language>en</language>${items}</channel></rss>\n`
}

const baseHtml = await readFile(distIndexUrl, "utf8")
const home = contentRegistry.find((entry) => entry.path === "/")
if (!home) throw new Error("The content registry is missing the homepage.")
await writeFile(distIndexUrl, renderRoute(baseHtml, home))

for (const entry of getPublishedContent().filter(({ path }) => path !== "/")) {
  const directoryUrl = new URL(`../dist${entry.path}`, import.meta.url)
  await mkdir(directoryUrl, { recursive: true })
  await writeFile(new URL("index.html", directoryUrl), renderRoute(baseHtml, entry))
}

// Keep bookmarks usable on static hosts as well as behind the HTTP redirects.
for (const entry of getPublishedContent().filter(({ locale }) => locale === "en")) {
  const directory = new URL(`../dist/en${entry.path}`, import.meta.url)
  const destination = absolute(entry.path)
  await mkdir(directory, { recursive: true })
  await writeFile(new URL("index.html", directory), `<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="canonical" href="${escapeHtml(destination)}"><title>Page moved | BTC Pavao</title><script>location.replace(${JSON.stringify(entry.path)} + location.search + location.hash)</script><noscript><meta http-equiv="refresh" content="0;url=${escapeHtml(destination)}"></noscript></head><body><a href="${escapeHtml(destination)}">Continue to the page</a></body></html>`)
}

const legacyStaticRedirects = [
  {
    dir: "../dist/about",
    flat: "../dist/about.html",
    target: "/work-with-me/#about",
    basePath: "/work-with-me/",
    defaultHash: "#about",
    label: "About Pavao — Work With Me",
  },
  {
    dir: "../dist/contact",
    flat: "../dist/contact.html",
    target: "/work-with-me/",
    basePath: "/work-with-me/",
    defaultHash: "",
    label: "Work With Me — Contact & Advisory",
  },
  {
    dir: "../dist/core",
    flat: "../dist/core.html",
    target: "/bitcoin-core/",
    basePath: "/bitcoin-core/",
    defaultHash: "",
    label: "Bitcoin Core Self-Custody Hub",
  },
  {
    dir: "../dist/server",
    flat: "../dist/server.html",
    target: "/bitcoin-core/debian-images/",
    basePath: "/bitcoin-core/debian-images/",
    defaultHash: "",
    label: "Bitcoin Core Vault & Node Debian Images",
  },
]

for (const item of legacyStaticRedirects) {
  const canonicalUrl = absolute(item.target)
  const hashExpr = item.defaultHash
    ? `(location.hash || ${JSON.stringify(item.defaultHash)})`
    : "location.hash"
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${escapeHtml(canonicalUrl)}"><meta http-equiv="refresh" content="0; url=${escapeHtml(item.target)}"><title>${escapeHtml(item.label)} | BTC Pavao</title><script>location.replace(${JSON.stringify(item.basePath)} + location.search + ${hashExpr})</script></head><body><p>Redirecting to <a href="${escapeHtml(item.target)}">${escapeHtml(item.label)}</a>.</p></body></html>`
  const dirUrl = new URL(`${item.dir}/`, import.meta.url)
  await mkdir(dirUrl, { recursive: true })
  await writeFile(new URL("index.html", dirUrl), html)
  await writeFile(new URL(item.flat, import.meta.url), html)
}

function croatianBridgeHtml({ canonicalHref, title, intro }) {
  return `<!doctype html>
<html lang="hr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex,follow" />
  <link rel="canonical" href="${escapeHtml(canonicalHref)}" />
  <title>${escapeHtml(title)}</title>
  <style>
    :root { color-scheme: light dark; --bg: #fbf9f2; --fg: #2b241d; --muted: #5b5248; --card: #fffdf8; --border: #e5dfd3; --cta: #a85100; --cta-hover: #934900; }
    @media (prefers-color-scheme: dark) {
      :root { --bg: #1e1915; --fg: #f3efe6; --muted: #b8b0a4; --card: #28221d; --border: rgba(255,255,255,0.12); }
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: var(--bg); color: var(--fg); line-height: 1.65; }
    main { max-width: 44rem; margin: 4rem auto; padding: 0 1.25rem; }
    article { background: var(--card); border: 1px solid var(--border); border-radius: 24px; padding: 2rem; }
    .eyebrow { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--cta); margin: 0 0 0.75rem; }
    h1 { font-size: clamp(1.65rem, 3vw, 2.25rem); line-height: 1.12; letter-spacing: -0.03em; margin: 0 0 1rem; }
    p { color: var(--muted); margin: 0 0 1.25rem; }
    .cta { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0.7rem 1.4rem; border-radius: 999px; background: var(--cta); color: #ffffff; text-decoration: none; font-weight: 600; }
    .cta:hover { background: var(--cta-hover); }
    ul { margin: 1.5rem 0 0; padding: 1.25rem 0 0 1.25rem; border-top: 1px solid var(--border); color: var(--muted); }
    li { margin-bottom: 0.5rem; }
    li a { color: var(--fg); font-weight: 600; }
  </style>
</head>
<body>
  <main>
    <article>
      <p class="eyebrow">Hrvatski vodiči i savjetovanje</p>
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(intro)}</p>
      <p><a class="cta" href="https://bitcoin-savjetovanje.com/razgovor/">Zakaži 1-na-1 razgovor (bitcoin-savjetovanje.com) →</a></p>
      <ul>
        <li><a href="https://bitcoin-savjetovanje.com/">bitcoin-savjetovanje.com</a> — Hrvatsko Bitcoin savjetovanje, vodiči i analiza dugoročnog trenda</li>
        <li><a href="/bitcoin-core/">btcpavao.com/bitcoin-core/</a> — Engleski tehnički portal (Bitcoin Core i Debian Vault/Node)</li>
        <li><a href="/bitcoin-core/self-custody/">btcpavao.com/bitcoin-core/self-custody/</a> — Besplatni interaktivni tečaj samostalnog skrbništva</li>
        <li><a href="/bitcoin-core/debian-images/">btcpavao.com/bitcoin-core/debian-images/</a> — Provjerljive Debian Vault i Node ISO slike</li>
      </ul>
    </article>
  </main>
</body>
</html>`
}

const croatianBridges = [
  {
    dir: "../dist/hr/",
    canonicalHref: "https://bitcoin-savjetovanje.com/",
    title: "Hrvatski sadržaj i savjetovanje sada žive na bitcoin-savjetovanje.com",
    intro:
      "Stranica btcpavao.com danas je isključivo na engleskom jeziku za otvoreni Bitcoin Core tečaj, priručnik i reproducibilne Debian Vault i Node sustave. Svi hrvatski vodiči, Bitcoin standard edukacija i privatno 1-na-1 savjetovanje nalaze se na bitcoin-savjetovanje.com.",
  },
  {
    dir: "../dist/hr/bitcoin-core/",
    canonicalHref: "https://bitcoin-savjetovanje.com/razgovor/",
    title: "Bitcoin Core vodiči na hrvatskom i 1-na-1 savjetovanje",
    intro:
      "Hrvatski Bitcoin Core tekstovi i 1-na-1 savjetovanje za samostalno skrbništvo preseljeni su na bitcoin-savjetovanje.com, dok su cjeloviti otvoreni tečaj od 18 cjelina i reproducibilne Debian Vault & Node slike trajno dostupni besplatno na engleskom jeziku ovdje na btcpavao.com.",
  },
]

for (const bridge of croatianBridges) {
  const dirUrl = new URL(bridge.dir, import.meta.url)
  await mkdir(dirUrl, { recursive: true })
  await writeFile(new URL("index.html", dirUrl), croatianBridgeHtml(bridge))
}

const notFound = contentRegistry.find((entry) => entry.id === "not-found")
if (!notFound) throw new Error("The content registry is missing the 404 page.")
await writeFile(new URL("../dist/404.html", import.meta.url), renderRoute(baseHtml, notFound))
const generatedSitemap = sitemapXml(getPublishedContent())
const generatedFeed = rssXml(getPublishedContent())
await writeFile(new URL("../dist/sitemap.xml", import.meta.url), generatedSitemap)
await writeFile(new URL("../dist/feed.xml", import.meta.url), generatedFeed)
await writeFile(new URL("../public/sitemap.xml", import.meta.url), generatedSitemap)
await writeFile(new URL("../public/feed.xml", import.meta.url), generatedFeed)

console.log(`Prerendered ${getPublishedContent().length} public routes, 404.html, sitemap.xml and feed.xml.`)
