import type { PlayerLesson } from "../bitcoin-core-curriculum-player-en-data"

const essay = (slug: string) => `/bitcoin-core/${slug}/`
const sources = {
  economic: {
    label: "Hardware Wallets Are an Economic Security Failure",
    url: essay("hardware-wallets-are-an-economic-security-failure"),
  },
  simpler: {
    label: "Bitcoin Self-Custody Got Weird. It’s Time to Simplify It.",
    url: essay("bitcoin-self-custody-got-weird"),
  },
  authority: {
    label: "Single-Sig and Multisig from First Principles",
    url: essay("single-sig-and-multisig-from-first-principles"),
  },
  detour: {
    label: "The Hardware Wallet Detour",
    url: essay("the-hardware-wallet-detour"),
  },
  backup: {
    label: "We Made Bitcoin Self-Custody Harder Than It Had to Be",
    url: essay("we-made-bitcoin-self-custody-harder-than-it-had-to-be"),
  },
  gpg: {
    label: "GPG backup guide: independent layers and macOS graphical workflow",
    url: `${essay("wallet-setup-backup-recovery")}#optional-backup-protection`,
  },
  images: {
    label: "Download Vault and Node Debian images and verification files",
    url: essay("debian-images"),
  },
}
type Addition = {
  notes?: string[]
  reading?: (keyof typeof sources)[]
  image?: string
}

