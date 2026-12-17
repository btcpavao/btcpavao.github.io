import { useEffect, useRef, useState } from "react"
import {
  ArrowRight,
  ChevronDown,
  Menu,
  MoonStar,
  SunMedium,
  X,
} from "lucide-react"

import { SiteBrandLink } from "@/components/site-brand"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
  BITCOIN_CORE_WALLET_GUIDE_PATH,
  DEBIAN_IMAGE_VERIFICATION_PATH,
  EN_BITCOIN_CORE_CURRICULUM_PATH,
  EN_BITCOIN_CORE_SERIES_PATH,
  MEDIA_PATH,
  RED_TEAM_PATH,
  START_HERE_PATH,
  SUPPORT_PATH,
  WORK_WITH_ME_PATH,
} from "@/routes"

const navigationGroups = [
  {
    label: "Course & Manuals",
    links: [
      {
        label: "18-lesson Bitcoin Core course",
        href: EN_BITCOIN_CORE_CURRICULUM_PATH,
      },
      { label: "Quick Bitcoin Core practice", href: START_HERE_PATH },
      {
        label: "Bitcoin Core 32.1 wallet manual",
        href: BITCOIN_CORE_WALLET_GUIDE_PATH,
      },
      { label: "Custody Red-Team blueprint", href: RED_TEAM_PATH },
      { label: "All Bitcoin Core resources", href: EN_BITCOIN_CORE_SERIES_PATH },
    ],
  },
  {
    label: "Vault & Node",
    links: [
      { label: "Vault & Node Debian ISOs", href: "/bitcoin-core/debian-images/" },
      {
        label: "PGP & build provenance audit",
        href: DEBIAN_IMAGE_VERIFICATION_PATH,
      },
    ],
  },
] as const

