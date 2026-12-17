import type { LucideIcon } from "lucide-react"
import {
  AlertTriangle,
  ArrowRight,
  Clock,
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
  ShieldCheck,
  Shuffle,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react"

type TakeawayItem = {
  icon: LucideIcon
  label: string
  text: string
}

const takeawaysByEssay: Record<string, readonly TakeawayItem[]> = {
  "en-core-hardware-wallets-backups": [
    {
      icon: EyeOff,
      label: "Stealth redundancy",
      text: "Encrypted backups look like unremarkable files instead of metal hardware screaming Bitcoin.",
    },
    {
      icon: KeyRound,
      label: "Separate authority",
      text: "Backup locations protect against loss; passphrase layers decide who can spend.",
    },
    {
      icon: Scale,
      label: "Lower marginal cost",
      text: "Scaling backup copies costs dollars instead of buying, updating, and verifying more boxes.",
    },
  ],
  "en-core-economic-security": [
    {
      icon: AlertTriangle,
      label: "Concentrated target",
      text: "Every Bitcoin-specific hardware supply chain concentrates attacker ROI on known users.",
    },
    {
      icon: Cpu,
      label: "Commodity scale",
      text: "Millions of ordinary laptops force attackers into expensive, targeted operations.",
    },
    {
      icon: Wrench,
      label: "Boring durability",
      text: "Minimal Debian Linux + Bitcoin Core removes boutique vendor risk and upgrade lock-in.",
    },
  ],
  "en-core-self-custody-got-weird": [
    {
      icon: ShieldCheck,
      label: "Separate threats",
      text: "Most rituals mixed key entropy, device firmware, and human memory into one fragile pile.",
    },
    {
      icon: Layers,
      label: "Generic foundations",
      text: "Verified software on commodity Linux eliminates boutique supply-chain premiums.",
    },
    {
      icon: Wrench,
      label: "Practical split",
      text: "Keep signing air-gapped on an offline Vault; handle daily coordination on an online watch-only Node.",
    },
  ],
  "en-core-single-sig-multisig": [
    {
      icon: GitBranch,
      label: "Authorization model",
      text: "Multisig defines governance and spending rules; it is not a security tier above single-sig.",
    },
    {
      icon: HardDrive,
      label: "Backup is separate",
      text: "Redundancy comes from encrypted, tested backups rather than multiplying signing quorums.",
    },
    {
      icon: Users,
      label: "Start from people",
      text: "Design around who should authorize spending, then earn extra script complexity only if needed.",
    },
  ],
  "en-core-hardware-wallet-detour": [
    {
      icon: FileCode2,
      label: "Clean encryption",
      text: "You secure every other valuable file by encrypting it with a passphrase, rather than writing unencrypted secrets on paper.",
    },
    {
      icon: AlertTriangle,
      label: "Public code isn’t safety",
      text: "Firmware visibility does not force real-world reproducibility or erase boutique supply chains.",
    },
    {
      icon: Compass,
      label: "Simpler recovery",
      text: "One verifiable software foundation beats maintaining firmware updates and descriptor archaeology.",
    },
  ],
  "en-core-self-custody-harder": [
    {
      icon: Lock,
      label: "Stop worshipping plaintext",
      text: "A bare BIP39 phrase collapses wallet, backup, and spending key into a single phishing-ready target.",
    },
    {
      icon: Layers,
      label: "Layered vault",
      text: "Bitcoin Core splits the encrypted wallet artifact from the passphrase needed to spend.",
    },
    {
      icon: HardDrive,
      label: "Restores prove safety",
      text: "Confidence comes from wiping and restoring a practice setup, not admiring steel plates.",
    },
  ],
  "en-core-entropy": [
    {
      icon: Shuffle,
      label: "Layered randomness",
      text: "Bitcoin Core mixes OS entropy, hardware RNG, timing jitter, and persistent internal RNG state.",
    },
    {
      icon: FileCode2,
      label: "Strict key validation",
      text: "Rejection sampling checks curve validity and verifies public-key derivation before using a key.",
    },
    {
      icon: KeyRound,
      label: "BIP32 keypool",
      text: "One cryptographically mixed root deterministically derives addresses across modern script types.",
    },
  ],
  "en-core-bip39-wrong-thing": [
    {
      icon: FileCode2,
      label: "Machine metadata",
      text: "Machines should preserve wallet files, scripts, and derivation paths, rather than asking humans to remember descriptors.",
    },
    {
      icon: Lock,
      label: "Human passphrase",
      text: "Humans only need a high-entropy 6-to-8-word passphrase protecting an otherwise unusable file.",
    },
    {
      icon: ShieldCheck,
      label: "Defense in depth",
      text: "Splitting possession (encrypted file) from knowledge (passphrase) ends single-point-of-failure backups.",
    },
  ],
  "en-core-long-road": [
    {
      icon: Clock,
      label: "Beyond convenience",
      text: "Fewer clicks can hide deeper assumptions; true simplicity means fewer unverified dependencies.",
    },
    {
      icon: HardDrive,
      label: "Tested restores",
      text: "One backup taken early deterministically recovers future Bitcoin Core addresses, as proven by restore tests.",
    },
    {
      icon: Cpu,
      label: "Pruned node access",
      text: "Running a full pruned Bitcoin Core node puts independent validation on everyday laptops.",
    },
  ],
  "en-core-multisig-not-dollar-amount": [
    {
      icon: Scale,
      label: "Threshold is not net worth",
      text: "Dollar balance does not turn a one-person household into a three-key governance problem.",
    },
    {
      icon: GitBranch,
      label: "Match the rule",
      text: "Choose multisig when you specifically need shared M-of-N consent across independent parties.",
    },
    {
      icon: Wrench,
      label: "Strong single signer",
      text: "An offline Debian Vault, encrypted backups, and tested recovery handle most personal holdings cleanly.",
    },
  ],
}

export function EssayKeyTakeaways({
  essayId,
  className = "",
}: {
  essayId: string
  className?: string
}) {
  const items = takeawaysByEssay[essayId]
  if (!items?.length) return null

  return (
    <aside
      className={`essay-takeaways ${className}`.trim()}
      aria-label="Key takeaways"
    >
      <div className="essay-takeaways__header">
        <span className="essay-takeaways__badge">
          <Sparkles className="size-3.5" aria-hidden="true" />
          In 60 seconds
        </span>
      </div>
      <ul className="essay-takeaways__grid">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <li key={item.label} className="essay-takeaways__item">
              <span className="essay-takeaways__icon" aria-hidden="true">
                <Icon className="size-4" strokeWidth={1.9} />
              </span>
              <div className="essay-takeaways__copy">
                <span className="essay-takeaways__label">{item.label}</span>
                <p className="essay-takeaways__text">{item.text}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

type ComparisonColumn = {
  badge: string
  title: string
  highlight?: boolean
  points: readonly { label: string; value: string }[]
}

type FlowStep = {
  icon: LucideIcon
  step: string
  title: string
  detail: string
}

type ScenarioCard = {
  icon: LucideIcon
  role: string
  fit: string
  why: string
}

type VisualBreakConfig =
  | {
      kind: "compare"
      afterHeadingId: string
      eyebrow: string
      title: string
      caption: string
      columns: readonly [ComparisonColumn, ComparisonColumn]
    }
  | {
      kind: "flow"
      afterHeadingId: string
      eyebrow: string
      title: string
      caption: string
      steps: readonly FlowStep[]
    }
  | {
      kind: "scenarios"
      afterHeadingId: string
      eyebrow: string
      title: string
      caption: string
      cards: readonly ScenarioCard[]
    }

const visualBreakConfigs: Record<string, VisualBreakConfig> = {
  "en-core-hardware-wallets-backups": {
    kind: "compare",
    afterHeadingId: "my-2-of-20-bitcoin-core-singlesig",
    eyebrow: "Architecture comparison",
    title: "2-of-3 Hardware Multisig vs. 2-of-20 Core Singlesig",
    caption:
      "Same theft protection through passphrase separation, with far simpler stealth, marginal cost, and heir recovery.",
    columns: [
      {
        badge: "Usual complexity",
        title: "2-of-3 Hardware Multisig",
        points: [
          { label: "Physical profile", value: "3 labeled devices + 3 seed plates" },
          { label: "Extra location", value: "Must secure quorum + descriptor state" },
          { label: "Cost per copy", value: "$100–$250 hardware + firmware maintenance" },
          { label: "Heir friction", value: "Needs multiple devices & descriptor match" },
        ],
      },
      {
        badge: "Core model",
        title: "2-of-20 Encrypted Singlesig",
        highlight: true,
        points: [
          { label: "Physical profile", value: "Generic encrypted blobs look like noise" },
          { label: "Extra location", value: "Copy encrypted file freely; split passphrase" },
          { label: "Cost per copy", value: "Pen & paper or cheap flash storage" },
          { label: "Heir friction", value: "One wallet file + passphrase + Core restore" },
        ],
      },
    ],
  },
  "en-core-economic-security": {
    kind: "compare",
    afterHeadingId: "2-imagine-100-billion-sitting-behind-a-product-category",
    eyebrow: "Attacker economics",
    title: "Bitcoin-Specific Supply Chain vs. Commodity Infrastructure",
    caption:
      "Attackers go where one exploit automatically targets exclusively Bitcoin holders.",
    columns: [
      {
        badge: "High ROI target",
        title: "Boutique Hardware Channel",
        points: [
          { label: "Buyer signal", value: "Every parcel belongs to a Bitcoin holder" },
          { label: "Attack scope", value: "Narrow firmware, shipping, or KYC lists" },
          { label: "Defense model", value: "Trust vendor packaging & custom chips" },
        ],
      },
      {
        badge: "Diluted target",
        title: "Generic Laptop + Debian + Core",
        highlight: true,
        points: [
          { label: "Buyer signal", value: "Used by hundreds of millions worldwide" },
          { label: "Attack scope", value: "General-purpose OS; no Bitcoin customer list" },
          { label: "Defense model", value: "Open checksums, signatures, air-gap session" },
        ],
      },
    ],
  },
  "en-core-self-custody-got-weird": {
    kind: "flow",
    afterHeadingId: "and-no-this-does-not-mean-everyone-should-keep-their-life-savings-on-their-daily-laptop",
    eyebrow: "Simplified separation",
    title: "Four-layer workflow without boutique gadgets",
    caption:
      "Separate signing from internet exposure using ordinary, verifiable building blocks.",
    steps: [
      {
        icon: Cpu,
        step: "01",
        title: "Generic hardware",
        detail: "Standard laptop bought off the shelf with zero Bitcoin branding.",
      },
      {
        icon: ShieldCheck,
        step: "02",
        title: "Verified Debian",
        detail: "Reproducible minimal OS: offline Vault in RAM, online Node on disk.",
      },
      {
        icon: KeyRound,
        step: "03",
        title: "Bitcoin Core",
        detail: "Creates keys, validates blocks, signs PSBTs offline via QR/USB.",
      },
      {
        icon: Lock,
        step: "04",
        title: "Encrypted backup",
        detail: "Encrypted wallet file stored redundantly; passphrase kept apart.",
      },
    ],
  },
  "en-core-single-sig-multisig": {
    kind: "compare",
    afterHeadingId: "backup-is-a-different-axis",
    eyebrow: "Two independent axes",
    title: "Don’t confuse redundancy with authorization",
    caption:
      "Multisig governs who must sign. Encrypted backups govern how you recover if equipment disappears.",
    columns: [
      {
        badge: "Axis 1 · Availability",
        title: "Backup & Recovery",
        highlight: true,
        points: [
          { label: "Problem solved", value: "Fire, hardware failure, lost drive" },
          { label: "How it scales", value: "More encrypted copies in separate places" },
          { label: "Who holds risk", value: "You must survive single-location loss" },
        ],
      },
      {
        badge: "Axis 2 · Governance",
        title: "Signing Policy (M-of-N)",
        points: [
          { label: "Problem solved", value: "Shared consent across partners or teams" },
          { label: "How it scales", value: "Extra keys, descriptors, and ceremony rules" },
          { label: "Who holds risk", value: "Coordination complexity & quorum drift" },
        ],
      },
    ],
  },
  "en-core-hardware-wallet-detour": {
    kind: "compare",
    afterHeadingId: "imagine-if-excel-worked-like-bip39",
    eyebrow: "Software mental model",
    title: "Normal Encrypted Files vs. BIP39 Archaeology",
    caption:
      "Every serious tool stores data in an encrypted file. Only crypto asked humans to transcribe raw key entropy.",
    columns: [
      {
        badge: "The detour",
        title: "Plaintext Seed Words",
        points: [
          { label: "Backup artifact", value: "12–24 plaintext words = instant spend key" },
          { label: "Wallet context", value: "Derivation paths & script types remembered separately" },
          { label: "Failure mode", value: "Wrong path or leaked words = total loss" },
        ],
      },
      {
        badge: "Boring standard",
        title: "Encrypted Wallet File",
        highlight: true,
        points: [
          { label: "Backup artifact", value: "Ciphertext wallet.dat + OpenPGP envelope" },
          { label: "Wallet context", value: "Keys, labels, and descriptors stay inside the file" },
          { label: "Failure mode", value: "Passphrase-protected; file alone spends nothing" },
        ],
      },
    ],
  },
  "en-core-self-custody-harder": {
    kind: "compare",
    afterHeadingId: "the-core-model-finally-gave-me-a-simpler-explanation",
    eyebrow: "Custody shift",
    title: "One Plaintext Target vs. Separated Vault Layers",
    caption:
      "When encrypted wallet storage and spending passphrase are split, holding copies stops creating phishing fragility.",
    columns: [
      {
        badge: "Single failure",
        title: "BIP39 Bearer Phrase",
        points: [
          { label: "Possession = spend", value: "Anyone reading the sheet takes everything" },
          { label: "Sharing risk", value: "Copying the backup multiplies theft exposure" },
        ],
      },
      {
        badge: "Defense in depth",
        title: "Bitcoin Core Vault Model",
        highlight: true,
        points: [
          { label: "Something you hold", value: "Encrypted wallet.dat / backup.gpg" },
          { label: "Something you know", value: "Passphrase held strictly apart from the file" },
        ],
      },
    ],
  },
  "en-core-entropy": {
    kind: "flow",
    afterHeadingId: "visual:6",
    eyebrow: "Inside MakeNewKey",
    title: "How Bitcoin Core turns system entropy into a HD wallet",
    caption:
      "No single source is trusted alone. Everything passes through SHA-512 pooling and secp256k1 verification.",
    steps: [
      {
        icon: Shuffle,
        step: "01",
        title: "Entropy gather",
        detail: "OS CSPRNG, CPU RDSEED/RDRAND, clock jitter, and memory events.",
      },
      {
        icon: Layers,
        step: "02",
        title: "SHA-512 pool",
        detail: "Mixed into Bitcoin Core’s persistent internal RNG accumulator state.",
      },
      {
        icon: ShieldCheck,
        step: "03",
        title: "Rejection check",
        detail: "Verifies private key range and confirms derived public-key match.",
      },
      {
        icon: KeyRound,
        step: "04",
        title: "BIP32 keypool",
        detail: "Builds HD descriptor branches and pre-generates future addresses.",
      },
    ],
  },
  "en-core-bip39-wrong-thing": {
    kind: "compare",
    afterHeadingId: "bip39-made-the-wrong-thing-memorable",
    eyebrow: "Division of labor",
    title: "What Machines Should Hold vs. What Humans Should Hold",
    caption:
      "Ask computers to archive exact wallet structure, and humans to guard concise words that unlock it.",
    columns: [
      {
        badge: "Machine-readable",
        title: "Encrypted Wallet Artifact",
        highlight: true,
        points: [
          { label: "Contents", value: "Root seed, descriptors, labels, metadata" },
          { label: "Protected by", value: "AES-256 / Core encryption at rest" },
          { label: "Copied where", value: "Multiple boring media in separate places" },
        ],
      },
      {
        badge: "Human-readable",
        title: "6–8 Random Passphrase Words",
        points: [
          { label: "Contents", value: "Independent words unlocking the cipher" },
          { label: "Without the file", value: "Reveals zero keys and spends zero coins" },
          { label: "Stored where", value: "Kept physically separate from wallet copies" },
        ],
      },
    ],
  },
  "en-core-long-road": {
    kind: "flow",
    afterHeadingId: "one-wallet-several-address-types",
    eyebrow: "Turning point",
    title: "How restore drills changed the entire evaluation",
    caption:
      "Real security confidence came from testing failures, not comparing wallet feature charts.",
    steps: [
      {
        icon: AlertTriangle,
        step: "01",
        title: "Vendor maze",
        detail: "Chasing hardware upgrades, proprietary apps, and competing rumors.",
      },
      {
        icon: Shuffle,
        step: "02",
        title: "Code review",
        detail: "Reading Bitcoin Core’s RNG, verification checks, and wallet format.",
      },
      {
        icon: HardDrive,
        step: "03",
        title: "Restore proof",
        detail: "Wiping a wallet and recovering later addresses from an early backup.",
      },
      {
        icon: Wrench,
        step: "04",
        title: "Boring Core",
        detail: "Generic hardware + Debian Stable + direct verification on first principles.",
      },
    ],
  },
  "en-core-multisig-not-dollar-amount": {
    kind: "scenarios",
    afterHeadingId: "what-multisig-is-for",
    eyebrow: "Decision rule",
    title: "Choose the policy that matches who authorizes spends",
    caption:
      "Match signing complexity to organizational authority rather than dollar anxiety.",
    cards: [
      {
        icon: KeyRound,
        role: "One owner",
        fit: "Bitcoin Core Singlesig",
        why: "Cleanest recovery and lowest failure surface when one person controls spend decisions.",
      },
      {
        icon: Users,
        role: "Spouse / Estate",
        fit: "Passphrase split or 2-of-3",
        why: "Choose only after documenting recovery roles everyone involved can execute calmly.",
      },
      {
        icon: GitBranch,
        role: "Partners / Treasury",
        fit: "Explicit Multisig Quorum",
        why: "Built for multi-party governance so no single executive or co-founder acts unilaterally.",
      },
    ],
  },
}

export function EssayVisualBreak({
  essayId,
  afterHeadingId,
}: {
  essayId: string
  afterHeadingId: string
}) {
  const config = visualBreakConfigs[essayId]
  if (!config || config.afterHeadingId !== afterHeadingId) return null

  return (
    <figure className="essay-visual-card" aria-label={config.title}>
      <div className="essay-visual-card__header">
        <span className="essay-visual-card__eyebrow">{config.eyebrow}</span>
        <h3 className="essay-visual-card__title">{config.title}</h3>
      </div>

      {config.kind === "compare" && (
        <div className="essay-visual-card__compare">
          {config.columns.map((col) => (
            <div
              key={col.title}
              className={`essay-visual-card__col ${col.highlight ? "essay-visual-card__col--highlight" : ""}`.trim()}
            >
              <span className="essay-visual-card__col-badge">{col.badge}</span>
              <h4 className="essay-visual-card__col-title">{col.title}</h4>
              <dl className="essay-visual-card__rows">
                {col.points.map((pt) => (
                  <div key={pt.label} className="essay-visual-card__row">
                    <dt>{pt.label}</dt>
                    <dd>{pt.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}

      {config.kind === "flow" && (
        <div className="essay-visual-card__flow">
          {config.steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={step.title} className="essay-visual-card__step">
                <div className="essay-visual-card__step-top">
                  <span className="essay-visual-card__step-icon" aria-hidden="true">
                    <Icon className="size-4" strokeWidth={1.9} />
                  </span>
                  <span className="essay-visual-card__step-num">{step.step}</span>
                  {index < config.steps.length - 1 && (
                    <ArrowRight
                      className="essay-visual-card__step-arrow"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h4 className="essay-visual-card__step-title">{step.title}</h4>
                <p className="essay-visual-card__step-detail">{step.detail}</p>
              </div>
            )
          })}
        </div>
      )}

      {config.kind === "scenarios" && (
        <div className="essay-visual-card__scenarios">
          {config.cards.map((card) => {
            const Icon = card.icon
            return (
              <div key={card.role} className="essay-visual-card__scenario">
                <div className="essay-visual-card__scenario-head">
                  <span className="essay-visual-card__step-icon" aria-hidden="true">
                    <Icon className="size-4" strokeWidth={1.9} />
                  </span>
                  <span className="essay-visual-card__scenario-role">{card.role}</span>
                </div>
                <h4 className="essay-visual-card__scenario-fit">{card.fit}</h4>
                <p className="essay-visual-card__scenario-why">{card.why}</p>
              </div>
            )
          })}
        </div>
      )}

      <figcaption className="essay-visual-card__caption">
        {config.caption}
      </figcaption>
    </figure>
  )
}
