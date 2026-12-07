import { ArrowUpRight, Zap } from "lucide-react"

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
    <section className={`value-for-value-card ${className}`.trim()}>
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
