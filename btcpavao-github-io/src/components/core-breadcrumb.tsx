import type { MouseEvent, ReactNode } from "react"

import { EN_BITCOIN_CORE_SERIES_PATH } from "@/routes"

type CoreBreadcrumbProps = {
  currentHref: string
  currentLabel: string
  activeChildLabel?: string
  onCurrentClick?: (event: MouseEvent<HTMLAnchorElement>) => void
  rightSlot?: ReactNode
  className?: string
}

export function CoreBreadcrumb({
  currentHref,
  currentLabel,
  activeChildLabel,
  onCurrentClick,
  rightSlot,
  className = "",
}: CoreBreadcrumbProps) {
  return (
    <div
      className={`border-b border-border/60 bg-background/92 backdrop-blur-sm ${className}`.trim()}
    >
      <div className="mx-auto flex min-h-12 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-1.5 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumbs" className="core-breadcrumb">
          <ol className="core-breadcrumb__list">
            <li>
              <a href={EN_BITCOIN_CORE_SERIES_PATH}>Bitcoin Core</a>
            </li>
            <li>
              <a
                href={currentHref}
                aria-current={activeChildLabel ? undefined : "page"}
                onClick={onCurrentClick}
              >
                {currentLabel}
              </a>
            </li>
            {activeChildLabel ? (
              <li>
                <a href={currentHref} aria-current="page">
                  {activeChildLabel}
                </a>
              </li>
            ) : null}
          </ol>
        </nav>
        {rightSlot ? <div className="flex flex-wrap items-center gap-2">{rightSlot}</div> : null}
      </div>
    </div>
  )
}
