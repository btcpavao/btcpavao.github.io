import { createElement } from "react"
import {
  AlertTriangle,
  BookOpen,
  Bot,
  Brain,
  CircleCheckBig,
  Clock,
  Coins,
  Compass,
  Cpu,
  EyeOff,
  FileCode2,
  GitBranch,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  Scale,
  Search,
  ShieldCheck,
  Shuffle,
  Users,
  Wrench,
} from "lucide-react"

function sectionIcon(topic: string) {
  const id = topic.toLowerCase()
  if (/source|review|verify|public/.test(id)) return Search
  if (/privacy|leak|targeted|scream|surveillance|disappear/.test(id))
    return EyeOff
  if (
    /failure|honeypot|nightmare|symptom|trap|warning|illusion|phishing|weird|attack|problem|cost-of-core|detour-begins/.test(
      id
    )
  )
    return AlertTriangle
  if (/backup|recover|restore|redundan|archaeology/.test(id)) return HardDrive
  if (/entropy|random|rng|sha-|mix|dice/.test(id)) return Shuffle
  if (
    /multisig|authorization|authority|governance|signer|decision|requirement/.test(
      id
    )
  )
    return GitBranch
  if (/ai-|mallers/.test(id)) return Bot
  if (/excel|codebase|firmware|open-source|checksum|encoding|script/.test(id))
    return FileCode2
  if (/encrypt|vault|secret|passphrase|sealed|key-became/.test(id)) return Lock
  if (/layer|complexity|stack|multi-vendor|patch|marginal|compound/.test(id))
    return Layers
  if (/economic|economies|cost|money|billion|dollar|amount|brute-force|variable/.test(id))
    return Scale
  if (/grandmother|friends|family|people|everyone|team|client/.test(id))
    return Users
  if (/2140|2011|patience|future|detour|history|road|decade|first-time|electrum/.test(id))
    return Clock
  if (/psychological|mental|remember|understand|explain|simpler|wrong/.test(id))
    return Brain
  if (/solution|boring|practical|recommend|build|process|operate|patience/.test(id))
    return Wrench
  if (/first-principles|start-with|begin|original-problem|axis|keep-it-simple/.test(id))
    return Compass
  if (/key|seed|bip39|bip32|root|wallet/.test(id)) return KeyRound
  if (/threat|security|safe|ledger|trezor|coldcard/.test(id)) return ShieldCheck
  if (/hardware|laptop|computer|linux|core|system|node|usb|interface|generic/.test(id))
    return Cpu
  if (/check|result|takeaway|practical-context|conclusion/.test(id))
    return CircleCheckBig
  if (/value|worth|spending|budget|coins/.test(id)) return Coins
  return BookOpen
}

export function SectionIcon({
  topic,
  className = "section-pictogram",
}: {
  topic: string
  className?: string
}) {
  return createElement(sectionIcon(topic), {
    className,
    "aria-hidden": true,
    focusable: false,
    strokeWidth: 1.75,
  })
}
