import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, CalendarDays, Check, Copy, X, Zap } from "lucide-react"
import { BOOKING_URL } from "@/site-config"

export const OPENNODE_CHECKOUT_URL =
  "https://checkout.opennode.com/p/5d3032e8-dc66-4e0f-9fbe-e523ea62dc05"

type ValueForValueProps = {
  language?: "en"
  className?: string
}

const labels = {
  eyebrow: "Value for value",
  title: "Did this save you time or headaches?",
  description:
    "Every essay, course lesson, and Debian image here is free and open — no paywalls, no sponsors, no affiliate links. If this work helped you simplify or recover a Bitcoin setup, you can support it with whatever amount feels fair.",
  principle: "No fixed price. No paywall. No obligation.",
  action: "Support this work with sats",
  visualAlt:
    "An open book encircled by small brass markers on a sunlit Mediterranean stone table, symbolizing open knowledge and voluntary exchange.",
} as const

export function ValueForValueCard({
  className = "",
}: ValueForValueProps) {
  return (
    <section
      data-v4v-card="true"
      className={`value-for-value-card ${className}`.trim()}
    >
      <picture className="value-for-value-card__visual">
        <source
          srcSet="/value-for-value-visual-840.webp 840w, /value-for-value-visual.webp 1536w"
          sizes="(max-width: 767px) calc(100vw - 2rem), 40vw"
          type="image/webp"
        />
        <img
          src="/value-for-value-visual.webp"
          alt={labels.visualAlt}
          width="1536"
          height="1024"
          loading="lazy"
          decoding="async"
        />
      </picture>
      <div className="value-for-value-card__content">
        <p className="value-for-value-card__eyebrow">{labels.eyebrow}</p>
        <h2>{labels.title}</h2>
        <p className="value-for-value-card__description">
          {labels.description}
        </p>
        <p className="value-for-value-card__principle">{labels.principle}</p>
        <a
          href={OPENNODE_CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="value-for-value-card__button"
        >
          <Zap aria-hidden="true" />
          {labels.action}
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export function ValueForValueInlineNote({
  className = "",
}: {
  className?: string
}) {
  return (
    <aside
      className={`v4v-inline-note ${className}`.trim()}
      aria-label="Open support note"
    >
      <div className="v4v-inline-note__copy">
        <span className="v4v-inline-note__eyebrow">
          Open &middot; Zero sponsors
        </span>
        <p>
          If this essay is saving you time or future headaches, you can support
          it anytime with whatever feels fair.
        </p>
      </div>
      <a
        href={OPENNODE_CHECKOUT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="v4v-inline-note__cta"
      >
        <Zap className="size-4 shrink-0" aria-hidden="true" />
        <span>Return value</span>
        <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
      </a>
    </aside>
  )
}

export function ValueForValueReaderBar() {
  const [visible, setVisible] = useState(false)
  const [percent, setPercent] = useState(0)
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [cardVisible, setCardVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateScroll = () => {
      const target = document.querySelector("[data-reading-content]")
      if (!target) return
      const rect = target.getBoundingClientRect()
      const total = Math.max(1, target.scrollHeight - window.innerHeight * 0.5)
      const scrolled = Math.max(0, window.innerHeight * 0.45 - rect.top)
      const ratio = Math.min(1, Math.max(0, scrolled / total))
      setPercent(Math.round(ratio * 100))
      setVisible(ratio >= 0.12 && window.scrollY > 420)
    }

    updateScroll()
    window.addEventListener("scroll", updateScroll, { passive: true })
    window.addEventListener("resize", updateScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", updateScroll)
      window.removeEventListener("resize", updateScroll)
    }
  }, [])

  useEffect(() => {
    const card = document.querySelector('[data-v4v-card="true"]')
    if (!card || typeof IntersectionObserver === "undefined") return
    const observer = new IntersectionObserver(
      (entries) => {
        setCardVisible(Boolean(entries[0]?.isIntersecting))
      },
      { threshold: 0.15 }
    )
    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("pointerdown", onPointerDown)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("pointerdown", onPointerDown)
    }
  }, [open])

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  const showPill = visible && !cardVisible
  const litCount = Math.max(1, Math.min(12, Math.round((percent / 100) * 12)))
  const ringCircumference = 56.55

  async function copyEssayLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      ref={containerRef}
      className={`v4v-reader-bar ${showPill || open ? "v4v-reader-bar--visible" : ""}`.trim()}
      aria-hidden={!showPill && !open}
    >
      {open && (
        <div
          className="v4v-popover"
          role="dialog"
          aria-label="Value for Value support options"
        >
          <div className="v4v-popover__head">
            <span className="v4v-popover__eyebrow">Value for value</span>
            <button
              type="button"
              className="v4v-popover__close"
              aria-label="Close support menu"
              onClick={() => setOpen(false)}
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
          <div className="v4v-medallions" aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <span
                key={index}
                className={`v4v-medallion ${
                  index < litCount ? "v4v-medallion--lit" : ""
                } ${index === litCount - 1 ? "v4v-medallion--current" : ""}`.trim()}
              />
            ))}
          </div>
          <p className="v4v-popover__title">Enjoying this essay?</p>
          <p className="v4v-popover__copy">
            Zero paywalls, sponsors, or hardware affiliates. Support open work in
            seconds:
          </p>
          <div className="v4v-popover__actions">
            <a
              href={OPENNODE_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="v4v-popover__primary"
            >
              <Zap className="size-4 shrink-0" aria-hidden="true" />
              <span>Send sats via OpenNode</span>
              <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={copyEssayLink}
              className="v4v-popover__secondary"
            >
              <span
                className="delight-icon-morph"
                data-state={copied ? "active" : "idle"}
                aria-hidden="true"
              >
                <Copy className="delight-icon-morph__a size-4" />
                <Check className="delight-icon-morph__b size-4 text-primary" />
              </span>
              <span>{copied ? "Link copied" : "Share essay link"}</span>
            </button>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="v4v-popover__secondary"
            >
              <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
              <span>Book a free 15-min call</span>
              <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
          <a href="/support/" className="v4v-popover__footer">
            How Value for Value works &rarr;
          </a>
        </div>
      )}
      <button
        type="button"
        className="v4v-reader-pill"
        data-complete={percent >= 90 ? "true" : "false"}
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Value for Value support (${percent}% read)`}
        tabIndex={showPill || open ? 0 : -1}
      >
        <svg className="v4v-ring" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="v4v-ring__track" cx="12" cy="12" r="9" />
          <circle
            className="v4v-ring__arc"
            cx="12"
            cy="12"
            r="9"
            style={{
              strokeDasharray: ringCircumference,
              strokeDashoffset: ringCircumference * (1 - percent / 100),
            }}
          />
        </svg>
        <span className="v4v-reader-pill__pct">{percent}%</span>
        <span className="v4v-reader-pill__sep" aria-hidden="true" />
        <Zap className="size-4 shrink-0 text-primary" aria-hidden="true" />
        <span>Support</span>
      </button>
    </div>
  )
}
