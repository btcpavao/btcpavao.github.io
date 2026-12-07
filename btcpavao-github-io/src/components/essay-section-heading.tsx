import { useEffect, useState } from "react"
import { Check, Link2 } from "lucide-react"

import { SectionIcon } from "@/components/section-icon"
import { formatArticleHtml } from "@/article-links"

export function EssaySectionHeading({
  id,
  text,
  html,
}: {
  id: string
  text?: string
  html?: string
}) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copySectionLink() {
    if (typeof window === "undefined" || !id) return
    const url = `${window.location.origin}${window.location.pathname}#${id}`
    window.history.replaceState(null, "", `#${id}`)
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <h2 id={id} className="essay-section-heading">
      <SectionIcon topic={id} className="essay-section-icon" />
      <span className="essay-section-heading__body">
        {html === undefined ? (
          <span>{text}</span>
        ) : (
          <span dangerouslySetInnerHTML={{ __html: formatArticleHtml(html) }} />
        )}
        {id ? (
          <button
            type="button"
            className="essay-heading-anchor"
            onClick={copySectionLink}
            aria-label="Copy link to this section"
            data-copied={copied ? "true" : "false"}
          >
            <span
              className="delight-icon-morph"
              data-state={copied ? "active" : "idle"}
              aria-hidden="true"
            >
              <Link2 className="delight-icon-morph__a size-3.5" />
              <Check className="delight-icon-morph__b size-3.5 text-primary" />
            </span>
            <span className="essay-heading-anchor__toast" aria-live="polite">
              {copied ? "Copied" : ""}
            </span>
          </button>
        ) : null}
      </span>
    </h2>
  )
}