const directNavLinks = [
  { label: "Essays", href: `${EN_BITCOIN_CORE_SERIES_PATH}#essays` },
  { label: "Media", href: MEDIA_PATH },
] as const

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === "dark"

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="home-icon-button size-11 rounded-full bg-background/88"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      <span className="theme-toggle-icon-stack" aria-hidden="true">
        <SunMedium
          className={`theme-toggle-icon ${isDark ? "theme-toggle-icon-active" : "theme-toggle-icon-inactive"}`}
        />
        <MoonStar
          className={`theme-toggle-icon ${isDark ? "theme-toggle-icon-inactive" : "theme-toggle-icon-active"}`}
        />
      </span>
    </Button>
  )
}

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [currentPathname, setCurrentPathname] = useState("")
  const headerRef = useRef<HTMLElement | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement | null>(null)
  const mobileNavRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false)
    }
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpenGroup(null)
      setMobileMenuOpen((isOpen) => {
        if (isOpen) menuButtonRef.current?.focus()
        return false
      })
    }
    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenGroup(null)
    }

    const syncPathname = () => setCurrentPathname(window.location.pathname)
    syncPathname()
    window.addEventListener("popstate", syncPathname)
    window.addEventListener("resize", handleResize)
    window.addEventListener("keydown", handleKeydown)
    window.addEventListener("pointerdown", handlePointerDown)
    return () => {
      window.removeEventListener("popstate", syncPathname)
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("keydown", handleKeydown)
      window.removeEventListener("pointerdown", handlePointerDown)
    }
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) mobileNavRef.current?.focus()
  }, [mobileMenuOpen])

  return (
    <header
      ref={headerRef}
      className="home-header sticky top-0 z-50 border-b border-border/60 bg-background/88 backdrop-blur-xl"
    >
      <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <SiteBrandLink
          ariaCurrent={currentPathname === "/" ? "page" : undefined}
        />

        <nav
          aria-label="Main navigation"
          className="hidden lg:flex lg:items-center lg:gap-1"
        >
          {navigationGroups.map((group) => {
            const isOpen = openGroup === group.label
            return (
              <div key={group.label} className="relative">
                <button
                  type="button"
                  className="home-nav-link inline-flex min-h-11 items-center gap-1 rounded-full px-3 text-sm font-medium text-muted-foreground hover:text-foreground"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenGroup(isOpen ? null : group.label)}
                >
                  {group.label}
                  <ChevronDown
                    className={`size-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen ? (
                  <div className="absolute left-0 top-[calc(100%+0.35rem)] w-72 rounded-3xl border border-border/70 bg-background/98 p-2 shadow-soft">
                    {group.links.map((link) => {
                      const isActive =
                        Boolean(currentPathname) && currentPathname === link.href
                      return (
                        <a
                          key={link.label}
                          href={link.href}
                          aria-current={isActive ? "page" : undefined}
                          className={`flex min-h-11 items-center justify-between rounded-2xl px-4 py-2 text-sm font-medium hover:bg-card ${
                            isActive ? "bg-card text-foreground" : ""
                          }`.trim()}
                          onClick={() => setOpenGroup(null)}
                        >
                          {link.label}
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </a>
                      )
                    })}
                  </div>
                ) : null}
              </div>
            )
          })}

          {directNavLinks.map((link) => {
            const isActive =
              Boolean(currentPathname) && currentPathname === link.href
            return (
              <a
                key={link.label}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`home-nav-link inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-card text-foreground shadow-[var(--shadow-border)]"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden min-h-11 rounded-full px-5 sm:inline-flex">
            <a
              href={WORK_WITH_ME_PATH}
              aria-current={currentPathname === WORK_WITH_ME_PATH ? "page" : undefined}
            >
              Work With Me
            </a>
          </Button>
          <Button
            ref={menuButtonRef}
            type="button"
            variant="outline"
            size="icon"
            className="home-icon-button size-11 rounded-full bg-background/88 lg:hidden"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="mobile-navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" />
            ) : (
              <Menu aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <nav
          id="mobile-navigation"
          ref={mobileNavRef}
          tabIndex={-1}
          aria-label="Mobile navigation"
          className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-border/60 bg-background/98 px-4 py-4 outline-none lg:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-5">
            <div className="sm:hidden">
              <Button asChild className="min-h-11 w-full rounded-full px-5">
                <a
                  href={WORK_WITH_ME_PATH}
                  aria-current={
                    currentPathname === WORK_WITH_ME_PATH ? "page" : undefined
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Work With Me
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
            </div>

            {navigationGroups.map((group, groupIndex) => (
              <section key={group.label} aria-labelledby={`mobile-${groupIndex}`}>
                <h2
                  id={`mobile-${groupIndex}`}
                  className="px-4 pb-1 text-xs font-bold tracking-[0.12em] text-primary uppercase"
                >
                  {group.label}
                </h2>
                {group.links.map((link) => {
                  const isActive =
                    Boolean(currentPathname) && currentPathname === link.href
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-11 items-center justify-between rounded-2xl px-4 text-sm font-medium hover:bg-card ${
                        isActive ? "bg-card text-foreground" : ""
                      }`.trim()}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </a>
                  )
                })}
              </section>
            ))}

            <section aria-labelledby="mobile-writing-media">
              <h2
                id="mobile-writing-media"
                className="px-4 pb-1 text-xs font-bold tracking-[0.12em] text-primary uppercase"
              >
                Essays &amp; Media
              </h2>
              {directNavLinks.map((link) => {
                const isActive =
                  Boolean(currentPathname) && currentPathname === link.href
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-11 items-center justify-between rounded-2xl px-4 text-sm font-medium hover:bg-card ${
                      isActive ? "bg-card text-foreground" : ""
                    }`.trim()}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                )
              })}
            </section>

            <section
              aria-labelledby="mobile-secondary"
              className="border-t border-border/60 pt-3"
            >
              <h2
                id="mobile-secondary"
                className="px-4 pb-1 text-xs font-bold tracking-[0.12em] text-muted-foreground uppercase"
              >
                Advisory &amp; Open Patronage
              </h2>
              <a
                href={WORK_WITH_ME_PATH}
                aria-current={
                  currentPathname === WORK_WITH_ME_PATH ? "page" : undefined
                }
                className="flex min-h-11 items-center justify-between rounded-2xl px-4 text-sm font-medium hover:bg-card"
                onClick={() => setMobileMenuOpen(false)}
              >
                Work With Me (1-on-1 &amp; Cohort)
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={SUPPORT_PATH}
                aria-current={
                  currentPathname === SUPPORT_PATH ? "page" : undefined
                }
                className="flex min-h-11 items-center justify-between rounded-2xl px-4 text-sm font-medium text-muted-foreground hover:bg-card hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Open-Source Patronage · Support
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </section>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
