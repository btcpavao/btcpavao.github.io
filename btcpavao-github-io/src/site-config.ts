export const SITE_URL = "https://btcpavao.com"
export const BOOKING_URL = "https://cal.com/btcpavao/custody-diagnostic"
export const CONTACT_EMAIL = "pavao@hey.com"
export const CONTACT_EMAIL_URL = `mailto:${CONTACT_EMAIL}`

export const AUTHOR_ROLE_TITLE =
  "Bitcoin Standard Advisor & Sovereign Bitcoin Core Educator"

/* <!-- CONFIG: 15-min Private Implementation Fit Call booking link --> */
export const FIT_CALL_BOOKING_URL = "https://cal.com/btcpavao/private-vault-fit"

/* <!-- CONFIG: 75-min 1-on-1 Custody & Bitcoin Standard Diagnostic booking link --> */
export const DIAGNOSTIC_BOOKING_URL =
  "https://cal.com/btcpavao/custody-diagnostic"

/* <!-- CONFIG: Self-hosted Cloudflare Worker endpoint for Live Cohort Bootcamp Waitlist POST form --> */
export const COHORT_WAITLIST_FORM_ACTION =
  "https://btcpavao.com/api/cohort-waitlist"
export const COHORT_WAITLIST_EMAIL = CONTACT_EMAIL

export const PGP_FINGERPRINT = "787A 2AAF B0D1 19CA 0522 B2A5 B9C9 9AF8 5788 96D0"
export const PGP_PUBLIC_KEY_PATH = "/btcpavao-pgp.asc"
export const PGP_VERIFICATION_GUIDE_PATH = "/pgp.txt"

/* <!-- CONFIG: Optional public Signal handle or signal.me link (leave empty "" to keep Signal private until booking/PGP email) --> */
export const SIGNAL_CONTACT_HANDLE = ""

export const NOSTR_PROFILE_URL = "https://primal.net/btcpavao"
export const PODCAST_EP341_YOUTUBE_URL =
  "https://www.youtube.com/watch?v=sR6u0yeec6w"
export const PODCAST_EP341_SAIFEDEAN_URL =
  "https://saifedean.com/podcast/341-bitcoin-custody-with-ben-westgate-btc-pavao"

export const SOCIAL_LINKS = [
  { label: "X", href: "https://x.com/btcpavao" },
  { label: "GitHub", href: "https://github.com/btcpavao" },
] as const
