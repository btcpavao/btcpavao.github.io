import { useEffect } from "react"

const SURFACE_SELECTOR =
  ".principles-panel, .final-cta, .home-path-card, .home-project, .value-for-value-card, .essay-card, .essay-takeaways, .essay-visual-card, .v4v-inline-note, .debian-images-notice, .article-contents, .course-progress-card, .course-track-card, .course-roadmap__grid > li, .course-guided, .course-takeaway, .course-counterargument, .course-advisory-bridge, .course-human-help, .course-sim, .course-xray, .course-scenario-drill"

const REVEAL_SELECTOR =
  ".value-for-value-card, .essay-takeaways, .essay-visual-card, .v4v-inline-note, .essay-card, .published-article-body figure, .bitcoin-core-article-body figure, .course-track-card, .course-roadmap__grid > li, .course-takeaway, .course-counterargument, .course-advisory-bridge, .course-human-help, .course-sim, .course-xray, .course-scenario-drill"

const HEADING_SELECTOR = ".essay-section-heading"

export function useSiteDelight() {
  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches

    let activeSurface: HTMLElement | null = null
    let moveRaf = 0
    let latestTarget: EventTarget | null = null
    let latestX = 0
    let latestY = 0

    const clearLitSurface = () => {
      if (activeSurface) {
        delete activeSurface.dataset.delightLit
        activeSurface = null
      }
    }

    const flushPointerSpotlight = () => {
      moveRaf = 0
      const surface =
        latestTarget instanceof Element
          ? latestTarget.closest<HTMLElement>(SURFACE_SELECTOR)
          : null

      if (activeSurface && activeSurface !== surface) {
        delete activeSurface.dataset.delightLit
      }

      if (surface) {
        const rect = surface.getBoundingClientRect()
        surface.style.setProperty(
          "--delight-x",
          `${Math.round(latestX - rect.left)}px`
        )
        surface.style.setProperty(
          "--delight-y",
          `${Math.round(latestY - rect.top)}px`
        )
        surface.dataset.delightLit = "true"
      }

      activeSurface = surface
    }

    const handlePointerMove = (event: PointerEvent) => {
      latestTarget = event.target
      latestX = event.clientX
      latestY = event.clientY
      if (!moveRaf) {
        moveRaf = window.requestAnimationFrame(flushPointerSpotlight)
      }
    }

    if (canHover) {
      document.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      })
      document.addEventListener("pointerleave", clearLitSurface)
      window.addEventListener("blur", clearLitSurface)
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            const target = entry.target as HTMLElement
            target.dataset.delightReveal = "visible"
            revealObserver.unobserve(target)
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    )

    const scanRevealTargets = () => {
      const elements = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
      const cutoff = window.innerHeight * 0.94
      for (const el of elements) {
        if (el.closest(".home-page")) {
          el.dataset.delightReveal = "visible"
          continue
        }
        const state = el.dataset.delightReveal
        if (state === "visible" || state === "pending") continue
        const rect = el.getBoundingClientRect()
        if (rect.top < cutoff || rect.bottom < 0) {
          el.dataset.delightReveal = "visible"
        } else {
          el.dataset.delightReveal = "pending"
          revealObserver.observe(el)
        }
      }
    }

    let scrollRaf = 0
    const promoteVisiblePending = () => {
      scrollRaf = 0
      const pending = document.querySelectorAll<HTMLElement>(
        '[data-delight-reveal="pending"]'
      )
      const cutoff = window.innerHeight * 0.96
      for (const el of pending) {
        const rect = el.getBoundingClientRect()
        if (rect.top < cutoff || rect.bottom < 0) {
          el.dataset.delightReveal = "visible"
          revealObserver.unobserve(el)
        }
      }
    }

    const handleScrollCheck = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(promoteVisiblePending)
      }
    }

    let activeHeading: HTMLElement | null = null
    const observedHeadings = new WeakSet<Element>()

    const headingObserver = new IntersectionObserver(
      (entries) => {
        let nextActive: HTMLElement | null = null
        let topScore = Number.POSITIVE_INFINITY
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const rect = entry.boundingClientRect
          if (rect.top < topScore) {
            topScore = rect.top
            nextActive = entry.target as HTMLElement
          }
        }
        if (nextActive && nextActive !== activeHeading) {
          if (activeHeading) {
            delete activeHeading.dataset.sectionActive
          }
          nextActive.dataset.sectionActive = "true"
          activeHeading = nextActive
        }
      },
      { rootMargin: "-14% 0px -62% 0px", threshold: 0 }
    )

    const scanHeadings = () => {
      const headings = document.querySelectorAll<HTMLElement>(HEADING_SELECTOR)
      for (const heading of headings) {
        if (!observedHeadings.has(heading)) {
          observedHeadings.add(heading)
          headingObserver.observe(heading)
        }
      }
    }

    let mutationRaf = 0
    const rescanAll = () => {
      mutationRaf = 0
      scanRevealTargets()
      promoteVisiblePending()
      scanHeadings()
    }

    const scheduleRescan = () => {
      if (!mutationRaf) {
        mutationRaf = window.requestAnimationFrame(rescanAll)
      }
    }

    const initialRaf = window.requestAnimationFrame(rescanAll)

    const mutationObserver = new MutationObserver(scheduleRescan)
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    })

    window.addEventListener("scroll", handleScrollCheck, { passive: true })

    return () => {
      window.cancelAnimationFrame(initialRaf)
      window.cancelAnimationFrame(moveRaf)
      window.cancelAnimationFrame(scrollRaf)
      window.cancelAnimationFrame(mutationRaf)
      if (canHover) {
        document.removeEventListener("pointermove", handlePointerMove)
        document.removeEventListener("pointerleave", clearLitSurface)
        window.removeEventListener("blur", clearLitSurface)
      }
      clearLitSurface()
      if (activeHeading) {
        delete activeHeading.dataset.sectionActive
        activeHeading = null
      }
      window.removeEventListener("scroll", handleScrollCheck)
      revealObserver.disconnect()
      headingObserver.disconnect()
      mutationObserver.disconnect()
    }
  }, [])
}