// Additive reading revision: stable lesson IDs, practice steps and completion
// requirements remain intact. This is not a new practical-validation claim.
export const articleEnrichment: Record<string, Addition> = {
  "0.2": {
    notes: [
      "Separate the probability of becoming a target from the difficulty of compromising your chosen device. A product purchase, customer record or public disclosure may identify a likely Bitcoin owner before any technical attack begins. Ask what an attacker knows about you, how they learn it, and what gain makes the effort worthwhile.",
    ],
    reading: ["economic"],
  },
  "0.3": {
    notes: [
      "Count attention as well as equipment. Three unfamiliar update procedures, three backup formats and a recovery process you avoid rehearsing consume a finite maintenance budget. Compare the extra threat covered by a layer with the extra opportunities for mistakes over the whole life of the setup.",
    ],
    reading: ["authority", "detour"],
  },
  "custody-economics": {
    notes: [
      "A useful simplified attacker model is expected recoverable reward multiplied by probability of success, minus the cost of the attempt. The reward is what that attack could actually reach, not automatically the total value stored by every customer. A product category that concentrates likely targets can change the calculation. This is a way to reason about incentives, not a measured forecast of any particular attack.",
    ],
    reading: ["economic"],
  },
  "1.1": {
    notes: [
      "Distinguish three questions: can an attacker identify likely Bitcoin users, can they get malicious hardware or software to those users, and can the recipient detect it? A clean firmware check answers a narrower question than physical inspection. For each proposed safeguard, name which of these questions it addresses; do not let a check in one layer stand in for all three.",
    ],
    reading: ["economic", "detour"],
  },
  "1.5": {
    image:
      "Bitcoin Core Vault v1.0.1 handles offline wallet work and GPG backups with selectable Light and Dark themes and a visually enriched card-first guide. Node v1.0.2 runs the online node with default LUKS2 disk encryption, selectable Light and Dark themes, a card-first guide, unified backup/restore (with selectable blockchain pruning presets, single-file encrypted .bin cloud archives, and legacy/raw blockchain folder restores), and crisp high-DPI icons. Each release publishes its build records and the scope of its verification. The downloads guide shows each current release’s signature status and the available checks for its ISO and checksum list.",
    reading: ["simpler"],
  },
  "software-continuity": {
    notes: [
      "A prepared ISO is a convenience, not the only route back to your wallet. Keep the software versions, ordinary Core backup, required credentials and procedure understandable enough to recover on another supported Debian installation if this particular image stops being maintained.",
    ],
    reading: ["backup", "images"],
  },
  "core-development": {
    notes: [
      "Code being public makes inspection possible. It does not tell you who reviewed the relevant path, which release they reviewed or whether a reproducible build matches the image in front of you. Ask for the scope and result of a review. Bitcoin Core's long history is a reason to build on its work, not evidence that every component is infallible.",
    ],
    reading: ["simpler", "detour"],
  },
  "debian-setup": {
    image:
      "The Debian 13 images give you an offline Vault with a private RAM session and a dedicated online Node with default LUKS2 full-disk encryption that retains its blockchain and watch-only wallet. The download page links each ISO to its checksum list, signature status and build records for that release. You can also install stock Debian and Bitcoin Core directly using the steps below.",
  },
  "generate-passphrase": {
    image:
      "Bitcoin Core Vault v1.0.1 includes KeePassXC for this task. Select the intended word count and list, generate locally in the offline environment, protect the exact result separately and prove recovery. Download the published ISO and signed checksum manifest from the Debian images page.",
    reading: ["detour"],
  },
  "backup-redundancy-freshness": {
    notes: [
      "A second encrypted file copy changes redundancy without changing who can authorize a payment. Passphrase records need redundant copies too; several file copies are no help if every copy of a required password is lost. A second required signature changes authorization. Write those two properties on separate lines in your recovery plan. Adding a backup location is not the same decision as adding an independent authority.",
    ],
    reading: ["authority", "backup"],
  },
  "encrypted-backup-privacy": {
    notes: [
      "For one GPG layer, keep three recovery items: the final encrypted file, the GPG passphrase and the Core passphrase. Make redundant copies of each, with the file and each passphrase kept separately. Every extra GPG layer adds one more required passphrase. Recover from a copied file and the separate records, open layers last added first, then restore and test the wallet in Core.",
    ],
    reading: ["backup", "gpg"],
    image:
      "Vault v1.0.1 encrypts a single wallet.dat directly with OpenPGP AES-256 CFB+MDC. It uses TAR for multiple files or folders. Wallet Backup creates one GPG layer by default. Add another only if you have a reason to keep its independent passphrase separately. Test the external copy through a full restore.",
  },
  "backup-media": {
    image:
      "Vault v1.0.1 includes Thunar for removable files, Brasero for optical media and local printing support. Choose media for the failures you need to survive. Recover a disposable wallet from the actual medium you intend to keep. The published release includes package information, checksums and test records.",
  },
  "architecture-choice": {
    notes: [
      "The word dedicated refers to what the computer is allowed to do. A general-purpose laptop reserved for Core is different from the same laptop used for browsing, email and arbitrary downloads. The Node and Vault images make that intended separation explicit; they do not create separation if you later mix the roles again.",
    ],
    reading: ["simpler", "images"],
  },
  "2.4": {
    image:
      "Bitcoin Core Node is available as a test release for validation, the watch-only wallet, PSBT preparation and broadcast, without a browser, email client or unrelated applications. Bitcoin Core Vault provides the separate offline environment for signing keys. The Debian images page links to each download, its verification steps and its rebuild recipe.",
  },
  "offline-device": {
    image:
      "Bitcoin Core Vault can run live or be installed, but its private home and wallet workspace remain in RAM in both modes. These prepared environments therefore differ from the persistent generic Debian installation below. Export encrypted backups and signed PSBTs to removable media before ending the session, and prove recovery. The image page explains the storage boundaries and links to the published ISO and signed checksums.",
  },
  "ops-documentation": {
    notes: [
      "Write the recovery order: retrieve the final GPG file, recover each GPG passphrase separately, open the layers last added first, and restore the recovered wallet in Core. Recover the separate Core passphrase to approve payments. If the backup contains a TAR package, unpack it after opening all GPG layers. Record where redundant copies of each item can be found, plus the software versions and public records needed for the online wallet. Keep the secrets out of the map and rehearse with test material.",
    ],
    reading: ["backup"],
  },
  "ops-routine": {
    notes: [
      "Review what changed in authority as well as equipment. Has another person become responsible? Can one person now reach several supposed independent signers? Does a new customer-data leak or public disclosure change targetedness? Change the architecture for a concrete reason, rather than treating a price increase alone as a command to add keys.",
    ],
    reading: ["authority", "economic"],
  },
  "real-encryption": {
    image:
      "The signed Vault v1.0.1 image includes Core 32.1, KeePassXC and GnuPG. Both live and installed modes keep the signing wallet in private RAM. Before shutdown, export an encrypted backup to separate media. Rehearse restoring the empty wallet in a fresh session before the small-payment test.",
  },
  "multisig-why": {
    notes: [
      "For two independent owners, 2-of-2 gives either owner a veto: both must approve, and either unavailable key blocks spending. Changing that arrangement to 2-of-3 means any pair can authorize, including the other owner together with the third signer. It removes the original individual's unilateral veto. Choose that change only if it is the authority you intend.",
      "Two copies of the same private key are backups of one authority. Two different keys held by the same person can distribute devices, but do not by themselves create independent human approval. State both the cryptographic threshold and the people who can satisfy it.",
    ],
    reading: ["authority"],
  },
  "multi-vendor-cost": {
    notes: [
      "Do not multiply compromise probabilities as though the signers necessarily fail independently. Shared custody staff, one coordinator, one compromised setup computer, common libraries or overlapping customer records can create correlated failures. Different vendor logos do not establish independence. Name the failure you diversify and the dependencies that remain shared.",
    ],
    reading: ["economic", "detour"],
  },
  "complex-simple": {
    notes: [
      "Compare 'any two of A, B and C' with 'A and B, or A and C'. The first allows B+C to spend without A; the second does not. A plain 2-of-3 threshold cannot express an indispensable A. Write every allowed and forbidden combination before choosing an expression that Core actually supports, and test that expression in Regtest. A diagram of an organization is not yet a tested Bitcoin policy.",
    ],
    reading: ["authority"],
  },
  "multisig-failures": {
    notes: [
      "A+B, A+C and B+C succeeding is also a governance result: any of those pairs can cooperate without the remaining signer. Explain whether that is intended before testing recovery. Losing one signer and distrusting one signer are different events, even when both leave two available keys.",
    ],
    reading: ["authority"],
  },
  "complexity-after-the-lab": {
    notes: [
      "Include the psychological cost in the comparison: do you postpone recovery because the procedure feels intimidating, or depend on one expert to remember its hidden assumptions? Simplicity earns its place when it makes competent operation and recovery repeatable. Complexity earns its place when the additional authority or failure resistance is worth maintaining.",
    ],
    reading: ["authority", "detour"],
  },
}

export function enrichFromArticles(lessons: PlayerLesson[]): PlayerLesson[] {
  return lessons.map((lesson) => {
    const addition = articleEnrichment[lesson.id]
    if (!addition) return lesson
    const readings = [
      ...(addition.reading ?? []),
      ...(addition.image ? ["images" as const] : []),
    ]
    return {
      ...lesson,
      contentUpdated:
        ["encrypted-backup-privacy", "backup-media", "real-encryption"].includes(lesson.id)
          ? "2026-11-11"
          : ["1.5", "ops-documentation"].includes(lesson.id)
          ? "2026-10-16"
          : lesson.contentUpdated && lesson.contentUpdated > "2026-10-12"
          ? lesson.contentUpdated
          : "2026-10-12",
      notes: [...(lesson.notes ?? []), ...(addition.notes ?? [])],
      sources: [
        ...(lesson.sources ?? []),
        ...Array.from(new Set(readings)).map((key) => sources[key]),
      ],
      callouts: [
        ...(lesson.callouts ?? []),
        ...(addition.image
          ? [
              {
                kind: "important" as const,
                title: "Dedicated Debian images — downloads & verification",
                body: addition.image,
                url: sources.images.url,
              },
            ]
          : []),
      ],
    }
  })
}
