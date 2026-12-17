# BTC Pavao — Full Bitcoin Core Self-Custody Curriculum Verbatim Export

## Source Files, URL Structure & Corpus Metrics

- **Curriculum Version:** `v4.5` (Reference: `Bitcoin Core 31.1`, Last Technical Review: `2026-09-14`, Content Updated: `2026-12-07`)
- **Primary Canonical URL:** `/bitcoin-core/self-custody/` (Single-Page React Interactive Player with hash-based lesson deep links: `/bitcoin-core/self-custody/#lesson/<slug>` plus optional track query `?setup=vault-node#lesson/<slug>`)
- **Legacy Slug Redirect Map:** Supported via `legacyEnglishLessonSlugAliases` in `src/bitcoin-core-curriculum-player-en-data.ts` (including retired Croatian/v3 slug mappings).
- **Curriculum Structural Mapping (Why '18 Lessons' Maps to 19 Chapter Modules & 102 Step Lessons):**
  - In `v4.5`, the original 18-chapter syllabus expanded into **3 Parts (`First Principles`, `Master the Simple System`, `Advanced Spending Policies`)**, **19 Chapter Modules** (12 required Foundation & Single-Sig Milestones + 7 optional specialization/advanced chapters), and **102 individual lessons/steps** (**67 required primary lessons** + **35 optional lessons**).
- **Exact Source Files Powering `/bitcoin-core/self-custody/`:**
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/bitcoin-core-curriculum-en.tsx` (Player UI, navigation, hash routing)
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/bitcoin-core-curriculum-player-en-data.ts` (Phase registry, aliases, types)
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/bitcoin-core-curriculum-en-data.ts` (Core lesson/codeBlock/module schemas)
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/curriculum-milestones.ts` (12 required milestone definitions)
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/curriculum/part-1.ts` (Part I: First Principles — 27 lessons)
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/curriculum/part-2.ts` (Part II: Master the Simple System — 55 lessons)
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/curriculum/part-3.ts` (Part III: Advanced Spending Policies — 20 lessons)
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/curriculum/self-reliance.ts` (Mental models, callouts, counterarguments, scenario drills)
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/curriculum/article-enrichment.ts` (Essay cross-links & explanations merged via `enrichFromArticles`)
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/curriculum/image-practice.ts` (Debian `Vault` & `Node` track overrides/extensions)
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/components/curriculum-overview.tsx` (Course overview & syllabus accordion)
  - `/Users/pavao/Desktop/BtcPavao/btcpavao-github-io/src/components/curriculum-lesson.tsx` (Lesson renderer)
- **Total Lessons Exported:** 102 (67 required + 35 optional) across 19 chapters
- **Total Exported Word Count:** 60,616 words
- **Estimated Reading + Practice Time (sum of explicit lesson ranges):** 21.5 – 37.9 hours (1289–2274 minutes, excluding multi-hour IBD sync wait times)

---

## Chapter Index

- **Chapter 01 — Begin with the threat** (Part 1: First Principles · Milestone 01 · 5 lessons: 5 required, 0 optional)
- **Chapter 02 — Verify for yourself** (Part 1: First Principles · Milestone 02 · 6 lessons: 6 required, 0 optional)
- **Chapter 03 — Choose the foundation** (Part 1: First Principles · Milestone 03 · 7 lessons: 7 required, 0 optional)
- **Chapter 04 — Learn to control your computer** (Part 1: First Principles · Milestone 04 · 6 lessons: 6 required, 0 optional)
- **Chapter 05 — Start clean and verify** (Part 1: First Principles · Milestone 05 · 3 lessons: 3 required, 0 optional)
- **Chapter 06 — Prepare Debian and Core** (Part 2: Master the Simple System · Milestone 06 · 7 lessons: 6 required, 1 optional)
- **Chapter 07 — Operate one Core wallet** (Part 2: Master the Simple System · Milestone 07 · 13 lessons: 13 required, 0 optional)
- **Chapter 08 — Prove backup and recovery** (Part 2: Master the Simple System · Milestone 08 · 7 lessons: 7 required, 0 optional)
- **Chapter 09 — Separate node and signer** (Part 2: Master the Simple System · Milestone 09 · 6 lessons: 6 required, 0 optional)
- **Chapter 10 — Complete an offline payment** (Part 2: Master the Simple System · Milestone 10 · 2 lessons: 2 required, 0 optional)
- **Chapter 11 — Recover without the originals** (Part 2: Master the Simple System · Milestone 11 · 3 lessons: 3 required, 0 optional)
- **Chapter 12 — Maintain the setup** (Part 2: Master the Simple System · Milestone 12 · 3 lessons: 3 required, 0 optional)
- **Chapter 13 — Move to real Bitcoin** (Part 2: Master the Simple System · Optional Module · 7 lessons: 0 required, 7 optional)
- **Chapter 14 — Migrate from a hardware wallet and BIP39** (Part 2: Master the Simple System · Optional Module · 3 lessons: 0 required, 3 optional)
- **Chapter 15 — Optional extensions** (Part 2: Master the Simple System · Optional Module · 4 lessons: 0 required, 4 optional)
- **Chapter 16 — Decide whether to add authority** (Part 3: Advanced Spending Policies · Optional Module · 3 lessons: 0 required, 3 optional)
- **Chapter 17 — Learn the Core primitives** (Part 3: Advanced Spending Policies · Optional Module · 6 lessons: 0 required, 6 optional)
- **Chapter 18 — Build and recover policies** (Part 3: Advanced Spending Policies · Optional Module · 9 lessons: 0 required, 9 optional)
- **Chapter 19 — Optional interfaces and further work** (Part 3: Advanced Spending Policies · Optional Module · 2 lessons: 0 required, 2 optional)

---

# Part 1: First Principles

- **Phase Slug:** `first-principles`
- **Outcome:** Why Bitcoin Core?
- **Summary:** Understand trust, learn Linux through harmless experiments, then start clean. See why this course chooses Bitcoin Core on dedicated generic hardware.
- **Estimated Time:** Understand the foundation

## Chapter 01: Begin with the threat

### Lesson 1.1: Self-custody means control and understanding

- **Lesson ID:** `0.1`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/what-self-custody-really-means`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Diagram:** `system-xray`
- **Origin:** First-principles curriculum v4

**Summary**

Understand the decisions this course will teach you to make.

**Objective**

Understand the decisions this course will teach you to make.

**What You Learn / Do**

Understand the decisions this course will teach you to make.

**Why It Matters**

Custody means keeping the ability to spend while preventing someone else from taking it.

**Primary Risk / Failure Mode**

Buying equipment before understanding failure modes can leave the important risks untouched.

**Core Explanation**

Self-custody is not ownership of a gadget. Begin with the authority you control and the threats it must withstand. A private key is a secret that lets you authorize a Bitcoin payment. Self-custody means you take responsibility for protecting that authority and recovering it when equipment fails.

This course recommends Bitcoin Core on dedicated generic computers running Debian Stable. You will first understand why, then practice a simple encrypted single-sig wallet, and only then consider policies that need several signers. Single-sig means one signing key is sufficient for a particular payment.

The main path needs no real bitcoin. You will use Signet, a public practice network whose coins have no intended monetary value. Some advanced exercises use Regtest, a private test chain on which you create your own blocks.

You finish by being able to explain your choices and recover your wallet. A bigger collection of devices is not the goal. The goal is the simplest system that robustly covers your actual threats.

**Completion Checklist**

- [ ] I can distinguish possession of a key from a tested custody system.

**Key Takeaway:** Self-custody protects your ability to authorize payments and recover after failure. Choosing equipment comes after identifying the threats.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.2: Write your threat model before choosing a solution

- **Lesson ID:** `0.2`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/threat-model-before-tools`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `0.1`
- **Origin:** First-principles curriculum v4

**Summary**

Describe what you protect, what could go wrong and who needs to recover it.

**Objective**

Describe what you protect, what could go wrong and who needs to recover it.

**What You Learn / Do**

Describe what you protect, what could go wrong and who needs to recover it.

**Why It Matters**

A threat model is a short explanation of the failures your setup must withstand.

**Primary Risk / Failure Mode**

A plan that only imagines a remote hacker may overlook the lost password that actually defeats recovery.

**Core Explanation**

An attacker is someone deliberately trying to steal your signing authority or mislead you into spending. Accidental loss needs no attacker: a broken drive, forgotten passphrase or mistaken deletion can have the same final result.

Device compromise means an attacker controls enough of a computer to undermine its intended job. Malware is malicious software; physical access means someone can handle, replace or modify your machine or media. A supply-chain attack happens before you receive or install something, for example by substituting a modified device or download.

Phishing is a deceptive message or website that asks you to reveal a secret or approve the wrong action. Vendor failure is the loss of a company or service you depend on. Software continuity risk is the possibility that, years later, the program, format knowledge or compatible equipment needed for recovery is difficult to obtain.

Operational error is your own procedure going wrong: selecting the wrong wallet, losing track of an old backup or approving the wrong recipient. Inheritance and recovery risk concerns the person who must act if you are unavailable. Include fire, flood, theft and a long period without maintenance.

**Guided Steps**

#### Step 1 (`assets-horizon`): Name the asset and the time horizon

- Write the purpose of this wallet: practice, frequent payments or long-term savings. Choose a review horizon and identify who must recover it if you cannot. Do not record a balance, key or passphrase on this website.
- Write what failure you could tolerate: one lost computer, one destroyed location, an absent family member, or an attacker with temporary physical access.

- **Expected Result:** A short private record describes the wallet purpose, likely failures and recovery person.
- **Troubleshooting / Help:** Use a concrete event, such as a broken disk or a lost password. If you cannot say which part of your plan survives it, write down that gap before choosing another device.

#### Step 2 (`rank-threats`): Rank the failures

- List deliberate attacks separately from accidents. Include malware, physical access, supply-chain substitution, phishing, vendor disappearance, incompatible software, human error and inheritance.
- Select the few plausible failures your setup must survive. Beside each, write the control you propose and what new work that control creates.

- **Expected Result:** Every proposed protection has a named threat and an operational cost.
- **Troubleshooting / Help:** Use a concrete event, such as a broken disk or a lost password. If you cannot say which part of your plan survives it, write down that gap before choosing another device.

#### Step 3 (`revisit`): Set the review trigger

- Record an annual review date and earlier triggers: a major balance change, suspected compromise, relocation or a new recovery person.

- **Expected Result:** You know when to reassess the plan instead of collecting more equipment automatically.
- **Troubleshooting / Help:** Use a concrete event, such as a broken disk or a lost password. If you cannot say which part of your plan survives it, write down that gap before choosing another device.

**Notes**

- Separate the probability of becoming a target from the difficulty of compromising your chosen device. A product purchase, customer record or public disclosure may identify a likely Bitcoin owner before any technical attack begins. Ask what an attacker knows about you, how they learn it, and what gain makes the effort worthwhile.

**Key Takeaway:** Your threat model names the failures you need to survive, the people who might attack you and the people who must be able to recover.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Hardware Wallets Are an Economic Security Failure](/bitcoin-core/hardware-wallets-are-an-economic-security-failure/)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.3: Make the remaining trust visible

- **Lesson ID:** `trust-and-verification`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/trust-and-verification`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 4–6 min
- **Prerequisites:** `0.2`

**Summary**

Name an assumption, then name a check that can test it.

**Objective**

Name an assumption, then name a check that can test it.

**What You Learn / Do**

Name an assumption, then name a check that can test it.

**Why It Matters**

You can reduce unnecessary trust without pretending that all trust disappears.

**Primary Risk / Failure Mode**

A reassuring label can conceal the people and software on which your setup depends.

**Core Explanation**

Trust means depending on something you have not fully established yourself. Verification means performing a specific check and understanding its limits. Your threat model names the failures you want to withstand.

Attack surface is the set of ways something can interact with or undermine your system: software, network services, files, devices and people. Operational complexity is the work needed to use, maintain and recover it correctly.

Write one assumption from your threat model beside a check: “I depend on this backup being usable; I will restore and sign from it.” A familiar filename proves less. Ask what the check leaves untested too.

**Counterargument / Objection**

- **Objection:** Bitcoin is open-source software you can verify yourself, so calling self-custody a trust problem makes it sound no different from trusting a bank.
- **Response:** Open code removes institutional custody of your keys, not every layer of trust. You still rely on the hardware chips you cannot destructively inspect, the compiler and OS binaries that built your tools, and your own discipline when checking hashes or storing passphrases. Naming those remaining trust points lets you bound them instead of pretending they are zero.

**Completion Checklist**

- [ ] I can name one trust assumption, one check and the limit of that check.

**Key Takeaway:** Minimize unnecessary trust and make remaining trust visible.

**Sources & Internal/External References**

- [Core 31.1 · wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed.

---

### Lesson 1.4: Complexity has a security and economic cost

- **Lesson ID:** `0.3`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/security-is-a-process`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `trust-and-verification`
- **Origin:** First-principles curriculum v4

**Summary**

Add a component only when it solves a named problem.

**Objective**

Add a component only when it solves a named problem.

**What You Learn / Do**

Add a component only when it solves a named problem.

**Why It Matters**

Time, maintenance and correct recovery are scarce resources.

**Primary Risk / Failure Mode**

Extra steps can introduce more ways to make a mistake than they remove.

**Core Explanation**

Security complexity is a cost. Add complexity only when it solves a threat that actually exists. Another device needs storage and maintenance; another program needs verification and future compatibility; another secret needs its own recovery plan.

Consider a second backup in another location. It addresses loss of the first location. Consider instead a second required signer: it changes who can authorize a payment. Those are different problems, even if both arrangements happen to involve two objects.

For every proposed layer, finish this sentence: “I am adding this because it prevents ___, and I will maintain it by ___.” If you cannot complete both parts, leave it out until you can.

**Notes**

- Count attention as well as equipment. Three unfamiliar update procedures, three backup formats and a recovery process you avoid rehearsing consume a finite maintenance budget. Compare the extra threat covered by a layer with the extra opportunities for mistakes over the whole life of the setup.

**Completion Checklist**

- [ ] I can name the threat addressed by every component in my proposed setup.

**Key Takeaway:** Each extra component brings work and possible failure. Add it only when it addresses a specific weakness in your existing plan.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Single-Sig and Multisig from First Principles](/bitcoin-core/single-sig-and-multisig-from-first-principles/)
- [The Hardware Wallet Detour](/bitcoin-core/the-hardware-wallet-detour/)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.5: Bitcoin custody does not scale like a gold vault

- **Lesson ID:** `custody-economics`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/custody-economics`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `0.3`
- **Diagram:** `supply-chain-targeting`
- **Origin:** Author’s security and economic reasoning; no hardware price or attack-cost estimate asserted

**Summary**

Separate the value at risk from the price of the equipment.

**Objective**

Separate the value at risk from the price of the equipment.

**What You Learn / Do**

Separate the value at risk from the price of the equipment.

**Why It Matters**

Protecting more value can change the adversary without requiring proportionally more machinery.

**Primary Risk / Failure Mode**

Expensive hardware can create confidence without addressing the actual attack.

**Core Explanation**

More physical gold can mean more space, heavier transport, stronger storage and additional people to guard or verify it. Its physical custody costs can grow with the quantity. Gold must also be assayed: tested to establish that it is what the seller claims.

Bitcoin is controlled through information. An ordinary used computer can create signatures for a small balance or a large one; it does not need more computing power because the coins are worth more. The physical security of devices and backups still matters, but hardware cost does not need to grow in proportion to the balance.

A larger balance may attract a more capable attacker, justify different physical arrangements or require shared authority. Revisit the threat model when value changes. Do not infer the number of signers or the price of a device directly from a BTC amount.

**Counterargument / Objection**

- **Objection:** If you hold serious savings, relying on one generic single-sig computer instead of a multi-device vault is reckless.
- **Response:** Higher value raises what an attacker is willing to spend if they identify you, and it increases the consequences of a mistake. It does not automatically make expensive specialized devices safer. Adding unmaintained devices or complex quorums often increases the chance that you or your heirs fail a recovery faster than it reduces theft risk.

**Scenario Drill (`drill-threat-before-gear`)**

- **Prompt:** Before writing down what failures he needs to survive or who should recover the funds if he is hospitalized, Bob orders three different hardware wallets online to his home address because influencers call that 'serious security.'
- **Question:** What fundamental mistake did Bob make before opening a single box?
  - `price`: He should have bought a fourth backup device in case one screen breaks. — *Adding more specialized devices multiplies supply-chain exposure and maintenance complexity without fixing an undefined threat model or missing recovery plan.*
  - `order` **[CORRECT]**: He created Bitcoin-buyer metadata and device dependencies before defining his threats, tolerable failures, and recovery person. — *Exact diagnosis. Hardware purchases cannot compensate for an absent threat model or missing recovery plan—and buying dedicated devices to a home address creates targeting metadata from day one.*
  - `custody`: He forgot to engrave his exchange login password on steel alongside the seed. — *Exchange credentials have nothing to do with protecting self-custodied Bitcoin keys or defining recovery dependencies.*

**Notes**

- A useful simplified attacker model is expected recoverable reward multiplied by probability of success, minus the cost of the attempt. The reward is what that attack could actually reach, not automatically the total value stored by every customer. A product category that concentrates likely targets can change the calculation. This is a way to reason about incentives, not a measured forecast of any particular attack.

**Key Takeaway:** A larger Bitcoin balance can change your threats without requiring proportionally more powerful or expensive signing hardware.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Hardware Wallets Are an Economic Security Failure](/bitcoin-core/hardware-wallets-are-an-economic-security-failure/)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

## Chapter 02: Verify for yourself

### Lesson 1.6: Bitcoin Core is a wallet and your own verifier

- **Lesson ID:** `2.1`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/what-is-bitcoin-core`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `custody-economics`
- **Origin:** First-principles curriculum v4

**Summary**

Understand the two jobs bundled in Bitcoin Core.

**Objective**

Understand the two jobs bundled in Bitcoin Core.

**What You Learn / Do**

Understand the two jobs bundled in Bitcoin Core.

**Why It Matters**

Controlling a key and independently checking a payment answer different questions.

**Primary Risk / Failure Mode**

A wallet can display information obtained from someone else without checking every consensus rule itself.

**Core Explanation**

The wallet keeps the information needed to receive and authorize payments. The node downloads Bitcoin data and checks it against consensus rules: the rules that determine which transactions and blocks it will accept.

A full validating node checks the chain locally. Bitcoin Core therefore gives you a wallet and a verifier in the same maintained project. We start here to understand Bitcoin through fewer additional layers. Core still depends on its implementation, your operating system and hardware. Its graphical application runs both; you do not need a separate server program just to use its windows and menus.

The jobs can also be separated. An online computer can validate and prepare payments without having private keys. An offline computer can hold the keys and sign a prepared payment without downloading the blockchain.

**Key Takeaway:** Bitcoin Core combines wallet functions with your own verifier of Bitcoin’s rules.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Bitcoin Core 31.1: offline signing tutorial](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.7: Verification belongs inside the custody model

- **Lesson ID:** `own-node`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/your-node-matters-first-to-you`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `2.1`
- **Diagram:** `spv-vs-own-node`
- **Origin:** First-principles curriculum v4

**Summary**

Explain what your own node adds to control of a private key.

**Objective**

Explain what your own node adds to control of a private key.

**What You Learn / Do**

Explain what your own node adds to control of a private key.

**Why It Matters**

You need to establish that the payment you received satisfies the rules you enforce.

**Primary Risk / Failure Mode**

A third party can misreport your balance, omit information or tell you that an invalid payment is acceptable.

**Core Explanation**

If you received a gold bar, holding it would not establish its purity. With Bitcoin, holding a private key does not establish that someone has actually paid you. Your node is the tool that checks the payment against Bitcoin’s rules.

This course treats independent verification as part of custody: I control the signing keys, and I verify the Bitcoin I receive. The online Core node checks the chain; the offline signer protects spending authority.

Your node validates for you. It does not give you control over other people’s rules or create extra bitcoin. Its practical value is the independence of the information on which you act.

**Key Takeaway:** Your node tells you what it has independently validated, instead of asking another wallet service to define your view of Bitcoin.

**Sources & Internal/External References**

- [Bitcoin whitepaper: verification and network rules](https://bitcoincore.org/bitcoin.pdf)
- [Bitcoin Core 31.1: offline signing tutorial](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.8: Electrum: the trade for an instant start

- **Lesson ID:** `1.3`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/electrum-workflow-and-security-assumptions`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Electrum history and architecture; website checked 2026-09-13` | **Estimated Time:** 8–12 min
- **Prerequisites:** `own-node`
- **Diagram:** `spv-vs-own-node`
- **Origin:** First-principles curriculum v4

**Summary**

Understand the convenience and dependencies of a server-assisted wallet.

**Objective**

Understand the convenience and dependencies of a server-assisted wallet.

**What You Learn / Do**

Understand the convenience and dependencies of a server-assisted wallet.

**Why It Matters**

A faster first screen can conceal a different verification model.

**Primary Risk / Failure Mode**

Server queries can reveal wallet-related activity; the client is not doing the same full validation as Core.

**Core Explanation**

Electrum was created by Thomas Voegtlin in November 2011. It offered a useful answer to a real inconvenience: people wanted to use a wallet without waiting for the reference client to download the chain.

Electrum asks servers that index Bitcoin data for the information it needs. It checks headers and proofs that transactions are included in blocks, a method called simplified payment verification, or SPV. That is different from independently validating all of the chain’s transaction rules.

The server can learn which addresses or related script identifiers the client asks about, depending on configuration and use. Running your own server backed by your own node changes those assumptions, but adds another service to operate.

Electrum is capable software. The historical lesson here is the decision: immediacy was obtained by changing where information comes from and how it is checked. This course chooses patience and local verification as its starting point.

**Counterargument / Objection**

- **Objection:** SPV clients verify block headers and Merkle inclusion proofs locally while keeping keys in your wallet, so downloading hundreds of gigabytes changes nothing for key safety.
- **Response:** Header verification confirms proof-of-work commitment, not that the transactions in the chain obeyed every consensus rule, and querying third-party servers leaks which addresses belong together. Running your own node takes initial bandwidth once; in return, your wallet never asks an outside server whether you were actually paid.

**Key Takeaway:** Electrum’s quick start relies on servers and a different verification model. Convenience changes your dependencies and privacy exposure.

**Sources & Internal/External References**

- [Electrum: November 2011 origins and server architecture](https://electrum.org/)
- [Electrum: server trust and privacy](https://electrum.readthedocs.io/en/latest/faq.html)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.9: Initial block download is a feature of sovereignty

- **Lesson ID:** `ibd-separation`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/ibd-does-not-block-wallet-learning`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `1.3`
- **Origin:** First-principles curriculum v4

**Summary**

Put the initial wait in the context of decades of custody.

**Objective**

Put the initial wait in the context of decades of custody.

**What You Learn / Do**

Put the initial wait in the context of decades of custody.

**Why It Matters**

Independent verification has a startup cost that can be small compared with the life of the system.

**Primary Risk / Failure Mode**

Rushing to fund an unfamiliar wallet is more consequential than waiting for its node.

**Core Explanation**

Initial block download, or IBD, is the first process of downloading and validating the chain. Think of laying foundations for a house you intend to use for decades. The time spent establishing your own view of Bitcoin is part of what you are building.

Bitcoin’s declining block subsidy extends issuance for more than a century after the genesis block. A custody plan can also outlast a career. Against that horizon, the hours or days your computer needs for its first synchronization deserve a different perspective from the wait for a shopping app.

While the node works, write your threat model, create empty test wallets, understand encryption, rehearse backups and prepare an offline signer. Receiving and spending exercises wait for the online node to catch up. You do not need to put serious capital into the system to learn it.

**Vault & Node Track Overview (`Node`): Read the sync status on the online computer**

- With Core running, open Settings → Bitcoin Core Status. Compare the number of block headers the Node knows about with the blocks it has validated. Network Status tells you whether the computer has a connection. Bitcoin Core Status tells you how far validation has progressed.

- **Expected Result:** You can tell whether Core is catching up before using the wallet’s displayed balance.

**Key Takeaway:** Initial block download is an investment in independent verification. Use that time to learn recovery and prepare the rest of your system.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Bitcoin Core 31.1: subsidy halving and eventual zero subsidy](https://github.com/bitcoin/bitcoin/blob/v31.1/src/validation.cpp)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.10: Keep the verification work you have already done

- **Lesson ID:** `core-not-server`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/core-is-neither-a-server-nor-useless`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `ibd-separation`
- **Origin:** First-principles curriculum v4

**Summary**

Understand why a new installation need not mean downloading every block again.

**Objective**

Understand why a new installation need not mean downloading every block again.

**What You Learn / Do**

Understand why a new installation need not mean downloading every block again.

**Why It Matters**

Your own checked block data can be reused when you move to replacement hardware.

**Primary Risk / Failure Mode**

Copying a whole data directory blindly also transfers trust in databases, settings and possibly wallets.

**Core Explanation**

Blocks are reusable data. When replacing a node, you can transfer your own block files and have a new Core installation rebuild its indexes and validation state. This trades local disk work for downloading the same data again.

The migration exercise in Part II deliberately separates block files from wallet backups, configuration and chainstate. Chainstate is a database of the current spendable outputs. Copying it imports that state; rebuilding it from blocks establishes it again under the new installation’s validation process.

A pruned node has deleted old block files after checking them. It cannot supply history it no longer has. The detailed exercise explains that limitation before you choose a migration method.

**Key Takeaway:** The graphical Bitcoin Core application includes a node. Its validated block data can be reused when moving your own installations.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.11: One chain, several offline signers

- **Lesson ID:** `2.5`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/why-the-signer-does-not-need-the-blockchain`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `core-not-server`
- **Diagram:** `one-node-many-signers`
- **Origin:** First-principles curriculum v4

**Summary**

Explain why a signer needs no synchronized blockchain.

**Objective**

Explain why a signer needs no synchronized blockchain.

**What You Learn / Do**

Explain why a signer needs no synchronized blockchain.

**Why It Matters**

Signing authority and chain validation are separate jobs.

**Primary Risk / Failure Mode**

Requiring every signer to synchronize adds work and network exposure to a job that does not need either.

**Core Explanation**

An offline signer creates and holds private keys, then signs a prepared payment. A partially signed Bitcoin transaction, or PSBT, carries the transaction and supporting information between the online computer and the signer.

The online node follows the chain, identifies spendable coins, prepares the transaction and broadcasts the completed result. The offline computer checks the PSBT and authorizes it. Five offline signers do not require five copies of the blockchain.

Offline does not mean unable to check anything. The signer must review the recipient, amount, fee and change. Its software can check the supplied transaction data, but an isolated machine cannot independently know the latest chain tip. That current view belongs to your online node.

**Vault & Node Track Overview (`Vault and Node`): Follow the work across the two desktops**

- Node stores and validates the blockchain. Its watch-only wallet can find payments and prepare a proposal. Vault holds the signing wallet in a private RAM session. It uses the transaction and supporting data in the PSBT to sign offline. Return the signed file to Node for broadcast.

- **Expected Result:** Point to the computer that can approve a spend and the computer that can report a block confirmation.

**Scenario Drill (`drill-signer-no-chain`)**

- **Prompt:** Alice maintains one synced online Bitcoin Core node and keeps her signing wallet on a separate offline Debian laptop. Once a month, she plugs an Ethernet cable into the offline laptop 'for five minutes' so its wallet can catch up with blocks before she signs a transaction.
- **Question:** Why does plugging the offline signer online defeat the entire architecture?
  - `bandwidth`: It wastes home internet bandwidth by downloading the same blocks twice. — *Duplicate bandwidth is trivial compared to what actually broke: the signer no longer has an air-gapped boundary.*
  - `boundary` **[CORRECT]**: The signer never needs blocks to sign a PSBT, and connecting it exposes private keys and passphrases to a networked OS. — *Correct. The online node supplies transaction inputs and UTXO context inside the PSBT. Connecting a signer holding private keys exposes it to network-borne attacks for zero signing benefit.*
  - `format`: Bitcoin Core refuses to sign PSBTs if the offline machine has synced blocks. — *Core can sign whether synced or not; the danger is exposing an isolated signing environment to a live network.*

**Key Takeaway:** A signer needs keys and transaction information, not a synchronized chain. The online node supplies and checks the chain context.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: offline signing tutorial](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Bitcoin Core 31.1: PSBT workflow](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/psbt.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

## Chapter 03: Choose the foundation

### Lesson 1.12: Why this course starts with general-purpose hardware

- **Lesson ID:** `1.1`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/hardware-wallet-as-a-tradeoff`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `2.5`
- **Diagram:** `supply-chain-targeting`
- **Interactive Widget:** `dependency-footprint`
- **Origin:** Moved from legacy module 1

**Summary**

Follow the category-level argument from the malware problem to the recommended alternative.

**Objective**

Follow the category-level argument from the malware problem to the recommended alternative.

**Why It Matters**

A real security problem does not establish that a particular product category is the best long-term solution.

**Primary Risk / Failure Mode**

Specialization identifies likely Bitcoin users and adds device, firmware and vendor dependencies.

**Core Explanation**

I recommend dedicated generic hardware because it is replaceable, widely available and lets you choose the operating system and software. Recovery should not require one wallet-device manufacturer to remain in business.

A clean Linux computer gives us software we can inspect and documented operations we can repeat. Commodity hardware still has firmware and supply-chain trust; inspectable software does not make every chip verifiable. Dedicated signing appliances can constrain interaction, but add their own firmware, vendor and recovery dependencies.

Use a supported ordinary computer, dedicate it to the task and keep the installation small. The argument is continuity and visible trust. The examples below explain particular failure classes; they are additional reading, not a reason to act from fear.

**Callouts**

> **[WARNING] Coldcard: a five-year seed-generation failure**
> Coinkite reports weak secret generation in firmware from 2021 to July 2026, despite publicly available source. Entropy means unpredictability: a wallet needs enough of it to make guessing its starting secret infeasible. Independent analysis traced a firmware integration error that used a predictable software generator where hardware randomness was expected. Fixed firmware became available, but updating does not repair secrets already generated by affected versions. The advisory explains the affected versions and migration requirements. ([Link](https://blog.coinkite.com/coldcard-mk3-seed-generation-warning/))

> **[WARNING] Ledger: customer records became targeting information**
> Ledger disclosed a 2020 breach of its customer database and later reported sustained phishing against customers. The leaked information included contact and order details. This was a customer-data breach, separate from extracting keys from a device. It illustrates how buying a security product can create another route for attackers to reach its owner. ([Link](https://www.ledger.com/blog/update-efforts-to-protect-your-data-and-prosecute-the-scammers))

> **[WARNING] Trezor: an attacker impersonated support**
> Trezor reported that its third-party support portal was accessed without authorization on January 17, 2024. Its initial report said the intruder contacted 40 users asking for recovery secrets; at that point, its review had found no secrets sent by those users. The incident concerned access to support conversations, not extraction of keys from a Trezor device. ([Link](https://forum.trezor.io/t/security-alert-update/15204))

> **[WARNING] BitBox: a marketing provider exposed a customer audience**
> In July 2022, Shift Crypto disclosed an unauthorized download of email lists from ActiveCampaign, its marketing service. Exposed fields included email addresses, names or aliases and IP addresses. An August update reported phishing that it considered likely related. This was a third-party data breach, not a compromise of the BitBox02 device or BitBoxApp. ([Link](https://blog.bitbox.swiss/en/data-breach-of-marketing-platform-activecampaign/))

**Counterargument / Objection**

- **Objection:** Commodity laptops have opaque BIOS/UEFI firmware, management engines, and factory supply chains just like any other computer.
- **Response:** True—no off-the-shelf hardware is free of supply-chain trust. The difference is economic targetedness. Out of 100 ordinary laptops in a supply chain, maybe one will ever hold Bitcoin; out of 100 hardware wallets, 100 are headed to someone who holds Bitcoin. With limited resources, an attacker gets a far better return focusing supply-chain or firmware exploits on dedicated hardware wallets than on generic computers—before even counting Bitcoin-buyer lists, recognizable packaging, or tying recovery over decades to a single niche manufacturer.

**Notes**

- Hardware wallets addressed a real problem: private keys on everyday computers can be exposed to malware. The comparison in this course is between a specialized Bitcoin device and a dedicated generic computer with a clean Linux installation and Bitcoin Core.
- I recommend the second architecture. A Bitcoin-specific device makes its intended use legible to a seller, shipping provider or attacker who encounters it. A generic laptop is bought for many purposes. Its model alone gives much less evidence that its owner will store Bitcoin keys.
- That difference changes the economics of targeting. A list of wallet-device customers concentrates likely cryptocurrency users in one place. Finding a similarly relevant set of buyers among ordinary-computer customers takes additional information. This is an architectural judgment about target selection, not a measured claim that all attacks on generic hardware cost more.
- Even a perfectly manufactured hardware wallet retains that specialization. Its category also adds a manufacturer’s firmware, update process, component choices, recovery interface and continuity. Closed secure elements, where used, can make some physical attacks harder while limiting what an outsider can inspect. Checking software source cannot establish that a particular physical unit matches it.
- These are the reasons hardware wallets are outside the recommended path. The incident examples below illustrate separate failure classes; they are not the foundation of the argument. We criticize the architecture and incentives, not the people who use these devices.
- Hardware inspection is a separate problem. A backdoor is a hidden way to bypass the intended protection. Checking a downloaded program against a published fingerprint is cheap and repeatable. That establishes a file match, not the absence of malicious code. Establishing what every chip actually does can require specialist equipment and destructive examination. Research has demonstrated chip modifications that evade optical inspection. Reading published source code, checking a seal or using attestation, a device-authenticity check, cannot prove that all the hardware is free of backdoors. This limitation applies to ordinary computers too.
- Attack and review have different economics. A thief can profit directly from a weakness. Preventing that loss requires someone to fund skilled reviewers, equipment and time. Public source code makes review possible; it does not tell us whether the relevant code path and the shipped device were examined thoroughly. The Coldcard case below shows why we do not equate available source with completed security review.
- Some institutional custody systems use tools quite different from retail hardware wallets. Coinbase's 2025 annual report, for example, describes proprietary software and hardware security modules for cold-storage custody. A hardware security module is a specialized device for protecting cryptographic keys within a larger system. Security work on an institution's own system does not tell us how thoroughly a consumer product has been reviewed. A claim about review quality needs evidence of the work actually performed.
- Distinguish three questions: can an attacker identify likely Bitcoin users, can they get malicious hardware or software to those users, and can the recipient detect it? A clean firmware check answers a narrower question than physical inspection. For each proposed safeguard, name which of these questions it addresses; do not let a check in one layer stand in for all three.

**Key Takeaway:** Bitcoin-specific devices identify a likely use and add vendor dependencies. This course therefore chooses dedicated generic Linux hardware and Core.

**Sources & Internal/External References**

- [Core 31.1 · Offline signing](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Tails · Hardware and firmware limitations](https://tails.net/doc/about/warnings/index.en.html#untrusted_computer)
- [Bitcoin Core · Hardware Wallet Interface](https://github.com/bitcoin-core/HWI)
- [Coinkite · Coldcard seed-generation advisory (2026)](https://blog.coinkite.com/coldcard-mk3-seed-generation-warning/)
- [Coldcard · Public firmware repository and security advisory](https://github.com/Coldcard/firmware)
- [Wizardsardine · Coldcard entropy failure: technical analysis](https://wizardsardine.com/blog/coldcard-vuln-deep-dive/)
- [Ledger · Customer-data breach and phishing follow-up](https://www.ledger.com/blog/update-efforts-to-protect-your-data-and-prosecute-the-scammers)
- [Trezor · Support-portal incident, January 2024](https://forum.trezor.io/t/security-alert-update/15204)
- [Becker et al. · Hardware Trojans and limits of chip inspection (CHES 2013)](https://www.iacr.org/archive/ches2013/80860203/80860203.pdf)
- [Coinbase · 2025 Form 10-K: custody software and hardware security modules](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm)
- [BitBox · ActiveCampaign data breach and phishing update, 2022](https://blog.bitbox.swiss/en/data-breach-of-marketing-platform-activecampaign/)
- [Hardware Wallets Are an Economic Security Failure](/bitcoin-core/hardware-wallets-are-an-economic-security-failure/)
- [The Hardware Wallet Detour](/bitcoin-core/the-hardware-wallet-detour/)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.13: Generic hardware, dedicated Debian, Bitcoin Core

- **Lesson ID:** `1.5`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/core-as-a-tool-not-an-identity`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `1.1`, `0.2`
- **Origin:** Moved from legacy module 1

**Summary**

Choose the same simple foundation for the online node and offline signer.

**Objective**

Choose the same simple foundation for the online node and offline signer.

**Why It Matters**

An ordinary computer can be replaced without returning to a Bitcoin-device manufacturer.

**Primary Risk / Failure Mode**

Using the signer for unrelated daily activity defeats the point of a dedicated environment.

**Core Explanation**

Use an ordinary supported laptop or desktop, reserve it for Bitcoin and install Debian Stable. Debian is the Linux distribution used throughout this course: an operating system maintained independently of a wallet-device vendor. Keep the installed software to what the task needs.

The online machine runs Bitcoin Core to verify the chain and coordinate payments. The offline machine also runs Debian Stable and Bitcoin Core, but stays disconnected after preparation. It holds an encrypted wallet and signs transferred PSBT files.

Buying generic hardware avoids declaring a Bitcoin-specific use through the product itself. This reduces a particular targeting signal; it is not a promise that an ordinary computer cannot be attacked. The bounded limitations lesson covers the remaining operating-system, firmware and physical risks.

Tails is an optional live operating system started from USB. Consider it later if resetting operating-system state between sessions addresses a threat you actually have. The default signer in this course is a persistent Debian installation.

**Callouts**

> **[IMPORTANT] Dedicated Debian images — downloads & verification**
> Bitcoin Core Vault v0.9.0 handles offline wallet work and GPG backups. Node v0.1.0-rc.4 runs the online node. Each release publishes its build records and the scope of its verification. The downloads guide shows each current release’s signature status and the available checks for its ISO and checksum list. ([Link](/bitcoin-core/debian-images/))

**Vault & Node Track Overview (`Vault and Node`): What survives a restart?**

- On an installed Node, the blockchain and watch-only wallet persist. On an installed Vault, the operating system persists and the private session starts fresh. Before you turn Vault off, save the signing-wallet backup to separate media.
- **Link:** [Rehearse a fresh Vault session](/bitcoin-core/self-custody/?setup=vault-node#lesson/prepare-offline-signer)

**Counterargument / Objection**

- **Objection:** A full Linux distribution has millions more lines of code than a minimal hardware-wallet firmware, which means a vastly larger attack surface.
- **Response:** Total lines of code sitting idle on disk are not the same as reachable attack surface. A dedicated Debian signer has no browser, no email client, no everyday software, and no network connection after setup—only verified Bitcoin Core signing PSBTs across a controlled boundary. Comparing a hardened gadget against an everyday laptop full of software compares the wrong two systems.

**Notes**

- The economic argument concerns finding worthwhile targets. When a product already identifies likely cryptocurrency users, an attacker can spend less effort separating them from unrelated customers. A generic computer has many possible uses, so its purchase supplies less of that information. This can raise the effort needed to identify Bitcoin victims; it does not establish a universal cost advantage for every attack. Ordinary computers are also valuable targets for widespread malware.
- The risk continues after delivery. Customer records, branded support messages and update instructions can give criminals ways to approach the owner. Phishing means impersonating a trusted source to obtain a secret or induce a harmful action. Social engineering is the broader practice of manipulating a person into helping an attacker. A fake support agent asking for recovery words attacks the owner even when the device keeps its keys isolated.
- We therefore leave retail hardware wallets out of this curriculum's savings setup. Their dedicated signing controls can simplify use, but they do not remove the purchase signal, vendor relationship or hardware-verification problem. Our choice avoids those Bitcoin-specific dependencies while accepting the work of maintaining a dedicated Linux computer. Verify the software, keep the signer offline, control physical access and rehearse recovery.

**Key Takeaway:** Generic hardware helps conceal the purpose of the purchase; dedicating it to Bitcoin keeps everyday applications outside the signing environment.

**Sources & Internal/External References**

- [Core 31.1 · Wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Core 31.1 · Offline signing](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Tails · Hardware and firmware limitations](https://tails.net/doc/about/warnings/index.en.html#untrusted_computer)
- [Bitcoin Core · Hardware Wallet Interface](https://github.com/bitcoin-core/HWI)
- [Ledger · Customer-data breach and phishing follow-up](https://www.ledger.com/blog/update-efforts-to-protect-your-data-and-prosecute-the-scammers)
- [Bitcoin Self-Custody Got Weird. It’s Time to Simplify It.](/bitcoin-core/bitcoin-self-custody-got-weird/)
- [Download Vault and Node Debian images and verification files](/bitcoin-core/debian-images/)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.14: BIP39: a readable root secret and its backup consequences

- **Lesson ID:** `1.4`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/bip39-cryptography-and-backup-model`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `BIP 39` | **Estimated Time:** 8–12 min
- **Prerequisites:** `1.5`
- **Interactive Widget:** `checksum-entropy`
- **Origin:** Moved from legacy module 1

**Summary**

Separate a root recovery secret from an encrypted wallet backup.

**Objective**

Separate a root recovery secret from an encrypted wallet backup.

**What You Learn / Do**

Words preserve secret material, but not the full instructions for using it. A derivation path identifies a route through the family of keys; a script type specifies the rules for spending. Recovery may also need account choices or a multisig policy, the rule identifying which participants must sign. BIP44 describes one set of account and path conventions. An output descriptor is a text description of addresses and spending rules that can preserve this information alongside the keys.

**Why It Matters**

More backup copies should not automatically mean more places holding an exposed spending secret.

**Primary Risk / Failure Mode**

Every readable, unencrypted copy of a seed phrase is another place where its root secret can be discovered.

**Core Explanation**

BIP39 describes a way to encode wallet seed entropy as words plus a checksum, then derive a seed from those words and an optional passphrase. The proposal is dated September 10, 2013, and lists Marek Palatinus, Pavol Rusnak, Aaron Voisine and Sean Bowe as authors. Its history is connected to the early Trezor ecosystem and the need for human-readable recovery. Trezor dates the official launch of its Model One to July 29, 2014; the proposal predates that product launch.

The cryptography is not “broken.” The custody question is what happens when the root secret becomes a readable backup. A plain copy on paper or metal improves recovery redundancy while creating another location at which that same secret can be exposed. A BIP39 passphrase can add protection, but also creates another essential recovery dependency.

This course instead backs up the encrypted Bitcoin Core wallet file and keeps its encryption passphrase separately. The file includes wallet keys and descriptors—the instructions describing the wallet’s addresses and spending conditions—along with wallet metadata present when the backup was made. It is broader than a mnemonic root secret, but does not contain future edits or replace your recovery instructions.

Redundancy and secret exposure should not have to be the same thing. Copies of an encrypted wallet can survive separate device or location failures without putting readable private keys at each location. Core protects the keys used to approve payments. To keep the whole backup private, I recommend a GPG layer with its own passphrase. One layer means three items to preserve separately and redundantly: the final encrypted file, the GPG passphrase and the Core passphrase. The backup-privacy lesson explains the procedure.

The recommendation follows the whole architecture: generic hardware, Linux, Core and tested encrypted file recovery. BIP39 is not the long-term recovery foundation taught here.

**Key Concepts**

- BIP39's checksum, a short error-detection code, catches some transcription mistakes but cannot correct them. Twelve words have a 4-bit checksum; 24 words have 8 bits.
- Every BIP39 passphrase produces a valid seed. A typo can therefore open a different, empty wallet instead of producing an incorrect-password error.
- The words contain no version or wallet-layout marker. They depend on the chosen wordlist, and translating them changes the resulting seed. The conversion is one-way: an arbitrary existing Core starting secret cannot simply be written as equivalent BIP39 words.
- BIP32 key derivation does not require a BIP39 word list. Core's file backup and its encryption password are the recovery components used in this course.

**Callouts**

> **[WARNING] Recovery words are a secret**
> Someone with BIP39 words and any required additional passphrase can derive the wallet's keys. Keep them out of messages, screenshots and websites. The linked essay explains why this course chooses file-based recovery. ([Link](/bitcoin-core/bip39-made-the-wrong-thing-human-readable/))

**Warnings**

- Do not create a BIP39 mnemonic as an additional backup for this Bitcoin Core wallet.

**Counterargument / Objection**

- **Objection:** Twenty-four BIP39 words stamped in steel recover across dozens of wallets and survive forever without worrying about software file formats.
- **Response:** That portability comes with a steep trade: every backup copy becomes a plaintext bearer secret unless you add a separate passphrase that still loses descriptor and label metadata. Encrypting Core’s wallet.dat (and optionally wrapping it in GPG) lets you replicate copies across locations while keeping the spending passphrases completely separate.

**Notes**

- A complete wallet snapshot is not a backup of the entire custody setup. It does not supply a forgotten password, separate instructions, another participant's private keys, records kept in a different wallet, or changes made after the backup. Keep the recovery guide and password separately recoverable, refresh backups when the wallet changes, and test restoration. The node's public blockchain data can be downloaded again.
- Core's wallet encryption protects private key material; it does not encrypt all wallet metadata. Treat the backup as private financial information even when locked. A generic filename is not protection against someone who examines the file. Keep the private-key backup off the online computer and never upload it to this website.
- We favor Core's long-running wallet-backup approach and its public development and review process. File formats and wallet features have changed over time, so test restoration with the version and wallet you actually use. Correctly generated BIP39 words can have strong randomness. Our objection is to treating them as the whole recovery plan and adding a recovery-word workflow that this Core setup does not need.

**Completion Checklist**

- [ ] I can distinguish BIP32 derivation from BIP39 mnemonic recovery.
- [ ] I will not create or store a BIP39 mnemonic for this wallet.
- [ ] I will keep the encrypted Core backup and its passphrase separate.

**Key Takeaway:** Recovery words represent a root secret. An encrypted Core wallet backup preserves broader wallet state while allowing separately protected password recovery.

**Sources & Internal/External References**

- [Why BIP39 made the wrong thing human-readable](/bitcoin-core/bip39-made-the-wrong-thing-human-readable/)
- [BIP 39 — mnemonic code for deterministic keys](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Trezor · BIP39 origins and recovery-word usability](https://trezor.io/learn/advanced/standards-proposals/what-is-bip-39-how-12-and-24-word-wallet-backups-work)
- [BIP32 · Deriving a family of keys](https://github.com/bitcoin/bips/blob/master/bip-0032.mediawiki)
- [BIP44 · Account and derivation-path conventions](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki)
- [BIP380 · Output descriptors preserve spending information](https://github.com/bitcoin/bips/blob/master/bip-0380.mediawiki)
- [Core 31.1 · Wallet files and their contents](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Bitcoin Core · backupwallet makes a safe wallet copy](https://bitcoincore.org/en/doc/31.0.0/rpc/wallet/backupwallet/)
- [Trezor · Model One launch history (July 29, 2014)](https://trezor.io/blog/news/a-decade-of-pioneering-10-years-since-trezors-first-hardware-wallet-revolution)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.15: Where Core gets its wallet secrets

- **Lesson ID:** `signet-entropy-deep-dive`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/where-the-private-key-comes-from`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `1.4`
- **Origin:** First-principles curriculum v4

**Summary**

Understand generated randomness before choosing an encryption passphrase.

**Objective**

Understand generated randomness before choosing an encryption passphrase.

**What You Learn / Do**

Understand generated randomness before choosing an encryption passphrase.

**Why It Matters**

A secret is hard to guess when the process that made it gives an attacker little basis for predicting it.

**Primary Risk / Failure Mode**

A long or well-formed secret can still be predictable if a person invented it.

**Core Explanation**

People invent patterns: quotations, familiar words, repeated letters and meaningful dates. An attacker can try those patterns before searching every possible string. Entropy describes the uncertainty left for the attacker by the generation process; appearance alone does not establish it.

For a new descriptor wallet, Core 31.1 calls GenerateRandomKey, which uses CKey::MakeNewKey and GetStrongRandBytes to obtain a valid 32-byte secret. Those bytes provide the seed input from which the wallet’s extended master key is derived. Thirty-two bytes contain 256 bits; that is the size of this seed input, not a claim of 256-bit security for every part of Bitcoin.

GetStrongRandBytes uses Core’s cryptographically secure random-generation path and mixes operating-system randomness with other collected inputs. A CSPRNG is a generator designed to make its output unpredictable to an attacker when it has been securely seeded. Core does not ask you to invent or select the root secret.

The encryption passphrase has a different job: it protects the generated private key material in the wallet file. Changing that passphrase does not replace the wallet’s Bitcoin keys.

**Key Takeaway:** Core creates root key material through its cryptographically secure random-generation path. You do not invent that secret yourself.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet root generation](https://github.com/bitcoin/bitcoin/blob/v31.1/src/wallet/wallet.cpp)
- [Bitcoin Core 31.1: random key generation](https://github.com/bitcoin/bitcoin/blob/v31.1/src/key.cpp)
- [Bitcoin Core 31.1: operating-system randomness and CSPRNG](https://github.com/bitcoin/bitcoin/blob/v31.1/src/random.cpp)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.16: Sparrow case study: a valid checksum is not good randomness

- **Lesson ID:** `1.2`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/sparrow-workflow-and-security-assumptions`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `verified`
- **Reference Version:** `Sparrow 2.5.4 / Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `signet-entropy-deep-dive`
- **Interactive Widget:** `checksum-entropy`
- **Origin:** First-principles curriculum v4

**Summary**

Distinguish an import screen accepting words from a secure secret-generation process.

**Objective**

Distinguish an import screen accepting words from a secure secret-generation process.

**What You Learn / Do**

Distinguish an import screen accepting words from a secure secret-generation process.

**Why It Matters**

Beginners can mistake acceptance by an application for evidence that a secret is safe.

**Primary Risk / Failure Mode**

A publicly known or deliberately patterned mnemonic can pass the same checksum as a randomly generated one.

**Core Explanation**

A mnemonic checksum detects some transcription errors. It is calculated from the encoded data; it cannot tell whether a person, a secure generator or a published example chose that data.

In Sparrow 2.5.4, we opened New Wallet → New or Imported Software Wallet → Mnemonic Words (BIP39) → Use 24 Words. Pasting a public test vector corresponding to all-zero entropy produced “Valid checksum”; Create Keystore and Import Keystore then accepted it. This used a disconnected Signet test profile, with no funds. The deterministic public input was not a secret, regardless of its valid format.

This does not mean Sparrow’s Generate New produces weak randomness. Importing existing words is a legitimate recovery capability. The lesson is that syntactic acceptance does not certify how the words were created. Never invent a mnemonic or fund one from an example.

Core’s normal create-wallet flow generates its own root key material and does not present a field for choosing root words. Secure defaults matter because a first-time user does not yet know which mistakes are fatal.

**Key Takeaway:** A valid mnemonic checksum proves that the words fit a format. It does not prove that their creator used unpredictable randomness.

**Sources & Internal/External References**

- [Sparrow 2.5.4: mnemonic import and checksum validation](https://github.com/sparrowwallet/sparrow/blob/2.5.4/src/main/java/com/sparrowwallet/sparrow/control/MnemonicKeystoreImportPane.java)
- [Sparrow 2.5.4: official release](https://github.com/sparrowwallet/sparrow/releases/tag/2.5.4)
- [BIP 39: authors, date, entropy and checksum](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Hands-on observation, 2026-09-13: official signed Sparrow 2.5.4 on macOS, isolated disconnected Signet profile. Public zero-entropy test vector accepted through Import Keystore. Generate New was not used or alleged to produce weak entropy. | Practical review (`2026-09-13`): Sparrow 2.5.4 on macOS: public mnemonic import, checksum acceptance and keystore result; disconnected test profile.

---

### Lesson 1.17: Choose recovery dependencies for 20, 40 or 80 years

- **Lesson ID:** `software-continuity`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/software-continuity`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `1.2`
- **Interactive Widget:** `dependency-footprint`
- **Origin:** First-principles curriculum v4

**Summary**

Treat future software availability as part of today’s custody decision.

**Objective**

Treat future software availability as part of today’s custody decision.

**What You Learn / Do**

Treat future software availability as part of today’s custody decision.

**Why It Matters**

A recoverable file is only useful if someone can still understand and operate the required tools.

**Primary Risk / Failure Mode**

A manufacturer disappearing can turn a familiar recovery procedure into an unfamiliar migration.

**Core Explanation**

A computer eventually fails. A company may stop supporting a product. The long-term question is what remains necessary when the original equipment, staff or download site is gone.

Bitcoin Core descends from Bitcoin’s original reference implementation and remains a central implementation of its node and wallet software. Its open source, documented descriptors and generic computing requirements give it a strong continuity case. That is a reasoned expectation, not a guarantee that one application or file format will work unchanged for eighty years.

Which recovery dependency would you rather still need in 20, 40 or 80 years: a manufacturer-specific device and its companion stack, or Bitcoin’s reference implementation, generic computer hardware and documented wallet data? This course chooses the latter.

Keep version information, verified installers where useful and understandable recovery instructions with your plan. Rehearse on maintained software while you are able to fix compatibility problems. Long-term custody is maintained continuity, not a file abandoned in a drawer.

**Counterargument / Objection**

- **Objection:** Flash drives, SSDs, and optical media degrade over decades, whereas stamped steel words remain readable for a century.
- **Response:** Individual digital media do degrade, which is why you never rely on a single drive or skip periodic checks. Replacing a worn USB copy of an encrypted file is trivial, and Bitcoin Core’s reference implementation and documented descriptor format are far more likely to stay maintainable over 40–80 years than a proprietary hardware-wallet ecosystem.

**Notes**

- A prepared ISO is a convenience, not the only route back to your wallet. Keep the software versions, ordinary Core backup, required credentials and procedure understandable enough to recover on another supported Debian installation if this particular image stops being maintained.

**Key Takeaway:** Long-term recovery depends on maintained software, understandable records and regular restore tests, not a promise that one product will last forever.

**Sources & Internal/External References**

- [Bitcoin Core project and development history](https://bitcoincore.org/en/about/)
- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [We Made Bitcoin Self-Custody Harder Than It Had to Be](/bitcoin-core/we-made-bitcoin-self-custody-harder-than-it-had-to-be/)
- [Download Vault and Node Debian images and verification files](/bitcoin-core/debian-images/)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 1.18: What this foundation cannot do for you

- **Lesson ID:** `core-development`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/battle-tested-does-not-mean-bug-free`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `software-continuity`
- **Origin:** First-principles curriculum v4

**Summary**

Know the limits of the recommendation in one place.

**Objective**

Know the limits of the recommendation in one place.

**What You Learn / Do**

Know the limits of the recommendation in one place.

**Why It Matters**

A clear recommendation still needs a precise boundary.

**Primary Risk / Failure Mode**

A malicious operating system, weak passphrase or unusable backup can defeat the intended arrangement.

**Core Explanation**

Bitcoin Core does not make a compromised computer trustworthy. A malicious operating system can capture a passphrase or interfere with signing. Firmware and physical access remain relevant on generic hardware. An offline signer reduces routine network exposure, but transferred files and handling procedures still need discipline.

Core cannot recover a forgotten strong passphrase for you. A backup can be lost, corrupted or too old to include a later wallet change. Encryption protects private key material; it does not hide all wallet metadata. Software downloads must be authenticated, and updates need a deliberate procedure.

These are the boundaries of the model we recommend, not reasons to abandon it. The practical part addresses them through minimal installations, independent transaction review, separated passphrases, redundant current backups and demonstrated recovery.

**Scenario Drill (`drill-checksum-not-entropy`)**

- **Prompt:** Dave wants a memorable backup, so he writes down 11 words from his favorite novel, adjusts the 12th word until his wallet app prints 'Valid checksum,' and sends half his savings to the resulting address.
- **Question:** Why is Dave's wallet dangerously weak despite passing the wallet's validation check?
  - `checksum` **[CORRECT]**: A valid BIP39 checksum only verifies formatting; a human-chosen phrase has predictable patterns attackers can search quickly. — *Spot on. A checksum catches typos, not low entropy. Software accepting a valid checksum never proves the secret was generated by an unpredictable CSPRNG.*
  - `length`: Twelve words are broken; only 24 words have a checksum. — *Twelve BIP39 words from a genuine CSPRNG have 128 bits of entropy and a 4-bit checksum. The fatal flaw here is human-chosen predictability, not word count.*
  - `taproot`: BIP39 words do not work with modern SegWit or Taproot addresses. — *Any seed can derive SegWit or Taproot keys; the failure is weak entropy.*

**Notes**

- Code being public makes inspection possible. It does not tell you who reviewed the relevant path, which release they reviewed or whether a reproducible build matches the image in front of you. Ask for the scope and result of a review. Bitcoin Core's long history is a reason to build on its work, not evidence that every component is infallible.

**Key Takeaway:** Core is the chosen foundation, but a compromised operating system, exposed passphrase or missing backup can still defeat the setup.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1: passphrase derivation and AES encryption](https://github.com/bitcoin/bitcoin/blob/v31.1/src/wallet/crypter.cpp)
- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Bitcoin Self-Custody Got Weird. It’s Time to Simplify It.](/bitcoin-core/bitcoin-self-custody-got-weird/)
- [The Hardware Wallet Detour](/bitcoin-core/the-hardware-wallet-detour/)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

## Chapter 04: Learn to control your computer

### Lesson 1.19: Linux is something you can learn

- **Lesson ID:** `why-linux`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/why-linux`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 4–6 min
- **Prerequisites:** `core-development`
- **Interactive Widget:** `tux-terminal`

**Summary**

Learn enough to operate your own computer deliberately.

**Objective**

Learn enough to operate your own computer deliberately.

**What You Learn / Do**

Learn enough to operate your own computer deliberately.

**Why It Matters**

Understanding the environment makes an unfamiliar wallet problem easier to investigate.

**Primary Risk / Failure Mode**

Believing that only programmers can use Linux keeps ordinary system decisions opaque.

**Core Explanation**

You do not need to become a Linux guru, programmer or system administrator. You need to find your files, install chosen software, read a result and know when to stop. Linux gives you room to learn those actions directly.

If you can use a computer, search the web and ask good questions, modern AI tools can help you learn enough Linux to operate your Bitcoin system deliberately. They can explain an unfamiliar word or command while you work. AI is a tutor, not a root of trust.

Choose one small thing you would like your computer to do differently. Keep that goal for the playground. We will practice on a spare machine before there are wallet secrets to protect.

**Key Takeaway:** You can learn a missing skill without first becoming an expert in the whole system.

**Sources & Internal/External References**

- [Debian · choosing a maintained system](https://www.debian.org/intro/why_debian)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed.

---

### Lesson 1.20: Why Debian Stable

- **Lesson ID:** `why-debian-stable`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/why-debian-stable`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 4–6 min
- **Prerequisites:** `why-linux`
- **Interactive Widget:** `tux-debian-stable`

**Summary**

Choose a predictable foundation you can maintain.

**Objective**

Choose a predictable foundation you can maintain.

**What You Learn / Do**

Choose a predictable foundation you can maintain.

**Why It Matters**

A dedicated Bitcoin computer benefits from continuity more than frequent novelty.

**Primary Risk / Failure Mode**

Chasing new software adds changes that someone must understand and maintain.

**Core Explanation**

Debian has a long project history, a broad community and a large package ecosystem. Stable follows a conservative release model with maintained updates. That gives us an established place to obtain tools and a predictable base to document.

This course uses Debian Stable for the dedicated online Core computer and the persistent offline signer. We are optimizing for understandable, boring and durable. That is a reason for the default, not a claim that Debian removes software or hardware trust.

Fedora, NixOS and Arch are legitimate Linux systems with different maintenance choices. Tails remains an optional tool for a specific threat model. Start with Debian here so you can learn one coherent procedure before comparing alternatives.

**Key Takeaway:** Choose the maintained system whose changes and recovery you can explain.

**Sources & Internal/External References**

- [Debian · choosing a maintained system](https://www.debian.org/intro/why_debian)
- [Debian · Stable release and support](https://www.debian.org/releases/stable/)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed.

---

### Lesson 1.21: Install Linux and make it yours

- **Lesson ID:** `linux-playground`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/linux-playground`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 45–90 min active + installation
- **Prerequisites:** `why-debian-stable`

**Summary**

Use a spare computer to practice without wallet secrets.

**Objective**

Use a spare computer to practice without wallet secrets.

**What You Learn / Do**

Use a spare computer to practice without wallet secrets.

**Why It Matters**

The first installation teaches you that you can do it.

**Primary Risk / Failure Mode**

Installing an operating system overwrites the selected destination; experimentation belongs away from savings.

**Core Explanation**

The goal is agency over your computer. A spare supported PC or older ThinkPad is enough to begin; check its actual hardware support. XFCE is a lightweight desktop option, especially useful on older equipment. A beautiful desktop is optional. Understanding a change is the exercise.

**Guided Steps**

#### Step 1 (`install`): Install Debian on the spare computer

- Keep wallet files and real secrets off this machine. Back up unrelated files you need, check that those copies open elsewhere, and disconnect other storage before selecting an installation disk.
- Use the official Debian Stable installation and image-verification guides linked below. Authenticate the image, identify the destination by model and capacity, and install a desktop with standard utilities. XFCE is a useful first choice. For the sudo examples, the Debian installer grants the first user sudo access when the root password is left blank.
- Restart from the installed disk and test your keyboard and login. The detailed clean installation in Part II will revisit this process; this first installation is for learning.

> **Step Warning:** The installer erases the selected destination. Stop if the disk identity or your independent backup is uncertain.

- **Expected Result:** I installed Debian on the intended spare computer and can log in.
- **Troubleshooting / Help:** Use the hardware and installation sections of the official guide. Do not solve a boot problem by selecting an unknown disk or disabling checks at random.

#### Step 2 (`terminal`): Locate yourself in the terminal

- Open Terminal. Run each line and compare the output with the file manager. pwd prints the current folder; ls lists its contents; cat displays this system’s release identification file. Nothing here changes a file.

*Command context:* Debian system terminal · playground
```bash
pwd
ls
cat /etc/os-release
```

- **Expected Result:** I can identify my current folder and Debian release.
- **Troubleshooting / Help:** Paths and filenames are case-sensitive. Read an error before trying another command; it often identifies the missing path.

#### Step 3 (`packages`): Update and install one small application

- Run the first two lines separately, reading the result and proposed changes. apt update refreshes package information; apt upgrade proposes installed-package updates. sudo grants administrator permission to that command.
- Inspect apt show htop before choosing apt install htop. This process viewer is a playground example, not a required custody tool. Read the package source and proposed dependencies. Run htop without sudo; press q to leave it.

*Command context:* Debian system terminal · online playground only
```bash
sudo apt update
sudo apt upgrade
apt show htop
sudo apt install htop
htop
```

- **Expected Result:** I installed a package through Debian’s repositories and can explain what changed.
- **Troubleshooting / Help:** Stop on authentication errors. If sudo is unavailable, consult Debian’s root-account setup; do not install a random fix script.

**Key Takeaway:** I installed Linux myself, used the terminal and checked the result.

**Sources & Internal/External References**

- [Debian · choosing a maintained system](https://www.debian.org/intro/why_debian)
- [Debian Stable · APT manual](https://manpages.debian.org/trixie/apt/apt.8.en.html)
- [Debian · installation guide](https://www.debian.org/releases/stable/amd64/)
- [Debian · authenticate installation images](https://www.debian.org/CD/verify)
- [Debian · installer accounts and sudo](https://www.debian.org/releases/stable/amd64/ch06s03.en.html)
- [Xfce · lightweight desktop environment](https://www.xfce.org/)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed.

---

### Lesson 1.22: AI is a tutor, not a root of trust

- **Lesson ID:** `ai-as-a-tutor`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/ai-as-a-tutor`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 4–6 min
- **Prerequisites:** `linux-playground`
- **Interactive Widget:** `tux-ai-check`

**Summary**

Use explanations to improve your judgment, not replace it.

**Objective**

Use explanations to improve your judgment, not replace it.

**What You Learn / Do**

Use explanations to improve your judgment, not replace it.

**Why It Matters**

Immediate explanations can shorten the path from confusion to a testable next step.

**Primary Risk / Failure Mode**

Confidently wrong advice can expose secrets or change the wrong system.

**Core Explanation**

Instead of piecing together old forum posts, ask: “What does this command do?” “Explain every flag before I run it.” “This command returned this output. What does it mean?” Include your system version and desired outcome, using a harmless example.

Treat each suggestion as a hypothesis. Inspect the proposed command, ask which files and permissions it affects, and compare it with official documentation. Before an unfamiliar privileged command, understand the changes and how to undo them. Prefer distribution repositories to random scripts.

Inspect the actual result. If it fails, use that failure as information: stop, read it and test the explanation. Blindly stacking more commands makes the system harder to understand. Do not replace blind trust in a hardware appliance with blind trust in an AI assistant.

**Warnings**

- Never paste seed words, private keys, xprv or wallet passphrases into AI. Never upload wallet.dat or secret backup material. Never reconnect an offline signer to use AI; ask from a separate computer using a disposable example.

**Notes**

- Logs, screenshots, public descriptors and transaction history can reveal private financial information too. Share the smallest sanitized example that demonstrates the problem. AI explanations are learning aids, not independent evidence that a command is safe.

**Completion Checklist**

- [ ] I can ask for help without sharing wallet secrets and will check an unfamiliar command before running it.

**Key Takeaway:** The useful outcome is understanding why a suggestion should work and checking whether it did.

**Sources & Internal/External References**

- [Debian Stable · APT manual](https://manpages.debian.org/trixie/apt/apt.8.en.html)
- [Core 31.1 · wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed.

---

### Lesson 1.23: Make one change you understand

- **Lesson ID:** `linux-make-it-yours`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/linux-make-it-yours`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `ai-as-a-tutor`
- **Interactive Widget:** `tux-config-mirror`

**Summary**

Describe a result, inspect a proposed change and test it.

**Objective**

Describe a result, inspect a proposed change and test it.

**What You Learn / Do**

Describe a result, inspect a proposed change and test it.

**Why It Matters**

An explicit terminal action is transferable to Core RPC, logs and system configuration.

**Primary Risk / Failure Mode**

A command for a different desktop or login manager may change the wrong setting.

**Core Explanation**

The terminal is useful because it makes an action explicit and repeatable. You can still use a GUI when it explains the task better. Work only on your playground; you are learning how to investigate, not collecting commands to memorize.

**Guided Steps**

#### Step 1 (`desktop`): Change and reverse a desktop preference

- In XFCE Settings → Appearance, try an installed theme or icon set. In Panel preferences, change the panel layout. Record the original setting and reverse one change. Use the installed options; downloading a theme script is unnecessary.
- If you chose another desktop, use its own documented preferences. Installing another desktop is optional playground work, not preparation required for Bitcoin.

- **Expected Result:** I can change a visible preference and return to the previous state.
- **Troubleshooting / Help:** Do one change at a time. Built-in settings avoid introducing another software source just to experiment.

#### Step 2 (`inspect`): Inspect the setting behind the interface

- On XFCE, list the panel channel’s properties with the command below. -c selects a settings channel; -l lists properties; -v also prints their values. This query does not change them.
- Open the file manager’s hidden-files view and inspect an existing configuration file under .config/xfce4/xfconf/xfce-perchannel-xml in your home folder as plain text. Do not edit it while the settings service is running. Compare an actual entry with the displayed preferences.

*Command context:* XFCE session · playground terminal · read-only
```bash
xfconf-query -c xfce4-panel -l -v
```

- **Expected Result:** I can connect a visible preference with a named setting and saved configuration.
- **Troubleshooting / Help:** If the channel or folder is absent, inspect your actual desktop and its documentation. Do not create a guessed setting or force this XFCE command onto another desktop.

#### Step 3 (`numlock`): Investigate “I want Num Lock enabled at login”

- Describe whether you mean the login screen or your desktop after login; different components can control them. Tell AI your Debian version, desktop and session type. Ask it which component owns the setting before asking for a command.
- Inspect any proposed command and ask what every flag changes, why it needs its permissions and how to restore the previous value. Compare with the official desktop documentation. Apply only a change you understand on this playground.
- Save your work, sign out and sign back in to test the session. Inspect the actual result. If it differs, record the symptom and investigate that instead of stacking fixes. A keyboard preference is another valid goal if your keyboard has no Num Lock.

- **Expected Result:** I made and tested a small change, or identified exactly why the proposed solution did not apply.
- **Troubleshooting / Help:** Login-screen behavior, desktop-session behavior and firmware defaults are different. Avoid restarting the display-manager service: it can end the whole session. Signing out is sufficient for this exercise.

#### Step 4 (`explain`): Explain it without the chat

- Write the desired outcome, setting changed, command meaning, observed result and reversal. Repeat the successful change from your own notes.

- **Expected Result:** “I did not know how to do this ten minutes ago. Now I know how to investigate it.”
- **Troubleshooting / Help:** If a step still feels magical, ask for a narrower explanation before trying another modification.

**Key Takeaway:** You can learn a new operation, explain it, test it and undo it.

**Sources & Internal/External References**

- [Xfce · inspect settings with xfconf-query](https://docs.xfce.org/xfce/xfconf/xfconf-query)
- [Xfce · keyboard preferences](https://docs.xfce.org/xfce/xfce4-settings/keyboard)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed.

---

### Lesson 1.24: Freedom creates responsibility

- **Lesson ID:** `software-responsibility`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/software-responsibility`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 4–6 min
- **Prerequisites:** `linux-make-it-yours`
- **Interactive Widget:** `tux-trust-gate`

**Summary**

Every installation creates another trust relationship.

**Objective**

Every installation creates another trust relationship.

**What You Learn / Do**

Every installation creates another trust relationship.

**Why It Matters**

The freedom to install almost anything makes selection part of security.

**Primary Risk / Failure Mode**

Unnecessary code and privileges give more things a chance to go wrong.

**Core Explanation**

You just changed your computer yourself. You can install almost anything too. That means you are responsible for deciding what belongs there. Each addition brings code, maintainers, dependencies and possibly new attack surface.

A Debian repository package, a GitHub repository, an arbitrary shell script and curl … | sh have different trust paths. A signed repository authenticates a distribution source; it does not prove every package harmless. A published repository makes inspection possible; its hosting site does not certify the code. Piping a download directly to a shell executes what arrives before you inspect it.

Take the application you installed. Find its source and maintainer, explain its permissions and decide whether you still need it. Third-party software is not automatically malware. The habit is to justify the relationship you are adding.

**Scenario Drill (`drill-ai-opsec`)**

- **Prompt:** During Linux practice, Bob hits a confusing error while inspecting wallet descriptors. To speed things up, he copies the full output of listdescriptors true from his wallet console and pastes it into a web AI chat to ask what the fields mean.
- **Question:** What did Bob just expose, and how should he have asked instead?
  - `public`: Nothing serious—descriptors are public text and cannot spend funds. — *listdescriptors WITHOUT true prints public descriptors; passing true includes private extended keys (xprv) that allow spending.*
  - `xprv` **[CORRECT]**: Passing true included his private extended keys (xprv); he should have asked using a sanitized example or read-only help output. — *Correct. Never paste seed words, private keys, xprv strings, passphrases, or wallet.dat into an AI chat or website. Use disposable examples or official documentation.*
  - `incognito`: It is safe as long as he used an incognito browser tab. — *An incognito tab still transmits everything typed to the remote AI service over the internet.*

**Notes**

- Before installing: Where did it come from? Who maintains it? Why do I need it? Is it in Debian’s repository? Can it be inspected or its build reproduced? What permissions does it need? Can less software do the job? Does this particular machine need it at all?

**Completion Checklist**

- [ ] I can explain why a playground application may have no place on my future signer.

**Key Takeaway:** Being able to install something is only the beginning of deciding whether to trust it.

**Sources & Internal/External References**

- [Debian Stable · APT manual](https://manpages.debian.org/trixie/apt/apt.8.en.html)
- [Debian · package authentication and trust](https://www.debian.org/doc/manuals/debian-reference/ch02.en.html)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed.

---

## Chapter 05: Start clean and verify

### Lesson 1.25: Start clean

- **Lesson ID:** `start-clean`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/start-clean`
- **Kind:** `checkpoint` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 4–6 min
- **Prerequisites:** `software-responsibility`
- **Interactive Widget:** `tux-clean-break`

**Summary**

The playground is not the vault.

**Objective**

The playground is not the vault.

**What You Learn / Do**

The playground is not the vault.

**Why It Matters**

A deliberate installation gives you a setup you can account for.

**Primary Risk / Failure Mode**

Installing Core over an experimental system carries its unknown changes into custody.

**Core Explanation**

Do not simply install Bitcoin Core on the experimental environment and call it your vault. Keep only the notes and unrelated files you actually need. Verify an independent copy before erasing the intended disk; do not carry over the playground’s system image, scripts or configuration wholesale.

Part II starts by reinstalling authenticated Debian Stable, choosing a minimal configuration and justifying every package. Then you verify Core before running it. If later sandbox work adds experiments, repeat that clean preparation before production. Reinstallation does not repair compromised hardware or firmware.

The first installation taught you that you can do it. The second installation teaches you that you do not need to do everything you can do.

**Completion Checklist**

- [ ] I have identified the few files to preserve and checked an independent copy.
- [ ] I will reinstall the intended computer using the existing Debian setup lesson before installing Core; I will not reuse the playground environment.

**Key Takeaway:** Carry the understanding into the new setup. Rebuild the environment deliberately.

**Sources & Internal/External References**

- [Debian · choosing a maintained system](https://www.debian.org/intro/why_debian)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed.

---

### Lesson 1.26: What exactly am I verifying?

- **Lesson ID:** `what-verification-proves`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/what-verification-proves`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 4–6 min
- **Prerequisites:** `start-clean`
- **Interactive Widget:** `tamper-lab`

**Summary**

Connect each check to the question it can actually answer.

**Objective**

Connect each check to the question it can actually answer.

**What You Learn / Do**

Connect each check to the question it can actually answer.

**Why It Matters**

Verification becomes useful when you can interpret the result.

**Primary Risk / Failure Mode**

A checksum obtained with a substituted download can match an attacker’s file.

**Core Explanation**

Begin at the official Bitcoin Core download page. A SHA256 checksum tests whether your archive matches a particular digest. A signed checksum file connects that digest to signing keys. Comparing full signer fingerprints with independently authenticated information gives those keys an identity.

A matching hash and valid signatures establish specific relationships between bytes and keys. They do not prove bug-free code, honest maintainers or a clean computer. Multiple identified builders and reproducible builds provide further evidence about how the bytes were produced.

Part II already contains the complete download procedure. When you reach it, predict what each result means before running the next command. Explain which result would make you stop. That is the practical content of “Don’t trust, verify.”

**Vault & Node Track Overview (`Vault and Node`): Read a successful signature and a rejected file**

- Compare the BTC Pavao key fingerprint through a channel you already trust. In the Vault v0.9.0 example, look for Good signature from btcpavao. The next check reads a deliberately incorrect file with the release ISO’s name. Its line ends in FAILED. Stop before writing it to a USB drive. Identify which check passed and which one stopped the process.

- **Expected Result:** You can distinguish the publisher’s identity, the downloaded bytes and an independent rebuild. Each answers a different question.
- **Link:** [Check your Vault or Node ISO](/bitcoin-core/debian-images/#verify-download)
- **Link:** [Rebuild the Vault or Node download](/bitcoin-core/debian-images/verification/#rebuild-tutorial)

**Key Takeaway:** You should be able to name both the evidence a check provides and the trust it leaves behind.

**Sources & Internal/External References**

- [Bitcoin Core · official download and verification procedure](https://bitcoincore.org/en/download/)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed.

---

### Lesson 1.27: Before practice: explain your chosen foundation

- **Lesson ID:** `foundations-checkpoint`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/foundations-checkpoint`
- **Kind:** `checkpoint` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `core-development`, `what-verification-proves`, `0.2`, `0.3`, `custody-economics`, `2.1`, `own-node`, `1.3`, `ibd-separation`, `core-not-server`, `2.5`, `1.1`, `1.5`, `1.4`, `signet-entropy-deep-dive`, `1.2`, `software-continuity`
- **Origin:** First-principles curriculum v4

**Summary**

Demonstrate the skills before adding the next building block.

**Objective**

Demonstrate the skills before adding the next building block.

**What You Learn / Do**

Demonstrate the skills before adding the next building block.

**Why It Matters**

A familiar-looking screen is not evidence that you can recover or operate the system.

**Primary Risk / Failure Mode**

Skipping a missing skill turns the next layer into something you cannot diagnose.

**Core Explanation**

Do this without following the earlier lesson line by line. If you need the instructions, return to the exercise, repeat it, and try again later.

Tick each outcome only after you have demonstrated it. These checks record your own assessment in this browser; they are not a certification or a substitute for the actual exercise.

**Scenario Drill (`drill-sha256-without-pgp`)**

- **Prompt:** Carol downloads Bitcoin Core from a search-engine ad that looks identical to bitcoincore.org. She copies the SHA256SUMS file from that exact same download page, runs sha256sum --check, sees 'OK', and immediately launches the binary.
- **Question:** What critical gap left Carol exposed to a tampered executable?
  - `algorithm`: SHA-256 is obsolete; she needed to run SHA-512 instead. — *SHA-256 is cryptographically sound. The problem is who supplied the checksum file she compared against.*
  - `pgp` **[CORRECT]**: An attacker who controls the spoofed page can replace both the binary and SHA256SUMS unless she verifies trusted builder PGP signatures. — *Correct. A checksum only proves bytes match a list. Verifying trusted builder PGP signatures on SHA256SUMS.asc ties that list to real developers before you execute anything.*
  - `offline`: She ran sha256sum while connected to Wi-Fi, which invalidates the hash. — *Networking does not change a local SHA-256 computation; skipping signature verification is the fatal flaw.*

**Completion Checklist**

- [ ] I can investigate a harmless Linux change, explain the command and check its result.
- [ ] I can use AI without exposing secrets and explain why the playground must be replaced by a clean installation.
- [ ] I can describe my actual threats and the costs of the controls I chose.
- [ ] I can explain why this course recommends generic hardware, Debian Stable and Bitcoin Core.
- [ ] I can explain what my own node verifies and why initial synchronization is useful work.
- [ ] I can distinguish an offline signer from an online node and explain why only the node needs the chain.
- [ ] I can distinguish a readable root secret from the passphrase protecting an encrypted wallet file.

**Key Takeaway:** You can now justify the recommended architecture by connecting each choice to a threat, a dependency and an operational cost.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

# Part 2: Master the Simple System

- **Phase Slug:** `master-the-simple-system`
- **Outcome:** Single-sig Bitcoin Core
- **Summary:** Practice the wallet lifecycle in the GUI and console, prove backup and offline recovery, then decide whether to move to real bitcoin.
- **Estimated Time:** Practice over several sessions

## Chapter 06: Prepare Debian and Core

### Lesson 2.1: Choose one dedicated computer for practice

- **Lesson ID:** `real-device`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/choose-a-computer-and-model-malware-risk`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `foundations-checkpoint`
- **Origin:** First-principles curriculum v4

**Summary**

Begin with one ordinary computer, Debian and one Core wallet.

**Objective**

Prepare a dedicated practice computer without adding another wallet role.

**What You Learn / Do**

Assign a clear job to each ordinary computer.

**Why It Matters**

A dedicated environment is easier to understand and maintain than a machine used for unrelated daily tasks.

**Primary Risk / Failure Mode**

Mixing daily browsing, signing and backup storage can make one compromise defeat several protections.

**Core Explanation**

Start with one supported generic laptop or desktop reserved for this work. Install Debian Stable and Bitcoin Core, then learn the complete wallet lifecycle with Signet test coins. One computer and one wallet are enough for this stage.

For meaningful funds, use dedicated hardware with a fresh Linux installation. I do not recommend a daily computer even after antivirus or anti-malware cleanup: a clean scan does not establish that the environment can safely handle wallet secrets. Keep this practice wallet disposable and complete the curriculum before preparing a fresh real-funds setup.

Choose working storage, enough memory and a drive suited to the node’s storage settings. Keep unrelated browsing, email, chat and remote-access software out of this environment. The purpose of dedicating the computer is to reduce unrelated software and activity around the wallet.

**Vault & Node Track Overview (`Vault and Node`): Map Vault and Node onto dedicated practice hardware**

- On the Vault & Node track, the online Node runs from an installed dedicated disk (at least 128 GB SSD for pruned validation, or 2 TB SSD for a full archive). The offline Vault boots a live session into RAM from a USB drive on a dedicated x86-64 laptop with at least 4 GB of memory.
- Beginners can practice the single-wallet Signet exercises on one computer first, or prepare both dedicated machines following the Debian images download guide.

- **Expected Result:** You know which computer plays the online Node role and which holds the offline Vault live session.
- **Link:** [Vault and Node hardware requirements](/bitcoin-core/debian-images/)
- **Link:** [Review the offline Vault setup](/bitcoin-core/self-custody/?setup=vault-node#lesson/prepare-offline-signer)

**Guided Steps**

#### Step 1 (`assign-v4`): Assign the practice computer

- Record which supported computer will run the Signet exercises. Reserve it for this course and confirm that a fresh installation will not erase files you still need.

- **Expected Result:** One dedicated practice computer has a clear purpose and installation plan.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 2 (`media-v4`): Choose separate backup storage

- Keep wallet backups outside the working wallet folder. Have separate removable backup media ready for the later recovery exercises; two files on the same device do not survive loss of that device.

- **Expected Result:** The working disk will not hold the only recovery copy.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 3 (`prepare-v4`): Continue to the Debian installation

- Back up any unrelated files that must survive and confirm the dedicated installation disk. Follow the next lesson to authenticate and install Debian. Do not create wallet keys until preparation is complete.

- **Expected Result:** You are ready to install a minimal operating system on the intended computer.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Key Takeaway:** First make one Core wallet ordinary to operate and recover on one dedicated Debian computer.

**Sources & Internal/External References**

- [Debian Stable: installation guide](https://www.debian.org/releases/stable/amd64/)
- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Bitcoin Core 31.1: offline signing tutorial](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: Procedure and boundaries reviewed against official sources. Physical Debian setup, isolation and tamper resistance must be verified on your actual equipment; no hands-on hardware certification is claimed.

---

### Lesson 2.2: Install a small, dedicated Debian system

- **Lesson ID:** `debian-setup`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/debian-setup`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian Stable · amd64 installation guide` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `real-device`
- **Origin:** First-principles curriculum v4

**Summary**

Prepare the operating system before creating any wallet secrets.

**Objective**

Prepare the operating system before creating any wallet secrets.

**What You Learn / Do**

Prepare the operating system before creating any wallet secrets.

**Why It Matters**

Every extra application adds code and maintenance to a computer entrusted with signing.

**Primary Risk / Failure Mode**

An unverified installer or a mistaken disk selection can compromise the setup before Core is installed.

**Core Explanation**

This is the clean second installation after the Linux playground. Preserve only needed files on a checked independent backup; reinstall instead of carrying over the experimental environment. Use the current Debian Stable installer from debian.org for your processor. The main examples use amd64, the name Debian uses for ordinary 64-bit Intel and AMD computers. Check that your hardware is supported before erasing anything.

Installation wipes the selected disk. This exercise is for a dedicated computer with no files you still need. Disconnect other storage devices and identify the destination by model and capacity. If that identification is uncertain, stop before the installer writes to disk.

**Callouts**

> **[IMPORTANT] Dedicated Debian images — downloads & verification**
> The Debian 13 images give you an offline Vault with a private RAM session and a dedicated online Node that retains its blockchain and watch-only wallet. The download page links each ISO to its checksum list, signature status and build records for that release. You can also install stock Debian and Bitcoin Core directly using the steps below. ([Link](/bitcoin-core/debian-images/))

**Vault & Node Track Overview (`Vault and Node`): Prepared images vs. installing stock Debian yourself**

- Vault & Node bundles minimal Debian Stable specifically configured for Bitcoin Core, KeePassXC, and GnuPG so you do not have to assemble every package manually. Reading the stock Debian installer steps below still explains what lies underneath your prepared images.
- On this track, verify the signed SHA-256 manifest on the Debian images page before writing Node or Vault to a USB drive.
- **Link:** [Check your Vault or Node ISO](/bitcoin-core/debian-images/#verify-download)
- **Link:** [Rebuild the Vault or Node download](/bitcoin-core/debian-images/verification/#rebuild-tutorial)

**Guided Steps**

#### Step 1 (`image`): Get the installer and its authentication files

- On a preparation computer, open Debian’s official installation page. Choose Stable, amd64, and the netinst image for a network-assisted installation. Download the ISO image, SHA256SUMS and SHA256SUMS.sign from the same release directory.
- An ISO is a disk image. A checksum checks its bytes; a signature authenticates the checksum list to a particular key. Follow Debian’s verification page to obtain the Debian CD signing keys and compare their full fingerprints using Debian’s published key information.
- The verification commands below run on a trusted Linux preparation computer with GnuPG and sha256sum available. If your preparation computer uses another operating system, follow Debian’s linked verification instructions for that platform before proceeding; do not skip authentication.

- **Expected Result:** You can identify the installer release, architecture, checksum and signing key.
- **Troubleshooting / Help:** The netinst installer needs networking to fetch packages. Use this stage to prepare the dedicated practice computer before creating any wallet keys.

#### Step 2 (`verify-image`): Authenticate before writing the USB

- In the folder with those files, check the detached signature, then compare the image checksum. Read both results. A matching checksum downloaded from the same compromised source would not establish authenticity by itself.
- The command checks only files actually present and should report OK for your chosen ISO. Stop on a mismatch, bad signature or unidentified signing key.

*Command context:* Linux terminal · installer download folder
```bash
gpg --verify SHA256SUMS.sign SHA256SUMS
sha256sum --ignore-missing --check SHA256SUMS
```

- **Expected Result:** A valid signature from the identified Debian CD key and an OK checksum for the ISO.
- **Troubleshooting / Help:** Identify the selected installer, key fingerprint and target disk before retrying. A missing verification tool is a preparation problem; install it from your existing system’s trusted package source. Never bypass an image mismatch or guess which disk will be overwritten.

> **Vault & Node Track Equivalent (`Vault and Node` · Supplementary):** If you downloaded a prepared ISO
> - Open the current download guide for the exact Vault or Node release and check its signature status. For a signed release, confirm Pavao’s key fingerprint and verify the signature on its checksum list, then compare the whole ISO’s SHA-256 with its entry. A checksum without a signature does not authenticate the publisher.
> - **Link:** [Check your Vault or Node ISO](/bitcoin-core/debian-images/#verify-download)
> - **Link:** [Rebuild the Vault or Node download](/bitcoin-core/debian-images/verification/#rebuild-tutorial)

#### Step 3 (`boot-install-clean-v42`): Write the installer and select the destination

- Use the graphical disk-image writer included with your preparation system, or the method documented in Debian’s installation guide. Select the disposable installer USB by model and capacity; writing the image overwrites it. Boot the dedicated computer from that USB.
- Choose Graphical install, your language and keyboard. For the sudo-based commands used here, leave the root password blank and create the first normal user account; Debian then grants that account permission to perform administration with sudo. Use the correctly identified internal disk. Guided encrypted LVM can protect local data, but its disk-unlock credential becomes a separate recovery requirement; it does not replace Core wallet encryption or backups.
- Select a desktop environment and standard system utilities. Leave web server and SSH server unselected unless you have a specific, documented need. Finish installation, remove the installer USB and boot from the internal disk.

> **Step Warning:** The installer’s final disk-write confirmation is destructive. Do not use a computer holding your only copy of any important file.

- **Expected Result:** A working Debian desktop on the intended disk, with the keyboard and local login tested.
- **Troubleshooting / Help:** Identify the selected installer, key fingerprint and target disk before retrying. A missing verification tool is a preparation problem; install it from your existing system’s trusted package source. Never bypass an image mismatch or guess which disk will be overwritten.

> **Vault & Node Track Equivalent (`Vault and Node` · Supplementary):** Identify the physical destination
> - For a first look at Vault, choose Start Bitcoin Core Vault (Live RAM). To install Node, unplug your backup drives and identify the intended internal disk by model and capacity in the installer. Review the planned disk and partition changes before confirming installation.
> - **Expected Result:** You can name the source USB and the target disk separately.

#### Step 4 (`update`): Update through Debian’s signed package system

- While this new computer is still online and contains no wallet keys, update the installed software. Read the proposed changes before confirming. Restart if the update requires it.
- APT is Debian’s package manager. Its authenticated repositories supply the system software; arbitrary download sites are not a substitute.

*Command context:* Debian terminal · preparation stage only
```bash
sudo apt update
sudo apt full-upgrade
```

- **Expected Result:** Updates finish without errors and the desktop starts normally after a restart.
- **Troubleshooting / Help:** Identify the selected installer, key fingerprint and target disk before retrying. A missing verification tool is a preparation problem; install it from your existing system’s trusted package source. Never bypass an image mismatch or guess which disk will be overwritten.

#### Step 5 (`minimum`): Install only the tools the next task needs

- Install GnuPG, curl, Git and certificate support for release verification. Install KeePassXC from Debian’s authenticated repositories too: it is the default passphrase generator in this course.
- On Debian 13 Stable (trixie), use keepassxc-minimal, reviewed here at 2.7.10+dfsg1-1. It includes the generator without browser-integration and other optional plugins. Use maintained Debian updates; if the version changes, compare the generator settings with the versioned lesson before relying on its exact word-count calculation.

*Command context:* Debian terminal · package installation
```bash
sudo apt install gnupg curl git ca-certificates keepassxc-minimal
```

- **Expected Result:** You can explain why each added package is installed.
- **Troubleshooting / Help:** Identify the selected installer, key fingerprint and target disk before retrying. A missing verification tool is a preparation problem; install it from your existing system’s trusted package source. Never bypass an image mismatch or guess which disk will be overwritten.

#### Step 6 (`record`): Record the installation and prepare for Core

- Record the Debian release, architecture and verification results without including login secrets. Test shutdown and cold boot. Continue to the Core download-verification lesson.

- **Expected Result:** A maintained minimal Debian system is ready for the verified Core release.
- **Troubleshooting / Help:** Identify the selected installer, key fingerprint and target disk before retrying. A missing verification tool is a preparation problem; install it from your existing system’s trusted package source. Never bypass an image mismatch or guess which disk will be overwritten.

**Key Takeaway:** The Debian installer, operating system and installed tools are part of the trust boundary. Prepare and verify them before creating secrets.

**Sources & Internal/External References**

- [Debian Stable: installation guide](https://www.debian.org/releases/stable/amd64/)
- [Debian: authenticating installation images](https://www.debian.org/CD/verify)
- [Download Vault and Node Debian images and verification files](/bitcoin-core/debian-images/)

*Review metadata:* Source reviewed `2026-09-14` | Review note: Debian installation procedure checked against official documentation. Physical installer boot, disk installation and this hardware combination have not been hands-on tested in this review.

---

### Lesson 2.3: Download Core and check that it is the intended release

- **Lesson ID:** `signet-install-verify`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/install-and-verify-bitcoin-core`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1 · Debian Stable` | **Estimated Time:** 20–40 min active + downloads
- **Prerequisites:** `debian-setup`
- **Interactive Widget:** `tamper-lab`
- **Origin:** Checked on the official Bitcoin Core 31.1 arm64 macOS package

**Summary**

Verify the download and identify the people whose release signatures you trust.

**Objective**

Verify the download and identify the people whose release signatures you trust.

**Why It Matters**

A SHA-256 hash only proves the file matches a manifest; verifying builder PGP signatures ties that manifest to the people whose release keys you actually chose to trust.

**Primary Risk / Failure Mode**

Skipping signature verification lets an attacker swap both the binary and the checksum file on a spoofed page, handing your wallet keys to compromised software on first launch.

**Core Explanation**

A download check has two parts. A checksum is a short fingerprint calculated from a file's contents; it helps detect whether the file changed. A digital signature connects the published checksum list to a signing key. You must also establish whose key it is, otherwise an attacker could supply their own file, checksum and signature.

Before you run Core, the steps in this lesson walk you through preparing the tools, checking the file and identifying several release signers. They explain the messages you should expect. These checks do not prove that the program has no bugs or that your computer is free of malicious software.

**Key Concepts**

- SHA256 is a hash function. Its checksum is a compact digest of a file's bytes. Matching the archive to SHA256SUMS detects changed bytes, but an attacker could replace both unless you authenticate the list.
- SHA256SUMS.asc holds detached OpenPGP signatures over SHA256SUMS. GnuPG, usually run as gpg, is software that verifies these signatures. OpenPGP is the format and protocol it implements.
- A builder keeps a private signing key secret and publishes a public key for verification. These release-signing keys are different from your Bitcoin wallet keys. You do not generate a GPG private key to verify a download.
- A fingerprint identifies a public key. Compare the full fingerprint with trustworthy independent sources, such as the builder's established personal site and a separately authenticated direct contact. Another page or mirror of the same compromised repository is not independent confirmation.
- Your local GPG keyring, or key database, stores the public keys you import. Importing a key only makes it available for checks; it does not establish the owner's identity or make the key trustworthy.
- Bitcoin Core releases carry signatures from multiple builders. Check valid signatures from several independently identified people you trust, as the official guide describes. Agreement on the release bytes is useful evidence, not proof that the source code is harmless.

**Vault & Node Track Overview (`Vault and Node`): Vault v0.9.0 and Node include verified Core 32.1**

- Both prepared Debian images already bundle Bitcoin Core 32.1 with published build provenance and signed checksums. You do not need to download and unpack a separate upstream tarball inside Vault or Node unless you are running the stock Debian DIY path.
- Read the SHA-256 and GPG builder-signature steps below anyway: the exact same verification logic protects you when verifying the Vault and Node ISOs themselves.
- **Link:** [Check your Vault or Node ISO](/bitcoin-core/debian-images/#verify-download)
- **Link:** [Rebuild the Vault or Node download](/bitcoin-core/debian-images/verification/#rebuild-tutorial)

**Guided Steps**

#### Step 1 (`tools-check`): Check the verification tools

- A terminal is an application where you type commands for the operating system. Open Debian's Terminal application on the online preparation computer. This is different from the text console inside Bitcoin Core.
- Run the command below. command -v looks for each named tool. It prints the location of each tool it finds; it prints nothing for a missing tool. Check all five names, because a minimal Debian installation may not include them.

*Command context:* Linux system terminal · not the Core console
```bash
command -v curl git gpg sha256sum tar
```

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** You see a location for curl, git, gpg, sha256sum and tar, or can name which ones are missing.
- **Troubleshooting / Help:** command -v finds installed tools. curl can download files, git downloads the builder-key repository, gpg checks signatures, sha256sum checks file contents and tar unpacks the archive. The browser downloads in later steps do not require curl.

#### Step 2 (`tools-install`): Install missing Debian packages

- Debian installs software in packages. apt is its package-management command, and sudo runs a command with administrator permission. The first command below refreshes the package list; the second installs the verification tools and supporting packages from your configured Debian repositories.
- Run these only if the tools are missing, while this computer has no wallet secrets. Read the proposed package changes before accepting, then repeat the tool check. If sudo is missing, the help below explains using the root administrator account with su -. If all tools are already present, continue without reinstalling them.

*Command context:* Linux system terminal · not the Core console
```bash
sudo apt update
sudo apt install ca-certificates curl git gnupg coreutils tar
```

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** curl, git, gpg, sha256sum and tar are available from Debian's authenticated packages.
- **Troubleshooting / Help:** sudo may itself be absent on a minimal Debian install. Use su - to enter the configured root account, run the apt commands without sudo, then exit. If you have no administrator access, resolve that first. Never run this online installation on a signer holding private keys.

#### Step 3 (`platform`): Download the matching package

- The download must match both your operating system and your processor. This example uses Linux on x86-64, the processor family Debian calls amd64. A .tar.gz archive is a compressed bundle of program files. Leave it unopened until verification is complete.
- Open the official Core download page listed under Sources. Save the following files together in a new folder: bitcoin-31.1-x86_64-linux-gnu.tar.gz, SHA256SUMS and SHA256SUMS.asc from release 31.1. SHA256SUMS lists file checksums; SHA256SUMS.asc contains signatures over that list. Check the current official release before following this worked example, and keep all three files from the same release. Other platforms need their matching instructions.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** All three files belong to release 31.1 and the archive matches your operating system and processor.
- **Troubleshooting / Help:** Debian calls this processor architecture amd64; the Core archive calls it x86_64. For Windows, macOS or another processor, use the matching official verification instructions. The Linux commands here do not apply unchanged.

#### Step 4 (`folder`): Check which folder the terminal is using

- Every terminal command runs from a particular folder, called the current directory. Open the terminal in the folder containing your three downloaded files, then run pwd and ls below. pwd prints the folder's location; ls lists its files. Compare both with the file manager.
- To move to another folder, use cd followed by its path. For example, cd Downloads/ enters Downloads when you are in your home folder. cd .. goes up one folder. Use the actual folder name on your computer, which may differ. Continue only when the archive and both SHA256SUMS files appear in the same location.

*Command context:* Linux system terminal · not the Core console
```bash
pwd
ls
```

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** You can see the exact archive, SHA256SUMS and SHA256SUMS.asc in the current folder.
- **Troubleshooting / Help:** pwd prints your current folder; ls lists its contents. cd changes folder, for example cd Downloads/ when you are in your home folder. cd .. goes to the parent folder. Folder names may be translated, so use the actual path shown in your file manager.

#### Step 5 (`hash`): Check the archive's checksum

- SHA256 calculates a checksum from the exact contents of a file. The command below calculates the archive's checksum and compares it with the value listed in SHA256SUMS. --ignore-missing skips entries for other downloads you did not save.
- Run it in the download folder and find the line for your exact .tar.gz filename. It must end with OK. A different filename, FAILED or no matching line means stop. This checks that the file matches the list; the next steps check who signed that list.

*Command context:* Linux system terminal · not the Core console
```bash
sha256sum --ignore-missing --check SHA256SUMS
```

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** The exact archive you downloaded is listed with OK.
- **Troubleshooting / Help:** A FAILED result or no matching file means stop. Check the folder, filename and release; do not run the downloaded program.

#### Step 6 (`builder-repo`): Obtain the builder public keys

- Core release builders independently build the software and sign release checksums. To verify a builder's signature, you need their public signing key. The secret private signing key stays with that builder; neither key is one of your Bitcoin wallet keys.
- A repository is a stored collection of project files. git clone downloads a copy. Run the command below in your download folder to obtain the official guix.sigs repository and its builder-keys folder. Downloading these keys does not yet establish whose keys they are.

*Command context:* Linux system terminal · not the Core console
```bash
git clone https://github.com/bitcoin-core/guix.sigs
```

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** A guix.sigs folder containing builder-keys is present.
- **Troubleshooting / Help:** Cloning downloads repository data; it does not run it or prove a key owner's identity. If that folder already exists, use a fresh verification folder instead of deleting unknown files.

#### Step 7 (`builder-import`): Import the public keys locally

- GnuPG is the signature-checking program, usually called gpg in commands. OpenPGP is the standard used for these signatures. GPG keeps imported public keys in a local keyring, which is simply its database of keys.
- Run the import command below. The * selects all the files in builder-keys. Importing makes the keys available for verification; it does not mean you trust every owner. You do not need to create a private GPG key to check a Core download.

*Command context:* Linux system terminal · not the Core console
```bash
gpg --import guix.sigs/builder-keys/*
```

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** GPG reports imported, updated or unchanged public keys.
- **Troubleshooting / Help:** This local keyring is not your Bitcoin wallet. Importing every builder key does not mean trusting every builder. You still need to identify the signers you rely on.

#### Step 8 (`fingerprints`): Identify the keys you will trust

- A fingerprint is the full identifier calculated from a public key. A copied name, email address or short key ID is not enough to establish identity. Run gpg --fingerprint below and record the full fingerprints of the builders you intend to rely on.
- For several builders, compare the full fingerprint with a trustworthy independent source, such as their established personal website or a separately authenticated direct contact. Another copy of the same repository is not independent. Record who you checked and how. If you cannot establish a key's identity, do not count its signature as trusted evidence.

*Command context:* Linux system terminal · not the Core console
```bash
gpg --fingerprint
```

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** You have a record of independently identified builder keys.
- **Troubleshooting / Help:** A name, email or short key ID can be copied. Use the full fingerprint and an independently authenticated source. If you cannot establish a key's identity, do not count its signature as trusted evidence.

#### Step 9 (`signature`): Verify who signed those checksums

- Run the command below to check the signatures in SHA256SUMS.asc against SHA256SUMS. Read the results for the builders whose full fingerprints you checked. Good signature means the signature matches that key. It does not, by itself, establish the person's identity.
- Confirm that several builders you independently identified have valid signatures. A missing public key means that particular signature was not checked. An uncertified-key warning concerns GPG's stored trust information; resolve identity independently rather than hiding the warning. Stop for a bad signature, a fingerprint mismatch, an expired or revoked key you rely on, or too few valid signatures from builders you have identified.

*Command context:* Linux system terminal · not the Core console
```bash
gpg --verify SHA256SUMS.asc SHA256SUMS
```

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** Several identified builders have valid signatures, and their full key fingerprints match your independent records.
- **Troubleshooting / Help:** A missing public key prevents GPG from checking that particular signature; it does not invalidate the others. An uncertified-key warning means GPG has not established the key owner's identity through its trust database. Verify identity independently. Stop for a bad signature, an unexplained fingerprint mismatch, an expired or revoked key you rely on, or too few valid signatures from identified builders. Do not change GPG's ownertrust settings just to hide warnings.

> **Vault & Node Track Equivalent (`Vault and Node` · Supplementary):** Who signed which download?
> - The builders in this exercise attest to the upstream Bitcoin Core release. Pavao’s separate signature on an image’s checksum list covers the complete Vault or Node image, including its desktop, installer and project tools. The screenshot verifies the signed Node v0.1.0-rc.4 ISO. Follow the current download guide for signature status, checksum and rebuild checks.
> - **Link:** [Check your Vault or Node ISO](/bitcoin-core/debian-images/#verify-download)
> - **Link:** [Rebuild the Vault or Node download](/bitcoin-core/debian-images/verification/#rebuild-tutorial)

#### Step 10 (`extract`): Extract the verified program

- Only after the file and signature checks pass, extract the archive. Extract means unpack the compressed files into a folder. Keep the bitcoin-31.1 folder in a location you control. The bin folder inside it contains the executable programs.
- In bitcoin-31.1/bin, run the command below. bitcoin-qt is Core's application with windows and menus; -version asks it to report its version. Keep the folder, because the next lesson starts this same verified program on Signet. If libraries, the supporting software the program needs, are missing, stop and resolve that during preparation.

*Command context:* Linux system terminal · not the Core console
```bash
./bitcoin-qt -version
```

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** The version output identifies Bitcoin Core 31.1.
- **Troubleshooting / Help:** If the program cannot run or reports missing libraries, use the official platform documentation. Do not download replacement executables from an error-message link.

**Key Takeaway:** A checksum matches file bytes; a valid signature ties the manifest to a key. Establishing whose key it is requires a separate identity check.

**Sources & Internal/External References**

- [Bitcoin Core · Official release verification](https://bitcoincore.org/en/download/)
- [Bitcoin Core · Guix release attestations and builder keys](https://github.com/bitcoin-core/guix.sigs)
- [GnuPG · Public keys, fingerprints and signatures](https://www.gnupg.org/gph/en/manual.html)
- [Debian · Package management](https://www.debian.org/doc/manuals/debian-reference/ch02.en.html)
- [Debian: authenticating installation images](https://www.debian.org/CD/verify)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.4: Practice with test coins first

- **Lesson ID:** `signet-why`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/learn-first-with-valueless-bitcoin`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `BIP 325 / Bitcoin Core 31.1` | **Estimated Time:** 3 min reading
- **Prerequisites:** `signet-install-verify`
- **Origin:** New curriculum v2 lesson

**Summary**

Learn the whole payment and recovery process before risking real bitcoin.

**Objective**

Learn the whole payment and recovery process before risking real bitcoin.

**Why It Matters**

Muscle memory built under zero financial stakes lets you make and diagnose mistakes before real savings are on the line.

**Primary Risk / Failure Mode**

Skipping straight to mainnet turns your first typo, missing backup, or fee misread into an irreversible financial loss.

**Core Explanation**

Linux customization was our computer sandbox. Signet/Regtest is our Bitcoin sandbox. Signet is a separate network for practicing with Bitcoin software. Its test coins are not intended to have monetary value. You can receive them, send them, make mistakes and repeat the exercise without putting your savings at risk. Mainnet is the real Bitcoin network, where payments transfer bitcoin that has monetary value.

You will receive test coins, send a small amount, save a wallet backup and restore the wallet from that file. Then you will send again using the restored wallet. That final payment checks whether the backup restores your ability to spend. Simply copying the file does not establish that.

**Callouts**

> **[WARNING] Practice payments are public too**
> Signet addresses and transactions are public. Use separate test keys and passwords. Never bring a real wallet's private keys or backup into a practice exercise.

**Completion Checklist**

- [ ] I understand why Signet coins are not mainnet bitcoin.
- [ ] I know that a test network does not justify introducing real secrets.
- [ ] I accept that I must repeat recovery before using real funds.

**Key Takeaway:** Test coins let you rehearse the real workflow while keeping mistakes away from your savings.

**Sources & Internal/External References**

- [BIP 325 — Signet](https://github.com/bitcoin/bips/blob/master/bip-0325.mediawiki)
- [Bitcoin Core 31.1 — Offline Signing Tutorial](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.5: Check whether you are using test coins or real bitcoin

- **Lesson ID:** `signet-vs-mainnet`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/mainnet-vs-signet`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `BIP 325 / Bitcoin Core 31.1` | **Estimated Time:** 3 min reading
- **Prerequisites:** `signet-why`
- **Origin:** New curriculum v2 lesson

**Summary**

Recognize Signet and mainnet before creating a wallet or sending a payment.

**Objective**

Recognize Signet and mainnet before creating a wallet or sending a payment.

**Why It Matters**

Bitcoin Core uses distinct data directories and address prefixes per network, so verifying the active chain keeps practice and savings cleanly separated.

**Primary Risk / Failure Mode**

Running commands against the wrong network directory can fund a mainnet wallet with real money while you think you are still practicing on Signet.

**Core Explanation**

Mainnet and Signet keep separate transaction histories. A Signet payment does not move real mainnet bitcoin. Core chooses which network to use when it starts. In this course, adding -signet to the launch command selects the practice network.

Core's console is a panel inside the application where you can enter text commands. The command getblockchaininfo reports the selected network in a field named chain. The value signet means our practice network; main means real Bitcoin. Check that value instead of guessing from a wallet name or an address. Addresses on some other test networks look like Signet addresses.

**Key Concepts**

- Signet and mainnet have separate transaction histories and data folders.
- A Signet destination cannot receive mainnet bitcoin. Check the selected network before sharing an address.
- A wallet name is only a label. Check the chain field in getblockchaininfo to establish which network Core is using.

**Key Takeaway:** The selected network determines which coins and addresses Core is using. Separate training wallets from every real-money wallet.

**Sources & Internal/External References**

- [BIP 325 — Signet](https://github.com/bitcoin/bips/blob/master/bip-0325.mediawiki)
- [Bitcoin Core 31.1 — Files and Data Directories](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.6: Open Core on the Signet practice network

- **Lesson ID:** `signet-start`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/start-bitcoin-core-on-signet`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `signet-vs-mainnet`
- **Origin:** First-principles curriculum v4

**Summary**

Confirm the practice network in the GUI before making a wallet.

**Objective**

Confirm the practice network in the GUI before making a wallet.

**What You Learn / Do**

Confirm the practice network in the GUI before making a wallet.

**Why It Matters**

The network tells you whether you are using test coins or real bitcoin.

**Primary Risk / Failure Mode**

An ordinary mainnet window is not a safe substitute for an explicitly selected practice network.

**Core Explanation**

Signet is a public Bitcoin practice network. Its coins are for testing. Core’s graphical application includes the node; there is no separate server to start for these lessons.

Synchronization can run while you create an empty wallet and rehearse file handling. Wait until the online node is up to date before treating balances and confirmations as current.

**Guided Steps**

#### Step 1 (`launch-v4`): Launch the verified application on Signet

- Close your other Core test window. From the verified bitcoin-31.1/bin folder on Debian, start the command below. Choose a separate practice data folder when prompted.
- The -signet option selects the test network. Do not omit it. On another supported operating system, pass the same option to the matching verified graphical application.

*Command context:* Debian terminal · launch GUI
```bash
./bitcoin-qt -signet
```

> **Step Warning:** Test coins only. Keys and weak training passphrases from this course must never be reused for mainnet.

- **Expected Result:** The window identifies Signet and starts synchronizing.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

> **Vault & Node Track Equivalent (`Vault` · Replaces Stock Step):** Start the offline signer on Signet
> - Boot a fresh Vault v0.9.0 Live RAM session with networking disconnected. Before opening Bitcoin Core, open Terminal and run the commands below. The first two commands select Signet in this temporary session. The last starts Vault’s protected Bitcoin Core launcher. If bitcoin.conf already exists, start a fresh practice session.
> *Terminal · fresh Vault live session:*
> ```bash
> mkdir -p "$HOME/.bitcoin" && (set -C; echo chain=signet > "$HOME/.bitcoin/bitcoin.conf") && core-vault-bitcoin
> ```
> - **Expected Result:** Bitcoin Core opens with [signet] in the title. Start this way again after each fresh Vault boot.

#### Step 2 (`inspect-gui-v4`): Verify the network and synchronization

- Look for Signet in the window title and open Window → Information. Check the Network field. On platforms whose menu arrangement differs, open the Information tab in the node window.
- Return to the main window. Open the synchronization indicator to see download and verification progress. Wait for “Up to date” before the receive/send exercise. No console command is needed for these checks.

- **Expected Result:** The Information tab says Signet. You can identify whether the node has caught up.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

> **Vault & Node Track Equivalent (`Node` · Replaces Stock Step):** Select Signet on a dedicated practice Node
> - On a fresh Node v0.1.0-rc.4 installation with its default clearnet profile, open Terminal from Home before starting Bitcoin Core. Network & Privacy controls how Node connects to peers. To select the Bitcoin chain, copy the command below into Terminal and press Enter. It reads the existing settings, changes the chain to Signet, and applies them through Node’s configuration tool.
> - When the tool returns a successful result, open Bitcoin Core from Home. Choose a data location and block storage limit in Welcome. Open Window → Information and look for Name under Network. It should read signet. Wait for the online Node to catch up before you spend. Leave networking disabled on Vault.
> *Terminal · dedicated Node v0.1.0-rc.4 with the default clearnet profile:*
> ```bash
> python3 -c 'import json; s=json.load(open("/etc/bitcoin-core-node/setup.json")); assert s["profile"]=="clearnet"; s["network"]="signet"; print(json.dumps({"setup":s}))' | pkexec /usr/libexec/core-node-admin configure
> ```
> - **Expected Result:** Both Core windows identify Signet. Only the online Node synchronizes with peers.

**Scenario Drill (`drill-wrong-network-prefix`)**

- **Prompt:** Bob opens Bitcoin Core for his Signet practice session by double-clicking the desktop launcher without checking the network option. When he clicks Receive, the generated address starts with bc1q instead of tb1q.
- **Question:** What happened, and what should Bob do before creating or funding any wallet?
  - `mainnet` **[CORRECT]**: Core opened on mainnet rather than Signet; close Core and relaunch explicitly with -signet so training wallets never touch mainnet. — *Correct. Mainnet Bech32 addresses start with bc1, while Signet/testnet Bech32 addresses start with tb1. Never create practice wallets or run tests inside a mainnet data directory.*
  - `normal`: All modern descriptor wallets start with bc1q regardless of network. — *False—network prefixes exist precisely so you can distinguish mainnet (bc1) from Signet/testnet (tb1) at a glance.*
  - `rename`: Rename the wallet to 'signet-practice' and it will automatically switch to Signet. — *A wallet name does not change which chain the node is connected to.*

**Key Takeaway:** An explicit Signet data directory makes the training environment identifiable and keeps its working files separate.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet GUI actions](https://github.com/bitcoin/bitcoin/blob/v31.1/src/qt/bitcoingui.cpp)
- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: The standard Core 31.1 instructions were source-reviewed on 2026-09-14. On the prepared-image path, Vault v0.9.0 ran on public Signet with networking disabled. Node v0.1.0-rc.4 reported Signet, seven outbound peers, and a current chain tip.

---

### Lesson 2.7: Keep every block or save disk space with pruning

- **Lesson ID:** `2.3`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/full-vs-pruned-node`
- **Kind:** `reading` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `signet-start`
- **Origin:** Moved from legacy module 2

**Summary**

Understand what pruning saves and how it affects wallet recovery.

**Objective**

Understand what pruning saves and how it affects wallet recovery.

**What You Learn / Do**

Choose whether to keep all old blocks or delete older block files after checking them.

**Why It Matters**

Pruning saves disk space while still checking Bitcoin's rules. Restoring an old wallet can require blocks that a pruned node has already deleted.

**Primary Risk / Failure Mode**

Pruning changes what is kept on disk, not which rules the node checks. Do not assume an old wallet can be fully scanned with only the remaining block files.

**Core Explanation**

An archival full node keeps the old blocks after checking them. A pruned full node checks the same Bitcoin rules but deletes older block files to save disk space. Pruning does not mean trusting someone else to validate the transactions, and an archival node is not required for safe wallet operation.

The difference matters when restoring a wallet. Core may need old blocks to find its earlier payments. If your pruned node has deleted those blocks, you need access to that history again, including downloading and validating it when necessary. Keeping the full archive makes that task easier when you have enough storage. Neither choice replaces wallet backups.

**Key Takeaway:** Pruning saves storage after validation. Missing historical blocks may still be needed when recovering an old wallet.

**Sources & Internal/External References**

- [Core 31.1 · Files and data directory](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Core 31.1 · Pruning options and recovery limits](https://github.com/bitcoin/bitcoin/blob/v31.1/src/init.cpp)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

## Chapter 07: Operate one Core wallet

### Lesson 2.8: Create a wallet used only for practice

- **Lesson ID:** `signet-first-wallet`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/first-signet-wallet-and-address`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 10–15 min
- **Prerequisites:** `signet-start`
- **Origin:** New curriculum v2 lesson

**Summary**

Create the named test wallet and check that it can hold signing keys.

**Objective**

Create the named test wallet and check that it can hold signing keys.

**Why It Matters**

Named descriptor wallets keep test experiments explicit instead of hiding keys inside an anonymous default directory.

**Primary Risk / Failure Mode**

Leaving wallets unnamed or reusing the same generic name across sessions makes it easy to back up or delete the wrong file later.

**Core Explanation**

A wallet name is a local label, not a Bitcoin address. We use signet-training-wallet so you can recognize this practice wallet in Core's wallet selector. Never reuse its keys or password for real savings.

Core can create different kinds of wallet. For this exercise, it must contain private keys so that it can sign a test payment. After the passphrase lessons, you will encrypt those keys and make a fresh backup before receiving test coins.

**Callouts**

> **[WARNING] Keep practice and real wallets separate**
> Later, mainnet gets new keys, a new wallet password and new backups. Do not reuse the Signet wallet or convert its backup into your real-funds setup.

**Guided Steps**

#### Step 1 (`create`): Create signet-training-wallet

- After confirming Signet, choose File → Create Wallet and name it signet-training-wallet. This name identifies the wallet on your computer; it is not a receiving address.
- For this practice exercise leave Encrypt Wallet unchecked, because encryption is taught separately after passphrase generation. Leave Disable Private Keys unchecked so the wallet can sign, and Make Blank Wallet unchecked so Core creates its normal starting keys. Do not receive coins before encryption and the new backup.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** The selected wallet is signet-training-wallet.
- **Troubleshooting / Help:** If the name already exists, return to that training wallet or use a fresh test data directory; never overwrite another wallet.

#### Step 2 (`receive-gui-v4`): Create and record a practice receiving address

- Confirm the selected wallet name. Open Receive, add the label “first practice receipt” and choose Create new receiving address. The dialog shows the address and a QR code.
- Record the address and wallet name in your test notes. An address is public payment information; it is not the private key. On Signet, a native SegWit address starts with tb1. The same prefix can appear on other test networks, so the network check still matters.

- **Expected Result:** A receiving address appears in the intended Signet wallet, with the label you chose.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Completion Checklist**

- [ ] I can create a named wallet and locate its receiving address without using the console.

**Key Takeaway:** A wallet name identifies a local file collection; a receiving address identifies where a Bitcoin payment can be sent.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1 — Files and Data Directories](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.9: How strong does my wallet passphrase need to be?

- **Lesson ID:** `passphrase-strength`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/passphrase-strength`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `signet-first-wallet`
- **Interactive Widget:** `entropy-table`
- **Origin:** First-principles curriculum v4

**Summary**

Understand randomness before counting characters or words.

**Objective**

Understand randomness before counting characters or words.

**What You Learn / Do**

Understand randomness before counting characters or words.

**Why It Matters**

An attacker who obtains the encrypted file can try guesses without asking your permission.

**Primary Risk / Failure Mode**

A familiar sentence can be easier to guess than a shorter sequence generated independently at random.

**Core Explanation**

If a list contains N different words, one equally likely selection has N possibilities. Choosing another word independently multiplies that count by N again. Word order matters, and a repeated word is a valid random result.

A bit represents a doubling of the possibilities. The expression log2(N) counts how many doublings produce N. For n independent, equally likely choices, entropy is n × log2(N) bits. This describes the selection process; a sentence you invent does not become random because it contains the same number of words.

The bundled large list in the reviewed Debian KeePassXC package contains 7,772 distinct lowercase words. The calculator defaults to that actual count: one word gives about 12.92 bits, five 64.62, six 77.54 and eight 103.39. A fixed space between words adds no extra entropy.

Six independently generated KeePassXC words are the course recommendation: about 77.54 bits of selection entropy, with fewer words to memorize, type and recover. Choose eight if you are comfortable memorizing two more words: about 103.39 bits and a larger margin against offline guessing. This is a practical recommendation, not a cryptographic minimum or a guarantee for every future attacker.

Going from six to eight independent words adds about 25.85 bits and multiplies the search space by 7,772² = 60,403,984, about 60.4 million. At the same guess rate, an exhaustive search and its average cost grow by that factor. The advantage of six is the shorter phrase; the advantage of eight is extra guessing resistance for two more words. Neither protects against malware, disclosure or a lost recovery record. Keep a separately protected backup even if you memorize the phrase.

A Core passphrase protects private key material in an encrypted file. BIP39 words encode a root recovery secret. Their roles differ; neither a word count nor a readable format tells you whether the generating process was sound.

Our default generator is KeePassXC on the clean dedicated Debian computer. It requests secure random bytes from Linux and uses them to select words. Linux gathers unpredictable input from device activity and other sources, mixes it into protected internal state and uses cryptography to produce bytes. A CSPRNG is a cryptographically secure pseudorandom number generator: its calculations are deterministic, but an attacker without its secret internal state should not be able to predict the output when it is properly initialized.

Core itself depends on secure computer-generated randomness to create wallet keys. Using KeePassXC on this same prepared foundation is consistent with that trust. Use its verified bundled list and keep every generated word in order, including repetitions. The slider below translates word count into entropy, estimated guessing time and cost. Open its settings to change the GPU count or see the calculation before generating a phrase.

**Key Takeaway:** Use six random KeePassXC words as the default; choose eight if two extra words are comfortable to memorize. Compare 77.54 with 103.39 bits, and keep a separate recovery record in either case.

**Sources & Internal/External References**

- [Debian Stable: KeePassXC minimal 2.7.10+dfsg1-1](https://packages.debian.org/trixie/keepassxc-minimal)
- [KeePassXC 2.7.10: passphrase generation and list loading](https://github.com/keepassxreboot/keepassxc/blob/2.7.10/src/core/PassphraseGenerator.cpp)
- [KeePassXC 2.7.10: bundled large wordlist](https://github.com/keepassxreboot/keepassxc/blob/2.7.10/share/wordlists/eff_large.wordlist)
- [KeePassXC 2.7.10: random bytes and unbiased integer selection](https://github.com/keepassxreboot/keepassxc/blob/2.7.10/src/crypto/Random.cpp)
- [Linux random interfaces](https://man7.org/linux/man-pages/man4/random.4.html)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.10: Explore the cost of guessing

- **Lesson ID:** `brute-force-economics`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/brute-force-economics`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `passphrase-strength`
- **Interactive Widget:** `brute-force`
- **Origin:** First-principles curriculum v4

**Summary**

Change public assumptions and see how the search grows.

**Objective**

Change public assumptions and see how the search grows.

**What You Learn / Do**

Change public assumptions and see how the search grows.

**Why It Matters**

An attacker spends resources to search a space of possible passphrases.

**Primary Risk / Failure Mode**

A precise-looking price can hide an unrealistic guess rate or ignore how the secret was actually generated.

**Core Explanation**

Move the word-count slider from one to twelve uniformly random words to translate entropy into estimated time and dollars. Six words remain the course default; eight add a margin if two more words are comfortable to memorize. Choose the wordlist, then set a whole GPU count and a guess rate and rental price per GPU. With ideal parallelism, more GPUs divide elapsed time while multiplying the hourly bill, so total GPU-hours and cost stay the same. Average search is approximately half the space; full search tries every candidate once. Neither is a promise about when a particular secret will be found.

The starting rate is 32,880 guesses per second, reported for one RTX 4090 in a Hashcat 7.0.0 Bitcoin/Litecoin wallet.dat benchmark (mode 11300, reporting 200,459 iterations). The USD 0.89 hourly rental input uses Runpod’s headline RTX 4090 price checked October 14, 2026. This is a benchmark-based illustration, not a measurement of your wallet. The 0.55 kW per-GPU power input includes an assumed share of host-system power; it and the USD 0.15/kWh electricity price are explicit assumptions. Electricity and rental are alternative cost views; do not add the same energy cost twice.

Core 31.1 encrypts private key material using AES-256-CBC and derives an encryption key from the passphrase using salted, repeated SHA-512 work. Its implementation calibrates the iteration count to a target duration on the machine doing encryption, subject to a minimum. That slows each guess; it does not make a predictable passphrase random.

A real attack depends on the wallet’s stored derivation parameters, hardware, software optimization, parallel machines, electricity and future improvements. Do not interpret the result as an insurance quote or aim for an estimated attack cost only slightly above the wallet’s value. Keep a large margin and review it over time.

An attacker who obtains an encrypted wallet can try guesses without asking you or this website. The work consumes computing time, energy and equipment, and prevents those resources from being used elsewhere. This opportunity cost matters even when a machine is already owned.

Compare six and eight words with 1, 10, 100 or 1,000 GPUs, then change the per-GPU assumptions. Slide through shorter and longer phrases to see how each extra word changes the time, cost and real-world comparisons. Open the calculator settings for the wordlist, GPU assumptions and formula. The aim is intuition, not choosing the largest number out of fear. Do not match a $100,000 wallet to a $101,000 attack estimate: future purchasing power, better attack tools and uncertain hardware costs require a much larger margin. Once the attack is already economically absurd under demanding assumptions, further entropy has diminishing practical value. Review the margin over time.

**Key Takeaway:** Guessing consumes resources, but illustrative costs are not guarantees. Keep a substantial security margin instead of matching an estimate to your balance.

**Sources & Internal/External References**

- [Hashcat 7.0.0: reported RTX 4090 wallet benchmark](https://hashcat.net/forum/thread-13338-post-63594.html)
- [Runpod RTX 4090 rental pricing](https://www.runpod.io/gpu-models/rtx-4090)
- [Bitcoin Core 31.1: passphrase derivation and AES encryption](https://github.com/bitcoin/bitcoin/blob/v31.1/src/wallet/crypter.cpp)
- [Bitcoin Core 31.1: wallet root generation](https://github.com/bitcoin/bitcoin/blob/v31.1/src/wallet/wallet.cpp)
- [KeePassXC 2.7.10: bundled large wordlist (7,772 entries)](https://github.com/keepassxreboot/keepassxc/blob/2.7.10/share/wordlists/eff_large.wordlist)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.11: Generate the passphrase with KeePassXC

- **Lesson ID:** `generate-passphrase`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/generate-passphrase`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `KeePassXC 2.7.10+dfsg1-1 · Debian 13 Stable amd64 · Botan 2.19.5+dfsg-4` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `brute-force-economics`
- **Origin:** First-principles curriculum v4

**Summary**

Use the secure randomness already available on your clean Debian system.

**Objective**

Generate and record six independent words, or eight for extra margin, using the verified bundled list.

**What You Learn / Do**

Choose words by a random procedure you can explain.

**Why It Matters**

The strength calculation is only valid when the generating method matches it.

**Primary Risk / Failure Mode**

Picking attractive words, reusing an online password or losing the record defeats the intended protection.

**Core Explanation**

Use KeePassXC on the clean dedicated Debian environment. The computer is not inventing a clever password: the application requests secure random bytes from the operating system and uses them to select words. For this stage, generate a disposable Signet passphrase. The same method will later run on the prepared offline signer before any real wallet is created.

Linux gathers unpredictable input from device activity and other sources, mixes it into protected internal state and uses cryptography to produce random bytes. A CSPRNG is a cryptographically secure pseudorandom number generator. Its calculations are deterministic, but an attacker without its secret internal state should not be able to predict the output. The relevant question is whether the source is properly initialized and the implementation is sound, not whether a human or a machine performed the procedure.

Bitcoin Core already relies on secure computer-generated randomness to create wallet keys. Our clean Linux and generic-hardware foundation therefore needs a trustworthy random source in either case. Use KeePassXC to turn that source into independent random word selections.

The reviewed Debian package includes eff_large.wordlist with 7,772 distinct words. Use it directly; no custom wordlist import is needed. Six independent choices give about 77.54 bits, and eight give about 103.39 bits.

Start with six words. If memorizing two additional words is comfortable for you, choose eight for a larger guessing margin. Keep a separate recovery record in either case; memorization is an additional way to access the credential, not the only backup.

**Callouts**

> **[IMPORTANT] Dedicated Debian images — downloads & verification**
> Bitcoin Core Vault v0.9.0 includes KeePassXC for this task. Select the intended word count and list, generate locally in the offline environment, protect the exact result separately and prove recovery. Download the published ISO and signed checksum manifest from the Debian images page. ([Link](/bitcoin-core/debian-images/))

**Guided Steps**

#### Step 1 (`keepass-bundled-v41`): Select the bundled generator settings

- Open KeePassXC. You can use its generator without creating a password database. Choose Tools → Password Generator, then Passphrase. Select (SYSTEM) eff_large.wordlist, set Word Count to 6 (or 8 if you are comfortable memorizing two extra words), choose lower case and use a single space as the word separator.
- Check these settings yourself; they may reflect a previous session. Use the Generate control (the circular-arrow button) to create the test phrase. Keep exactly what the generator selects, including repeated words. Do not substitute words you prefer or keep regenerating until the result looks memorable.

- **Expected Result:** The selected bundled list has 7,772 choices; six generated words give about 77.54 bits, or eight about 103.39 bits. No custom file is needed.
- **Troubleshooting / Help:** If the list is missing, the word count is wrong or the result is empty, stop and check the installed package and generator settings. An unfamiliar version needs a fresh source/list comparison, not an assumed count.

> **Vault & Node Track Equivalent (`Vault` · Supplementary):** Open KeePassXC from Vault Home
> - The generator opens on the Passphrase tab with six words selected. Inspect the word list and choose the length for this exercise. Generate a fresh practice phrase locally. Keep the exact words, separators and capitalization in your separate recovery record.
> - **Expected Result:** You can recreate the disposable phrase from the record without leaving it on the Node or in a screenshot.

#### Step 2 (`record-v4`): Record exactly what was generated

- Write the words in order, including any repetition, with the separator and case unambiguous. Store the record separately from the wallet backup locations you are protecting. A second password record may be justified, but give it its own access and loss model.
- Do not rely on memory alone. If you use an encrypted password database, its master passphrase and recovery procedure become part of this system. Do not put the only copy inside the wallet backup it is needed to unlock.
- Keep this generated phrase off websites and screenshots. A password database is optional for storage; it is not required simply to use the generator.

- **Expected Result:** A readable, independently protected record can reconstruct the exact passphrase.
- **Troubleshooting / Help:** Check the wordlist, word count and written order. Do not repair an uncertain phrase by inventing a missing word. For this disposable exercise, generate a fresh phrase and make a clear record.

#### Step 3 (`record-check-v4`): Check the written record before using it

- Count the six words (or eight if selected) and verify their order, case and separators against the generated result. Read it back carefully. The next lesson will use it in a disposable encrypted wallet and prove the record through signing.

- **Expected Result:** The record unambiguously reproduces the generated test phrase; the following wallet exercise will test it.
- **Troubleshooting / Help:** Check the wordlist, word count and written order. Do not repair an uncertain phrase by inventing a missing word. For this disposable exercise, generate a fresh phrase and make a clear record.

**Notes**

- Implementation reviewed: Debian 13 Stable amd64 keepassxc-minimal 2.7.10+dfsg1-1 with libbotan-2-19 2.19.5+dfsg-4. Random.cpp selects Botan::System_RNG. The inspected Debian Botan build enables the device RNG path and sets BOTAN_SYSTEM_RNG_DEVICE to /dev/urandom; its library contains that path. This is a request to Linux’s kernel random generator, not an internet service. Other versions or builds may use a different system interface.
- The device path reads bytes from /dev/urandom. It does not itself wait for initial seeding as Linux’s getrandom interface normally does. This procedure assumes a normally booted, maintained physical Debian desktop with initialized kernel randomness. Early-boot software, copied virtual-machine state and unusual embedded systems need their own review; this source inspection does not certify every platform.
- PassphraseGenerator.cpp loads words into a set that removes duplicates, then requests a random index for each word. Random::randomUInt rejects the small upper tail of a 32-bit draw before taking its remainder modulo the list size. Without that rejection, some indexes could receive more possible draws than others. For 7,772 words, 4,294,962,640 values are accepted, exactly 552,620 per index; 4,656 values are rejected and redrawn. Uniform bytes therefore produce uniform word selections.
- The packaged list and source list were byte-identical, with 7,772 distinct entries even after lowercase conversion. Each word is chosen independently, with replacement, so duplicates in the generated phrase are allowed. The generator’s source default is seven words; explicitly select six words, or eight for extra margin rather than relying on a factory or saved setting.

**Key Takeaway:** Use KeePassXC’s bundled large list on clean Debian: six independent words by default, or eight for extra margin if the additional memorization is comfortable. Back up the phrase separately.

**Sources & Internal/External References**

- [Debian Stable: KeePassXC minimal 2.7.10+dfsg1-1](https://packages.debian.org/trixie/keepassxc-minimal)
- [KeePassXC 2.7.10: passphrase generation and list loading](https://github.com/keepassxreboot/keepassxc/blob/2.7.10/src/core/PassphraseGenerator.cpp)
- [KeePassXC 2.7.10: random bytes and unbiased integer selection](https://github.com/keepassxreboot/keepassxc/blob/2.7.10/src/crypto/Random.cpp)
- [KeePassXC 2.7.10: bundled large wordlist](https://github.com/keepassxreboot/keepassxc/blob/2.7.10/share/wordlists/eff_large.wordlist)
- [Debian: Botan 2.19.5+dfsg-4](https://packages.debian.org/trixie/libbotan-2-19)
- [Botan 2.19.5: system RNG implementation](https://github.com/randombit/botan/blob/2.19.5/src/lib/rng/system_rng/system_rng.cpp)
- [Linux random interfaces](https://man7.org/linux/man-pages/man4/random.4.html)
- [The Hardware Wallet Detour](/bitcoin-core/the-hardware-wallet-detour/)
- [Download Vault and Node Debian images and verification files](/bitcoin-core/debian-images/)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 source and sequence review. Debian package files and generator implementation were inspected; this is not a physical Debian installation or a funded Signet test.

---

### Lesson 2.12: Protect the test wallet with a password and back it up

- **Lesson ID:** `signet-encrypt-new-backup`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/encrypt-signet-wallet-and-create-new-backup`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 15-20 min
- **Prerequisites:** `generate-passphrase`
- **Interactive Widget:** `wallet-timeline`
- **Origin:** New practical milestone in curriculum v2.1

**Summary**

Save a new backup after encryption and record its password separately.

**Objective**

Save a new backup after encryption and record its password separately.

**Why It Matters**

Encrypting a Core wallet replaces its active key-generation seed, so the post-encryption snapshot is the first backup that covers future addresses.

**Primary Risk / Failure Mode**

Keeping only a pre-encryption backup leaves you unable to recover coins sent to addresses generated after you encrypted the wallet.

**Core Explanation**

Encryption makes the private key material in the wallet file unusable without the passphrase. Core calls the wallet password a passphrase. It protects a locked backup while you preserve a separate, recoverable record of that credential.

When this Core version first encrypts the wallet, it replaces the starting secret used for new keys and refreshes its prepared keys. A backup made before encryption will not cover the new keys. Make the new backup immediately, before receiving coins, and keep the password in a separate recoverable place.

**Callouts**

> **[WARNING] Make a new backup after encryption**
> Core 31.1 replaces its pool of prepared keys and creates a new HD seed, the starting secret for generating future keys, when it encrypts the wallet. An earlier backup cannot recover funds received to those new keys. Back up again after changing the wallet password too. If Core migrates an older wallet format and produces several wallets, back up every resulting wallet.

> **[IMPORTANT] Encryption does not hide every wallet record**
> Core encrypts private keys. Someone who obtains the file may still see transaction records, public keys and other wallet information.

**Guided Steps**

#### Step 1 (`context-gui-v4`): Confirm the selected wallet and network

- Read Signet in the window title and the Network field in Window → Information. Confirm signet-training-wallet is selected. Use a newly generated test-only passphrase from the earlier generation lesson.

- **Expected Result:** The correct named Signet wallet is selected; no console check is needed.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 2 (`encrypt`): Encrypt the test wallet

- Choose Settings → Encrypt Wallet in the Core window. Enter your dedicated test password twice in Core's dialog. Passphrase is Core's word for the wallet password; both entries must match.
- Read Core's warning about making a fresh backup. Encryption protects the private keys while the wallet is locked. Core has no password-reset option. If this test wallet is already encrypted, use its known test password rather than changing another wallet.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** Core confirms encryption and the wallet displays its encrypted state.
- **Troubleshooting / Help:** A forgotten password cannot be reset. If already encrypted, use the known test password; do not guess or change another wallet.

#### Step 3 (`backup`): Save a post-encryption backup

- With signet-training-wallet selected, choose File → Backup Wallet. Save a new file named signet-training-after-encryption.dat in an existing backup folder outside the active wallet's own folder. The .dat ending identifies the saved data file; the full filename helps you recognize this particular test copy.
- Use Core's backup command rather than copying an open wallet database yourself. This new copy is needed because first-time encryption changes the starting secret used for new keys. An older, pre-encryption backup is not a substitute.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** Core reports no backup error and the new file exists at the recorded location.
- **Troubleshooting / Help:** Create the destination folder and check write access if saving fails. Copying the live wallet.dat by hand is not the backup procedure.

> **Vault & Node Track Equivalent (`Vault` · Supplementary):** Export the wallet after Core encryption
> - In a separate Vault exercise with a disposable wallet, open Wallet Backup on Home and select the intended wallet. Under Save to, select your external backup drive and choose a new .gpg filename. Supply an independently generated GPG passphrase and wait for the completed backup check.
> - **Expected Result:** You can locate the encrypted file on the external medium and explain when recovery needs the GPG passphrase and when it needs the Core passphrase.

#### Step 4 (`record`): Record what recovery needs

- Write down the network, wallet name, Core version, backup date and file location. Keep the test password in a different recoverable place. Someone following the notes should be able to find both without needing the original computer to work.
- A second file on the same USB drive does not protect against losing that drive. The public blockchain can be downloaded again, but your private keys and password cannot. You will test the actual backup by restoring and spending in later steps.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** You can locate the new backup and its password independently.
- **Troubleshooting / Help:** A copy made before encryption does not cover the new keys. A copy on the same USB is not protection against losing that USB.

**Key Takeaway:** First-time encryption changes the active key-generation roots. Save a fresh backup and preserve its passphrase separately.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1 — Files and Data Directories](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Bitcoin Core 31.1: encryption and change-passphrase dialogs](https://github.com/bitcoin/bitcoin/blob/v31.1/src/qt/askpassphrasedialog.cpp)
- [KeePassXC 2.7.10: bundled large wordlist (7,772 entries)](https://github.com/keepassxreboot/keepassxc/blob/2.7.10/share/wordlists/eff_large.wordlist)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise. | Practical review (`2026-09-13`): Core 31.1 macOS GUI dialog/menu inspection and automated Regtest encryption, passphrase-change, old/new backup restoration and signing. Not a full Debian GUI run.

---

### Lesson 2.13: Receive test coins and send a small payment to yourself

- **Lesson ID:** `signet-receive-send`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/first-signet-receive-and-send`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 15–25 min active + confirmations
- **Prerequisites:** `signet-encrypt-new-backup`
- **Origin:** New curriculum v2 lesson

**Summary**

Recognize the amount received, the payment, the fee and any money returned as change.

**Objective**

Recognize the amount received, the payment, the fee and any money returned as change.

**Why It Matters**

Reading inputs, recipient outputs, change addresses, and fee rates in Core builds the habit that later protects you from blind signing.

**Primary Risk / Failure Mode**

Confirming a send without checking the change output and total fee can pay an unintended destination or burn far more sats than expected.

**Core Explanation**

A receiving address tells a sender where to pay. It is public information you can share for that payment, not a password or a private key. A Signet faucet is a service that sends small amounts of free test coins to your practice address.

A confirmation means that a transaction has been included in a block. When you later spend a received amount, Core may use more than the payment needs and return the remainder to your own wallet as change. The transaction fee is the difference between everything spent and everything paid out, including that change.

**Guided Steps**

#### Step 1 (`receive`): Request test coins

- Read Signet in the window title and the Network field in Window → Information. Confirm that the node has finished synchronizing. In signet-training-wallet choose Receive → Create new receiving address. Record that address. It is the public destination for this test payment, not a wallet secret.
- Use the Signet faucet linked from the official offline-signing tutorial in Sources. A faucet gives out test coins. Give it only the receiving address, never a password or wallet file, and never pay for test coins. A faucet may be unavailable; do not change networks simply to make an address work.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** A faucet transaction appears in Core for your recorded address.
- **Troubleshooting / Help:** Faucets may be unavailable or rate-limited. Wait or use another faucet for the same default Signet; do not switch networks to make an address work.

#### Step 2 (`confirmed`): Wait until the received coins have a confirmation

- Open Transactions and inspect the payment you received. One confirmation means it has been included in a block. Wait for at least one confirmation before using these coins in the exercise.
- Open the received transaction’s details in the GUI and record its transaction ID, address and amount. The transaction ID identifies that payment in the history. Check that the confirmed receipt is reflected in the wallet’s available balance. The next coin-control lesson shows the individual unspent amounts.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** The received amount has at least one confirmation and Core reports that this wallet can spend it.
- **Troubleshooting / Help:** An unconfirmed receipt is different from a missing receipt. Check chain, synchronization and the exact address before requesting again.

#### Step 3 (`send`): Review a small self-transfer

- Create another receiving address in your own test wallet. In Send, enter that address and a small amount below your confirmed balance. Leave enough for the fee and the later recovery exercise. This is a self-transfer, a payment between addresses in your own wallet.
- Choose a displayed fee rate, the price paid per unit of transaction size. Before sending, compare the full destination, payment amount and total fee in Core's confirmation dialog. Unlock with the test password when requested, then send. If you do not understand the total fee, stop before approving.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** Core reports a transaction ID; the transaction pays the second address you recorded.
- **Troubleshooting / Help:** If fee estimation is unavailable, wait for more network data or use a deliberately chosen Signet-only custom fee. Do not press Send without understanding the displayed total.

#### Step 4 (`change`): Identify the fee and change

- After the payment confirms, inspect it in Core. Inputs are the previously received amounts used to fund the payment. Outputs are the new amounts assigned to addresses. If an input is larger than the payment plus fee, Core can return the remainder to your own wallet as change.
- Check the amount sent to your recorded address, any change returning to you and the fee. The fee equals total inputs minus total outputs. Because this payment went to yourself, your overall balance falls only by the fee. Use Core's ownership information to recognize change rather than guessing from the address.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** You can identify the recipient, any change, the fee and a confirmation.
- **Troubleshooting / Help:** Change is not another payment to a stranger. Use the wallet's ownership information rather than recognizing an address by sight.

**Key Takeaway:** Receiving, reviewing and sending are separate checks. Verify the address, amount and fee before authorizing a payment.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 · Wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1 · Offline signing](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Bitcoin Core 31.1 · Wallet RPC source](https://github.com/bitcoin/bitcoin/tree/v31.1/src/wallet/rpc)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.14: Choose coins, fees and the final transaction deliberately

- **Lesson ID:** `coin-control-fees`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/coin-control-fees`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `signet-receive-send`
- **Origin:** First-principles curriculum v4

**Summary**

Understand the information in the Send review before approving it.

**Objective**

Understand the information in the Send review before approving it.

**What You Learn / Do**

Understand the information in the Send review before approving it.

**Why It Matters**

A payment may spend several earlier receipts and return the remainder to your own wallet.

**Primary Risk / Failure Mode**

Choosing the wrong recipient, combining unrelated coins or misreading the fee can create a costly mistake.

**Core Explanation**

A UTXO is an unspent transaction output: a piece of bitcoin available to spend. Think of several received amounts in separate envelopes. A transaction opens whole selected envelopes, pays the recipient and returns any remainder as change.

Coin control lets you choose which outputs to spend. Joining outputs can reveal that they belong to the same spender. A fee rate prices transaction size, not the value sent; sat/vB means satoshis per virtual byte, a measure used for transaction fees.

**Guided Steps**

#### Step 1 (`enable-v4`): Enable the GUI’s coin-selection controls

- In Core’s wallet preferences, enable coin control features. On Debian this is under Settings → Options → Wallet. Return to Send and open Inputs.
- Use only your funded Signet practice wallet. Select a confirmed output and inspect its amount, label, date and confirmations. If it is empty, complete the earlier practice receipt first.

- **Expected Result:** The selected inputs and amount are visible; you can explain which earlier receipt is being spent.
- **Troubleshooting / Help:** Recheck the selected wallet, confirmed spendable outputs and fee units. A fee rate in satoshis per virtual byte is not the same number as the transaction’s total fee.

#### Step 2 (`fee-v4`): Choose and explain the fee

- Enter a practice recipient address and a small amount. Expand the transaction-fee controls. Choose a confirmation target when estimation is available, or a deliberate custom rate for the test. Read the displayed unit: do not mistake BTC/kvB for sat/vB.
- An estimator may be unavailable on a new node or test network. Stop if you cannot interpret the fee. Do not copy a mainnet fee quote into a test blindly or present a Signet example as a current mainnet recommendation.

- **Expected Result:** You can identify the fee rate, unit and estimated total fee before approval.
- **Troubleshooting / Help:** Recheck the selected wallet, confirmed spendable outputs and fee units. A fee rate in satoshis per virtual byte is not the same number as the transaction’s total fee.

#### Step 3 (`review-v4`): Read the transaction, then send test coins

- Compare the full recipient address against the independent record made by the receiving wallet. Check the amount and total fee. Explain the change returning to your own wallet; do not paste a stranger’s “change address”.
- Approve only the test payment you intended. Core may ask to unlock the encrypted wallet for signing. In Transactions, inspect the result and wait for a confirmation before treating the exercise as complete.

- **Expected Result:** The intended practice recipient receives the intended amount and you can account for the inputs, fee and change.
- **Troubleshooting / Help:** Recheck the selected wallet, confirmed spendable outputs and fee units. A fee rate in satoshis per virtual byte is not the same number as the transaction’s total fee.

> **Vault & Node Track Equivalent (`Node` · Supplementary):** Carry the review into a PSBT
> - First complete this single-wallet exercise on Signet. Later, when you use Node with a watch-only wallet, review the same recipient, amount and transaction fee before choosing Create Unsigned. On Vault you will check those details again against your original payment request.
> - **Link:** [Review every output offline](/bitcoin-core/self-custody/?setup=vault-node#lesson/first-offline-signed-transaction)

**Key Takeaway:** Coin control chooses which spendable outputs a payment consumes. The fee depends on transaction size and the selected fee rate.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: send, fees, coin control and PSBT](https://github.com/bitcoin/bitcoin/blob/v31.1/src/qt/sendcoinsdialog.cpp)
- [Bitcoin Core 31.1: PSBT dialog](https://github.com/bitcoin/bitcoin/blob/v31.1/src/qt/psbtoperationsdialog.cpp)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.15: Rebuild the test wallet from its backup

- **Lesson ID:** `signet-restore`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/back-up-remove-test-wallet-and-restore`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 10–15 min
- **Prerequisites:** `coin-control-fees`
- **Origin:** Create/encrypt/back up/unload/restore/unlock flow reproduced on Bitcoin Core 31.1

**Summary**

Check that the restored wallet recognizes the address and payment you recorded.

**Objective**

Check that the restored wallet recognizes the address and payment you recorded.

**Why It Matters**

A backup file sitting on a USB stick is only an assumption until a fresh Core instance actually loads it and displays your recorded history.

**Primary Risk / Failure Mode**

Assuming a copied file works without restoring it can hide a corrupt snapshot, wrong filename, or unreadable medium until your working computer dies.

**Core Explanation**

Restoring means asking Core to create a usable wallet from your saved backup file. We give the restored copy a different name and keep the original closed. Nothing needs to be deleted for this exercise.

Core may scan stored blocks to find payments belonging to the restored wallet. This is a rescan. Compare the address and transaction you recorded in the receive/send exercise. The following send-again lesson will prove that the restored keys and recorded passphrase can authorize a new payment.

**Guided Steps**

#### Step 1 (`record`): Record the payment details and close the original wallet

- Record an address that received test coins and its transaction ID. Select File → Close Wallet for signet-training-wallet. Closing unloads it from Core; it does not delete the files.
- Keep the original files intact and locate signet-training-after-encryption.dat separately. This ensures that recovery uses the backup rather than the original wallet. The original must stay closed during this exercise and the next payment.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** The original test wallet is closed and you can locate the post-encryption backup independently.
- **Troubleshooting / Help:** Do not move a directory whose identity you cannot prove. Never touch another wallet or the blockchain folders.

#### Step 2 (`restore`): Restore under a new name

- Choose File → Restore Wallet. Name the restored wallet signet-training-restored, select the saved signet-training-after-encryption.dat file and complete the restore. Keep signet-training-wallet closed. If Core needs to scan blocks, let the scan finish before judging the result.
- Confirm the restored wallet name in the window and its encryption state in the padlock indicator. Once the rescan is complete, open the recorded incoming transaction’s details and compare its receiving address with your notes. Receive-request history and labels added after the backup may be absent; rescanning the blockchain does not reconstruct those local records.
- Wait for the Signet node to catch up before comparing transaction history. The later send-again exercise proves signing capability; a familiar balance alone does not.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** The intended restored wallet recognizes the recorded address and displays its encryption state.
- **Troubleshooting / Help:** If the name exists, use a fresh test data directory rather than overwrite it. If pruned blocks are missing, recover against a node with the required history or download and validate that history again.

> **Vault & Node Track Equivalent (`Vault` · Supplementary):** Recover the external copy into private RAM
> - With your disposable backup available, open Decrypt Backup and choose the .gpg file on the external medium. Decrypt to a fresh folder in Private Workspace. For a single wallet, open Core → File → Restore Wallet, select the recovered wallet.dat and give this copy a distinct name.
> - **Expected Result:** The restored copy recognizes a receiving address you recorded before the backup.

#### Step 3 (`compare`): Compare the restored wallet with your records

- Find the address and transaction ID you recorded before closing the original. Check them in signet-training-restored and keep signet-training-wallet closed. The restored wallet should recognize the expected received amounts that remain available to spend.
- Compare a recorded address, not only the next new address each wallet creates. Wallets can be at different positions in their address sequences. Seeing a balance is only the first check; sending from the restored copy next will test access to the signing keys.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** The restored wallet recognizes the recorded transaction and the amounts that should still be available to spend.
- **Troubleshooting / Help:** Compare an address you recorded earlier, not just the next address each wallet generates. The wallets may be at different positions in their address sequences. A visible balance alone does not prove that you can sign.

**Key Takeaway:** Restoring a file should reproduce recorded wallet information. A later payment must also prove that the recovered keys can sign.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1 — Files and Data Directories](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise. | Practical review (`2026-09-13`): Core 31.1 macOS GUI dialog/menu inspection and automated Regtest encryption, passphrase-change, old/new backup restoration and signing. Not a full Debian GUI run.

---

### Lesson 2.16: Prove that the restored wallet can send

- **Lesson ID:** `signet-transact-again`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/send-again-after-signet-recovery`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 10–15 min
- **Prerequisites:** `signet-restore`
- **Origin:** New curriculum v2 lesson

**Summary**

Send a confirmed test payment using only the wallet restored from backup.

**Objective**

Send a confirmed test payment using only the wallet restored from backup.

**Why It Matters**

Seeing a balance after restore only proves the public records loaded; signing and broadcasting a payment proves you hold both the working file and the real passphrase.

**Primary Risk / Failure Mode**

Stopping after the wallet opens can leave a wrong passphrase record or read-only mistake undetected until you urgently need to move funds.

**Core Explanation**

A wallet can display a balance even when it cannot sign. This exercise checks the missing piece: whether your recovered wallet and password can actually approve a payment.

Keep the original wallet closed. Send a small amount to another address in your own restored test wallet, then wait for a confirmation. Record the transaction ID, the reference number that identifies this payment in the transaction history.

**Guided Steps**

#### Step 1 (`selected`): Select only the restored wallet

- Confirm Signet and a synchronized node, then select signet-training-restored. Keep signet-training-wallet closed. Create a fresh receiving address in the restored wallet and record it as the destination for a small self-transfer.
- The wallet selector tells you which wallet Core is acting on. If the original is selected, change it before continuing: a payment signed by the original would not test the backup you restored.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** The sending wallet is the restored wallet and you have a fresh destination you own.
- **Troubleshooting / Help:** If the original wallet is selected, stop; a signature from it would not demonstrate recovery.

#### Step 2 (`spend`): Sign and confirm another test transaction

- Repeat the small self-transfer from the receive/send lesson, now using signet-training-restored. Check the full destination, amount, any change returning to you and the total fee. Enter the recovered test password only when Core asks for it in the send dialog.
- Wait for a confirmation and record the new transaction ID. If the password fails, the keys are missing or the payment does not complete, the recovery test is unfinished. Check the selected wallet and backup before trying again. A visible balance alone does not mean recovery succeeded.

> **Step Warning:** Use Signet test coins only. Never reuse these keys or passwords for mainnet.

- **Expected Result:** A transaction signed by the restored wallet is confirmed. The original wallet was not needed.
- **Troubleshooting / Help:** A wrong password, missing key or failed transaction means the recovery exercise is unfinished. Return to the backup and selected wallet before trying again.

> **Vault & Node Track Equivalent (`Vault and Node` · Supplementary):** Test signing after recovery
> - In the single-wallet Signet exercise, send from the restored test wallet. Later, in the two-computer exercise, the replacement Vault signs a new proposal and the Node broadcasts it. The ability to display the old address or history alone cannot demonstrate spending authority.
> - **Link:** [Recovery with two replacement computers](/bitcoin-core/self-custody/?setup=vault-node#lesson/recovery-drill-without-original-coordinator)

**Key Takeaway:** A confirmed payment from the restored wallet proves more than a familiar balance: the recovered signing material actually works.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [BIP 325 — Signet](https://github.com/bitcoin/bips/blob/master/bip-0325.mediawiki)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.17: Lock, unlock and change the wallet passphrase

- **Lesson ID:** `wallet-lock-change`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/wallet-lock-change`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `signet-transact-again`
- **Interactive Widget:** `wallet-timeline`
- **Origin:** First-principles curriculum v4

**Summary**

Operate encryption without confusing it with the Bitcoin keys.

**Objective**

Operate encryption without confusing it with the Bitcoin keys.

**What You Learn / Do**

Operate encryption without confusing it with the Bitcoin keys.

**Why It Matters**

You must know both when signing is authorized and which passphrase unlocks each backup.

**Primary Risk / Failure Mode**

Changing the live wallet’s passphrase does not update a backup file you already copied elsewhere.

**Core Explanation**

An encrypted wallet is normally locked for signing. Core asks for the passphrase when a GUI operation needs private keys and ordinarily returns the wallet to its previous locked state afterward. The padlock status describes this state; it is not a button for replacing the keys.

Core 31.1 has Settings → Change Passphrase. It does not have a general-purpose Unlock Wallet menu item. Receiving addresses and viewing transactions normally do not require unlocking; signing does.

**Guided Steps**

#### Step 1 (`state-v4`): Observe the locked wallet

- Select the encrypted test wallet. Hover the padlock indicator and read its status. Open Receive and generate an address without entering a passphrase.
- Close and reopen the wallet through File → Close Wallet and File → Open Wallet. Confirm it is encrypted. Repeat a small Signet self-transfer as you already practiced, observe the unlock prompt and check that the wallet returns to its locked state after signing.

- **Expected Result:** You can distinguish viewing or receiving from an operation that needs signing authority.
- **Troubleshooting / Help:** Confirm which test wallet is selected and whether the backup predates the password change. Its own creation date determines which password record you should test.

#### Step 2 (`old-copy-v4`): Make the before-change backup

- Use File → Backup Wallet. Save a copy named with the test wallet name, date and “before-passphrase-change”. Keep it for the later old-backup drill; record which test passphrase belongs to it without putting the passphrase in its filename.

- **Expected Result:** The old encrypted snapshot is clearly identified and remains available for a controlled recovery test.
- **Troubleshooting / Help:** Confirm which test wallet is selected and whether the backup predates the password change. Its own creation date determines which password record you should test.

#### Step 3 (`change-v4`): Change the live test wallet’s passphrase

- Open Settings → Change Passphrase. Enter the old test passphrase and the newly generated test passphrase twice. Read the result. Changing the encryption credential does not change the Bitcoin addresses or revoke old backups. Generate the replacement phrase with the same KeePassXC bundled-list method.
- Immediately use File → Backup Wallet again. Give the new copy a distinct name and restore that copy under a distinct test wallet name. Test a signing operation with the new phrase.

- **Expected Result:** The changed live wallet and new backup unlock with the new phrase; the recorded addresses still identify the same wallet.
- **Troubleshooting / Help:** Confirm which test wallet is selected and whether the backup predates the password change. Its own creation date determines which password record you should test.

#### Step 4 (`old-state-v4`): Restore the old snapshot and explain it

- Restore the before-change copy as a separate test wallet. Verify that it still needs its old passphrase. The new passphrase does not retroactively alter that file.
- If an old file and its old passphrase were compromised, changing only the current file’s password would not revoke the attacker’s Bitcoin keys. Actual key compromise requires moving the coins to a new securely created wallet and retiring the compromised keys.

> **Step Warning:** This lesson uses disposable test wallets. Do not delete old real backups until current recovery is proven and you have reviewed what the old copies can still reveal.

- **Expected Result:** You can identify the passphrase and metadata state associated with each backup.
- **Troubleshooting / Help:** Confirm which test wallet is selected and whether the backup predates the password change. Its own creation date determines which password record you should test.

**Key Takeaway:** Core unlocks protected keys when signing needs them. Changing the passphrase does not update old backup copies or replace copied private keys.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1: encryption and change-passphrase dialogs](https://github.com/bitcoin/bitcoin/blob/v31.1/src/qt/askpassphrasedialog.cpp)
- [Bitcoin Core 31.1: wallet GUI actions](https://github.com/bitcoin/bitcoin/blob/v31.1/src/qt/bitcoingui.cpp)
- [Bitcoin Core 31.1: passphrase derivation and AES encryption](https://github.com/bitcoin/bitcoin/blob/v31.1/src/wallet/crypter.cpp)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise. | Practical review (`2026-09-13`): Core 31.1 macOS GUI dialog/menu inspection and automated Regtest encryption, passphrase-change, old/new backup restoration and signing. Not a full Debian GUI run.

---

### Lesson 2.18: See what the GUI is asking Core to do

- **Lesson ID:** `basic-rpc`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/basic-rpc`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 10–15 min active
- **Prerequisites:** `wallet-lock-change`

**Summary**

Inspect your practice wallet with a few explicit requests.

**Objective**

Inspect your practice wallet with a few explicit requests.

**What You Learn / Do**

Inspect your practice wallet with a few explicit requests.

**Why It Matters**

The GUI should simplify known operations, not hide unknown magic.

**Primary Risk / Failure Mode**

A command in the wrong wallet or network acts on the wrong context.

**Core Explanation**

RPC is a named request to Core. The console inside Core accepts RPC names; bitcoin-cli sends requests from the system terminal. A GUI action uses the same underlying wallet capabilities, though not every click literally sends an RPC request. You only need enough understanding to see what the action does.

**Guided Steps**

#### Step 1 (`context`): Check the practice network

- In Core open Window → Console. Run this read-only request and compare chain with the GUI Network field. Do not continue if chain is main: this exercise belongs on Signet.

*Command context:* Core GUI console · Signet practice node
```bash
getblockchaininfo
```

- **Expected Result:** chain is signet; I can identify the node’s network.
- **Troubleshooting / Help:** The system terminal does not understand a bare Core RPC name. In the GUI console do not paste shell variables, sudo or bitcoin-cli.

#### Step 2 (`wallet`): Inspect the selected wallet

- Select your encrypted Signet practice wallet explicitly in the console’s wallet selector. Run getwalletinfo. Compare walletname with the intended wallet; private_keys_enabled describes whether this wallet has signing keys.

*Command context:* Core GUI console · selected Signet practice wallet
```bash
getwalletinfo
```

- **Expected Result:** walletname matches my practice wallet; I can distinguish node information from wallet information.
- **Troubleshooting / Help:** A wallet-not-selected error asks you to choose the wallet, not export keys or enter a passphrase. Check the selector before retrying.

#### Step 3 (`operations`): Read help for a familiar operation

- Read help for createwallet without executing it. Connect the name and private-key options to the choices you made in File → Create Wallet. Help is read-only; this does not create another wallet.

*Command context:* Core GUI console · read-only help
```bash
help createwallet
```

- **Expected Result:** I can relate a GUI choice to an explicit wallet operation.
- **Troubleshooting / Help:** Read the installed version’s help. GUI labels and RPC argument names need not use identical wording.

#### Step 4 (`address`): Request one public test address

- First enter help getnewaddress and read it. Then run the command below to generate one additional public Signet receiving address. This changes the wallet’s address position; it does not send money or export private keys.

*Command context:* Core GUI console · selected Signet practice wallet
```bash
getnewaddress
```

- **Expected Result:** Core returns a new public address for this test wallet.
- **Troubleshooting / Help:** An RPC-created address need not appear as a GUI receive request. Never paste an unlock credential or export private keys to solve an unfamiliar error.

#### Step 5 (`ownership`): Check the address belongs to this wallet

- Enter getaddressinfo followed by the exact address you just received, enclosed in double quotes. Read ismine: it should be true. Compare the address character by character; do not use an example address from someone else.

- **Expected Result:** I checked that the selected wallet owns this exact public address.
- **Troubleshooting / Help:** If ismine is false, check the wallet selection and copied address. Do not change networks or import private keys to make the result match.

**Key Takeaway:** Read the operation, select the context, predict the result and inspect the response.

**Sources & Internal/External References**

- [Core 31.1 · wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Core 31.1 · RPC implementation](https://github.com/bitcoin/bitcoin/tree/v31.1/src/rpc)
- [Core 31.1 · wallet RPC implementation](https://github.com/bitcoin/bitcoin/tree/v31.1/src/wallet/rpc)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed. | Practical review (`2026-09-16`): Core 31.1 local Regtest: installed RPC help, getblockchaininfo, getwalletinfo, getnewaddress and getaddressinfo. GUI steps are source-reviewed; no physical Debian GUI or funded Signet test claimed.

---

### Lesson 2.19: Repeat until the wallet lifecycle feels ordinary

- **Lesson ID:** `repetition-drills`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/repetition-drills`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `basic-rpc`
- **Origin:** First-principles curriculum v4

**Summary**

Practice naming, encryption and recovery more than once.

**Objective**

Practice naming, encryption and recovery more than once.

**What You Learn / Do**

Practice naming, encryption and recovery more than once.

**Why It Matters**

A skill that worked once with instructions may still fail under stress.

**Primary Risk / Failure Mode**

Unclear names and untested password records can make identical-looking wallets easy to confuse.

**Core Explanation**

Keep this session entirely on Signet. Use the prefix PRACTICE and never reuse these wallets, addresses or passphrases for savings. The point is to make mistakes while they have no financial consequence.

Do the repetitions across more than one session. Speed is not the metric. You should be able to predict the result and explain a discrepancy.

**Guided Steps**

#### Step 1 (`ten-v4`): Create ten named test wallets

- Create PRACTICE-01 through PRACTICE-10 using File → Create Wallet. Open each, produce one receiving address and record the mapping from name to address. Close and reopen several in a different order.

- **Expected Result:** You can select the intended wallet and identify its recorded address without guessing.
- **Troubleshooting / Help:** Use the name-to-address record to identify the correct test wallet. Keep originals closed during restoration and compare a previously recorded address rather than the next newly generated address.

#### Step 2 (`three-v4`): Compare three test passphrases

- Encrypt three empty disposable wallets: one with an obviously predictable test phrase, one with six independently generated KeePassXC words and one with eight from the same bundled large list. The predictable example is deliberately weak; compare the six-word default with the eight-word option.
- Observe that accepting a passphrase, looking locked or taking time to unlock does not demonstrate strong entropy. Record the generation method, not the words, in your comparison notes.

> **Step Warning:** Never fund weak test wallets with real bitcoin. The exercise demonstrates a limitation of the UI, not a recommendation.

- **Expected Result:** You can explain why the same GUI can accept secrets with very different resistance to guessing.
- **Troubleshooting / Help:** Use the name-to-address record to identify the correct test wallet. Keep originals closed during restoration and compare a previously recorded address rather than the next newly generated address.

#### Step 3 (`restore-repeat-v4`): Repeat backup and restoration

- Back up each of the three encrypted wallets. Restore each under a new test name and compare its recorded receiving address. Repeat on a second session, using the written password record.

- **Expected Result:** Each backup is tied to the correct wallet and you can restore it without a lucky guess.
- **Troubleshooting / Help:** Use the name-to-address record to identify the correct test wallet. Keep originals closed during restoration and compare a previously recorded address rather than the next newly generated address.

#### Step 4 (`lifecycle-v41`): Repeat the complete lifecycle across separate sessions

- Using six independently generated KeePassXC words (or eight if selected), complete CREATE → ENCRYPT → BACK UP → RECEIVE → SPEND → RESTORE → CHANGE PASSWORD → RESTORE AGAIN. After changing the passphrase, make a fresh backup and restore that new copy with its new phrase. Prove signing from the restored copy.
- Repeat this whole cycle in another session with a fresh disposable wallet and phrase. Keep originals closed during restore tests. Record the addresses, confirmed transactions and which phrase belongs to each backup. If anything differs, explain it before continuing.

- **Expected Result:** You have repeated the entire cycle, including password changes and a second successful restore, without depending on the working copy.
- **Troubleshooting / Help:** Use the name-to-address record to identify the correct test wallet. Keep originals closed during restoration and compare a previously recorded address rather than the next newly generated address.

**Key Takeaway:** A reliable workflow is one you can repeat, including password changes and recovery, without improvising from memory.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1: send, fees, coin control and PSBT](https://github.com/bitcoin/bitcoin/blob/v31.1/src/qt/sendcoinsdialog.cpp)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.20: Check that you completed the whole practice cycle

- **Lesson ID:** `signet-readiness`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/mainnet-readiness-signet-checkpoint`
- **Kind:** `checkpoint` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 5-10 min
- **Prerequisites:** `repetition-drills`
- **Origin:** New checkpoint in curriculum v2.1

**Summary**

Confirm what you did in the complete one-wallet practice cycle.

**Objective**

Confirm what you did in the complete one-wallet practice cycle.

**Why It Matters**

Every phase of a wallet's life—creation, encryption, spending, and recovery—must work as one unbroken chain before you add any complexity.

**Primary Risk / Failure Mode**

Checking off steps from memory without proving the restored spend leaves silent gaps that compound once real funds are involved.

**Core Explanation**

You should now have created a test wallet, encrypted it, saved a backup, received and sent test coins, restored the backup and sent again from the restored wallet. If a step did not work, return to it before continuing.

The checkboxes on this website record what you say you completed. They cannot inspect Core, your wallet or your transactions. Completion requires published, source-reviewed content and your own recorded results. Practical testing by the author is listed separately in each lesson’s review details.

**Callouts**

> **[MENTAL-MODEL] Your first complete recovery**
> You created, encrypted and backed up a practice wallet, then received and sent test coins. With the original wallet closed, you restored the backup and sent again. You have now exercised the recovery procedure without risking real bitcoin.

**Scenario Drill (`drill-pre-encryption-backup`)**

- **Prompt:** Alice creates a new Core wallet, backs it up immediately to a USB stick, then encrypts the wallet with an 8-word passphrase and receives 0.5 BTC on a fresh address. Six months later her laptop dies and she restores that USB backup.
- **Question:** Why is Alice at risk of missing her 0.5 BTC when she restores that USB file?
  - `keypool` **[CORRECT]**: First-time encryption replaces the wallet's active key-generation seed, so a pre-encryption backup cannot derive post-encryption addresses. — *Exact mechanism. In Bitcoin Core, encrypting an unencrypted wallet rotates its active keypool/seed. Always save a fresh backup right after encrypting and retire the pre-encryption copy.*
  - `usb-wear`: USB flash drives automatically wipe unencrypted files after 90 days. — *Media wear is a separate issue; the immediate failure here is backing up before encryption rotated the wallet's keys.*
  - `passphrase-mismatch`: She forgot to enter the 8-word passphrase on the pre-encryption copy. — *A pre-encryption copy is unencrypted, and more importantly it does not contain the new post-encryption seed at all.*

**Completion Checklist**

- [ ] I restored the post-encryption backup while the original wallet stayed closed.
- [ ] I signed and confirmed another transaction from the restored wallet.
- [ ] I can identify the network, recipient, change and fee without guessing.

**Key Takeaway:** You have practiced the complete test-wallet lifecycle. This checkpoint records your results; it cannot independently verify your computer.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [BIP 325 — Signet](https://github.com/bitcoin/bips/blob/master/bip-0325.mediawiki)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

## Chapter 08: Prove backup and recovery

### Lesson 2.21: Find the wallet data that needs a backup

- **Lesson ID:** `2.6`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/wallet-backup-vs-node-data`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `signet-readiness`
- **Origin:** Moved from legacy module 2

**Summary**

Distinguish the wallet file from the much larger public blockchain data.

**Objective**

Distinguish the wallet file from the much larger public blockchain data.

**What You Learn / Do**

We learn how to locate the wallet directory and document what the built-in backup includes in the Bitcoin Core version we use.

**Why It Matters**

Base recovery on a backup procedure you have tested, rather than assuming a familiar filename is all you need.

**Primary Risk / Failure Mode**

Manually copying an active database or moving files at random can produce an unusable copy. Use the built-in backup process and test the restore.

**Core Explanation**

Core's data directory is the folder where it stores its working files. It can contain blockchain blocks, a database called chainstate that tracks currently unspent amounts, and wallet folders. wallet.dat is a wallet database file, not the blockchain itself.

Use Core's File → Backup Wallet command to make a wallet backup. Do not assume that copying an open database by hand produces a usable copy. Record where the backup is saved and keep its password separately. The blockchain can be downloaded again; a lost wallet secret cannot.

**Vault & Node Track Overview (`Vault and Node`): Choose the backup that solves your loss**

- Vault’s encrypted signing-wallet backup is what you recover to sign again. On the Node, Settings → Backup and Restore separates blockchain data, watch-only wallets, Bitcoin Core configuration and Node configuration. A watch-only copy can restore public wallet records. A blockchain copy can save time when rebuilding a Node. Neither can sign a payment.

- **Expected Result:** For each external file, say what a replacement computer can do after restoring it.

**Key Takeaway:** Wallet backups preserve wallet information. Public blockchain data serves a different purpose and can be downloaded and validated again.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Files and Data Directories](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.22: Keep backups separate and up to date

- **Lesson ID:** `backup-redundancy-freshness`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/more-copies-do-not-mean-a-current-backup`
- **Kind:** `checkpoint` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 12-16 min
- **Prerequisites:** `2.6`
- **Interactive Widget:** `wallet-timeline`
- **Origin:** New backup mental model in curriculum v2.1

**Summary**

Check both how many usable copies you have and whether they cover your current wallet.

**Objective**

Check both how many usable copies you have and whether they cover your current wallet.

**Why It Matters**

Redundancy defends against dead drives and physical loss; freshness ensures those copies actually reflect your latest passphrase and wallet metadata.

**Primary Risk / Failure Mode**

Multiplying stale copies or overwriting your only working backup with an untested file can destroy recovery across every location at once.

**Core Explanation**

Redundancy means keeping copies that will not all disappear in the same failure. Two files on one USB drive do not protect against losing that drive. Separate devices and locations can protect against different failures. Freshness means the backup includes the wallet's current keys, settings and other information you need to recover.

Apply redundancy to every required item, not only the wallet file. With one GPG layer, keep multiple copies of three things: the final GPG-encrypted file, the GPG passphrase and the Core passphrase. Keep the two passphrases separate from each other and from the file. Each extra GPG layer adds another passphrase that needs its own redundant, separate records.

Make a fresh backup after encryption, a wallet-password change or importing new keys or descriptors. Save a new copy when newer labels or other wallet records matter too. Modern wallets derive new keys from a saved starting secret, so creating a new receiving address does not, by itself, require another backup. Changing the active wallet password does not change passwords on old backup files, and it cannot revoke keys someone has copied.

**Key Concepts**

- Redundancy means having independent copies. Consider the devices and locations: one fire or failed disk must not destroy every copy.
- Freshness means the backup still contains what recovery needs after changes to the wallet.
- Wallet metadata includes labels and other records you add. An older backup can be missing these even when it can recover the keys.

**Callouts**

> **[IMPORTANT] Check both independence and freshness**
> Several files on one disk share a point of failure. Several old copies can all be missing a later wallet change. Check where your backups are and what each can restore.

**Vault & Node Track Overview (`Vault`): Keep track of the snapshot you copied**

- Make a fresh Wallet Backup after changing the wallet’s Core passphrase. Copy that new encrypted file to your separate backup locations. Record which snapshot you restored in the rehearsal. Duplicating an old file preserves its old wallet state and its old Core passphrase.

**Notes**

- Labels are information you supply. Reading the blockchain again cannot reconstruct them. A newer backup may be needed to recover those records even if an older copy can still recover the money.
- Refresh backups after encryption, password changes and imported keys or address descriptions. Also refresh them when newly added wallet records matter for recovery. Changing a password does not encrypt old copies again or take back keys someone copied. If keys may have been stolen, secure the environment and move to new keys.
- A second encrypted file copy changes redundancy without changing who can authorize a payment. Passphrase records need redundant copies too; several file copies are no help if every copy of a required password is lost. A second required signature changes authorization. Write those two properties on separate lines in your recovery plan. Adding a backup location is not the same decision as adding an independent authority.

**Completion Checklist**

- [ ] I know how many copies of the backup and each required passphrase I will keep, with the file and each passphrase stored separately.
- [ ] I know to make a new backup after encryption or a wallet-password change.
- [ ] If Core converts an old wallet format into several wallets, I will back up each resulting wallet.
- [ ] In a recovery drill, I check needed labels and wallet records as well as the balance.

**Key Takeaway:** More copies protect against failed media; current copies preserve later wallet changes. You need to manage both.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1 — Files and Data Directories](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Single-Sig and Multisig from First Principles](/bitcoin-core/single-sig-and-multisig-from-first-principles/)
- [We Made Bitcoin Self-Custody Harder Than It Had to Be](/bitcoin-core/we-made-bitcoin-self-custody-harder-than-it-had-to-be/)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.23: Understand what an encrypted backup still reveals

- **Lesson ID:** `encrypted-backup-privacy`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/digital-and-cloud-backup-privacy-model`
- **Kind:** `checkpoint` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 10-14 min
- **Prerequisites:** `backup-redundancy-freshness`
- **Interactive Widget:** `gpg-layers`
- **Origin:** New privacy layer backup model in curriculum v2.1

**Summary**

Understand how key protection differs from financial privacy.

**Objective**

Understand how key protection differs from financial privacy.

**Why It Matters**

Core's wallet passphrase protects private keys, not labels, transaction history, or the fact that the file is a Bitcoin wallet.

**Primary Risk / Failure Mode**

Storing an unwrapped wallet.dat in cloud storage or on shared media leaks your financial history and signals a target even when keys stay locked.

**Core Explanation**

Core wallet encryption protects private-key material. It does not necessarily hide public keys, addresses, transaction records or labels. These records are often called metadata: information about the wallet's activity rather than the secret needed to sign a payment.

Someone with a Core backup can view addresses, transaction history and balance without being able to use its locked keys to approve a new payment. My recommendation is to encrypt the whole backup with GPG as well, using a different, independently generated passphrase. GPG keeps the wallet contents private.

Think of GPG as a locked envelope around the wallet. With one GPG layer, keep three things: the encrypted file, the GPG passphrase that opens it, and the separate Core passphrase that unlocks the wallet for signing. Keep more than one copy of each, in separate locations, with each passphrase separate from the other and from the file.

For another layer, encrypt the GPG file again with a new random passphrase. Two GPG layers mean one final file and three passphrases: two GPG passphrases and the Core passphrase. Open the layers in reverse order, last added first. Every added layer adds a secret that must remain recoverable.

A random-word passphrase by itself does not say what it unlocks. A GPG file named something neutral, such as backup.gpg, keeps the Bitcoin wallet inside it hidden from view. Distribute only the final, outermost encrypted file; an earlier inner copy does not have the protection of later layers.

**Callouts**

> **[WARNING] Test all three recovery items**
> For one layer, recover a copy of the GPG file and the two separate passphrase records. Open GPG, restore the recovered wallet in Core, then prove signing with the Core passphrase and test coins. Extra layers require their own passphrases too. Do not rely on the original computer or passwords remembered by it.

> **[IMPORTANT] Dedicated Debian images — downloads & verification**
> Vault v0.9.0 encrypts a single wallet.dat directly with OpenPGP AES-256 CFB+MDC. It uses TAR for multiple files or folders. Wallet Backup creates one GPG layer by default. Add another only if you have a reason to keep its independent passphrase separately. Test the external copy through a full restore. ([Link](/bitcoin-core/debian-images/))

**Notes**

- After a successful recovery test, I recommend an additional cloud copy of the final GPG-encrypted file. Keep every passphrase out of that account and retain independent offline copies. Download the cloud copy to a folder that does not sync, decrypt it there and test Core recovery before counting it as a working backup.
- For one GPG layer, keep three recovery items: the final encrypted file, the GPG passphrase and the Core passphrase. Make redundant copies of each, with the file and each passphrase kept separately. Every extra GPG layer adds one more required passphrase. Recover from a copied file and the separate records, open layers last added first, then restore and test the wallet in Core.

**Completion Checklist**

- [ ] I can distinguish someone gaining the ability to spend from someone learning my payment history.
- [ ] I understand the extra exposure and recovery benefits of cloud storage.
- [ ] I can recover redundant copies of the final GPG file, the Core passphrase and every GPG passphrase, with each kept separately.
- [ ] I can explain the difference between the Core passphrase and every GPG layer, and why only the final outermost file should be distributed.

**Key Takeaway:** Core protects private-key material. GPG protects the whole backup; independent layers add recovery requirements, not independent Bitcoin signing keys.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1 — Files and Data Directories](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [We Made Bitcoin Self-Custody Harder Than It Had to Be](/bitcoin-core/we-made-bitcoin-self-custody-harder-than-it-had-to-be/)
- [GPG backup guide: independent layers and macOS graphical workflow](/bitcoin-core/wallet-setup-backup-recovery/#optional-backup-protection)
- [Download Vault and Node Debian images and verification files](/bitcoin-core/debian-images/)

*Review metadata:* Source reviewed `2026-10-16` | Review note: GPG privacy wording originally reviewed on October 16, 2026. The Vault format described here follows the published v0.9.0 backup guide.

---

### Lesson 2.24: Choose backup media by failure mode

- **Lesson ID:** `backup-media`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/backup-media`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `encrypted-backup-privacy`
- **Interactive Widget:** `backup-media`
- **Origin:** First-principles curriculum v4

**Summary**

Select a small set of independent copies you can maintain.

**Objective**

Select a small set of independent copies you can maintain.

**What You Learn / Do**

Select a small set of independent copies you can maintain.

**Why It Matters**

Several copies help only if one event cannot destroy all of them.

**Primary Risk / Failure Mode**

Media can age, lose bits, disappear, be tampered with or become unreadable on future computers.

**Core Explanation**

Redundancy means having recoverable copies after one fails. A control policy defines who must authorize a spend. Several encrypted single-sig backups improve redundancy without adding another required signer.

Start with a current Core backup, protect the whole file with GPG, and keep copies of the final encrypted file on separate devices and in separate locations. Make a separate redundancy plan for the Core passphrase and for each GPG passphrase too. Two copies of the file cannot replace a lost password. Choose media you can read and test; the comparison below is a menu of trade-offs, not a shopping list.

No medium has a guaranteed unattended lifetime. Bit rot means stored bits changing or becoming unreadable over time. A checksum can detect some changes but cannot repair a damaged file; another tested copy provides recovery. Inspect and restore periodically.

**Callouts**

> **[IMPORTANT] Dedicated Debian images — downloads & verification**
> Vault v0.9.0 includes Thunar for removable files, Brasero for optical media and local printing support. Choose media for the failures you need to survive. Recover a disposable wallet from the actual medium you intend to keep. The published release includes package information, checksums and test records. ([Link](/bitcoin-core/debian-images/))

**Key Takeaway:** Choose copies whose failure modes differ. Test readability and restoration rather than relying on a promised storage lifetime.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Download Vault and Node Debian images and verification files](/bitcoin-core/debian-images/)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.25: Recover after losing the local wallet or a backup device

- **Lesson ID:** `recovery-failure-drills`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/recovery-failure-drills`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `backup-media`
- **Origin:** First-principles curriculum v4

**Summary**

Make the original working copy unavailable and recover from your planned alternatives.

**Objective**

Make the original working copy unavailable and recover from your planned alternatives.

**What You Learn / Do**

Make the original working copy unavailable and recover from your planned alternatives.

**Why It Matters**

A backup is demonstrated by restoring and using it, not by seeing its filename.

**Primary Risk / Failure Mode**

The apparent “backup” may be the only remaining copy or may depend on the failed computer.

**Core Explanation**

Use only the named disposable practice wallet. Before removing a working copy, make two backups, restore one successfully and record the test wallet’s address and transaction identifiers.

In this stage, restore into a fresh named wallet on the same dedicated practice computer. This proves that recovery does not need the local working wallet or one particular backup medium. It does not yet prove recovery after the computer itself fails; that separate exercise comes later.

**Guided Steps**

#### Step 1 (`isolate-original-v4`): Remove only the disposable local test copy

- Close the test wallet in Core and then shut Core down cleanly. In your dedicated practice data directory, locate only the wallet subfolder whose name you recorded for this drill. Move that entire subfolder to a clearly marked quarantine folder outside Core’s wallet directory, or to the recoverable Trash.
- This simulates losing the live wallet without requiring irreversible deletion. Do not delete the whole data directory, an unknown wallet folder or either backup. Do not empty the Trash. Restart Core and confirm that this specific wallet is no longer available to open.

> **Step Warning:** Stop if the path or wallet name is uncertain. This removal exercise must never target your real wallet or your only copy.

- **Expected Result:** The original working wallet is unavailable, while two separate backup copies remain.
- **Troubleshooting / Help:** Keep the unavailable original set aside. If recovery needs a file, password or instruction that exists only there, the drill has found a missing dependency: fix the backup plan and repeat.

#### Step 2 (`restore-survivor-v4`): Restore the surviving backup

- If the backup is GPG-encrypted, first open every layer in reverse order using the separate passphrase records, in a folder outside cloud sync. Use File → Restore Wallet with the recovered wallet file and a new practice name. Wait for the online practice node to synchronize and scan the relevant history. Compare your recorded address and confirmed transactions.
- Use the recorded passphrase to send a new small Signet payment. A balance display alone does not establish signing capability.

- **Expected Result:** The recovered wallet can authorize a new confirmed practice payment.
- **Troubleshooting / Help:** Keep the unavailable original set aside. If recovery needs a file, password or instruction that exists only there, the drill has found a missing dependency: fix the backup plan and repeat.

#### Step 3 (`failed-usb-v4`): Pretend one USB has failed

- Set one backup USB aside and do not use it. Recover from the other planned location, including every GPG layer if used. Check that losing one location does not also remove every copy of a required passphrase. Record which equipment, software and separate passphrase records were needed.

- **Expected Result:** Loss of one medium does not prevent recovery; both copies were not dependent on that medium.
- **Troubleshooting / Help:** Keep the unavailable original set aside. If recovery needs a file, password or instruction that exists only there, the drill has found a missing dependency: fix the backup plan and repeat.

> **Vault & Node Track Equivalent (`Vault` · Supplementary):** Rehearse a missing backup drive
> - Set the first backup medium aside. In a fresh Vault session, decrypt the second external copy and restore the disposable signing wallet. Compare a known address and complete a signing test. Keep both original media intact during the drill.
> - **Expected Result:** You recovered with the first medium unavailable.

**Key Takeaway:** Recovery is credible only when the normal working copy or one backup location is genuinely unavailable during the rehearsal.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.26: Checkpoint — prove backup and recovery

- **Lesson ID:** `backup-mastery`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/backup-mastery`
- **Kind:** `checkpoint` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `recovery-failure-drills`
- **Origin:** First-principles curriculum v4

**Summary**

Demonstrate the skills before adding the next building block.

**Objective**

Demonstrate the skills before adding the next building block.

**What You Learn / Do**

Demonstrate the skills before adding the next building block.

**Why It Matters**

A familiar-looking screen is not evidence that you can recover or operate the system.

**Primary Risk / Failure Mode**

Skipping a missing skill turns the next layer into something you cannot diagnose.

**Core Explanation**

Do this without following the earlier lesson line by line. If you need the instructions, return to the exercise, repeat it, and try again later.

Tick each outcome only after you have demonstrated it. These checks record your own assessment in this browser; they are not a certification or a substitute for the actual exercise.

**Completion Checklist**

- [ ] I can say what my wallet backup contains and which later changes it cannot contain.
- [ ] I can restore a fresh named wallet on this computer using an independent backup and separately stored passphrase.
- [ ] I can explain which passphrase an old backup still requires after a password change.
- [ ] I can recover when one backup medium is unavailable.
- [ ] I can distinguish backup redundancy from changing who may authorize spending.

**Key Takeaway:** You can recover from an independent copy, explain its password state and identify which failures your remaining copies would survive.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.27: Mastery checkpoint — I can operate one Core wallet

- **Lesson ID:** `one-wallet-mastery`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/one-wallet-mastery`
- **Kind:** `checkpoint` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** Repeat over separate practice sessions
- **Prerequisites:** `backup-mastery`
- **Origin:** First-principles curriculum v4

**Summary**

Make one Core wallet ordinary before adding another computer.

**Objective**

Demonstrate the whole wallet lifecycle without following the tutorial.

**What You Learn / Do**

Demonstrate the skills before adding the next building block.

**Why It Matters**

A new security boundary is easier to understand once the wallet itself is familiar.

**Primary Risk / Failure Mode**

Adding hardware before recovery is routine hides missing basic skills.

**Core Explanation**

Use only disposable Signet material on your dedicated Debian practice computer. Complete these outcomes without following the tutorial line by line. Return to any exercise that still requires guessing and try again in another session.

The local-copy loss test uses the recoverable Trash or a quarantine folder after Core is shut down. It removes the working wallet from use without requiring irreversible deletion. Never remove your real wallet or the only surviving copy.

The intended result is simple: operating a basic Bitcoin Core wallet now feels ordinary. Once that is true, the next stage separates work you already understand between two computers.

**Scenario Drill (`drill-unwrapped-cloud-backup`)**

- **Prompt:** Dave protects his Core wallet with a strong 8-word KeePassXC passphrase, saves wallet.dat via File → Backup Wallet, and uploads that raw wallet.dat directly to two cloud drives so it survives a house fire.
- **Question:** Even though his private keys stay locked, what did Dave leak to anyone who accesses his cloud storage?
  - `nothing`: Nothing—Core wallet encryption encrypts every byte of wallet.dat. — *False. Core encrypts private key material, not labels, transaction history, or public descriptors.*
  - `metadata` **[CORRECT]**: He revealed that the file is a Bitcoin wallet along with its public descriptors, addresses, balances, and transaction labels; wrapping it in an outer GPG layer avoids that. — *Correct. Core's passphrase protects spending keys, while an outer symmetric GPG layer hides the wallet metadata and disguises what the file contains.*
  - `signing`: Cloud providers can sign transactions on his behalf using the unencrypted descriptors. — *Public descriptors cannot sign payments, but they expose your entire financial history and mark you as a Bitcoin holder.*

**Completion Checklist**

- [ ] I can install and authenticate the intended Bitcoin Core release.
- [ ] I can create and name a wallet without following a tutorial.
- [ ] I can generate a receiving address and verify it against my wallet record.
- [ ] I can receive and send Signet bitcoin and check the confirmation.
- [ ] I can encrypt the wallet using an independently generated passphrase.
- [ ] I can explain what the passphrase protects and what it does not hide.
- [ ] I can observe locking, unlock for signing and check the locked state afterward.
- [ ] I can change the passphrase and verify the result.
- [ ] I can make a current wallet backup and locate its separate password record.
- [ ] I can restore from the backup and prove signing with the original closed.
- [ ] I can explain which keys, records and password state an old backup does and does not contain.
- [ ] I can recover after removing the disposable local wallet copy and after setting one backup medium aside.

**Key Takeaway:** One wallet now feels ordinary. You are ready to separate verification and payment coordination from private-key signing.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 source and sequence review. Debian package files and generator implementation were inspected; this is not a physical Debian installation or a funded Signet test.

---

## Chapter 09: Separate node and signer

### Lesson 2.28: Separate the jobs you already know

- **Lesson ID:** `architecture-choice`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/simple-wallet-or-offline-signer`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 12-16 min
- **Prerequisites:** `one-wallet-mastery`
- **Origin:** New architectural checkpoint in curriculum v2.1

**Summary**

Move signing offline after mastering one Core wallet.

**Objective**

Explain the online and offline jobs of the recommended savings setup.

**Why It Matters**

Keeping private keys off any networked kernel means an attacker who compromises your online node still cannot authorize a spend without you.

**Primary Risk / Failure Mode**

Moving keys that have already been online does not erase that earlier exposure.

**Core Explanation**

You already know how a Core wallet receives, signs, encrypts and recovers. We are now separating two jobs, using the same Debian and Bitcoin Core foundation. Complete the one-wallet mastery checkpoint before building this stage.

The online computer verifies blockchain history, keeps the current wallet view, constructs transactions and broadcasts completed payments. The offline computer holds the private signing keys and approves the proposed transactions. A private key is the secret that authorizes spending; it does not need to be online to do that job.

Prepare a second dedicated generic Debian computer as the signer. Its wallet uses the same creation, encryption and backup operations you practiced. The online wallet will be watch-only: it has the public information needed to recognize payments, but cannot sign them. Later lessons introduce public descriptors and PSBT files one at a time.

Create fresh practice keys after disconnecting the signer. Do not turn the previous online practice wallet into a savings wallet by moving its file offline: that cannot undo earlier exposure. Signet material stays disposable throughout.

**Vault & Node Track Overview (`Vault and Node`): Decide whether to use a second computer**

- The one-wallet exercise teaches you to receive, spend, back up and recover. A separate Vault keeps spending authority off the online Node, but each outgoing payment now requires a file transfer and an offline review. Write down the risk that makes those extra steps worthwhile for you.

**Counterargument / Objection**

- **Objection:** If the online Debian machine only runs Bitcoin Core and has no browser or email client, adding a second offline computer is unnecessary ceremony.
- **Response:** Role dedication already removes the worst everyday malware paths, yet an online machine still runs a networked kernel, accepts peer messages, and receives OS updates. Keeping signing keys on hardware that never touches a network shrinks what a remote exploit can reach down to zero.

**Notes**

- Debian Stable is the default operating system for both dedicated computers in this course. Its stable releases change less often than fast-release desktop systems, and its mature software repositories make it practical to maintain a dedicated computer for years. That predictability makes maintenance easier to plan. It does not make Debian inherently more secure than Fedora. Fedora and other supported Linux distributions remain alternatives if you can maintain and test them.
- The word dedicated refers to what the computer is allowed to do. A general-purpose laptop reserved for Core is different from the same laptop used for browsing, email and arbitrary downloads. The Node and Vault images make that intended separation explicit; they do not create separation if you later mix the roles again.

**Key Takeaway:** The wallet primitives stay the same. The new boundary separates online verification and coordination from offline signing.

**Sources & Internal/External References**

- [Debian · Stable releases and support](https://www.debian.org/releases/)
- [Debian · Installation guide](https://www.debian.org/releases/stable/amd64/)
- [Debian · Verify installation media](https://www.debian.org/CD/verify)
- [Core 31.1 · Offline signing](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Bitcoin Self-Custody Got Weird. It’s Time to Simplify It.](/bitcoin-core/bitcoin-self-custody-got-weird/)
- [Download Vault and Node Debian images and verification files](/bitcoin-core/debian-images/)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.29: How the online computer and offline signer work together

- **Lesson ID:** `2.4`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/online-node-and-offline-signer`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `architecture-choice`
- **Interactive Widget:** `psbt-simulator`
- **Origin:** Moved from legacy module 2

**Summary**

Follow a proposed payment from preparation through approval to broadcast.

**Objective**

Follow a proposed payment from preparation through approval to broadcast.

**Why It Matters**

Walking one PSBT from proposal to offline signature to broadcast turns an abstract air-gap diagram into a concrete, repeatable routine.

**Primary Risk / Failure Mode**

Blindly signing an exported PSBT without verifying recipient, change, and fee on the offline machine turns the offline signer into rubber-stamp theater.

**Core Explanation**

The online jobs are blockchain verification, the current wallet view, transaction construction and broadcasting. A watch-only wallet performs the wallet part with public address information and no signing keys. It saves a payment proposal as a PSBT, a Partially Signed Bitcoin Transaction file, so the signing decision can happen elsewhere.

You move the PSBT to the offline signer, check the recipient, amounts, change and fee, then approve it with the private keys. You return the signed file to the online node for broadcast, which means sending the transaction to the network. The private keys remain offline. The signer checks the proposal; it does not independently check the whole blockchain or whether an input has already been spent.

**Callouts**

> **[IMPORTANT] Dedicated Debian images — downloads & verification**
> Bitcoin Core Node is available as a test release for validation, the watch-only wallet, PSBT preparation and broadcast, without a browser, email client or unrelated applications. Bitcoin Core Vault provides the separate offline environment for signing keys. The Debian images page links to each download, its verification steps and its rebuild recipe. ([Link](/bitcoin-core/debian-images/))

**Vault & Node Track Overview (`Vault and Node`): Three hand-offs between the two computers**

- Vault → Node: the native watch-only export lets Node recognize addresses. Node → Vault: an unsigned PSBT describes a proposed payment. Vault → Node: the signed PSBT can be broadcast. The signing wallet and its recovery passphrases stay offline.
- **Link:** [Export the watch-only wallet](/bitcoin-core/self-custody/?setup=vault-node#lesson/watch-only-setup)

**Notes**

- The online computer runs Debian Stable and a synchronized Core node. Its watch-only wallet tracks payments and prepares payment files without holding the savings wallet's private keys. It broadcasts transactions after the offline computer signs them.
- The offline computer runs Debian Stable and Core with an encrypted private-key wallet. It can review and sign a payment without the blockchain. The online node supplies input information in the PSBT file. The offline signer checks recipients, change and fees, but does not independently check the current blockchain or whether an input remains unspent.
- Routine transfers carry only public address descriptions and unsigned or signed PSBT payment files. Public descriptions cannot spend, but can reveal wallet activity. Private wallet backups and passwords stay off this transfer device.
- Debian Stable is the default operating system for both dedicated computers in this course. Its stable releases change less often than fast-release desktop systems, and its mature software repositories make it practical to maintain a dedicated computer for years. That predictability makes maintenance easier to plan. It does not make Debian inherently more secure than Fedora. Fedora and other supported Linux distributions remain alternatives if you can maintain and test them.

**Key Takeaway:** The online node prepares and validates payments; the offline signer supplies authorization. Each machine has a distinct job.

**Sources & Internal/External References**

- [Core 31.1 · Offline signing](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Debian · Stable releases and support](https://www.debian.org/releases/)
- [Debian · Installation guide](https://www.debian.org/releases/stable/amd64/)
- [Debian · Verify installation media](https://www.debian.org/CD/verify)
- [Download Vault and Node Debian images and verification files](/bitcoin-core/debian-images/)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.30: Three wallet roles you will encounter

- **Lesson ID:** `2.8`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/hot-watch-only-and-signing-wallet`
- **Kind:** `reading` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `2.4`
- **Origin:** Moved from legacy module 2

**Summary**

Recognize which wallets can observe payments and which can approve spending.

**Objective**

Recognize which wallets can observe payments and which can approve spending.

**What You Learn / Do**

We only give each component the information and powers it needs.

**Why It Matters**

This separation limits the consequences of compromising a single device and makes the procedure easier to audit.

**Primary Risk / Failure Mode**

A watch-only wallet cannot sign, but its extended public keys and address descriptions can reveal wallet history and future addresses. Treat these as private financial information.

**Core Explanation**

A hot wallet holds signing keys on a network-connected computer. A watch-only wallet has public information for recognizing addresses and transactions but no private keys to sign a spend. An offline signing wallet holds the private keys on a disconnected computer and approves a payment prepared elsewhere.

In our two-computer setup, the online wallet is watch-only and the offline wallet signs. Public descriptors let both wallets recognize the same addresses; PSBT files carry proposed and signed payments. Watch-only does not mean public: its addresses and history can reveal financial information even though it cannot spend.

**Completion Checklist**

- [ ] I can describe what a compromised hot wallet allows an attacker to do.
- [ ] I can describe what a compromised watch-only wallet reveals.
- [ ] I can explain what an offline signer must verify before signing.

**Key Takeaway:** A watch-only wallet tracks addresses and constructs transactions using public information. It has no private keys with which to approve them.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Offline Signing Tutorial](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Bitcoin Core 31.1 — Output Descriptors](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [Bitcoin Core 31.1 — PSBT documentation](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/psbt.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.31: Transfer payment files safely between the computers

- **Lesson ID:** `ops-malware`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/malware-usb-and-destination-verification`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 10–15 min
- **Prerequisites:** `2.8`
- **Origin:** New curriculum v2 lesson

**Summary**

Decide which files may cross between the computers and how you will check the recipient.

**Objective**

Decide which files may cross between the computers and how you will check the recipient.

**Why It Matters**

The transfer USB is the narrow bridge between an untrusted network and your keys, so only explicit PSBT and public descriptor files may cross it.

**Primary Risk / Failure Mode**

Plugging a backup drive or running arbitrary scripts across the bridge can let malware on the online box reach your offline signer or steal wallet metadata.

**Core Explanation**

Malware is software designed to harm you, steal information or change what your computer does. Keeping the signer offline blocks ordinary network access, but a USB drive can still bring it malicious files. An air gap means there is no network connection between the devices; it does not make transferred data safe.

Use the transfer device only for the expected public wallet descriptions and PSBT payment files. Never put private wallet backups or passwords on it. Before signing, compare the proposed payment with an independently obtained record of what you intended to pay. A second screen showing the same substituted clipboard address is not an independent check.

**Guided Steps**

#### Step 1 (`media`): Limit which files you transfer

- Use the labeled payment-transfer device only for public descriptors, which describe wallet addresses without private keys, and PSBT files containing proposed or signed payments. Open only the expected data file in the verified application.
- Never run a program or install an update supplied on this device while signing. Keep private wallet backups and passwords off it. The absence of a network connection does not make USB contents trustworthy; unexpected files or instructions are a reason to stop.

- **Expected Result:** You have identified the transfer device and can name the file types allowed on it.
- **Troubleshooting / Help:** An air gap does not make USB data trustworthy. Unexpected files, instructions or executable content are a reason to stop.

> **Vault & Node Track Equivalent (`Vault and Node` · Supplementary):** Choose the correct file before copying
> - Keep transfer media distinct from signing-wallet backup media. In Vault, select the mounted transfer USB when saving a signed PSBT or exporting a watch-only wallet. On Node, Private Workspace provides temporary RAM space for PSBT files. Copy the completed file to the transfer medium before shutdown.
> - **Expected Result:** You can identify the single file needed for this hand-off. The original signing wallet stays on the offline side.

#### Step 2 (`destination`): Plan an independent destination check

- For Signet, record a receiving address from your own training wallet. For a real payment, obtain the recipient's address through a separately authenticated channel, a way of communicating where you have checked who the person is. Do not rely only on the address pasted into the online computer.
- On the signer, compare every character with that independent record. Check every payment amount, any change returning to you and the total fee. Looking at the same compromised clipboard on two screens does not provide a separate source of truth.

- **Expected Result:** You have chosen an independent, trusted source for the recipient's address and know how to compare it on the signer.
- **Troubleshooting / Help:** Comparing two views of the same compromised clipboard is not independent verification.

**Key Takeaway:** An offline boundary reduces network exposure, while careful file transfer and destination checks address risks that remain at that boundary.

**Sources & Internal/External References**

- [Core 31.1 · Offline signing](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Tails · Hardware and firmware limitations](https://tails.net/doc/about/warnings/index.en.html#untrusted_computer)

*Review metadata:* Source reviewed `2026-09-14` | Review note: Procedure and boundaries reviewed against official sources. Physical Debian setup, isolation and tamper resistance must be verified on your actual equipment; no hands-on hardware certification is claimed.

---

### Lesson 2.32: Know when physical tampering means you should stop

- **Lesson ID:** `ops-physical`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/physical-security-and-backup-media`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 10–15 min
- **Prerequisites:** `ops-malware`
- **Origin:** New curriculum v2 lesson

**Summary**

Plan how to replace a suspect signer without unlocking its wallet.

**Objective**

Plan how to replace a suspect signer without unlocking its wallet.

**Why It Matters**

Physical inspection only works if you decide beforehand to abandon a suspect machine rather than 'testing' it by typing your real passphrase.

**Primary Risk / Failure Mode**

Unlocking a tampered offline computer to check whether your coins are still there hands your passphrase straight to whatever implant compromised the device.

**Core Explanation**

An Evil Maid attack means someone gets access while you are absent and changes the device so they can steal secrets later. They might alter the hardware, the firmware built into it, or the software that starts the computer. An unattended laptop is not automatically compromised. Consider who could access it and whether there is reasonable evidence or suspicion of tampering.

If you reasonably suspect tampering, do not unlock the wallet on that computer just to check it. Remove it from signing duty, prepare trusted replacement hardware with verified software, and restore from known-good backups offline. If keys may have been copied or exposed, make fresh keys on the trusted replacement and move the funds after checking that setup. Changing the old wallet password cannot stop someone from using a key they already copied.

**Guided Steps**

#### Step 1 (`physical-plan`): Write down when to stop using the signer

- Write who can physically access the signer and how you will store it between uses. List evidence that would make you suspect it had been altered. An Evil Maid attack is a modification made while you are absent, intended to capture secrets when you next use the device.
- Write the stop rule explicitly: if tampering is reasonably suspected, do not unlock the wallet on that computer to test it. A seal or malware scan cannot prove that hardware or firmware is clean. Equally, simply leaving a laptop unattended does not prove that its keys have been stolen.

- **Expected Result:** You have a physical-access plan and a clear stop condition.
- **Troubleshooting / Help:** A locked room, controlled storage or signs of tampering may help you assess the risk. An intact seal or a clean scan cannot prove that firmware and hardware are unchanged. Leaving a laptop unattended does not, by itself, mean its keys were stolen.

#### Step 2 (`replacement-plan`): Plan replacement and possible key migration

- Write a response you can follow without trusting the suspicious machine: stop using it for signing, obtain trusted replacement hardware, install verified Debian and Core, disconnect the replacement, restore known-good backups and recheck addresses, wallet descriptions, password access and signing.
- Known-good means you have a reason to trust the hardware or backup, not just that a model name or filename looks familiar. Do not copy the suspicious computer's system image to the replacement. If private keys may have been copied, especially after unlocking on the suspect machine, create fresh keys on the trusted replacement and move the funds after checking it. A password change does not revoke a copied private key.

- **Expected Result:** Your written response does not require trusting the suspicious signer or its working disk.
- **Troubleshooting / Help:** If keys were used or unlocked after plausible compromise, or extraction may have occurred, generate fresh keys on a new trusted signer and migrate the funds after verifying that setup. A password change does not revoke stolen keys. Do not copy the suspicious OS image to the replacement.

**Notes**

- Tails starts from removable media and can reduce traces left by an operating-system session. It cannot make altered hardware trustworthy. Malicious firmware, hidden hardware, changed startup settings or an altered Tails USB can still undermine it. Rebooting into Tails does not resolve every case of tampering while you were away.

**Key Takeaway:** If you reasonably suspect tampering, recover on a trusted replacement. Unlocking the suspect machine is not a safe diagnostic test.

**Sources & Internal/External References**

- [Tails · Hardware and firmware limitations](https://tails.net/doc/about/warnings/index.en.html#untrusted_computer)
- [Core 31.1 · Wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Debian · Stable releases and support](https://www.debian.org/releases/)
- [Debian · Installation guide](https://www.debian.org/releases/stable/amd64/)
- [Debian · Verify installation media](https://www.debian.org/CD/verify)

*Review metadata:* Source reviewed `2026-09-14` | Review note: Procedure and boundaries reviewed against official sources. Physical Debian setup, isolation and tamper resistance must be verified on your actual equipment; no hands-on hardware certification is claimed.

---

### Lesson 2.33: Prepare the offline signer and check it after shutdown

- **Lesson ID:** `offline-device`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/prepare-offline-signer`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian Stable · Bitcoin Core 31.1` | **Estimated Time:** 45–90 min setup + downloads
- **Prerequisites:** `ops-physical`
- **Origin:** New curriculum v2 lesson

**Summary**

Keep the test wallet offline and prove you can access it after a full shutdown using the storage and backup procedure for your signer.

**Objective**

Keep the test wallet offline and prove you can access it after a full shutdown using the storage and backup procedure for your signer.

**Why It Matters**

An offline signer is worthless if its keys vanish on reboot or silently leak onto persistent swap without a deliberate backup and shutdown test.

**Primary Risk / Failure Mode**

Assuming a newly prepared signer kept your wallet across a cold boot—without shutting down and verifying the address afterward—risks losing keys before your first real deposit.

**Core Explanation**

Use the second dedicated generic Debian computer as the signer. It holds private keys and approves payments using the same Core wallet operations you have mastered. Prepare Debian, verified Core and KeePassXC while it has no wallet secrets. Then disconnect it before creating or restoring a wallet; it stays offline whenever it holds those keys.

The standard Debian path saves Core’s data in a persistent folder. After a full shutdown, reopen that folder and verify your wallet. On Vault, private session files disappear when the machine powers off. Restore the separate external backup into a fresh session and verify your wallet there. Keep an independent backup in either setup.

**Callouts**

> **[IMPORTANT] Dedicated Debian images — downloads & verification**
> Bitcoin Core Vault can run live or be installed, but its private home and wallet workspace remain in RAM in both modes. These prepared environments therefore differ from the persistent generic Debian installation below. Export encrypted backups and signed PSBTs to removable media before ending the session, and prove recovery. The image page explains the storage boundaries and links to the published ISO and signed checksums. ([Link](/bitcoin-core/debian-images/))

**Vault & Node Track Overview (`Vault`): Rehearse with an empty Vault wallet**

- The signed Vault v0.9.0 image runs Core 32.1 inside its protected offline launcher. Use an unfunded disposable wallet to practice backup, shutdown and restoration. For the funded exercise, start a fresh Signet session and check its chain before creating the signing wallet. The current Vault screenshots use an unfunded Core-encrypted wallet and a separate GPG backup layer. Keep both passphrases and perform the full shutdown below for your own recovery drill.
- **Link:** [Check your Vault or Node ISO](/bitcoin-core/debian-images/#verify-download)

**Guided Steps**

#### Step 1 (`debian-preparation`): Finish software setup before creating keys

- Install verified Debian Stable with a supported desktop, the graphical environment with windows and menus. While the signer has no wallet secrets, apply Debian security updates, prepare the download-verification tools and verify the official Core archive using the earlier lesson.
- Install KeePassXC during preparation, using the reviewed Debian package and bundled-list settings. Test that its generator and verified Core run before creating any keys. If you choose disk encryption, preserve its separate recovery password too. Finish setup before disconnecting.

- **Expected Result:** The required software and libraries work, with no private-key wallet yet present.
- **Troubleshooting / Help:** Follow the Debian installer and media-verification sources. If you enable disk encryption, record its separate recovery password. Wallet encryption and disk encryption protect different things; neither replaces backups.

> **Vault & Node Track Equivalent (`Vault` · Replaces Stock Step):** Prepare the signed Vault image
> - Verify the downloaded Vault ISO on a separate computer. Boot the signer with its network disconnected. Choose Live RAM for the rehearsal, or use an existing installed test Vault. Both modes start with a private RAM session.
> - **Expected Result:** You see Vault Home and have a separate external destination ready for the disposable backup.

#### Step 2 (`isolate`): Disconnect before creating or restoring keys

- Close Core. Unplug the Ethernet network cable and disable Wi-Fi, Bluetooth and any other network connections in Debian. Where supported, also disable them in the computer's firmware settings. Physically remove or disable network hardware if your threat model calls for it.
- Restart and check that the computer remains disconnected before creating or restoring keys. Core's own network setting affects only Core, not other applications. Once the computer holds private keys, do not reconnect it to download a missing program. Prepare missing software separately or use a prepared replacement without secrets.

- **Expected Result:** The signer has no network connection after restart and will stay offline for key creation, recovery and signing.
- **Troubleshooting / Help:** A Core flag does not disable other programs' networking. Do not reconnect a signer containing keys to fetch a missing package. Return to software preparation on a replacement environment with no secrets.

> **Vault & Node Track Equivalent (`Vault` · Replaces Stock Step):** Check the offline boundary
> - Disconnect the cable and disable radios. Launch Bitcoin Core from Vault Home and choose Window → Console. Run each command below on its own line. Check that networking is disabled and the peer count is zero, then record the chain shown by the third command.
> *Bitcoin Core console · Vault:*
> ```bash
> getnetworkinfo()[networkactive]
> getconnectioncount
> getblockchaininfo()[chain]
> ```
> - **Expected Result:** Core reports networkactive false and zero peer connections. You have written down the actual chain.

#### Step 3 (`debian-datadir`): Start Core with a separate offline data folder

- In the file manager, open your home folder and create folders named core and core-signet. Unpack the verified release inside core so the program is at core/bitcoin-31.1/bin/bitcoin-qt. The command below starts that program, selects Signet and stores working data in core-signet. $HOME means your home folder; -networkactive=0 and -listen=0 turn off Core's network activity and listening.
- Keep the computer physically disconnected. In Core's Window → Console, run getblockchaininfo and getnetworkinfo. Check chain = signet and networkactive = false. false means disabled. The signer is not synchronized with the blockchain. That is expected: the online node will provide payment information in PSBT files.

*Command context:* Linux system terminal · not the Core console
```bash
"$HOME/core/bitcoin-31.1/bin/bitcoin-qt" -signet -datadir="$HOME/core-signet" -networkactive=0 -listen=0
```

- **Expected Result:** Core uses $HOME/core-signet, is on Signet and has networking disabled. Its blockchain is not synchronized, which is expected for the signer.
- **Troubleshooting / Help:** $HOME expands to your user's home folder, so no hard-coded username is needed. The data folder must exist. If Core cannot start, stop; do not connect this signer to download dependencies.

> **Vault & Node Track Equivalent (`Vault` · Replaces Stock Step):** Locate the private working files
> - Open Files from Vault Home and select Private Workspace. Create a temporary test note there. In the backup tool, open Save to and identify your removable drive by name. The example drive is DEMOUSB. Vault’s Home launcher already selects the protected Core data directory.
> - **Expected Result:** You can point to the temporary workspace and a separate destination that will survive shutdown.

#### Step 4 (`wallet`): Create and back up the offline Signet wallet

- On this disconnected computer, generate a fresh Signet passphrase with KeePassXC’s bundled large list. In Core choose File → Create Wallet and name it signet-offline-wallet. Enable Encrypt Wallet, enter that separate test passphrase and leave private keys enabled. These new keys approve practice payments while the computer stays offline.
- Choose File → Backup Wallet and save signet-offline-after-encryption.dat on a separate backup device. Create and record an address through Receive, note the backup location and keep the password separately. The installed disk is working storage, not your only backup; the regular payment-transfer USB must contain neither this backup nor its password.

- **Expected Result:** An encrypted test wallet, independent backup and address record exist. No test secret will be reused on mainnet.
- **Troubleshooting / Help:** The installed disk is working storage, not the only backup. Never place wallet backups or passwords on the regular PSBT transfer medium.

> **Vault & Node Track Equivalent (`Vault` · Replaces Stock Step):** Create an unfunded wallet and export its backup
> - In Core, create a disposable signing wallet with its own Core passphrase. Record a fresh receiving address for the later check. Use Home → Wallet Backup, select that wallet, choose a new destination on removable media and protect the backup with an independent GPG passphrase. Wait for verification before ejecting the medium.
> - **Expected Result:** You have an encrypted backup outside RAM, separate recovery records and a known test address. Leave the wallet unfunded.

#### Step 5 (`coldboot`): Verify after a complete shutdown

- Close Core normally, shut Debian down completely and turn the computer on again. This full power-off test is sometimes called a cold boot. Check that network connections remain disabled and start Core with the same command and data folder.
- Open signet-offline-wallet and compare the address you recorded with its history. Recheck chain = signet and networkactive = false in the console. Saved data surviving shutdown shows persistence is working; it does not prove you can recover after the disk fails. Keep the separate backup for that later test.

- **Expected Result:** The wallet and address survive shutdown, the data folder is correct and Core remains offline.
- **Troubleshooting / Help:** A reboot test is not independent recovery. Keep the original backup for the later replacement-signer drill. If the wallet is missing, check the data path before creating anything.

> **Vault & Node Track Equivalent (`Vault` · Replaces Stock Step):** Prove the backup survives a fresh session
> - After confirming the external copy exists, shut Vault down completely. Boot again and open Private Workspace. Your temporary note and working wallet are gone. Use Decrypt Backup to recover the external .gpg file into RAM, then File → Restore Wallet in Core. Check the original address against the restored wallet.
> - **Expected Result:** The fresh session started empty. The restored wallet recognizes the recorded address. Prove signing authority in the payment exercise.

**Scenario Drill (`drill-tampered-signer-unlock`)**

- **Prompt:** After returning from a trip, Charlie notices a small scratch around a screw on his dedicated offline signing laptop. Worried, he boots the laptop, opens Core, and enters his real passphrase to check whether his wallet still works.
- **Question:** What critical mistake did Charlie just make?
  - `unlock` **[CORRECT]**: Unlocking a physically suspect signer hands his passphrase to any hardware or firmware implant; he should keep it locked and recover on a clean replacement machine. — *Correct. Never test a suspect machine by typing real passphrases into it. If tampering is plausible, recover from external backups on trusted hardware and sweep to fresh keys if warranted.*
  - `wifi`: He forgot to connect the suspect laptop to Wi-Fi to download an antivirus scan first. — *Connecting an offline signer to the internet makes compromise worse; the right rule is never unlocking a suspect signer.*
  - `fee`: Boots after travel require bumping the wallet's minimum fee setting. — *Physical tampering has nothing to do with fee settings.*

**Key Takeaway:** Prepare and verify the environment before creating keys, keep the signer disconnected, and rehearse the recovery procedure that its storage requires.

**Sources & Internal/External References**

- [Debian · Stable releases and support](https://www.debian.org/releases/)
- [Debian · Installation guide](https://www.debian.org/releases/stable/amd64/)
- [Debian · Verify installation media](https://www.debian.org/CD/verify)
- [Bitcoin Core · Official release verification](https://bitcoincore.org/en/download/)
- [Core 31.1 · Wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Core 31.1 · Offline signing](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Download Vault and Node Debian images and verification files](/bitcoin-core/debian-images/)

*Review metadata:* Source reviewed `2026-09-14` | Review note: Procedure and boundaries reviewed against official sources. Physical Debian setup, isolation and tamper resistance must be verified on your actual equipment; no hands-on hardware certification is claimed.

---

## Chapter 10: Complete an offline payment

### Lesson 2.34: Connect the wallets using public descriptors

- **Lesson ID:** `watch-only-setup`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/watch-only-setup`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `offline-device`
- **Interactive Widget:** `descriptor-xray`
- **Origin:** First-principles curriculum v4

**Summary**

Give the online coordinator your addresses without giving it private keys.

**Objective**

Give the online coordinator your addresses without giving it private keys.

**What You Learn / Do**

Give the online coordinator your addresses without giving it private keys.

**Why It Matters**

The online computer needs to know what belongs to you while remaining unable to spend by itself.

**Primary Risk / Failure Mode**

Exporting private descriptors would cross the very boundary this setup is meant to create.

**Core Explanation**

A descriptor is a precise description of how wallet addresses and spending conditions are constructed. A public descriptor can contain extended public keys that describe many addresses. It reveals wallet activity but does not itself give spending authority.

The standard Core 31.1 path transfers public descriptors through the selected wallet’s console. On the prepared images with Core 32.1, File → Export watch-only wallet packages the public wallet for File → Restore Wallet on Node. Both routes finish by checking the online wallet’s capabilities and verifying a receiving address on the signer.

**Vault & Node Track Overview (`Vault and Node`): Use the native Core 32.1 watch-only export**

- The screenshots follow one wallet from the offline Signet Signer on Vault v0.9.0 to Signet Watch on Node v0.1.0-rc.4. Check the chain in both windows before exporting. A watch-only copy lets Node recognize the signer’s addresses. It can also reveal labels and transaction history to anyone who can read the file. Keep the signing wallet and its recovery backup on Vault.
- **Link:** [Start Vault and Node on Signet](/bitcoin-core/self-custody/?setup=vault-node#lesson/start-bitcoin-core-on-signet)
- **Link:** [Core 32.1 watch-only export on Vault](https://github.com/btcpavao/bitcoin-core-vault-releases/blob/v0.9.0/docs/WATCH-ONLY.md)

**Guided Steps**

#### Step 1 (`export`): Export only public descriptors

- A public descriptor is a text description from which Core can calculate your addresses without receiving private signing keys. It may contain an extended public key, from which Core can derive a sequence of public keys. The receive branch makes addresses for incoming payments; the internal or change branch makes addresses for money returned to you.
- On the offline signer, select signet-offline-wallet in Window → Console and run listdescriptors without true. The reply is structured text called JSON. Save only the descriptors array, the list between its opening [ and matching closing ], as signet-public-descriptors.json. Keep each entry and its range, timestamp, next_index, active and internal fields intact. Keep the next field too, if present; it is a compatibility copy of next_index. Use a plain-text file on the transfer device. Never run listdescriptors true, export a private descriptor or transfer the wallet backup or password.

*Command context:* OFFLINE · Core console · signet-offline-wallet
```bash
listdescriptors
```

> **Step Warning:** Transfer public descriptors only. Never use listdescriptors true or move the wallet backup online.

- **Expected Result:** The saved JSON list contains the public receive and change descriptions with their original fields. No private key, wallet backup or password crosses to the online computer.
- **Troubleshooting / Help:** Do not use listdescriptors true. Public descriptors reveal wallet activity, so keep the file private even though it cannot authorize spending.

> **Vault & Node Track Equivalent (`Vault` · Replaces Stock Step):** Export watch-only.dat
> - Select the intended signing wallet in Core and choose File → Export watch-only wallet. Select your mounted transfer USB and save watch-only.dat there. If Core lists address-book or transaction data, review what will be shared before choosing Export wallet. Wait for Export Successful. Keep the original wallet.dat and its encrypted backup on the offline side.
> - **Expected Result:** The transfer USB contains the public watch-only export.

#### Step 2 (`watchonly-gui-v4`): Create the watch-only coordinator in the GUI

- On the online Signet machine, choose File → Create Wallet, name it signet-watch-only, and select Disable Private Keys and Make Blank Wallet. Create it without a wallet encryption passphrase; this wallet is deliberately unable to hold private keys.
- Select this wallet in Window → Console and check getwalletinfo before the descriptor import. This read-only check confirms the security boundary you just selected.

*Command context:* ONLINE · Core console · signet-watch-only
```bash
getwalletinfo
```

- **Expected Result:** walletname is signet-watch-only and private_keys_enabled is false.
- **Troubleshooting / Help:** Check the selected wallet and each import result. Use only public descriptors, preserve receive and change branches, and never solve an import error by exporting private keys.

> **Vault & Node Track Equivalent (`Node` · Replaces Stock Step):** Restore the public file on Node
> - On Node, open Bitcoin Core on Signet and choose File → Restore Wallet. In Load Wallet Backup, select your transfer drive in the left sidebar, choose watch-only.dat, and click Open. Enter a Wallet Name, then click OK. After “Wallet restored successfully,” wait for the wallet scan to finish. The example wallet found its earlier 8,000 sat payment.
> - **Expected Result:** Node has opened the named watch-only wallet without any signing-wallet passphrase.

#### Step 3 (`import`): Import both descriptor branches

- Open signet-public-descriptors.json as plain text on the online computer. JSON arrays use [ and ] around the list, with named fields inside each entry. range gives the address-number range, timestamp tells Core how far back to look for payments, next_index records the next address position, active says whether to use the description for new addresses, and internal distinguishes change from receiving addresses.
- In the signet-watch-only Core console, enter importdescriptors followed by the complete saved array inside single quotes. Keep all fields and original timestamps. Use the array, not the outer object that contained it in the original reply. Check that every import entry reports success: true and that getwalletinfo still reports private_keys_enabled: false. Do not replace old timestamps with now to skip a scan.

- **Expected Result:** Every import result reports success: true. getwalletinfo still reports private_keys_enabled: false.
- **Troubleshooting / Help:** For JSON errors, check the array brackets and quoting. Never replace old timestamps with ‘now’ to hide a rescan problem; that can miss existing receipts.

> **Vault & Node Track Equivalent (`Node` · Replaces Stock Step):** Check that the online wallet cannot sign
> - Choose Window → Console and select the restored wallet. Run the two commands below separately. In this example the first returns Signet Watch and the second returns false. If the second returns true, stop and check which file you brought online.
> *Bitcoin Core console · selected Node watch-only wallet:*
> ```bash
> getwalletinfo()[walletname]
> getwalletinfo()[private_keys_enabled]
> ```
> - **Expected Result:** The intended wallet reports private_keys_enabled: false. The native export already supplied its public descriptors.

#### Step 4 (`address`): Check a receiving address on the signer

- Create a receiving address in signet-watch-only and take that exact public address to the offline signer. In its Core console, run getaddressinfo with the address inside double quotes. ismine: true means the selected offline wallet recognizes it as its own.
- Check the returned descriptor and derivation path, the recorded sequence used to calculate this address, against the receive branch you exported. Compare the complete address on both devices. Only after those checks, request a small Signet faucet payment to it. Do not compare two independently generated next addresses; their address counters may be at different positions.

- **Expected Result:** The offline wallet recognizes the address as its own, with ismine: true, and the receive branch matches your records. Only then request a small faucet payment to it.
- **Troubleshooting / Help:** Two wallets can be at different positions in their address sequences. Check the same recorded address on both devices instead of generating a new address on each and expecting them to match.

> **Vault & Node Track Equivalent (`Vault and Node` · Replaces Stock Step):** Check one address on both computers
> - Choose one receiving address to compare. You can create it on Node after restoring the public wallet, or record it on Vault before exporting, as in this exercise. On each machine, select its corresponding wallet in Window → Console. Replace the placeholder with that same complete address and check ismine. Two separately generated requests can use different address indices.
> *Bitcoin Core console · corresponding wallet on each computer:*
> ```bash
> getaddressinfo("YOUR_PUBLIC_TEST_RECEIVING_ADDRESS")[ismine]
> ```
> - **Expected Result:** Vault recognizes the exact address shown by Node as its own. If the address or wallet differs, stop before requesting payment.

**Key Takeaway:** Public receive and change descriptors let the coordinator track the wallet. Private-key material must stay on the signer.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: offline signing tutorial](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: The standard Core 31.1 instructions were source-reviewed on 2026-09-14. In the prepared-image exercise, Node restored the public file from Vault, recognized the same receiving address with private keys disabled, and found the 8,000 sat Signet payment.

---

### Lesson 2.35: Build online, sign offline, return and broadcast

- **Lesson ID:** `offline-psbt`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/first-offline-signed-transaction`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 30–45 min active + confirmations
- **Prerequisites:** `watch-only-setup`
- **Interactive Widget:** `psbt-simulator`
- **Origin:** New curriculum v2 lesson

**Summary**

Complete the file-based payment cycle using the GUI.

**Objective**

Complete the file-based payment cycle using the GUI.

**Why It Matters**

The online node can prepare and broadcast while the spending keys stay on a disconnected machine.

**Primary Risk / Failure Mode**

A malicious or mistaken transaction must be caught before the offline wallet signs it.

**Core Explanation**

You have already imported the signer’s public descriptors into the online watch-only wallet. Return to the GUI for the payment cycle: build the proposal online, sign on the offline computer, return the signed file and broadcast from the online node.

A payment consumes inputs, the previously received outputs selected to spend, and creates new outputs for the recipient and any change. In the PSBT dialog, review every output and the total fee. The displayed Total Amount can include change; it is not necessarily the amount paid to the recipient.

**Vault & Node Track Overview (`Vault and Node`): Follow one test payment across two devices**

- These screenshots follow one payment on public Signet. Signet Watch on Node v0.1.0-rc.4 prepared it from an 8,000 sat deposit. Signet Signer on Vault v0.9.0 signed it offline, and the same watch-only Node broadcast it. For your own run, use your own funded practice wallet and an independently recorded Signet recipient address.
- **Link:** [Verify the practice network first](/bitcoin-core/self-custody/?setup=vault-node#lesson/start-bitcoin-core-on-signet)
- **Link:** [View this payment on public Signet](https://mempool.space/signet/tx/acbb0d39d07dd07d6d2595f43c211b03d48576c9509cef674f12b07fa324cd51)

**Guided Steps**

#### Step 1 (`proposal`): Save an unsigned transaction

- Wait for the received test coins to have a confirmation. In signet-watch-only, use Send to prepare a small payment to the recorded address in your separate training wallet. Leave enough for the fee and review the amount and destination.
- Choose Create Unsigned, then Save the .psbt file. Unsigned means the payment has not been approved by the private keys. A funded proposal has selected inputs, the received amounts it intends to spend; it does not mean the payment has been sent. Keep the independently recorded destination for the offline check.

- **Expected Result:** A funded unsigned .psbt file is saved. The online watch-only wallet has not signed it.
- **Troubleshooting / Help:** If Send offers an ordinary signing flow, recheck the selected wallet and private_keys_enabled. For insufficient funds, check confirmation and leave room for the fee.

> **Vault & Node Track Equivalent (`Node` · Replaces Stock Step):** Save one unsigned test payment
> - In the funded watch-only wallet, open Send. Enter the test recipient in Pay To and the amount in the selected unit. Use Choose beside Transaction Fee to see the fee options. This run used Custom because the new Node could not yet estimate fees.
> - Choose Create Unsigned. In Confirm send coins, check the address, amount, and fee, then choose Create Unsigned again. The Unsigned Transaction dialog offers Save and Discard. Choose Save, select the transfer USB, and name the file payment-unsigned.psbt. If the drive is busy when you eject it, use File → Exit in Bitcoin Core, wait for it to close, and eject again.
> - **Expected Result:** You can identify the unsigned file, proposed destination, amount and fee. No transaction has been broadcast.

#### Step 2 (`review`): Review every output offline

- Move only the expected .psbt file to the offline computer. Select signet-offline-wallet and choose File → Load PSBT from file. Treat this as an untrusted proposal until you have checked it.
- For every output, check which address receives what amount. Compare the recipient with your independent record. Any change output returns the unused remainder to your wallet and must be recognized as yours. Check the displayed total fee too. Do not sign if the fee cannot be calculated, an output is unexplained, change is unrecognized or an address differs.

> **Step Warning:** Do not sign if any output is unexplained, the destination differs or the fee cannot be checked.

- **Expected Result:** Every output is accounted for, the recipient matches your independent record, and you understand the total fee.
- **Troubleshooting / Help:** Stop if the fee cannot be calculated, an output is unexplained, change is not recognized or the destination differs. A PSBT is an untrusted proposal.

> **Vault & Node Track Equivalent (`Vault` · Replaces Stock Step):** Check what the proposal authorizes
> - On the offline Vault, select the matching Signet signing wallet. Choose File → Load PSBT from file and open payment-unsigned.psbt from the transfer USB. In PSBT Operations, compare the complete recipient address and amount with the original payment instructions. Core marks this wallet’s change as “own address.” Total Amount adds the recipient and the change together. Read the fee from “Pays transaction fee of” and check that all outputs plus the fee account for the input.
> - **Expected Result:** You can explain every output. An unknown destination, unexplained change or unexpected fee is a reason to leave the proposal unsigned.

#### Step 3 (`sign`): Sign and save on the offline device

- After reviewing the whole payment, choose Sign Tx in the PSBT dialog. Tx is short for transaction. Enter the test wallet password only when Core requests it. Core signs the payment with the private keys; the keys stay on the signer.
- Check that Core reports the transaction fully signed and ready for broadcast. Save the signed PSBT with a different filename so you can distinguish it from the unsigned proposal. Close the wallet normally and keep the signer offline. Saving a file does not mean it has been signed. Check Core's signing status before continuing.

- **Expected Result:** Core reports that the transaction is fully signed and ready for broadcast; the signed .psbt is saved.
- **Troubleshooting / Help:** If signatures are still missing or the wallet cannot sign, stop. The procedure is incomplete; do not mistake an exported unsigned file for a signed transaction.

> **Vault & Node Track Equivalent (`Vault` · Replaces Stock Step):** Sign and return the signed file
> - Choose Sign Tx only after reviewing the payment. Unlock the wallet with its Core passphrase if prompted. Wait for Core to report that signing is complete. Choose Save… and select the mounted transfer USB. Give the signed file a distinct name such as payment-signed.psbt. Wait for “PSBT saved to disk” before ejecting the USB.
> - **Expected Result:** You have a signed file ready to broadcast and can distinguish it from the original unsigned file.

#### Step 4 (`broadcast`): Broadcast from the online node

- Return the signed .psbt file to the online node. Choose File → Load PSBT from file, check the outputs and total fee again, then select Broadcast Tx. Broadcast means send the transaction to the Bitcoin network; it does not require unlocking private keys on this computer.
- The Core window assembles the signed transaction into its final form and extracts it from the PSBT before sending. Wait for a Signet confirmation and record the transaction ID. A separate command-line workflow uses different commands; do not pass a PSBT file or string directly to sendrawtransaction, which expects the final raw transaction.

- **Expected Result:** The online node shows the transaction ID and a confirmation, while private keys remained offline throughout.
- **Troubleshooting / Help:** Do not pass a PSBT string to sendrawtransaction: that RPC expects a finalized raw transaction. In a CLI workflow, check finalizepsbt.complete before using its hex result.

> **Vault & Node Track Equivalent (`Node` · Replaces Stock Step):** Broadcast and wait for confirmation
> - Return the USB to Node and reopen Bitcoin Core if you closed it to eject the drive. Choose File → Load PSBT from file and open payment-signed.psbt. Check the recipient, change, and fee. When Core says the transaction is fully signed and ready for broadcast, choose Broadcast Tx. Record the transaction ID from the green message. In Transactions, double-click the outgoing payment and match the transaction ID. At one confirmation this version displayed “1/unconfirmed” in Details. For the exact count and block height, select the watch-only wallet in Window → Console and use your own ID in the two commands below.
> *Bitcoin Core console · online watch-only wallet:*
> ```bash
> gettransaction("YOUR_TRANSACTION_ID")[confirmations]
> gettransaction("YOUR_TRANSACTION_ID")[blockheight]
> ```
> - **Expected Result:** For the payment shown here, Signet Watch reported one confirmation in block 332687. Before inclusion, the confirmation count is zero and there is no block height.

**Scenario Drill (`drill-psbt-change-swap`)**

- **Prompt:** Alice builds an unsigned PSBT on her online Node to send 0.02 BTC to Bob, with 0.47999 BTC returning as change and a 1,000 sat fee. On her offline Vault, PSBT Operations shows Output 0 = 0.02 BTC (Bob), Output 1 = 0.47999 BTC NOT marked 'own address', and fee = 1,000 sats.
- **Question:** What does the missing 'own address' marker on Output 1 warn Alice about?
  - `bug`: It is normal—offline signers never recognize their own change addresses. — *False! Your offline signing wallet owns the internal change branch and MUST recognize its own change output.*
  - `attacker-change` **[CORRECT]**: Malware on the online machine substituted an attacker's address for the change output; stop immediately and do NOT sign. — *Critical catch. Verifying the recipient, fee, AND that change returns to 'own address' on the offline signer is what prevents compromised online coordinators from stealing change.*
  - `fee-bump`: It means she needs to raise the fee slider before signing. — *Fee rate has nothing to do with an unrecognized change output.*

**Key Takeaway:** A PSBT carries a payment between preparation and signing. Review the destination, change and fee before signing, then return it for broadcast.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 · Offline signing](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Bitcoin Core 31.1 · Wallet RPC source](https://github.com/bitcoin/bitcoin/tree/v31.1/src/wallet/rpc)
- [Bitcoin Core 31.1: PSBT dialog](https://github.com/bitcoin/bitcoin/blob/v31.1/src/qt/psbtoperationsdialog.cpp)
- [Bitcoin Core 31.1: send, fees, coin control and PSBT](https://github.com/bitcoin/bitcoin/blob/v31.1/src/qt/sendcoinsdialog.cpp)

*Review metadata:* Source reviewed `2026-09-14` | Review note: The standard Core 31.1 instructions were source-reviewed on 2026-09-14. The prepared-image exercise used the released Vault and Node in virtual machines. Node created the proposal, Vault signed offline, and Node broadcast the payment and verified its inclusion in public Signet block 332687. | Practical review (`2026-09-13`): Official Core 31.1 macOS GUI: load PSBT, review outputs/fee, unlock, Sign Tx and Broadcast Tx on isolated Regtest. Separate automated zero-block signer test; no physical Debian air-gap claim.

---

## Chapter 11: Recover without the originals

### Lesson 2.36: Replace both computers and repeat the payment

- **Lesson ID:** `offline-recovery`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/recovery-drill-without-original-coordinator`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian Stable · Bitcoin Core 31.1` | **Estimated Time:** 10–15 min
- **Prerequisites:** `offline-psbt`
- **Origin:** New curriculum v2 lesson

**Summary**

Recover and send using the backups and instructions, with the originals set aside.

**Objective**

Recover and send using the backups and instructions, with the originals set aside.

**Why It Matters**

Real hardware dies when you least expect it, so proving recovery with both original machines powered off tests your backups and instructions under realistic conditions.

**Primary Risk / Failure Mode**

Rehearsing only on the original machines hides undocumented setup steps, missing descriptor records, or passphrases that only lived in your short-term memory.

**Core Explanation**

Independent recovery means the original computer and its working disk are not supplying anything needed to recover. Keep them intact but set them aside. Restore the private-key wallet only on a trusted replacement that is already offline. This is where you now test physical replacement, beyond the same-computer recovery you proved before the one-wallet checkpoint.

The online coordinator is simply the online Core computer that prepares and tracks payments. Rebuild its watch-only wallet from public descriptors, then repeat a small Signet payment with both replacements. A balance on a screen is not enough: the replacement signer must approve the payment and the replacement online node must broadcast it.

**Vault & Node Track Overview (`Vault and Node`): Recover with the original machines set aside**

- Use disposable material and a clean replacement for each role. Recover from the external signing backup and your independent recovery records. For the payment portion, use the verified test-network setup from the previous exercise. In a separate Core 32.1 Regtest drill, the replacement pair used two fresh data directories, the recovered signing wallet and its new watch-only export to spend the earlier output in a confirmed payment of 0.05 test BTC.
- **Link:** [Recover a Vault backup using GnuPG and Core](https://github.com/btcpavao/bitcoin-core-vault-releases/blob/58f873fa727054f262b2f99bf742aff251cc5672/docs/GPG-BACKUP.md)

**Guided Steps**

#### Step 1 (`signer`): Restore a replacement offline signer

- Set the original signer and its working disk aside intact. Prepare trusted replacement hardware with verified Debian and Core using the signer-setup lesson. Disconnect it before restoring any wallet secrets, and use a separate Core Signet data folder.
- If the backup has GPG layers, open them on this offline replacement in reverse order using the separately recovered passphrases. Using only known-good recovery copies, choose File → Restore Wallet and restore signet-offline-after-encryption.dat as signet-offline-restored. Check an address you recorded earlier that has received test coins. The original signer must supply nothing for this recovery. Never restore this private-key backup on the online computer.

- **Expected Result:** The replacement offline wallet recognizes a recorded funded address. The original signer and its working disk were not used.
- **Troubleshooting / Help:** Never restore private wallet data on the online coordinator. A wallet restored online does not preserve the offline architecture.

> **Vault & Node Track Equivalent (`Vault` · Replaces Stock Step):** Recover on a fresh offline signer
> - Start a clean offline Vault. Open Decrypt Backup, select the external .gpg and decrypt into Private Workspace. In Core, choose File → Restore Wallet and select the recovered wallet.dat. Check a known receiving address in the restored wallet.
> - **Expected Result:** The replacement signer recognizes a recorded address without using the original computer or its working disk.

#### Step 2 (`coordinator`): Rebuild a watch-only coordinator

- The coordinator is the online computer that tracks payments and prepares PSBT files. Close its original watch-only wallet. On a separate synchronized Signet Core setup, create a new blank wallet with private keys disabled.
- Export public descriptors from the restored offline signer and import the complete receive and change entries with their original timestamps, as in the PSBT lesson. Let Core scan for payments and compare your recorded transactions. Keep private_keys_enabled = false. Public descriptors recover the address rules, but not labels written only in the lost coordinator; preserve a separate watch-only backup if you need those labels.

- **Expected Result:** The new online wallet reports private_keys_enabled: false and finds the expected unspent amounts without using the original coordinator's database.
- **Troubleshooting / Help:** Use a node with the blocks needed for recovery. Public descriptors restore the address rules, but not labels stored only on the original online computer. Keep a separate watch-only wallet backup if you need those labels.

> **Vault & Node Track Equivalent (`Vault and Node` · Replaces Stock Step):** Recreate the watch-only coordinator
> - Export a fresh watch-only.dat from the restored Vault wallet. On the replacement Node, restore that public file, verify private_keys_enabled is false and check the same recorded address. Allow synchronization and wallet scanning to finish. Older transactions can require blocks that a pruned Node no longer retains.
> *Bitcoin Core console · replacement Node watch-only wallet:*
> ```bash
> getwalletinfo
> ```
> - **Expected Result:** The replacement Node recognizes the expected test output without the original coordinator’s wallet database.

#### Step 3 (`sign-again`): Spend using only the replacements

- Repeat the PSBT payment using only the replacement online wallet and signet-offline-restored. Prepare the proposal online, check every output and fee offline, unlock with the test password recovered from its separate record, and sign.
- Return the signed file to the replacement online node, broadcast it and wait for confirmation. Record the transaction ID, software versions and any missing instructions you discovered. This confirms that both replacement computers completed the payment without using the original wallets or disks.

- **Expected Result:** A payment signed and broadcast using only the replacement computers has received a confirmation. The original wallets and signer disk were not needed.
- **Troubleshooting / Help:** A matching balance alone is insufficient. Record the transaction ID, versions, recovery locations and any correction needed in your notes.

> **Vault & Node Track Equivalent (`Vault and Node` · Replaces Stock Step):** Make a new payment using only the replacements
> - From the replacement Node, prepare a new PSBT spending the recovered test funds. Review and sign on the recovered Vault, then return the signed file to the replacement Node. Broadcast and record the confirmation. If only the balance or a known address is visible, the signing test is still ahead.
> - **Expected Result:** The confirmed payment was prepared, signed and broadcast using the two replacement environments.

**Key Takeaway:** A recoverable setup can replace both computers and still create a valid payment from the saved wallet and public coordination records.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 · Wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1 · Offline signing](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.37: Write a recovery guide someone else can follow

- **Lesson ID:** `ops-documentation`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/document-the-procedure-without-exposing-secrets`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 10–15 min
- **Prerequisites:** `offline-recovery`
- **Interactive Widget:** `runbook`
- **Origin:** New curriculum v2 lesson

**Summary**

Write recovery instructions that do not depend on your memory or the original computers.

**Objective**

Write recovery instructions that do not depend on your memory or the original computers.

**Why It Matters**

A written recovery map lets a calmer future version of you—or your family—rebuild the exact setup without guessing software versions or artifact locations.

**Primary Risk / Failure Mode**

Mixing passphrases or decrypted backups into your written guide turns an inheritance map into a single point of theft.

**Core Explanation**

A recovery card explains which wallet is used, where authorized people can find copies of the final encrypted file, and how to recover each passphrase separately. With one GPG layer, that means the file, the GPG passphrase and the Core passphrase. List extra GPG passphrases and their order when used. The card itself should not contain a private key or password; keep the map private as well.

Try following the card with your Signet test files. Whenever you have to guess, add the missing instruction. Then have the person who could act if you died or became unavailable try it too. Practice with test material rather than sharing real wallet secrets for an exercise.

**Guided Steps**

#### Step 1 (`card`): Write the recovery guide

- Write a recovery card on paper. List the network, which computer signs and which prepares payments, wallet names, Core and operating-system versions, backup dates and locations, and where to find the separate password-recovery records. Identify the public descriptor file and the wallet's creation date.
- Write the ordered steps for rebuilding each computer and mark the actions that must stay offline. The card should identify the needed files and records without containing a private key or password. Keep it private too: addresses and storage locations can reveal sensitive financial information.

- **Expected Result:** The recovery card identifies the necessary files, devices and records, and explains their purpose. It contains no password or private key.
- **Troubleshooting / Help:** Treat public descriptors and addresses as private financial information too. A recovery card should not publish wallet history or all storage locations.

> **Vault & Node Track Equivalent (`Vault and Node` · Supplementary):** Write down how the next person recognizes success
> - Record the image versions, where to find the authenticated downloads, which machine handles each file and how to recognize a completed restore. Record pointers to the separate recovery arrangements. Keep the private wallet, passwords and private descriptors out of the procedure.
> - **Link:** [Check your Vault or Node ISO](/bitcoin-core/debian-images/#verify-download)
> - **Link:** [Recover a Vault backup using GnuPG and Core](https://github.com/btcpavao/bitcoin-core-vault-releases/blob/58f873fa727054f262b2f99bf742aff251cc5672/docs/GPG-BACKUP.md)

#### Step 2 (`rehearse`): Use the card in a Signet rehearsal

- Repeat the offline recovery exercise using the card and separately stored Signet backups and password records. Do not rely on the original computers or on steps you remember but have not written down.
- At every point where you have to guess, stop and improve the card. Record the successful test date and confirmed transaction ID. If the instructions depend on the original device still working, recovery remains unfinished.

- **Expected Result:** You can rebuild and use the Signet system from the written procedure.
- **Troubleshooting / Help:** If the card depends on the original device still working, revise it before preparing mainnet.

#### Step 3 (`operator-unavailable`): Check that someone else can follow the guide

- Name the person who could act if you died or became unavailable. Ask them to rehearse with Signet test files. They should find the final encrypted backup and each separate passphrase record, open every GPG layer in reverse order, restore the wallet and approve a test payment with the Core passphrase. Do not fill in missing steps from memory.
- Correct anything unclear. Do not share real wallet secrets simply to run this practice. Review the access instructions after life changes; legal arrangements for inheritance need their own appropriate review.

- **Expected Result:** The intended recovery person can follow the test instructions to find the encrypted file and every separate passphrase record, then recover and use the test wallet.
- **Troubleshooting / Help:** Do not share production secrets for a practice exercise. Review access and inheritance instructions after life changes. Any legal arrangements need their own appropriate review.

**Notes**

- Write the recovery order: retrieve the final GPG file, recover each GPG passphrase separately, open the layers last added first, and restore the recovered wallet in Core. Recover the separate Core passphrase to approve payments. If the backup contains a TAR package, unpack it after opening all GPG layers. Record where redundant copies of each item can be found, plus the software versions and public records needed for the online wallet. Keep the secrets out of the map and rehearse with test material.

**Key Takeaway:** Recovery instructions explain which artifacts, software and people are needed without collecting the spending secrets in one document.

**Sources & Internal/External References**

- [Core 31.1 · Wallet backup and recovery records](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [We Made Bitcoin Self-Custody Harder Than It Had to Be](/bitcoin-core/we-made-bitcoin-self-custody-harder-than-it-had-to-be/)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.38: Before maintenance: operate without the original signer

- **Lesson ID:** `offline-mastery`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/offline-mastery`
- **Kind:** `checkpoint` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `ops-documentation`
- **Origin:** First-principles curriculum v4

**Summary**

Demonstrate the skills before adding the next building block.

**Objective**

Demonstrate the skills before adding the next building block.

**What You Learn / Do**

Demonstrate the skills before adding the next building block.

**Why It Matters**

A familiar-looking screen is not evidence that you can recover or operate the system.

**Primary Risk / Failure Mode**

Skipping a missing skill turns the next layer into something you cannot diagnose.

**Core Explanation**

Do this without following the earlier lesson line by line. If you need the instructions, return to the exercise, repeat it, and try again later.

Tick each outcome only after you have demonstrated it. These checks record your own assessment in this browser; they are not a certification or a substitute for the actual exercise.

**Vault & Node Track Overview (`Vault and Node`): Record your own recovery result**

- Use your test notes to identify the external copy you restored, the known address you checked and the confirmation of a fresh payment signed on the replacement Vault. Mark the recovery milestone after you have reproduced those results yourself.
- **Link:** [Repeat the replacement-computer drill](/bitcoin-core/self-custody/?setup=vault-node#lesson/recovery-drill-without-original-coordinator)

**Scenario Drill (`drill-same-machine-recovery`)**

- **Prompt:** To tick off his recovery drill, Bob opens his existing offline signing wallet, copies wallet.dat to a second folder on the same computer, opens that copy, and sees his balance.
- **Question:** Why does Bob's test fail to prove independent recovery?
  - `originals` **[CORRECT]**: He never set the original machines aside, never tested his external backup media + separate passphrases, and never proved a restored spend. — *Correct. A real recovery drill powers off the original devices, pulls the backup from an external storage location, retrieves passphrases from their separate records, and proves a spend in a clean session.*
  - `folder-name`: Core requires restored wallets to keep the exact original wallet name. — *Restored wallets can be given any local name; relying on the original live machine is the flaw.*
  - `watch-only`: You must delete the online watch-only wallet before restoring the signer. — *You can rebuild or keep a watch-only coordinator independently; the flaw is testing on the original signer instead of independent backup artifacts.*

**Completion Checklist**

- [ ] I can build a PSBT online and identify the recipient, amount, fee and change.
- [ ] I can load it into the offline Core GUI, review it and save the signed PSBT.
- [ ] I can return it to the online machine, finalize it and broadcast the test payment.
- [ ] I can explain why the signer has no blockchain and why the coordinator has no private keys.
- [ ] I have recovered the signing wallet on a replacement machine and completed a new test payment.

**Key Takeaway:** You can keep private keys offline while receiving, coordinating, signing and recovering through a separate online node.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

## Chapter 12: Maintain the setup

### Lesson 2.39: Review the custody system every year

- **Lesson ID:** `ops-routine`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/regular-tests-and-annual-recovery-drill`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `offline-mastery`
- **Origin:** First-principles curriculum v4

**Summary**

Maintain security as your circumstances and computing change.

**Objective**

Maintain security as your circumstances and computing change.

**What You Learn / Do**

Maintain security as your circumstances and computing change.

**Why It Matters**

The backup medium, software and threat model will not stay fixed forever.

**Primary Risk / Failure Mode**

A procedure left untouched for years can become impossible to execute when needed.

**Core Explanation**

Security is maintained, not frozen on setup day. A wallet’s balance or purchasing power may grow, computing and attack tools may improve, or your recovery procedure may become harder to perform. Revisit the assumptions calmly instead of adding components in response to every headline.

Schedule a full annual custody and recovery review, with earlier reviews after material changes. Change a passphrase when that review identifies a need, not merely because a date has arrived. If the margin is still enormous and recovery works, unnecessary changes add work and opportunities for error.

**Guided Steps**

#### Step 1 (`threat-review-v4`): Revisit the original threat model

- Has the BTC balance or its purchasing power changed materially? Have the people involved, storage locations, physical access or plausible attackers changed? Have you added dependencies? Can the intended recovery person still perform the procedure?

- **Expected Result:** You can explain whether the current architecture still fits.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 2 (`strength-review-v4`): Review the passphrase method and margin

- Check the recorded generation method and wordlist. Has available computing power changed materially? Have attack tools improved? Is the attack margin still very large under demanding assumptions, including future value growth? Has typing or recovering the credential become harder?
- If the evidence justifies strengthening the phrase, generate a fresh one, use Core’s Change Passphrase operation, make current backups and test restoration and signing with the new phrase. Review old snapshots separately: their old phrases still apply. Do not rotate a sound credential without a reason, and do not confuse a password change with revoking exposed Bitcoin keys.
- Review each GPG passphrase separately. Core’s Change Passphrase does not change GPG passwords. If a GPG passphrase changes, rebuild the affected layer and any layers outside it, then test recovery and update the final file copies and separate records. Old encrypted files still need their old passphrases; keep the matching records until you have safely replaced those copies.

- **Expected Result:** The phrase retains a generous margin without relying on a precise attack-price estimate.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 3 (`media-review-v4`): Inspect and restore the copies

- Check the copies of the final GPG file and the separate records for every GPG passphrase and the Core passphrase. Can you still recover if one device or location is unavailable? Do connectors and readers work? Open every GPG layer using the recovered records, restore the wallet in the clean environment, verify a known address and prove signing. A file listing alone is not a recovery test.
- For a real offline wallet, keep the restored signer offline and use an appropriate controlled signing test. Do not expose the real private keys online merely to simplify a maintenance exercise.

- **Expected Result:** A current encrypted copy restores through every layer, and all separately recovered passphrase records work.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

> **Vault & Node Track Equivalent (`Vault and Node` · Supplementary):** Test the copy on the medium you intend to trust
> - Restore one externally stored signing-wallet backup on a fresh offline system. Separately test the Node data you plan to reuse. Node RC4 exports have no read-back verification pass; restore checks remain enabled. A recovery drill shows whether your particular saved copy works.

#### Step 4 (`software-review-v4`): Plan verified software maintenance

- Check official Core and Debian release information. Verify downloads, preserve current backups and rehearse changes with test wallets. Keep the signer offline: transfer authenticated update media under the existing procedure or prepare a replacement offline environment.

- **Expected Result:** You know which software versions recovery requires and have tested the update path before relying on it.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 5 (`write-review-v4`): Record outcomes and the next date

- Record what you tested, what failed, what changed and who can recover if you are unavailable. Schedule the next review. Do not record a test you did not perform.

- **Expected Result:** Your recovery instructions reflect demonstrated current practice.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Notes**

- Review what changed in authority as well as equipment. Has another person become responsible? Can one person now reach several supposed independent signers? Does a new customer-data leak or public disclosure change targetedness? Change the architecture for a concrete reason, rather than treating a price increase alone as a command to add keys.

**Key Takeaway:** Custody is maintained over time. Review changing threats, password strength, backup health and the ability to restore.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Bitcoin Core 31.1: passphrase derivation and AES encryption](https://github.com/bitcoin/bitcoin/blob/v31.1/src/wallet/crypter.cpp)
- [Single-Sig and Multisig from First Principles](/bitcoin-core/single-sig-and-multisig-from-first-principles/)
- [Hardware Wallets Are an Economic Security Failure](/bitcoin-core/hardware-wallets-are-an-economic-security-failure/)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.40: Make recovery understandable to another person

- **Lesson ID:** `ops-inheritance`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/inheritance-and-other-people`
- **Kind:** `practice` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `ops-routine`
- **Interactive Widget:** `runbook`
- **Origin:** First-principles curriculum v4

**Summary**

Test instructions with someone who did not design the setup.

**Objective**

Test instructions with someone who did not design the setup.

**What You Learn / Do**

Test instructions with someone who did not design the setup.

**Why It Matters**

A technically correct system can still fail when its operator is unavailable.

**Primary Risk / Failure Mode**

The recovery person may not know which files, versions, passwords or devices matter.

**Core Explanation**

Prepare a private recovery map: where authorized people can find copies of the final GPG file, how each GPG passphrase and the Core passphrase becomes available separately, which software is needed, and how to test the restored wallet. Write down the layer order. Keep the secrets themselves out of the map.

Practice with a different, disposable wallet. Give the intended recovery person the test instructions and the materials the plan says will survive. Let them explain and perform the recovery. Every missing assumption is something to fix while you can.

Distinguish practical recovery instructions from legal authority over an estate. An inheritance spending policy can be appropriate when authority genuinely needs to change; a complex policy is not a substitute for understandable instructions. Obtain jurisdiction-specific help where legal arrangements are needed.

**Guided Steps**

#### Step 1 (`handover-test-v4`): Rehearse a handover with a disposable wallet

- Have the intended recovery person restore and sign with a test wallet using your instructions. Observe without supplying unrecorded shortcuts. Update the instructions and repeat any failed part.

- **Expected Result:** Another person can locate the necessary materials, distinguish public information from secrets and demonstrate a test recovery.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Key Takeaway:** Someone else needs a workable route to recovery when you cannot help. Rehearse that route without exposing the secrets during teaching.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.41: Master the simple system before adding a spending policy

- **Lesson ID:** `single-sig-mastery`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/single-sig-mastery`
- **Kind:** `checkpoint` | **Required:** Required | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `ops-inheritance`
- **Origin:** First-principles curriculum v4

**Summary**

Demonstrate the skills before adding the next building block.

**Objective**

Demonstrate the skills before adding the next building block.

**What You Learn / Do**

Demonstrate the skills before adding the next building block.

**Why It Matters**

A familiar-looking screen is not evidence that you can recover or operate the system.

**Primary Risk / Failure Mode**

Skipping a missing skill turns the next layer into something you cannot diagnose.

**Core Explanation**

Do this without following the earlier lesson line by line. If you need the instructions, return to the exercise, repeat it, and try again later.

Tick each outcome only after you have demonstrated it. These checks record your own assessment in this browser; they are not a certification or a substitute for the actual exercise.

If this system covers your actual threat model, you do not need a more complex spending policy. You may finish the course here. Part III is optional work for a specific authorization problem, not the next compulsory level of expertise.

**Scenario Drill (`drill-secrets-in-runbook`)**

- **Prompt:** To make inheritance easy for her spouse, Carol prints one clean binder containing the encrypted backup USB location, the GPG passphrase, and the Core wallet passphrase together in a home desk drawer.
- **Question:** What security boundary did Carol collapse?
  - `single-point` **[CORRECT]**: She collapsed separated artifacts into one single point of theft; anyone who opens that drawer holds everything needed to spend. — *Correct. Your printed runbook must map where to find each piece and in what order to combine them—never store the encrypted file and its passphrases together in one location.*
  - `paper`: Printed paper always fades within two years. — *Acid-free paper lasts decades; combining secrets and backup media in one place is the architectural failure.*
  - `core-format`: Bitcoin Core cannot decrypt a wallet if a passphrase was written on paper. — *Core accepts the exact passphrase regardless of medium; the risk is co-locating all recovery items.*

**Completion Checklist**

- [ ] I can explain my threat model and justify every component.
- [ ] I can create, name, encrypt, back up and restore a Core wallet without following each instruction.
- [ ] I can generate a strong passphrase, change it and explain what happens to old backups.
- [ ] I have received and spent test coins after restoring a backup.
- [ ] I have built, reviewed, signed offline and broadcast a PSBT.
- [ ] I have recovered without the original signer and with one backup medium unavailable.
- [ ] I have a written annual review and recovery procedure.
- [ ] I can explain why a large balance alone does not require multisig.

**Key Takeaway:** A tested single-sig setup can be your completed custody system. Add another spending authority only when it solves a concrete threat.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

## Chapter 13: Move to real Bitcoin

### Lesson 2.42: Move to real Bitcoin — deliberately

- **Lesson ID:** `move-to-real-bitcoin`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/move-to-real-bitcoin`
- **Kind:** `checkpoint` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 4–6 min
- **Prerequisites:** `single-sig-mastery`, `foundations-checkpoint`, `basic-rpc`, `what-verification-proves`

**Summary**

A visible boundary between learning and protecting savings.

**Objective**

A visible boundary between learning and protecting savings.

**What You Learn / Do**

A visible boundary between learning and protecting savings.

**Why It Matters**

Test skills must become a clean setup with its own recovery evidence.

**Primary Risk / Failure Mode**

A completed sandbox does not test a new mainnet wallet’s keys, password or backup.

**Core Explanation**

Linux customization was your computer sandbox. Signet and Regtest are your Bitcoin sandboxes. Moving to real bitcoin is a separate decision; you can finish this course using only test coins.

Use a clean, minimal Debian system and authenticated Core. If this machine accumulated experiments after the clean installation, reinstall it before creating savings keys. Preserve needed test records separately; never erase the only surviving backup. Prepare the signer’s software before disconnecting it, then keep it offline for fresh key creation.

Continue with the existing mainnet lessons: new wallet and password, independent offline restore, watch-only address checks and a small recovery spend. A passing test supports that setup; it does not replace continued maintenance.

**Scenario Drill (`drill-mainnet-canary`)**

- **Prompt:** After passing Signet recovery, Alice generates a fresh mainnet wallet offline, encrypts it with a GPG outer layer, restores the empty wallet once to verify the first receiving address, and immediately transfers her entire life savings in one transaction to save on fees.
- **Question:** What critical mainnet safety step did Alice skip?
  - `canary` **[CORRECT]**: She skipped proving an actual small real-bitcoin deposit and restored-signer spend before trusting the setup with full savings. — *Exactly. Proving an empty restore checks the backup and first address; completing one bounded small mainnet spend from the restored offline signer proves the entire real-network pipeline before meaningful capital enters.*
  - `signet-reuse`: She should have converted her already-tested Signet wallet into mainnet instead of generating fresh keys. — *Never reuse training keys or training passphrases for real savings.*
  - `multisig`: You can never send full savings to a single-sig offline wallet without upgrading to 2-of-3 multisig first. — *A well-tested single-sig system is valid for serious savings when it fits the threat model; skipping the small live spend test is the mistake.*

**Completion Checklist**

- [ ] I understand my Linux environment, can use the terminal and can explain the remaining trust assumptions.
- [ ] I authenticated Bitcoin Core and completed the Signet wallet and offline PSBT workflows.
- [ ] I restored and signed from backups and can explain wallet encryption and separate passphrase recovery.
- [ ] I have chosen a clean production environment and will create fresh keys, passphrases and backups offline.

**Key Takeaway:** Proceed only when you understand the operations and can recover without the originals.

**Sources & Internal/External References**

- [Core 31.1 · wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed.

---

### Lesson 2.43: Start a new wallet for real bitcoin

- **Lesson ID:** `mainnet-separate-wallet`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/do-not-turn-signet-wallet-into-mainnet-wallet`
- **Kind:** `reading` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian Stable · Bitcoin Core 31.1` | **Estimated Time:** 6-10 min
- **Prerequisites:** `single-sig-mastery`, `move-to-real-bitcoin`
- **Origin:** New curriculum v2 lesson

**Summary**

Reuse the procedure you practiced, never the test keys or passwords.

**Objective**

Reuse the procedure you practiced, never the test keys or passwords.

**Why It Matters**

Training wallets exist to absorb mistakes; real savings demand fresh keys, fresh passphrases, and backups that never touched practice data.

**Primary Risk / Failure Mode**

Converting a Signet wallet or reusing its passphrase for mainnet inherits every shortcut, copy, and shell trace from your learning environment.

**Core Explanation**

Mainnet is Bitcoin's real network. Create new keys, a new wallet password and separately labeled backups for it. Do not convert your Signet practice wallet into a savings wallet or restore a test backup into this setup.

The roles remain the same: a disconnected computer holds the encrypted private-key wallet, and an online watch-only computer checks the chain and prepares payments. Before depositing anything, restore the new empty wallet offline and check that its separately stored password works.

**Completion Checklist**

- [ ] Signet and mainnet wallets have different names
- [ ] Mainnet gets new keys and a new backup
- [ ] The test passphrase is never used for real funds

**Key Takeaway:** Real savings begin with fresh keys, fresh credentials and a separately checked mainnet setup. Training secrets never graduate into real use.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Files and Data Directories](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [BIP 325 — Signet](https://github.com/bitcoin/bips/blob/master/bip-0325.mediawiki)

*Review metadata:* Source reviewed `2026-09-13` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.44: Create the real wallet and its password offline

- **Lesson ID:** `real-encryption`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/encryption-and-passphrase`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian Stable · Bitcoin Core 31.1` | **Estimated Time:** 10–15 min
- **Prerequisites:** `mainnet-separate-wallet`, `move-to-real-bitcoin`
- **Origin:** New curriculum v2 lesson

**Summary**

Create an encrypted wallet and make sure you can recover both its backup and password.

**Objective**

Create an encrypted wallet and make sure you can recover both its backup and password.

**Why It Matters**

Generating the real wallet and its KeePassXC credentials strictly offline ensures the private keys never share RAM or disk with a networked operating system.

**Primary Risk / Failure Mode**

Creating the wallet online first, picking a weak password, or failing to record the GPG and Core passphrases separately undermines the entire architecture at step one.

**Core Explanation**

Generate a fresh real-wallet passphrase with KeePassXC on the prepared offline signer. Use the verified bundled large list and the six-word default you rehearsed, or eight if you are comfortable memorizing two extra words. Never reuse a test phrase. If the record is stored in an encrypted password database, that database and its unlocking credential become part of recovery.

Keep the real wallet in its own Core data folder, separate from Signet practice files. Make the wallet backup after enabling encryption. Recovery needs both the backup file and the wallet password. Store them so that one failed device cannot take away both.

**Callouts**

> **[IMPORTANT] Dedicated Debian images — downloads & verification**
> The signed Vault v0.9.0 image includes Core 32.1, KeePassXC and GnuPG. Both live and installed modes keep the signing wallet in private RAM. Before shutdown, export an encrypted backup to separate media. Rehearse restoring the empty wallet in a fresh session before the small-payment test. ([Link](/bitcoin-core/debian-images/))

**Guided Steps**

#### Step 1 (`password`): Generate and preserve a new password offline

- On the trusted offline signer, repeat the KeePassXC method: Passphrase, (SYSTEM) eff_large.wordlist, six words (or eight if you are comfortable memorizing two extra words), lower case and a space separator. Generate a fresh real-wallet passphrase. Do not invent a pattern, use a browser generator or reuse a test phrase.
- Preserve it in a recoverable offline record or encrypted password-manager database. Check that you can retrieve it before using it. If using a database, keep its own password recoverable too. You must be able to recover the password even if the device holding the wallet backup fails.

- **Expected Result:** You can retrieve the new random wallet password even if the wallet's backup device is unavailable.
- **Troubleshooting / Help:** Install the Debian-packaged KeePassXC during preparation, before keys exist. Keep its database and its own recovery password separate from the wallet backup; test that access offline.

#### Step 2 (`mainnet`): Start a distinct mainnet data directory

- Close Core. In your home folder create core-mainnet, separate from core-signet. A data directory is simply the folder selected for Core's working files. Run the command below on the disconnected signer. It intentionally leaves out -signet, so Core starts on mainnet.
- Check the Network field in Window → Information and the disabled-network status icon before creating a wallet. Mainnet is the real Bitcoin network; the disabled icon describes Core’s peer networking. Keep the computer physically offline too. Do not restore a Signet backup into this folder.

*Command context:* Linux system terminal · not the Core console
```bash
"$HOME/core/bitcoin-31.1/bin/bitcoin-qt" -datadir="$HOME/core-mainnet" -networkactive=0 -listen=0
```

- **Expected Result:** Core uses $HOME/core-mainnet, reports chain = main and remains offline.
- **Troubleshooting / Help:** If the chain or data path differs, stop. Do not load the Signet backup into this setup.

#### Step 3 (`create`): Create and back up savings-offline

- In the offline Core window choose File → Create Wallet, name it savings-offline and enable Encrypt Wallet. Enter the new mainnet password only in Core's dialog, and leave private keys enabled. These are new keys, separate from all practice wallets.
- Choose File → Backup Wallet and save mainnet-savings-after-encryption.dat in the prepared private offline workspace. Using the GPG procedure you rehearsed with test material, encrypt the complete backup with a fresh, independently generated GPG passphrase before distributing copies. Start with one layer; add more only when you can manage and recover each separately. Never reuse practice passphrases.
- Keep redundant copies of the final GPG file, the Core passphrase and each GPG passphrase, with each kept separately. Record a receiving address and the recovery order without putting secrets in the instructions. Never put real passwords in a terminal command or on this website. If you have not rehearsed the complete GPG recovery procedure, return to the practice exercise before proceeding.

> **Step Warning:** Keep mainnet keys and passwords separate from all Signet material. The signer stays offline.

- **Expected Result:** A new encrypted mainnet wallet and GPG-protected backup exist, with separate redundant passphrase records. Neither uses Signet keys or passwords.
- **Troubleshooting / Help:** Never store the real password in a shell command, on this website, or with an unprotected copy of the backup.

**Key Takeaway:** Create the real wallet offline. Preserve the final GPG file, each GPG passphrase and the Core passphrase separately, with redundant copies and a tested recovery procedure.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 · Wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Debian · KeePassXC package](https://packages.debian.org/stable/keepassxc)
- [Bitcoin Core 31.1: encryption and change-passphrase dialogs](https://github.com/bitcoin/bitcoin/blob/v31.1/src/qt/askpassphrasedialog.cpp)
- [KeePassXC 2.7.10: bundled large wordlist (7,772 entries)](https://github.com/keepassxreboot/keepassxc/blob/2.7.10/share/wordlists/eff_large.wordlist)
- [Download Vault and Node Debian images and verification files](/bitcoin-core/debian-images/)

*Review metadata:* Source reviewed `2026-09-14` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.45: Restore the empty real wallet before depositing

- **Lesson ID:** `real-restore`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/restore-in-a-clean-test-environment`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 10–15 min
- **Prerequisites:** `real-encryption`, `move-to-real-bitcoin`
- **Origin:** New curriculum v2 lesson

**Summary**

Check the backup, password and receiving address on a replacement offline signer.

**Objective**

Check the backup, password and receiving address on a replacement offline signer.

**Why It Matters**

Testing recovery while the wallet is empty proves your external backup, GPG layers, and Core passphrase match the exact receiving address before any real value enters.

**Primary Risk / Failure Mode**

Funding an unverified wallet first turns any transcription typo or corrupt backup copy into an emergency with real money trapped inside.

**Core Explanation**

An empty-wallet recovery test uses your actual mainnet backup before it holds funds. Set aside the original signer, restore the file on a trusted offline replacement and check the address you recorded when creating the wallet.

Loading a wallet and unlocking it are different actions. Loading makes its records available in Core. Unlocking uses the password to make protected private keys temporarily available for signing. You must check that the recovered password works; seeing an address alone does not prove that. The later small-value payment will test actual spending.

**Guided Steps**

#### Step 1 (`restore`): Restore on a replacement offline system

- Before depositing bitcoin, set the original signer aside and prepare a trusted offline replacement with verified software. Retrieve a copy of the final GPG file and each separate passphrase record. Open the GPG layers in reverse order in the private recovery workspace. Then restore the recovered mainnet-savings-after-encryption.dat as savings-restored in a separate mainnet data folder. Core opens the recovered wallet file, not the GPG file.
- In the restored wallet's Core console, use getaddressinfo for the address recorded when you created the wallet. Check that the wallet recognizes the address and that the returned descriptor, which describes its addresses and spending rules, matches your records. Never copy the private wallet file to the online node. This checks an empty wallet; a confirmed spend comes later.

- **Expected Result:** The restored wallet recognizes the recorded mainnet address and its expected descriptors. No private wallet data touched the online node.
- **Troubleshooting / Help:** This is an empty-wallet rehearsal. It verifies recovery artifacts, but cannot yet prove a confirmed spend.

#### Step 2 (`unlock`): Check the recovered password on the signer

- Loading the wallet makes its records visible. Unlocking uses its password to make private keys temporarily available. You must check the actual recovered password, not only whether Core displays the address. Core’s GUI has no general Unlock Wallet command, and this empty wallet has no payment to sign yet. This is the specific reason for using the offline Core console here; later payments use the GUI signing prompt.
- With savings-restored selected in the offline Core console, read help walletpassphrase. Follow the syntax shown in that help text to unlock the wallet for 60 seconds with your recovered password. Then run walletlock. Check getwalletinfo afterward; unlocked_until should be 0 when locked. Do not enter the password in the operating-system terminal, paste the command with the password into your notes, or include it in a screenshot or website. If it fails, stop before depositing.

*Command context:* OFFLINE · Core console · savings-restored
```bash
help walletpassphrase
```

- **Expected Result:** Core accepts the recovered password, and getwalletinfo reports unlocked_until: 0 after walletlock.
- **Troubleshooting / Help:** If the password fails, stop before depositing. Core has no wallet-password reset service. Return to your separate password-recovery records and check that you have the correct password.

#### Step 3 (`public`): Prepare the mainnet watch-only coordinator

- Create a new online savings-watch-only wallet and repeat the public-descriptor export/import from the Signet PSBT lesson, now using savings-restored on the offline signer. The public descriptions let the online wallet recognize the real wallet's addresses without its private keys.
- Keep both receive and change branches and their original timestamps. Use the new mainnet descriptor file, not the Signet one. Confirm private_keys_enabled = false and a synchronized mainnet node. Check one exact receiving address on the restored offline signer before using it. Missing old blocks must be recovered for a needed scan, not skipped.

- **Expected Result:** The online wallet knows the mainnet wallet's address rules but has no private keys. The restored offline signer recognizes the receiving address.
- **Troubleshooting / Help:** Do not reuse the Signet descriptor file. If a future restore needs pruned historical blocks, recover against complete relevant history rather than skipping the scan.

**Key Takeaway:** An empty-wallet restore proves that your artifacts and password can be recovered before a deposit; the small payment tests actual spending afterward.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.46: Check the setup before a small real-bitcoin test

- **Lesson ID:** `mainnet-readiness`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/mainnet-readiness-before-first-deposit`
- **Kind:** `checkpoint` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8-12 min
- **Prerequisites:** `real-restore`, `move-to-real-bitcoin`
- **Origin:** New mainnet checkpoint in curriculum v2.1

**Summary**

Confirm the empty-wallet recovery before risking even the first test amount.

**Objective**

Confirm the empty-wallet recovery before risking even the first test amount.

**Why It Matters**

This final gate forces you to verify every artifact, address match, and watch-only check before risking even a small real-bitcoin test deposit.

**Primary Risk / Failure Mode**

Rushing into a deposit on confidence alone skips the cheapest verification point in the entire curriculum.

**Core Explanation**

You should have a new mainnet wallet, separate recoverable backups and password, and an offline replacement that recognizes its address. The online watch-only wallet must have no savings private keys. Check the actual setup rather than relying on this website's progress marks.

This checkpoint permits only the planned small test. It does not prove that spending works yet. The next exercise must send from the restored offline wallet and reach a confirmation before you consider adding substantial savings.

**Callouts**

> **[VERIFY] The result we're looking for**
> I can repeat the same process and I know why every step exists.

**Completion Checklist**

- [ ] I completed the entire Signet cycle and rebuilt both offline-signing roles.
- [ ] New mainnet keys, passwords and backups are separate from all test material.
- [ ] The restored offline wallet recognizes the receiving address and accepts the independently recovered password.
- [ ] The online wallet has private keys disabled; I know how to review outputs and fees offline.

**Key Takeaway:** Passing this checkpoint permits a carefully bounded small test. It is not evidence that the later spend has already succeeded.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1 — Offline Signing Tutorial](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.47: Send a small real payment from the restored wallet

- **Lesson ID:** `mainnet-small-test`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/first-small-mainnet-test`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–30 min active + confirmations
- **Prerequisites:** `mainnet-readiness`, `move-to-real-bitcoin`
- **Origin:** New operational test in curriculum v2.1

**Summary**

Prove the actual recovery procedure with an amount you can afford to lose.

**Objective**

Prove the actual recovery procedure with an amount you can afford to lose.

**Why It Matters**

Spending a small real deposit from the restored offline signer validates the entire mainnet pipeline—node sync, PSBT transfer, signing, and backup recovery—under low stakes.

**Primary Risk / Failure Mode**

Depositing your entire balance before proving an end-to-end restored spend leaves operational bugs or fee misunderstandings to surface when the stakes are highest.

**Core Explanation**

A successful Signet exercise shows that you learned the procedure. It does not test the real wallet's backup and password. This exercise makes a small mainnet deposit, then spends from the wallet restored using those actual recovery records.

Keep the original signer out of the process. Choose a test amount that covers the payment and fees and whose loss you could tolerate. Record the confirmed transaction and any corrections to your written instructions. A successful test is evidence that this setup worked; you must still maintain and protect it afterward.

**Callouts**

> **[MENTAL-MODEL] Test the actual wallet too**
> Signet lets you rehearse the process. The small mainnet test checks the actual wallet, backup and password you intend to use. A successful test is evidence that this setup worked, not a guarantee against later loss or tampering.

**Guided Steps**

#### Step 1 (`deposit`): Receive only the test amount

- Use the receiving address already checked on savings-restored. Choose a small amount you could afford to lose that also covers the planned payment and fees. There is no single test amount suitable for everyone.
- Compare the full address again before making the transfer, then wait for a confirmation on your own synchronized mainnet node. This means the payment has entered a block that your node checked. If the address differs or the expected receipt is missing, stop and resolve it before sending more.

- **Expected Result:** Your node shows a confirmed test payment to the address checked on the restored mainnet wallet.
- **Troubleshooting / Help:** If the address differs, the node is unsynchronized or the expected receipt is missing, stop and resolve it before sending more.

#### Step 2 (`spend`): Use the restored offline signer

- In savings-watch-only, prepare a small PSBT self-transfer to another address independently checked on savings-restored. Keep the original signer set aside so it cannot supply the signature for this test.
- On the restored offline signer, check every output, any change returning to you and the total fee. Sign, save the signed file and return it to the online node for broadcast. Stop for an unknown output or incomplete signatures. If you need to guess, repeat the Signet version of the exercise first.

- **Expected Result:** Only the restored signer authorizes the transaction; the original wallet is not required.
- **Troubleshooting / Help:** Any unknown output or incomplete signature means stop. Repeat the Signet rehearsal if the mainnet procedure requires guessing.

#### Step 3 (`confirm`): Record the successful recovery spend

- Wait for the transaction to confirm on your own node. Match its transaction ID, recipient amounts, change and fee to the payment you reviewed. This ties the network result to the payment the restored signer approved.
- Update the recovery card with the successful test date and software versions. Keep current backups on independent devices before considering further deposits. This test shows the setup worked; it does not guarantee protection against later tampering or losing every backup.

- **Expected Result:** You have a confirmed mainnet spend signed from the recovered wallet and a repeatable written procedure.
- **Troubleshooting / Help:** A successful small test is evidence about this setup, not a guarantee against later device compromise or loss of all backups.

**Key Takeaway:** A confirmed payment signed by the restored offline wallet completes the small-value check before you consider adding more funds.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 · Wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1 · Offline signing](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

### Lesson 2.48: Preserve wallet labels and protect broadcast privacy

- **Lesson ID:** `utxo-labels-and-tor-privacy`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/preserve-wallet-labels-and-broadcast-privacy`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian Stable · Bitcoin Core 31.1 · Tor` | **Estimated Time:** 20–30 min active
- **Prerequisites:** `mainnet-small-test`, `move-to-real-bitcoin`
- **Origin:** Wave 2 curriculum expansion

**Summary**

Back up labels safely over years and route online node traffic over Tor so broadcasts do not expose your IP.

**Objective**

Back up watch-only labels safely and verify Tor-routed broadcasting on your online Bitcoin Core node.

**What You Learn / Do**

Understand where Bitcoin Core stores labels and how Tor protects network-level privacy when broadcasting.

**Why It Matters**

Public descriptors alone recover your balance and addresses without telling you which coin came from an exchange, a client, or a private peer—and broadcasting over clearnet leaks your home IP alongside your transaction.

**Primary Risk / Failure Mode**

Rebuilding an online watch-only wallet from bare descriptors after disk failure erases years of UTXO labels, leading to accidental KYC/non-KYC coin merges during future spending.

**Core Explanation**

Bitcoin Core descriptor wallets store address and transaction labels inside that wallet's SQLite wallet.dat database. Raw descriptor strings returned by listdescriptors do not carry your human-written labels, and Core 31.1 does not implement BIP-329 label-export RPCs.

Because an older offline signing backup in a safe only contains labels that existed when that snapshot was made, your live online watch-only wallet accumulates newer coin-origin labels over time. Backing up that watch-only wallet.dat inside a symmetric GPG layer preserves your entire labeling history without placing any private keys in that file.

Broadcasting transactions and querying balances also carry network privacy consequences. Never paste your own addresses or transaction IDs into public web explorers from your home IP. Routing your online Node through Tor hides your home IP from peers when relaying and broadcasting signed PSBTs.

**Guided Steps**

#### Step 1 (`label-discipline`): Label every deposit at receipt time

- In your watch-only Node wallet, assign a short origin label to every receiving request before sharing the address (for example: 'exchange-2026-12' or 'private-sale-2026'). Avoid putting real names or bank account numbers in labels if others might inspect the watch-only screen.
- Open Window → Console and check the wallet's Coin Control view or listreceivedbyaddress to verify that your labels appear beside each UTXO before creating any future spend.

- **Expected Result:** Every UTXO in the watch-only wallet carries a concise origin label so you never merge separate privacy histories by accident.
- **Troubleshooting / Help:** If Coin Control is hidden, enable Settings → Options → Wallet → Enable coin control features.

#### Step 2 (`watchonly-label-backup`): Back up the watch-only wallet with GPG to preserve labels

- Notice what happens when you rebuild a watch-only wallet from public descriptors alone: balances and addresses reappear, but human labels do not. Because the watch-only wallet has private_keys_enabled = false, its wallet.dat contains zero spending keys—only public descriptors, transaction history, and labels.
- Whenever you add new labeled receipts on the online Node, use File → Backup Wallet to export watch-only-labels.dat, wrap it in symmetric AES-256 GPG (just like your offline backup, with its own passphrase), and store a redundant copy away from the Node disk.

*Command context:* Online Node · preserve labeled watch-only metadata safely
```bash
gpg --no-symkey-cache --symmetric --cipher-algo AES256 --output watch-labels.gpg watch-only-labels.dat
```

- **Expected Result:** You have an encrypted backup of your watch-only wallet.dat that preserves all labels without ever exposing private spending keys.
- **Troubleshooting / Help:** Never skip the GPG wrapper on a watch-only backup if you store it externally; an unwrapped wallet.dat exposes all addresses and balances in plaintext.

#### Step 3 (`tor-broadcast-check`): Route online Node traffic and broadcasts through Tor

- On a stock Debian Node, install Tor from Debian repositories (sudo apt update && sudo apt install tor) and add proxy=127.0.0.1:9050 (or onlynet=onion if you want onion peers only) to bitcoin.conf before restarting Core.
- On the dedicated Node image, verify whether Tor is already configured in its settings, then run getnetworkinfo in Window → Console and inspect the networks array for onion reachability and proxy settings. Never query your own addresses on public web explorers from an unproxied browser.

*Command context:* Online Node · Core console · verify onion/proxy network status
```bash
getnetworkinfo
```

- **Expected Result:** getnetworkinfo confirms active Tor proxy routing (and onion network status) before you broadcast real-network transactions.
- **Troubleshooting / Help:** If Tor fails to connect, check systemctl status tor on Debian and confirm port 9050 is listening locally. Keep the offline signer completely disconnected regardless of Tor.

**Key Takeaway:** Descriptors recover coins; an encrypted watch-only wallet.dat backup preserves your UTXO labels, and Tor protects your IP when broadcasting.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 · Tor support](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/tor.md)
- [Bitcoin Core 31.1 · Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-12-07` | Review note: Reviewed against Bitcoin Core 31.1 documentation and wallet source on 2026-12-07. Core 31.1 stores labels in wallet.dat SQLite tables rather than descriptor strings or BIP-329 RPCs.

---

## Chapter 14: Migrate from a hardware wallet and BIP39

### Lesson 2.49: Migrate by sending, never by importing an old BIP39 seed

- **Lesson ID:** `hw-migration-clean-break`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/migrate-by-sending-not-importing-bip39`
- **Kind:** `reading` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1 · Vault v0.9.0` | **Estimated Time:** 8–12 min
- **Prerequisites:** `single-sig-mastery`
- **Origin:** Wave 2 curriculum migration track

**Summary**

Retire old hardware-wallet supply-chain and plaintext-seed exposure by generating fresh keys offline and moving funds on-chain.

**Objective**

Explain why clean-break on-chain migration beats importing an old BIP39 mnemonic into a new setup.

**What You Learn / Do**

Choose clean-break on-chain migration over re-importing legacy BIP39 words.

**Why It Matters**

Importing a 24-word mnemonic into new software cannot erase years of vendor firmware, companion-app, or plaintext-metal exposure.

**Primary Risk / Failure Mode**

Converting or importing an old seed leaves every past copy and device dependency silently capable of spending your coins.

**Core Explanation**

Most people arriving at Bitcoin Core already hold Bitcoin on a Coldcard, Trezor, Ledger, or BitBox with 12 or 24 BIP39 words stamped on paper or steel. The tempting shortcut is to ask how to convert or import those words into Bitcoin Core so nothing has to move on-chain.

Do not take that shortcut. Every security assumption that touched that seed—how the old hardware device generated its entropy, whether its firmware or companion app leaked metadata, who ever saw or photographed the words, and every unencrypted plate sitting in a drawer—would travel straight into your new setup.

Instead, treat migration as a clean cryptographic break. Generate fresh descriptor keys strictly offline inside Bitcoin Core using OS CSPRNG entropy, prove empty-wallet restore and a small test spend first, and then move funds via real Bitcoin transactions.

**Counterargument / Objection**

- **Objection:** Sending on-chain costs miner fees and creates new transactions, whereas importing the existing 24 words into a new wallet costs zero sats.
- **Response:** Saving a few thousand satoshis in transaction fees by keeping an old root secret leaves every historical hardware-vendor, RNG, and plaintext-seed exposure permanently live. Paying a deliberate on-chain fee once is the cheapest way to retire an entire legacy trust boundary.

**Key Takeaway:** Never import an old hardware-wallet seed into your Core vault. Generate fresh keys offline and retire the old trust boundary on-chain.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 · Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Why BIP39 made the wrong thing human-readable](/bitcoin-core/bip39-made-the-wrong-thing-human-readable/)

*Review metadata:* Source reviewed `2026-12-07` | Review note: Editorial and technical review on 2026-12-07.

---

### Lesson 2.50: Move funds in staged waves without merging your history

- **Lesson ID:** `hw-migration-staged-utxos`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/staged-utxo-migration-without-merging-history`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1 · Vault v0.9.0 & Node` | **Estimated Time:** 30–60 min active + confirmations
- **Prerequisites:** `hw-migration-clean-break`
- **Origin:** Wave 2 curriculum migration track

**Summary**

Transfer UTXOs from legacy hardware wallets in deliberate, separated batches rather than one 'Send Max' sweep.

**Objective**

Plan and execute a staged on-chain migration that preserves coin isolation and proves recovery before large balances move.

**What You Learn / Do**

Migrate separated UTXO clusters from a legacy hardware wallet to fresh offline Core descriptors.

**Why It Matters**

Clicking 'Send Max' on an old wallet consolidates unrelated UTXOs into a single transaction, permanently linking KYC exchanges, business invoices, and private coins on the public blockchain.

**Primary Risk / Failure Mode**

Consolidating everything blindly destroys years of financial privacy in one block, while moving the whole balance before a canary spend risks trapping funds if a backup record has an error.

**Core Explanation**

Before sending a single satoshi from your legacy hardware wallet, separate two problems: proving your new Core vault recovers cleanly, and avoiding an unnecessary privacy collapse when sweeping old UTXOs.

Do the migration in stages during calm fee windows rather than rushing a single massive sweep late at night.

**Guided Steps**

#### Step 1 (`inventory-utxos`): Inventory and group legacy UTXOs before sending

- Open your legacy wallet's coin/UTXO view and list every unspent output by origin—for example: regulated exchange withdrawals, peer-to-peer receipts, and business payments. Never mix unrelated privacy clusters unless you deliberately intend to consolidate tiny dust.
- Plan one distinct, fresh receiving address in your new watch-only Core wallet for each separate UTXO group you want to keep distinct.

- **Expected Result:** You have a written migration plan grouping legacy UTXOs by origin without merging incompatible histories.
- **Troubleshooting / Help:** If your legacy wallet holds tiny uneconomical outputs, compare fee cost vs. privacy before deciding whether to leave or batch them.

#### Step 2 (`canary-roundtrip`): Prove empty restore and a small canary spend first

- Generate your new mainnet Core wallet offline, wrap its backup in GPG, and prove restoring it empty on a replacement session as practiced in the mainnet readiness lessons.
- Send one small canary amount from the legacy device to a verified receiving address on the new Core wallet, wait for confirmation on your own Node, and spend part of it back to a fresh address using the restored offline signer before migrating larger waves.

- **Expected Result:** Your new offline Core wallet has received and spent a real canary output after restoration from independent backup media.
- **Troubleshooting / Help:** Never send meaningful savings until both an empty restore and a real restored spend succeed.

#### Step 3 (`staged-waves`): Sweep separated waves and label every receipt

- Verify each new receiving address directly on the offline Core signer before sending from the legacy hardware wallet.
- Send each separated UTXO group in its own transaction (at separate times if timing correlation matters), labeling each incoming receipt in your watch-only Node wallet and backing up the updated watch-only labels with GPG.

- **Expected Result:** Legacy funds now sit on fresh offline-generated Core descriptors with origin labels preserved and no unintended cross-cluster links.
- **Troubleshooting / Help:** Wait for a normal fee window if the mempool is congested; staged migration has no rush.

#### Step 4 (`verify-final-backups`): Verify final backups and update your recovery runbook

- Confirm all waves have settled on your own Node, verify your final GPG backup copies sit in their separated locations, and update your Recovery Runbook so no family member looks for funds on the retired device.

- **Expected Result:** All migrated funds are verified on your Node and documented cleanly in your non-secret runbook.
- **Troubleshooting / Help:** Keep the old hardware wallet notes clearly marked 'MIGRATED / EMPTY' during the retirement quarantine period.

**Key Takeaway:** Prove recovery with a canary round-trip first, then sweep legacy UTXOs in separated, labeled waves so migration preserves both security and privacy.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 · Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-12-07` | Review note: Reviewed against Core 31.1 PSBT and coin-control principles on 2026-12-07.

---

### Lesson 2.51: Retire old devices and seed plates without stranding late payments

- **Lesson ID:** `hw-migration-decommission`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/retire-old-hardware-wallets-and-seed-backups`
- **Kind:** `checkpoint` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 10–15 min
- **Prerequisites:** `hw-migration-staged-utxos`
- **Origin:** Wave 2 curriculum migration track

**Summary**

Rotate old deposit addresses, quarantine legacy backups briefly for stray payments, then wipe devices and update inheritance records.

**Objective**

Decommission legacy hardware wallets and BIP39 seed plates safely after migration.

**What You Learn / Do**

Close out old addresses, quarantine retired seeds briefly, and update family recovery records.

**Why It Matters**

Wiping or destroying an old seed the same afternoon you migrate can strand a stray payment sent to an old saved address on an exchange or invoice.

**Primary Risk / Failure Mode**

Leaving old steel plates mixed with active inheritance records sends heirs hunting for empty wallets—while destroying them too early loses funds from forgotten recurring deposits.

**Core Explanation**

Once your staged UTXO waves have confirmed on your new Core Node, take a deliberate breath before taking an angle grinder to your old steel plate. Check every exchange withdrawal whitelist, recurring invoice, or employer payout address that still points to the old wallet and update them to fresh Core addresses.

Keep the retired legacy seed clearly quarantined and labeled 'EMPTY / RETIRED — DO NOT USE' for a defined grace window (for example 30–90 days) in case an external sender fires a stray payment to an old address. Once that window passes cleanly and all balances on the old derivation paths read zero, factory-wipe the hardware devices and physically destroy or retire the old seed plates so nobody ever confuses them with your active vault.

**Completion Checklist**

- [ ] I updated saved withdrawal whitelists and payment addresses so no recurring deposit points to the old wallet.
- [ ] I checked that zero balance remains on the legacy wallet and defined a grace window before destroying old seed records.
- [ ] I wiped the retired hardware device(s) after confirming migration and marked or removed obsolete seed plates.
- [ ] I updated my Recovery Runbook so no heir tries to recover an emptied legacy device.

**Key Takeaway:** Rotate external deposit addresses, quarantine retired seeds briefly against stray sends, then wipe old hardware and clear them out of your inheritance path.

**Sources & Internal/External References**

- [Hardware Wallets Are an Economic Security Failure](/bitcoin-core/hardware-wallets-are-an-economic-security-failure/)

*Review metadata:* Source reviewed `2026-12-07` | Review note: Editorial and operational decommissioning review on 2026-12-07.

---

## Chapter 15: Optional extensions

### Lesson 2.52: Practice GPG backup encryption and optional layers

- **Lesson ID:** `optional-veracrypt`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/optional-gpg-layers`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1 · maintained GnuPG · Vault v0.9.0 example` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `backup-media`
- **Interactive Widget:** `gpg-layers`
- **Origin:** First-principles curriculum; GPG backup revision

**Summary**

Protect the complete backup with one GPG layer; add independent layers only for a clear purpose.

**Objective**

Encrypt a disposable wallet backup and prove recovery through every chosen GPG layer.

**What You Learn / Do**

Use standard GnuPG for external backup encryption and independent recovery.

**Why It Matters**

Core wallet encryption protects private keys without hiding every wallet record.

**Primary Risk / Failure Mode**

Losing any required passphrase can block recovery. Malware can capture secrets before encryption.

**Core Explanation**

Start with the wallet file saved by Core’s File → Backup Wallet. One GPG layer works like a locked envelope around it: the GPG passphrase opens the file, and the separate Core passphrase unlocks the wallet’s keys to approve payments. This is password-based encryption; no GPG key pair is needed.

One layer means three recovery items: the final GPG-encrypted file, its GPG passphrase and the Core passphrase. Keep more than one copy of each in separate locations, with each passphrase separate from the other and from the file. A random passphrase alone does not identify what it opens; a neutrally named GPG file hides the Bitcoin wallet inside.

For another layer, encrypt the existing GPG file again using an independently generated passphrase. Recover in reverse order, then extract TAR if present and restore the wallet in Core. Core’s own wallet passphrase is separate. Use only the final outermost file for distributed copies; an accessible inner copy bypasses the outer layers.

Two GPG layers mean one final encrypted file and three passphrases: GPG A, GPG B and Core. Each extra layer adds one required passphrase and its own redundant records. Open B, then A, then use the Core passphrase when signing. Keep the secrets separately; putting them all in one accessible password database defeats that separation. Losing all copies of any required passphrase can block recovery. These layers do not change Bitcoin’s signing rules.

Vault v0.9.0 creates new backups with AES-256 CFB+MDC and keeps plaintext work in RAM. A single wallet.dat is encrypted directly. Multiple files or folders are packed with TAR before encryption. The practice commands below use standard GnuPG, so you can rehearse recovery on a separate offline system.

For macOS practice, GPG Suite includes GPG Services in Finder. Use its password-only encryption option, with no recipient keys or signing, and repeat it on the encrypted output for another layer. The linked wallet guide gives the graphical steps and Linux/Windows installation options. For meaningful funds, use a dedicated computer with fresh Linux instead of a daily Mac or PC.

**Guided Steps**

#### Step 1 (`gpg-prepare-20261016`): Prepare a disposable backup and independent secret

- Use File → Backup Wallet in your encrypted test wallet. Save a disposable snapshot as practice-wallet.dat in your private practice workspace, outside cloud sync. Use KeePassXC to generate passphrase A independently of the Core passphrase. Make more than one recoverable record of both A and the Core passphrase, keeping them separate from each other and from the backup. Record the software version, layer count and recovery order without putting secrets in those instructions.
- Install maintained GnuPG through your distribution or the official tools linked in the wallet guide. For real custody, unwrapped snapshots and recovery outputs belong in verified private RAM or an environment prepared to prevent plaintext persistence through swap, sync and temporary files.

*Command context:* Terminal in the private practice workspace
```bash
gpg --version
```

- **Expected Result:** You have a disposable Core backup and separate, redundant recovery records for the Core passphrase and GPG passphrase A.
- **Troubleshooting / Help:** GPG symmetric encryption needs a passphrase, not a public/private GPG key pair. Keep original backups until recovery succeeds.

#### Step 2 (`gpg-encrypt-20261016`): Encrypt one layer, then add another only if useful

- Run the command below, using a new output filename. Enter A only in the GPG prompt, never in command arguments. Confirm successful completion. The original file remains in place.
- For an optional second layer, generate independent passphrase B and run: gpg --no-symkey-cache --symmetric --cipher-algo AES256 --output backup-outer.gpg backup.gpg. Enter B in the prompt. Retain only the final outer file in distributed backup storage. Keep the test originals private until the recovery test is complete.
- Make copies of the final encrypted file on separate devices or in separate locations. If you added B, create redundant records for B separately from A and the Core passphrase. Test a copied file and the recovered records in the next step before relying on them.

*Command context:* Terminal in the private practice workspace
```bash
gpg --no-symkey-cache --symmetric --cipher-algo AES256 --output backup.gpg practice-wallet.dat
```

- **Expected Result:** The final GPG file has copies on separate devices or in separate locations; the Core passphrase and every GPG passphrase each have their own separate, redundant records.
- **Troubleshooting / Help:** One layer is the default. Another layer is justified by independent secret handling, not by an assumption that more layers are automatically safer.

#### Step 3 (`gpg-recover-20261016`): Recover every layer and prove the wallet works

- Use a copy from a backup location, with the original computer set aside and passwords retrieved from their separate records. For one layer, use the command below and enter A. For two layers, first run: gpg --no-symkey-cache --output recovered-inner.gpg --decrypt backup-outer.gpg and enter B. After success, decrypt recovered-inner.gpg to recovered-wallet.dat with A. Do not overwrite the original snapshot.
- Run each decryption separately and continue only after success with no integrity errors. Reject partial or failed output. If the expected final payload is TAR, extract it in the private workspace. Restore the recovered wallet through Core, compare addresses and labels, and prove test signing with the separate Core passphrase. Rehearse on a trusted replacement environment without depending on the Vault interface.

*Command context:* One-layer recovery example; for two layers follow the reverse-order instructions above
```bash
gpg --no-symkey-cache --output recovered-wallet.dat --decrypt backup.gpg
```

- **Expected Result:** Every GPG layer and the Core wallet can be recovered without the original interface or computer.
- **Troubleshooting / Help:** A filename or successful copy is not a recovery test. Never bypass an integrity error, and never decrypt in a browser or synced folder.

> **Vault & Node Track Equivalent (`Vault` · Supplementary):** Recover a wallet with Decrypt Backup
> - Open Decrypt Backup on the offline Vault and select the .gpg file on your external drive. Leave Recover to set to Private Workspace and choose a new recovery folder. Enter the GPG passphrases starting with the outermost layer. When Vault reports File recovered to RAM, open Bitcoin Core and choose File → Restore Wallet. Select wallet.dat from the recovery folder.
> - **Expected Result:** Bitcoin Core opens the restored wallet. Use its separate Core passphrase for the signing test.
> - **Link:** [Recover a Vault backup using GnuPG and Core](https://github.com/btcpavao/bitcoin-core-vault-releases/blob/58f873fa727054f262b2f99bf742aff251cc5672/docs/GPG-BACKUP.md)

**Key Takeaway:** One GPG layer means three recovery items: one encrypted file and two separate passphrases. Back up each redundantly; every extra layer adds one more required passphrase.

**Sources & Internal/External References**

- [GnuPG: symmetric encryption and decryption](https://gnupg.org/documentation/manuals/gnupg/Operational-GPG-Commands.html)
- [Vault v0.9.0 backup format and portable recovery](https://github.com/btcpavao/bitcoin-core-vault-releases/blob/58f873fa727054f262b2f99bf742aff251cc5672/docs/GPG-BACKUP.md)
- [GPG wallet guide: installation, macOS interface and recovery](/bitcoin-core/wallet-setup-backup-recovery/#optional-backup-protection)
- [GPG Suite for macOS](https://gpgtools.org/)

*Review metadata:* Source reviewed `2026-10-16` | Review note: On October 16, 2026, synthetic one- and two-layer CLI round trips passed with MacGPG 2.2.41, including wrong-passphrase and corruption rejection. The November update links the current Vault backup format. The recorded Mac tests cover the command line.

---

### Lesson 2.53: Reuse your own block files and rebuild validation state

- **Lesson ID:** `node-migration`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/migrate-node-data-or-validate-from-scratch`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`
- **Origin:** First-principles curriculum v4

**Summary**

Move a node without treating copied databases as independent verification.

**Objective**

Move a node without treating copied databases as independent verification.

**What You Learn / Do**

Move a node without treating copied databases as independent verification.

**Why It Matters**

You can preserve downloaded blocks while rebuilding the new installation’s view of them.

**Primary Risk / Failure Mode**

Copying wallet files, settings or chainstate casually can import secrets or assumptions you did not intend.

**Core Explanation**

This procedure uses your own intact, unpruned block archive as an input to a fresh node. It rebuilds the block index and chainstate from raw blocks. It does not copy a wallet or claim that a checksum proves consensus validity.

Core normally has assumevalid behavior for historical script checks. For this exercise, -assumevalid=0 disables that optimization while rebuilding. This is a deliberate verification choice, not a requirement for every ordinary installation.

**Guided Steps**

#### Step 1 (`prepare-copy-v4`): Record and shut down the source

- In the source GUI Information window, record network and block height. Confirm that the archive is unpruned. Shut Core down and wait until its process has exited before copying files.
- Install and authenticate Core 31.1 on the receiving computer. Use the same network and a fresh, empty data directory. Keep a separately tested wallet backup; do not use node migration as your wallet recovery method.

- **Expected Result:** The source is stopped, the network is known and the destination directory is empty.
- **Troubleshooting / Help:** Confirm the network-specific directory and that the source was shut down. Keep xor.dat with the copied blocks. A partial or damaged archive may require downloading missing data; it is not fixed by copying chainstate.

> **Vault & Node Track Equivalent (`Node` · Supplementary):** Choose what to carry to the new Node
> - The block-file exercise below rebuilds validation state from your own block archive. Settings → Backup and Restore → Blockchain on the prepared Node also saves chainstate and related data so a replacement Node can resume. Decide which recovery you want to rehearse and document the source of the data.

#### Step 2 (`copy-blocks-v4`): Copy the whole blocks directory from your own archive

- Copy only the network’s blocks directory into the same network location under the fresh data directory. Preserve the complete directory, including xor.dat if present: newer Core versions can obfuscate block files with that local XOR key. For Signet this directory is under signet/blocks; mainnet uses blocks directly.
- Do not copy chainstate, bitcoin.conf, settings.json, peers, cookie files or wallets as part of this procedure. The index copied inside blocks is disposable and will be rebuilt by -reindex. Compare transfer checksums to detect copy errors.

- **Expected Result:** The destination contains the original block bytes and required xor.dat, while configuration and wallet state are deliberately separate.
- **Troubleshooting / Help:** Confirm the network-specific directory and that the source was shut down. Keep xor.dat with the copied blocks. A partial or damaged archive may require downloading missing data; it is not fixed by copying chainstate.

#### Step 3 (`rebuild-v4`): Rebuild the practice node

- For the first attempt, use your Signet practice archive and the command below, substituting the absolute path to the prepared fresh directory. Do not use a directory containing the only copy of a wallet.
- -reindex rebuilds the block index and chainstate; -assumevalid=0 requests historical script checking too. The node can fetch missing or newer blocks from its peers once connected. Remove these one-time options on subsequent ordinary launches.

*Command context:* Debian terminal · verified Core bin directory
```bash
./bitcoin-qt -signet -datadir=/absolute/path/to/fresh-practice-node -reindex -assumevalid=0
```

- **Expected Result:** The fresh node processes local blocks, rebuilds its state and catches up on the selected network.
- **Troubleshooting / Help:** Confirm the network-specific directory and that the source was shut down. Keep xor.dat with the copied blocks. A partial or damaged archive may require downloading missing data; it is not fixed by copying chainstate.

#### Step 4 (`check-migration-v4`): Verify the resulting node

- Check the network, height and “Up to date” state in the GUI. Inspect the debug log for reindex progress or errors. At an agreed height, compare a block hash using the optional advanced getblockhash command if you need a precise identity check.
- A pruned archive cannot recreate missing history. If your source is pruned, use a full archive you control or download and validate the missing blocks; do not promise a complete local rebuild from a partial archive.

- **Expected Result:** The replacement node is synchronized and its separately recovered wallet, if needed, is handled through the wallet-recovery procedure.
- **Troubleshooting / Help:** Confirm the network-specific directory and that the source was shut down. Keep xor.dat with the copied blocks. A partial or damaged archive may require downloading missing data; it is not fixed by copying chainstate.

**Key Takeaway:** You can reuse your own block files while rebuilding validation state. Copying node data is neither a wallet backup nor a substitute for validation.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise. | Practical review (`2026-09-13`): Core 31.1 on macOS ARM, isolated Regtest: clean shutdown, blocks including xor.dat copied to a fresh data directory, -reindex -assumevalid=0 restored the same height and best-block hash without peers or wallet files. A full Signet or mainnet archive was not migrated.

---

### Lesson 2.54: Optional: use Tails as the offline operating system

- **Lesson ID:** `optional-tails`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/optional-tails-offline-environment`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1 · Tails 7.11 (target)` | **Estimated Time:** 10–15 min
- **Prerequisites:** `offline-mastery`
- **Origin:** Optional architecture added 2026-09-13; physical rehearsal pending.

**Summary**

Understand what a live system changes before choosing it over the default Debian signer.

**Objective**

Understand what a live system changes before choosing it over the default Debian signer.

**Why It Matters**

Tails trades persistent disk convenience for an amnesic live USB; understanding that trade lets you adopt it only if local disk forensics are in your threat model.

**Primary Risk / Failure Mode**

Confusing Tails Persistent Storage with an independent backup—or forgetting to select Offline Mode on reboot—can lose keys or expose them to the network.

**Core Explanation**

Tails is an operating system you start from a USB drive. A live system runs from that removable media rather than a normal installation on the computer's internal disk. Amnesic means that most session data is discarded at shutdown. This can reduce the information left on the device, but does not make altered hardware or firmware trustworthy.

The optional procedure in this lesson uses Tails Persistent Storage, an encrypted area that deliberately keeps selected files after shutdown. Your wallet therefore remains available between sessions. You still need separate Core backups, passwords and a full recovery test. Learn the default Debian procedure first, and choose Tails only if the difference solves a problem in your own threat model.

**Guided Steps**

#### Step 1 (`tails-benefit`): Decide whether Tails addresses a risk you face

- Tails starts from a USB drive. It can reduce information left behind by a session, while a normal persistent Debian installation keeps saved files and settings. After completing the Debian recovery rehearsal, write which particular risk would be reduced by using Tails.
- Write down the extra USB-startup, storage and recovery steps you would accept. Continue only if that benefit matters. This optional path uses encrypted Persistent Storage for some files, so it is not a completely amnesic wallet. Starting Tails cannot make altered hardware or firmware trustworthy.

- **Expected Result:** You can explain which risk Tails addresses and why the extra setup and maintenance are worthwhile for you.
- **Troubleshooting / Help:** Tails needs supported x86-64 hardware; Apple Silicon is not supported. A cloned system USB can reduce downtime but cannot replace independent Core backups and password recovery.

#### Step 2 (`boot`): Boot verified Tails without networking

- Follow Tails' official installation and verification instructions for a supported computer. An installation image is the downloadable file used to create the system USB. Installing it erases the selected USB, so identify that device and preserve any needed files first.
- Boot means start the computer using that system. Unplug Ethernet and select Offline Mode in the Welcome Screen's additional network settings before entering the desktop. Check this setting every time; do not assume the last session's choice was retained.

- **Expected Result:** The desktop starts without networking; the selected USB is the intended Tails system.
- **Troubleshooting / Help:** Do not assume a previous session's network setting was retained. Recheck Offline Mode on every boot.

#### Step 3 (`persistence`): Create storage that survives shutdown

- Persistent Storage is an encrypted area on the Tails USB that deliberately keeps selected files after shutdown. On the first startup, open Tails → Persistent Storage, create it and enable Persistent Folder. Keep its password in a separate recoverable place.
- On later startups, unlock that existing storage in the Welcome Screen, then recheck Offline Mode. Creating storage once and unlocking it later are different actions. The storage password protects this area; Core's wallet password separately protects its private keys. You need independent Core backups even when persistence works.

- **Expected Result:** The Persistent folder is accessible. You can distinguish creating storage once from unlocking it on later boots.
- **Troubleshooting / Help:** The Tails storage password and Core wallet password protect different things. Enabling the Electrum persistence feature does not preserve a Core wallet.

#### Step 4 (`datadir`): Put Core and its data in Persistent

- Before any wallet keys exist, bring the verified Linux x86-64 Core 31.1 archive and verification records from the preparation computer. Unpack it at /home/amnesia/Persistent/core/bitcoin-31.1. In the Files application, create /home/amnesia/Persistent/core-signet for Core's data.
- Start Core with the explicit command below. The paths identify the saved program and data inside Persistent, rather than the temporary home folder. In Core's console, check networkactive = false using getnetworkinfo. If the program or required supporting software cannot run, stop. Do not connect a signer holding private keys to download a fix or silently switch to temporary storage.

*Command context:* Linux system terminal · not the Core console
```bash
/home/amnesia/Persistent/core/bitcoin-31.1/bin/bitcoin-qt -signet -datadir=/home/amnesia/Persistent/core-signet -networkactive=0 -listen=0
```

- **Expected Result:** Core opens on Signet using the Persistent/core-signet data directory and networkactive = false in getnetworkinfo.
- **Troubleshooting / Help:** If Persistent is locked or the binary cannot run, stop. Do not fall back to the default temporary home folder or connect the signer to download dependencies.

#### Step 5 (`wallet`): Create and back up an offline test wallet

- In the offline Core window, create signet-offline-wallet with Encrypt Wallet enabled and a dedicated test password. Keep private keys enabled so it can sign. Choose File → Backup Wallet and save signet-offline-after-encryption.dat on a separate backup device.
- Create and record an address using Receive before closing Core normally. Keep wallet backups and passwords off the regular PSBT transfer USB. Tails Persistent Storage is the working copy, not a substitute for a backup on another device.

- **Expected Result:** An encrypted offline test wallet and a separate Core backup exist, and you have an address for comparison.
- **Troubleshooting / Help:** Do not put wallet backups or passwords on the routine PSBT transfer medium. Tails persistence is working storage, not your only backup.

#### Step 6 (`coldboot`): Verify after a complete shutdown

- Shut Tails down completely and start the computer again. Unlock Persistent Storage, select Offline Mode and start Core with the same saved-data command. Open signet-offline-wallet and find the receiving address you recorded.
- Check that Core remains offline and the wallet survived shutdown. If it is missing, do not create another wallet and mark this done. Check whether Persistent Storage is unlocked and whether the data path is correct. Keep the independent backup for a separate offline recovery rehearsal.

- **Expected Result:** The wallet and recorded address survive shutdown; Core remains offline.
- **Troubleshooting / Help:** If the wallet is missing, do not create a replacement and mark this done. Check the mounted Persistent folder and data path. Restore only in an offline environment.

**Notes**

- This optional path keeps Core and working wallet files in encrypted Persistent Storage, the area of a Tails USB whose contents survive shutdown. Those files remain writable. A setup that keeps nothing between sessions would need a separate restore-on-every-start procedure and its own practical test. Both approaches still need independent wallet backups and separate password recovery.

**Key Takeaway:** Tails is an optional live-system choice. Persistent Storage and independent wallet recovery still need deliberate handling.

**Sources & Internal/External References**

- [Tails · Hardware requirements](https://tails.net/doc/about/requirements/index.en.html)
- [Tails · Installation and verification](https://tails.net/install/)
- [Tails · Offline Mode](https://tails.net/doc/first_steps/welcome_screen/index.en.html)
- [Tails · Create Persistent Storage](https://tails.net/doc/persistent_storage/create/index.en.html)
- [Tails · Persistent Folder](https://tails.net/doc/persistent_storage/configure/index.en.html)
- [Bitcoin Core 31.1 · Wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Tails · Hardware and firmware limitations](https://tails.net/doc/about/warnings/index.en.html#untrusted_computer)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Optional path reviewed against Tails documentation. No physical Tails boot, persistence or hardware compatibility test was performed in the v4 review.

---

### Lesson 2.55: Optional: keep a small spending wallet online

- **Lesson ID:** `architecture-path-a`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/path-a-online-encrypted-core-wallet`
- **Kind:** `reading` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8-12 min
- **Prerequisites:** `single-sig-mastery`
- **Diagram:** `two-tier-spending-vault`
- **Origin:** New curriculum v2 lesson

**Summary**

Understand the simpler hot-wallet approach and its exposure to online attacks.

**Objective**

Understand the simpler hot-wallet approach and its exposure to online attacks.

**Why It Matters**

Separating a small daily-spending hot wallet from your offline vault keeps everyday convenience from pulling long-term savings onto an online machine.

**Primary Risk / Failure Mode**

Treating an encrypted online wallet as safe for life savings leaves unlocked keys and passphrases exposed to active malware or remote compromise.

**Core Explanation**

A hot wallet holds private keys on a device connected to a network. The same computer can prepare and sign a payment, so there are fewer devices and file transfers to manage. Encryption protects stored key material while locked, but malware may capture secrets or misuse keys when the wallet is unlocked.

A simpler setup can reduce mistakes if you cannot reliably operate a more involved one. That does not make an online computer suitable for every amount or threat. This course's recommended setup for long-term savings keeps the keys on a separate offline signer. Decide what loss you could tolerate before using an online spending wallet.

**Key Takeaway:** An online spending wallet accepts online key exposure for convenience. Its purpose and risk differ from the recommended offline savings wallet.

**Sources & Internal/External References**

- [Bitcoin Core 31.1 — Managing the wallet](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: v4.1 wording, sequence and source review on 2026-09-14. Earlier hands-on evidence is listed separately. This review does not certify a physical Debian installation or funded Signet exercise.

---

# Part 3: Advanced Spending Policies

- **Phase Slug:** `advanced-spending-policies`
- **Outcome:** Only when the threat model requires them
- **Summary:** Experience the work of multisig and recovery in Regtest. Add signers or delayed spending paths only when their benefits justify the operational cost.
- **Estimated Time:** Optional, after mastery

## Chapter 16: Decide whether to add authority

### Lesson 3.1: Multisig is a spending policy, not a backup strategy

- **Lesson ID:** `multisig-why`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/why-multisig-and-when-not-to-use-it`
- **Kind:** `reading` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `single-sig-mastery`
- **Origin:** First-principles curriculum v4

**Summary**

Decide whether multiple independent approvals solve your actual problem.

**Objective**

Decide whether multiple independent approvals solve your actual problem.

**What You Learn / Do**

Decide whether multiple independent approvals solve your actual problem.

**Why It Matters**

Losing a backup and preventing unilateral spending are different threats.

**Primary Risk / Failure Mode**

Adding signers only to get more copies can buy complexity without addressing a new authorization requirement.

**Core Explanation**

A 2-of-3 policy requires signatures from any two of three designated keys. It changes who can authorize a payment. Saying “I use it so I can lose one key” describes a redundancy goal, but redundant encrypted single-sig backups can already survive loss of a device or location.

Ask first: must several independent people approve? Does authority need organizational or geographic separation? Should no individual be able to spend alone? Does inheritance require a different signer or a delayed recovery branch?

A company treasury requiring two officers, genuinely shared family ownership or geographically separated authority can justify multisig. These arrangements solve authorization problems. They still need backups, complete policy records and tested recovery.

Single-sig is not inherently less serious. A large balance may change the threat model, but no BTC threshold mechanically determines the number of keys. If a tested single-sig system covers the actual threats, you can finish the course there.

**Counterargument / Objection**

- **Objection:** If an attacker compromises one key, 2-of-3 multisig still protects the funds—so even a single owner gets strict security gains over single-sig.
- **Response:** 2-of-3 splits spending authority across multiple keys, not merely backup copies. If one person controls all three keys on one setup desk or skips rehearsing descriptor recovery because coordination feels tedious, the extra quorum shifts failure risk from theft to self-lockout without adding independent human approval.

**Notes**

- For two independent owners, 2-of-2 gives either owner a veto: both must approve, and either unavailable key blocks spending. Changing that arrangement to 2-of-3 means any pair can authorize, including the other owner together with the third signer. It removes the original individual's unilateral veto. Choose that change only if it is the authority you intend.
- Two copies of the same private key are backups of one authority. Two different keys held by the same person can distribute devices, but do not by themselves create independent human approval. State both the cryptographic threshold and the people who can satisfy it.

**Key Takeaway:** Multisig distributes spending authority. Use it when that distribution solves a real problem, not simply to obtain redundant backups.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [Bitcoin Core 31.1: offline signing tutorial](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Single-Sig and Multisig from First Principles](/bitcoin-core/single-sig-and-multisig-from-first-principles/)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 3.2: Count the cost of three vendor ecosystems

- **Lesson ID:** `multi-vendor-cost`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/multi-vendor-cost`
- **Kind:** `reading` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `single-sig-mastery`, `multisig-why`
- **Interactive Widget:** `dependency-footprint`
- **Origin:** Author’s architectural comparison; no claim that all multi-vendor configurations are unsafe

**Summary**

Evaluate a multi-vendor 2-of-3 setup as a complete operating system.

**Objective**

Evaluate a multi-vendor 2-of-3 setup as a complete operating system.

**What You Learn / Do**

Evaluate a multi-vendor 2-of-3 setup as a complete operating system.

**Why It Matters**

Different vendors can diversify one failure class while adding several others.

**Primary Risk / Failure Mode**

More components can make recovery and maintenance harder than the original threat justified.

**Core Explanation**

A 2-of-3 arrangement with three hardware-wallet vendors means three devices, firmware families, supply chains, recovery interfaces and continuity plans. A coordinator must understand the shared descriptor and interoperate correctly with each signer.

Vendor diversity can reduce dependence on one implementation. It does not remove firmware, compatibility or supply-chain assumptions. Someone must still verify updates, track which device knows which policy, maintain backups and test every surviving pair.

More components do not automatically equal more security. The course’s recommended foundation stays Bitcoin Core on dedicated generic Linux hardware. When multiple authorities are justified, learn the policy first and count the operational cost of implementing it.

**Counterargument / Objection**

- **Objection:** Using three different hardware-wallet manufacturers guarantees that a single vendor backdoor or firmware bug cannot steal your coins.
- **Response:** Mixing three vendors can reduce single-firmware failure while multiplying everything else: three supply chains, three customer-record trails, three firmware update cycles, and a third-party coordinator that must parse every descriptor identically across them. If the maintenance burden makes you stop running recovery drills, the added vendor diversity has a net security cost.

**Notes**

- Do not multiply compromise probabilities as though the signers necessarily fail independently. Shared custody staff, one coordinator, one compromised setup computer, common libraries or overlapping customer records can create correlated failures. Different vendor logos do not establish independence. Name the failure you diversify and the dependencies that remain shared.

**Key Takeaway:** Different vendors may reduce some shared failures while adding software, compatibility and recovery work. Diversity needs an explicit justification.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [Bitcoin Core 31.1: offline signing tutorial](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)
- [Hardware Wallets Are an Economic Security Failure](/bitcoin-core/hardware-wallets-are-an-economic-security-failure/)
- [The Hardware Wallet Detour](/bitcoin-core/the-hardware-wallet-detour/)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 3.3: Write the policy in ordinary language first

- **Lesson ID:** `complex-simple`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/complex-wallet-simple-recovery`
- **Kind:** `checkpoint` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `single-sig-mastery`, `multi-vendor-cost`
- **Origin:** First-principles curriculum v4

**Summary**

State who may spend and under which conditions before writing a descriptor.

**Objective**

State who may spend and under which conditions before writing a descriptor.

**What You Learn / Do**

State who may spend and under which conditions before writing a descriptor.

**Why It Matters**

A syntactically valid script can enforce the wrong human agreement perfectly.

**Primary Risk / Failure Mode**

An unintended alternate branch may let someone bypass the quorum you thought was required.

**Core Explanation**

Write a sentence such as “any two of these three independent officers must approve.” Then write who controls each key, which failures you intend to tolerate and who must be unable to spend alone.

For a delayed recovery path, specify exactly when authority changes and who gains it. Does the delay begin at a calendar date, a block height or when a particular output confirms? What happens to old coins that have already aged past the delay?

Only after those decisions should the policy become a descriptor. If you cannot explain every branch and its recovery materials, return to the simple system.

**Notes**

- Compare 'any two of A, B and C' with 'A and B, or A and C'. The first allows B+C to spend without A; the second does not. A plain 2-of-3 threshold cannot express an indispensable A. Write every allowed and forbidden combination before choosing an expression that Core actually supports, and test that expression in Regtest. A diagram of an organization is not yet a tested Bitcoin policy.

**Completion Checklist**

- [ ] I have a concrete authorization problem that the simple backup system does not solve.
- [ ] I can explain every proposed spending branch without using script notation.

**Key Takeaway:** If a policy is justified, simplify how people operate and recover it. Removing needless steps is part of security work.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [BIP 68: relative lock times](https://github.com/bitcoin/bips/blob/master/bip-0068.mediawiki)
- [Single-Sig and Multisig from First Principles](/bitcoin-core/single-sig-and-multisig-from-first-principles/)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

## Chapter 17: Learn the Core primitives

### Lesson 3.4: Make a reproducible, disposable experiment

- **Lesson ID:** `lab-method`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/how-to-run-a-self-custody-experiment`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `complex-simple`
- **Origin:** First-principles curriculum v4

**Summary**

Keep advanced practice separate from all real wallets.

**Objective**

Keep advanced practice separate from all real wallets.

**What You Learn / Do**

Keep advanced practice separate from all real wallets.

**Why It Matters**

A test is useful only when you can identify its starting conditions and reproduce the result.

**Primary Risk / Failure Mode**

An experiment on the wrong network or data directory can affect real money.

**Core Explanation**

Regtest is a local Bitcoin test chain. You can create blocks immediately, control confirmations and test a rejection before a time condition is satisfied. It is well suited to repeated spending-policy experiments.

The downloadable lab creates fresh temporary directories, generated test wallets and two Core processes with peer networking disabled. Both run on one host. That tests software behavior; it does not simulate physical isolation or independent human control.

Read the Python lab before running it. It uses Core RPC for keys, descriptors, signing and validation; Python only orchestrates those calls. Python is an optional dependency for this advanced laboratory, not for the base custody setup.

**Guided Steps**

#### Step 1 (`scope-v4`): State the experiment and its limits

- Record Core 31.1, Regtest, the verified binary location and the expected success and failure cases. Keep all real wallet data outside the laboratory. Read the supplied script and confirm that every Core call selects an explicit Regtest directory.

- **Expected Result:** The lab cannot silently fall back to your default wallet directory.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Key Takeaway:** A useful experiment records a policy, expected results and failures in an isolated environment that you can recreate.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [Bitcoin Core 31.1: PSBT workflow](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/psbt.md)
- [Download: readable Core 31.1 Regtest laboratory](/curriculum-labs/core-31.1-regtest.py)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 3.5: Run the Core 31.1 laboratory

- **Lesson ID:** `lab-regtest`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/regtest-and-failure-scenarios`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `lab-method`
- **Origin:** First-principles curriculum v4

**Summary**

Start a repeatable chain and inspect the assertions it checks.

**Objective**

Start a repeatable chain and inspect the assertions it checks.

**What You Learn / Do**

Start a repeatable chain and inspect the assertions it checks.

**Why It Matters**

You can test recovery, quorum and timing without obtaining coins or waiting for public blocks.

**Primary Risk / Failure Mode**

A passing software test is not evidence that a physical signer is offline.

**Core Explanation**

Download the linked Python script and inspect it locally. Pass the absolute path to the bin directory of your verified Core 31.1 release. The script makes its own temporary folders and selects unused localhost RPC ports.

The script first runs the assertions. With --keep-running it then creates fresh practice PSBTs and leaves the two isolated processes available for the following lessons. It prints the location of session.sh, a small shell helper file containing only these explicit test commands and public test values.

**Guided Steps**

#### Step 1 (`run-v4`): Run the disposable lab

- In the folder containing the reviewed script, run the command below with your actual verified bin path. Python 3.10 or later is sufficient; no additional Python packages are needed. Expect PASS lines for restoration, old-password behavior, offline signing, all three signer pairs, Taproot and time-locked recovery.

*Command context:* System terminal · disposable Regtest laboratory
```bash
python3 core-31.1-regtest.py --bin /absolute/path/to/bitcoin-31.1/bin --keep-running
```

- **Expected Result:** The lab reports its checks and prints a temporary directory containing session.sh.
- **Troubleshooting / Help:** Use Python 3.10 or later and the absolute bin path of Core 31.1. Read the failing PASS check or error and the temporary process.log. Do not replace an explicit Regtest data path with your normal Core directory.

#### Step 2 (`helpers-v4`): Inspect and load your test helpers

- Open the printed session.sh file in a text editor. It defines online and offline as shortcuts for bitcoin-cli with the two explicit temporary Regtest directories and RPC ports. It also contains public keys and unfunded-or-test-only transaction data used below.
- In the same terminal, run source followed by the exact file path the script printed. Do not source a file supplied by a stranger. Here you are reviewing a file generated by your own test run.

*Command context:* Bash or Zsh · substitute the path printed by your run
```bash
source /absolute/path/printed/by/the/lab/session.sh
```

- **Expected Result:** The online and offline helpers point only to the printed temporary directories.
- **Troubleshooting / Help:** Use Python 3.10 or later and the absolute bin path of Core 31.1. Read the failing PASS check or error and the temporary process.log. Do not replace an explicit Regtest data path with your normal Core directory.

#### Step 3 (`identity-v4`): Confirm both test nodes independently

- Run the commands below. For both nodes, getblockchaininfo must report chain as regtest. getnetworkinfo must report networkactive as false and connections as 0. The signer’s getblockcount should be 0.

*Command context:* Same terminal · helpers from your reviewed session.sh
```bash
online getblockchaininfo
online getnetworkinfo
offline getblockchaininfo
offline getnetworkinfo
offline getblockcount
```

- **Expected Result:** Two local Regtest nodes are identified; the signer has not synchronized a chain.
- **Troubleshooting / Help:** Use Python 3.10 or later and the absolute bin path of Core 31.1. Read the failing PASS check or error and the temporary process.log. Do not replace an explicit Regtest data path with your normal Core directory.

#### Step 4 (`cleanup-plan-v4`): Know how to stop the lab

- Keep this terminal open for the following exercises. When finished, use online stop and offline stop. These commands stop only the generated test nodes. The temporary data is retained for inspection; it is not a backup strategy.

*Command context:* Same terminal · cleanup reminder
```bash
# Run these after the following laboratory exercises:
# online stop
# offline stop
```

- **Expected Result:** You can stop the test processes without touching another Core installation.
- **Troubleshooting / Help:** Use Python 3.10 or later and the absolute bin path of Core 31.1. Read the failing PASS check or error and the temporary process.log. Do not replace an explicit Regtest data path with your normal Core directory.

**Key Takeaway:** Regtest supplies controlled blocks and valueless funds for repeatable policy tests. Its results do not certify a physical air gap.

**Sources & Internal/External References**

- [Download: Core 31.1 lab source](/curriculum-labs/core-31.1-regtest.py)
- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Core 31.1 source and RPC help reviewed; executable examples checked on isolated macOS Regtest. This verifies software behavior, not physical air gaps or organizational independence. | Practical review (`2026-09-13`): Automated Core 31.1 Regtest integration: encrypted recovery, offline PSBT, all 2-of-3 pairs, Taproot key path and delayed Miniscript recovery. Physical distribution is outside this test.

---

### Lesson 3.6: Use RPC only when you need its precision

- **Lesson ID:** `lab-rpc`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/rpc-and-cli`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `lab-regtest`
- **Origin:** First-principles curriculum v4

**Summary**

Read a command’s help, choose the wallet and inspect the result.

**Objective**

Read a command’s help, choose the wallet and inspect the result.

**What You Learn / Do**

Read a command’s help, choose the wallet and inspect the result.

**Why It Matters**

The console exposes functions the ordinary GUI does not, including detailed policy setup.

**Primary Risk / Failure Mode**

A powerful command in the wrong wallet can disclose a secret or perform the wrong action.

**Core Explanation**

RPC means remote procedure call: a named request to a running program. Core uses this interface for wallet and node operations. In this lab the request stays on your own computer and authenticates through Core’s local cookie file.

The GUI’s console invokes the same underlying functions. bitcoin-cli is the command-line client. Shell helpers, variables and Python commands shown here belong in your system terminal, not in the Core console. Choose one context and follow its syntax.

Help describes the arguments and result. A Boolean is true or false; a JSON array uses square brackets; a JSON object uses braces with named fields. You do not need to memorize the interface. You do need to identify the active network, wallet and consequence before running it.

**Guided Steps**

#### Step 1 (`help-v4`): Read the installed release’s help

- Use the running lab from the previous lesson. Ask Core itself for the help of each operation before editing its arguments. The release pinned in this course is 31.1.

*Command context:* System terminal · lab helpers
```bash
online help getdescriptorinfo
offline help walletprocesspsbt
```

- **Expected Result:** The output explains getdescriptorinfo and walletprocesspsbt, including the finalize argument.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 2 (`wallet-v4`): Select the wallet explicitly

- List the loaded wallets, then inspect the watch-only coordinator and one signer. -rpcwallet identifies the wallet on which a wallet command operates. It is not a name to infer from the last open window.

*Command context:* System terminal · disposable lab wallets
```bash
online listwallets
online -rpcwallet=multisig-watch getwalletinfo
offline -rpcwallet=multisig-signer-0 getwalletinfo
```

- **Expected Result:** The coordinator reports private_keys_enabled false; the signing wallet reports true and is encrypted.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Key Takeaway:** RPC calls request specific work from Core. Selecting the correct node and wallet is part of understanding every command.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [Bitcoin Core 31.1: PSBT workflow](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/psbt.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Core 31.1 source and RPC help reviewed; executable examples checked on isolated macOS Regtest. This verifies software behavior, not physical air gaps or organizational independence. | Practical review (`2026-09-13`): Automated Core 31.1 Regtest integration: encrypted recovery, offline PSBT, all 2-of-3 pairs, Taproot key path and delayed Miniscript recovery. Physical distribution is outside this test.

---

### Lesson 3.7: Separate node state from wallet state in RPC

- **Lesson ID:** `2.2`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/node-wallet-and-blockchain-are-not-the-same`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `lab-rpc`
- **Origin:** First-principles curriculum v4

**Summary**

Use the node and wallet inspection calls for their different jobs.

**Objective**

Use the node and wallet inspection calls for their different jobs.

**What You Learn / Do**

Use the node and wallet inspection calls for their different jobs.

**Why It Matters**

A healthy node can coexist with the wrong selected wallet, and an offline signer can have no blocks.

**Primary Risk / Failure Mode**

Confusing the node’s data with the wallet’s data can produce a useless recovery plan.

**Core Explanation**

getblockchaininfo describes the chain known to a node. getwalletinfo describes a selected wallet: whether it has private keys, whether it uses descriptors and whether its encrypted keys are currently unlocked.

The private keys and wallet configuration belong in the wallet backup. Downloaded blocks belong to the node and can be acquired again. The signer at height zero in this lab can still sign because the PSBT carries the transaction information it needs.

**Guided Steps**

#### Step 1 (`inspect-v4`): Compare the two kinds of state

- Run these read-only commands against the lab. Explain why the offline block count is zero while its restored signing wallet still exists.

*Command context:* System terminal · lab helpers
```bash
online getblockchaininfo
offline getblockcount
offline -rpcwallet=replacement-signer getwalletinfo
```

- **Expected Result:** You can identify the recoverable wallet state separately from the node’s rebuildable chain data.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Key Takeaway:** Node state, wallet state and blockchain history answer different questions. Inspect the right one before diagnosing a problem.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: data files](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/files.md)
- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1: offline signing tutorial](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/offline-signing-tutorial.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Core 31.1 source and RPC help reviewed; executable examples checked on isolated macOS Regtest. This verifies software behavior, not physical air gaps or organizational independence. | Practical review (`2026-09-13`): Automated Core 31.1 Regtest integration: encrypted recovery, offline PSBT, all 2-of-3 pairs, Taproot key path and delayed Miniscript recovery. Physical distribution is outside this test.

---

### Lesson 3.8: Read and verify a descriptor

- **Lesson ID:** `lab-descriptors`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/descriptor-experiments`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `2.2`
- **Interactive Widget:** `descriptor-xray`
- **Origin:** First-principles curriculum v4

**Summary**

Turn a policy description into reproducible addresses.

**Objective**

Turn a policy description into reproducible addresses.

**What You Learn / Do**

Turn a policy description into reproducible addresses.

**Why It Matters**

Keys alone do not describe every possible spending arrangement.

**Primary Risk / Failure Mode**

The wrong threshold, key order or derivation path can produce different addresses.

**Core Explanation**

A descriptor tells Core how to construct an output. wsh wraps a witness script; sortedmulti(2, …) requires two signatures and sorts the public keys into a deterministic order. Each supplied extended public key plus path identifies a particular child key.

getdescriptorinfo parses the expression and returns a normalized public descriptor with a checksum. That checksum catches many copying mistakes. It does not prove that the policy matches your intentions or that the private keys are recoverable.

The laboratory uses fixed example paths. A real receiving wallet needs a carefully documented ranged receive descriptor and a change descriptor, with address indexes and backups maintained. A single derived test address is not a finished production wallet.

**Guided Steps**

#### Step 1 (`parse-v4`): Inspect the 2-of-3 expression

- PUB_A, PUB_B and PUB_C are public test keys loaded from your generated session.sh. The command stores only public descriptor information in POLICY_INFO.
- Read the threshold and all three keys. Confirm isrange is false for this fixed-address example and hasprivatekeys is false.

*Command context:* System terminal · public lab keys only
```bash
POLICY_INFO=$(online getdescriptorinfo "wsh(sortedmulti(2,$PUB_A,$PUB_B,$PUB_C))")
printf '%s\n' "$POLICY_INFO"
```

- **Expected Result:** Core returns a public descriptor ending in a checksum.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 2 (`derive-v4`): Derive the address from that exact policy

- Extract the returned public descriptor and derive its address. Compare it with the laboratory coordinator’s listdescriptors output. Never shorten the descriptor in a recovery record.

*Command context:* System terminal · public descriptor inspection
```bash
POLICY_DESC=$(printf '%s' "$POLICY_INFO" | python3 -c 'import json,sys; print(json.load(sys.stdin)["descriptor"])')
online deriveaddresses "$POLICY_DESC"
online -rpcwallet=multisig-watch listdescriptors
```

- **Expected Result:** deriveaddresses returns the same Regtest policy address used by the lab.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Key Takeaway:** A descriptor records how keys and spending rules produce addresses. Its checksum detects transcription errors, not a safe policy design.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Core 31.1 source and RPC help reviewed; executable examples checked on isolated macOS Regtest. This verifies software behavior, not physical air gaps or organizational independence. | Practical review (`2026-09-13`): Automated Core 31.1 Regtest integration: encrypted recovery, offline PSBT, all 2-of-3 pairs, Taproot key path and delayed Miniscript recovery. Physical distribution is outside this test.

---

### Lesson 3.9: Inspect the PSBT before adding signatures

- **Lesson ID:** `lab-psbt`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/psbt-debugging`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `lab-descriptors`
- **Interactive Widget:** `artifact-inspector`
- **Origin:** First-principles curriculum v4

**Summary**

Identify the proposed spend and the next required role.

**Objective**

Identify the proposed spend and the next required role.

**What You Learn / Do**

Identify the proposed spend and the next required role.

**Why It Matters**

A PSBT is a portable transaction package, not permission to sign whatever it contains.

**Primary Risk / Failure Mode**

Blind signing can authorize a different recipient, fee or spending branch from the one you intended.

**Core Explanation**

decodepsbt exposes the transaction and attached information. analyzepsbt reports what is missing and which role should act next: for example, a signer or finalizer. Signing and finalization are different operations. Signing supplies authorization; finalization assembles the completed input witnesses.

The fresh UNSIGNED_PSBT variable comes from the running laboratory. It is an unfunded-by-real-money Regtest transaction spending a 2-of-3 output. Inspect it before the next exercise.

**Guided Steps**

#### Step 1 (`decode-v4`): Inspect and explain the proposed transaction

- Read the transaction outputs, fee where provided and input metadata. Identify the recipient and change using your own lab records. analyzepsbt should still require signing.

*Command context:* System terminal · test PSBT from session.sh
```bash
online decodepsbt "$UNSIGNED_PSBT"
online analyzepsbt "$UNSIGNED_PSBT"
```

- **Expected Result:** You can explain what this PSBT would spend and why it is not yet ready to broadcast.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

> **Vault & Node Track Equivalent (`Vault and Node` · Supplementary):** Read the same proposal in Core and decodepsbt
> - Download the binary PSBT to open it with File → Load PSBT from file. The Base64 text download contains exactly the same proposal. To decode it locally, open the console of Bitcoin Core 32.1 running on Regtest and replace the placeholder below with the single line of Base64 text. You can reproduce the values with no wallet, funds or blockchain download.
> - In the pictured Core 32.1 Regtest session, decodepsbt reports PSBT version 2. Under outputs, match each script.address and amount with the two rows in the dialog. The demo signer recognizes output 0 as its own change of 0.74999718 BTC because it owns the matching wallet. Output 1 pays the recorded recipient 0.25000000 BTC. Check ownership against your wallet even when the output order changes.
> - Subtract both outputs from the 1.00000000 BTC input. The remaining 0.00000282 BTC equals 282 satoshis. The dialog still reports one unsigned input.
> *Bitcoin Core console · disposable practice PSBT:*
> ```bash
> decodepsbt "YOUR_PRACTICE_PSBT_IN_BASE64"
> ```
> - **Expected Result:** You can identify the same recipient, change and fee in both views of one transaction.
> - **Link:** [Download the unsigned Regtest PSBT](/software/examples/practice-unsigned.psbt)
> - **Link:** [Download the same PSBT as Base64 text](/software/examples/practice-unsigned.base64.txt)
> - **Link:** [Review a proposal on the offline signer](/bitcoin-core/self-custody/?setup=vault-node#lesson/first-offline-signed-transaction)

**Key Takeaway:** A PSBT records a transaction’s preparation and signing state. Inspect what is present and what the next participant still needs to supply.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: PSBT workflow](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/psbt.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Core 31.1 source and RPC help reviewed; executable examples checked on isolated macOS Regtest. This verifies software behavior, not physical air gaps or organizational independence. | Practical review (`2026-09-13`): Automated Core 31.1 Regtest integration: encrypted recovery, offline PSBT, all 2-of-3 pairs, Taproot key path and delayed Miniscript recovery. Physical distribution is outside this test.

---

## Chapter 18: Build and recover policies

### Lesson 3.10: Build and spend a 2-of-3 policy

- **Lesson ID:** `multisig-signet`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/2-of-3-on-regtest`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `lab-psbt`
- **Interactive Widget:** `artifact-inspector`
- **Origin:** First-principles curriculum v4

**Summary**

Demonstrate that one signer is insufficient and each valid pair can authorize.

**Objective**

Demonstrate that one signer is insufficient and each valid pair can authorize.

**What You Learn / Do**

Demonstrate that one signer is insufficient and each valid pair can authorize.

**Why It Matters**

The quorum should be verified by a transaction that really passes Core’s checks.

**Primary Risk / Failure Mode**

An address label saying “multisig” does not establish the policy or independent key control.

**Core Explanation**

Use Regtest for the first run so you can generate confirmations immediately. Existing 2-of-3-on-signet bookmarks redirect here automatically. The same descriptor and PSBT principles apply to Signet, where public test coins and confirmations must be obtained separately.

Before signing, open the downloaded lab and follow createwallet, getdescriptorinfo and importdescriptors. Identify the three signer wallets, the coordinator with private keys disabled, and the exact policy imported into each. The script prepares these objects so you can inspect every step; it is not a production wallet installer.

The laboratory has three independent generated roots and a watch-only coordinator. It imports the full policy into each signer with only that signer’s private contribution. All processes run on this host: a real distributed-authority setup must separate the people and devices as its threat model requires.

These commands use publicly documented disposable test passwords. They must never be adapted by placing a real wallet passphrase in shell history. In ordinary custody, use the GUI unlock prompt; this is an inspectable software laboratory.

**Guided Steps**

#### Step 1 (`one-signature-v4`): Add one signature and check the missing quorum

- Unlock the first test signer for a short time, process the PSBT with finalize=false, then lock it. Extract the returned PSBT. finalizepsbt with extract=false should report complete false.

*Command context:* System terminal · disposable Regtest signer 0
```bash
offline -rpcwallet=multisig-signer-0 walletpassphrase PUBLIC-REGTEST-OLD-DO-NOT-USE 60
FIRST=$(offline -rpcwallet=multisig-signer-0 walletprocesspsbt "$UNSIGNED_PSBT" true ALL true false)
offline -rpcwallet=multisig-signer-0 walletlock
PARTIAL=$(printf '%s' "$FIRST" | python3 -c 'import json,sys; print(json.load(sys.stdin)["psbt"])')
online finalizepsbt "$PARTIAL" false
```

- **Expected Result:** One signer cannot complete the 2-of-3 payment.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 2 (`combine-signatures-v42`): Sign independently, then combine

- Give the same original unsigned package to the second test signer. Review it, unlock briefly, sign and lock. Combine the two independently signed copies with combinepsbt; finalization then assembles the completed transaction. Passing the first partial copy to the second signer would also accumulate signatures, but this run makes the combining step explicit.

*Command context:* System terminal · disposable Regtest signer 1
```bash
offline -rpcwallet=multisig-signer-1 walletpassphrase PUBLIC-REGTEST-OLD-DO-NOT-USE 60
SECOND=$(offline -rpcwallet=multisig-signer-1 walletprocesspsbt "$UNSIGNED_PSBT" true ALL true false)
offline -rpcwallet=multisig-signer-1 walletlock
SIGNED=$(printf '%s' "$SECOND" | python3 -c 'import json,sys; print(json.load(sys.stdin)["psbt"])')
COMBINED=$(online combinepsbt "[\"$PARTIAL\",\"$SIGNED\"]")
FINAL=$(online finalizepsbt "$COMBINED")
printf '%s\n' "$FINAL"
```

- **Expected Result:** finalizepsbt returns complete true and a hex transaction.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 3 (`verify-broadcast-v4`): Check acceptance and broadcast on Regtest

- Extract the completed hex only after complete is true. testmempoolaccept checks whether this node would currently accept the transaction; it does not broadcast it. Verify allowed true.
- Then broadcast the test transaction and create a block. The scripted checks also exercise the other two pairs; rerun the lab for fresh outputs if you want to repeat each pair manually.

*Command context:* System terminal · generated local Regtest only
```bash
TX_HEX=$(printf '%s' "$FINAL" | python3 -c 'import json,sys; d=json.load(sys.stdin); assert d["complete"]; print(d["hex"])')
online testmempoolaccept "[\"$TX_HEX\"]"
# Continue only after allowed is true:
online sendrawtransaction "$TX_HEX"
online generatetoaddress 1 "$MINE_ADDRESS"
```

- **Expected Result:** The valid pair produces a confirmed Regtest spend; the one-signature case cannot.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Key Takeaway:** In this tested 2-of-3 policy, one signature is insufficient and any of the three possible pairs can authorize spending.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [Bitcoin Core 31.1: PSBT workflow](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/psbt.md)
- [Runnable lab and all three pair checks](/curriculum-labs/core-31.1-regtest.py)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Core 31.1 source and RPC help reviewed; executable examples checked on isolated macOS Regtest. This verifies software behavior, not physical air gaps or organizational independence. | Practical review (`2026-09-16`): Core 31.1 Regtest: independent signatures from the same PSBT, combinepsbt, finalization, all 2-of-3 pairs and recovery. The displayed signing/combination/broadcast commands were also replayed literally. Physical distribution is outside this test.

---

### Lesson 3.11: Back up the policy as well as the keys

- **Lesson ID:** `multisig-backup`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/keys-are-not-the-whole-multisig-recovery`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `multisig-signet`
- **Origin:** First-principles curriculum v4

**Summary**

Keep enough information to reconstruct the exact spending arrangement.

**Objective**

Keep enough information to reconstruct the exact spending arrangement.

**What You Learn / Do**

Keep enough information to reconstruct the exact spending arrangement.

**Why It Matters**

A surviving key is useful only with the correct script and the other required participants.

**Primary Risk / Failure Mode**

Three seeds without the full policy can leave recovery dependent on guesses about addresses and paths.

**Core Explanation**

Keep the complete receive and change descriptors, threshold, key origins, derivation paths, network and wallet birth information. Public descriptors are sensitive financial information even though they do not directly authorize spending.

Each signer needs a tested encrypted wallet backup containing its private contribution and the policy needed to use it. For each signer, protect the whole backup with GPG and preserve redundant copies of the final file, its GPG passphrase and the separate Core passphrase. Extra GPG layers add required passphrases for that signer’s backup; they do not add Bitcoin signers. Keep each secret separate and preserve the coordinator’s public configuration. Test restoration of each permitted surviving pair.

A key-export list is not automatically a complete wallet backup. The laboratory deliberately tests Core’s backupwallet and restorewallet operations directly, so that the descriptor and signing capability are tested together. Practice the GPG wrapping separately using the GPG backup lesson before distributing copies.

**Guided Steps**

#### Step 1 (`backup-policy-v4`): Inspect and back up a test signer

- Inspect the signer’s public descriptors, then back up the encrypted policy wallet into the lab directory. Recover it under a new name and check its public descriptors. No private descriptor export is needed for this backup exercise.

*Command context:* System terminal · disposable encrypted policy backup
```bash
offline -rpcwallet=multisig-signer-0 listdescriptors
offline -rpcwallet=multisig-signer-0 backupwallet "$LAB_DIRECTORY/policy-backup.dat"
offline restorewallet policy-restored "$LAB_DIRECTORY/policy-backup.dat"
offline -rpcwallet=policy-restored getwalletinfo
offline -rpcwallet=policy-restored listdescriptors
```

- **Expected Result:** The restored policy wallet contains the same public policy and remains encrypted.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Key Takeaway:** The signing keys and the complete policy are recovery requirements. A key alone may not describe how to find or spend the wallet’s outputs.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Core 31.1 source and RPC help reviewed; executable examples checked on isolated macOS Regtest. This verifies software behavior, not physical air gaps or organizational independence. | Practical review (`2026-09-13`): Automated Core 31.1 Regtest integration: encrypted recovery, offline PSBT, all 2-of-3 pairs, Taproot key path and delayed Miniscript recovery. Physical distribution is outside this test.

---

### Lesson 3.12: Test the missing-signer cases

- **Lesson ID:** `multisig-failures`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/failure-simulations`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `multisig-backup`
- **Origin:** First-principles curriculum v4

**Summary**

Verify the failures your policy is supposed to tolerate.

**Objective**

Verify the failures your policy is supposed to tolerate.

**What You Learn / Do**

Verify the failures your policy is supposed to tolerate.

**Why It Matters**

The useful property is a working surviving quorum, not a reassuring diagram.

**Primary Risk / Failure Mode**

A lost signer can reveal that another signer is outdated, inaccessible or missing the policy.

**Core Explanation**

Repeat the laboratory with fresh data and test A+B, A+C and B+C separately. The supplied script does this for actual Regtest spends and confirms that one signature cannot finalize the policy.

Then restore one signer from its encrypted backup and repeat a spend with a surviving partner. In a real rehearsal, make the original device unavailable instead of quietly consulting it. Confirm what happens when a second signer is lost: a 2-of-3 policy cannot be spent with just one surviving key.

If an unauthorized party may have a key, distinguish temporary recovery from restoring the intended separation of authority. A successful spend does not erase the leaked key from old outputs.

**Guided Steps**

#### Step 1 (`quorum-drill-v4`): Predict, run and explain each pair

- Record the expected outcome for one signer, each two-signer pair and the restored-signer pair. Run the lab checks and inspect any discrepancy. Repeat the signing commands with a recovered signer on a fresh PSBT rather than using an already-spent transaction.

- **Expected Result:** Your written predictions match the observed threshold and recovery behavior.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Notes**

- A+B, A+C and B+C succeeding is also a governance result: any of those pairs can cooperate without the remaining signer. Explain whether that is intended before testing recovery. Losing one signer and distrusting one signer are different events, even when both leave two available keys.

**Key Takeaway:** Test loss scenarios by proving which remaining participants can spend, rather than assuming a threshold label proves recovery.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [Bitcoin Core 31.1: PSBT workflow](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/psbt.md)
- [Single-Sig and Multisig from First Principles](/bitcoin-core/single-sig-and-multisig-from-first-principles/)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Core 31.1 source and RPC help reviewed; executable examples checked on isolated macOS Regtest. This verifies software behavior, not physical air gaps or organizational independence. | Practical review (`2026-09-13`): Automated Core 31.1 Regtest integration: encrypted recovery, offline PSBT, all 2-of-3 pairs, Taproot key path and delayed Miniscript recovery. Physical distribution is outside this test.

---

### Lesson 3.13: Did the extra signers earn their place?

- **Lesson ID:** `complexity-after-the-lab`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/complexity-after-the-lab`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Debian 13 Stable / Bitcoin Core 31.1` | **Estimated Time:** 10–20 min active
- **Prerequisites:** `single-sig-mastery`, `multisig-failures`

**Summary**

Compare the work you just did with your single-sig recovery.

**Objective**

Compare the work you just did with your single-sig recovery.

**What You Learn / Do**

Compare the work you just did with your single-sig recovery.

**Why It Matters**

Complexity is a security cost you can now describe from experience.

**Primary Risk / Failure Mode**

Adding authority without maintaining the policy can make recovery fail when a signer disappears.

**Core Explanation**

You have coordinated keys, descriptors, a PSBT, signatures, finalization, broadcast and recovery. Record the real work and the failures you encountered. Do not make the procedure harder to prove a point: even a well-designed 2-of-3 policy has more relationships to maintain.

**Guided Steps**

#### Step 1 (`cost`): Compare the two recovery procedures

- Beside your single-sig notes, list the additional signer backups, separate password records, full public policy, surviving pairs, coordination and transaction-review steps needed for 2-of-3. Record time spent and any actual mistakes.
- Name the threat each addition solves. Geographical separation, independent decision makers, institutional controls, compromised-device assumptions and inheritance can justify threshold authority. There is no universal amount threshold.

- **Expected Result:** I can distinguish the authorization benefit from the work and new failures it creates.
- **Troubleshooting / Help:** Several wallets on one lab host do not demonstrate separate people, devices or sites. Record those as untested operational requirements.

#### Step 2 (`decision`): Decide whether the simpler system already works

- Write whether you would keep single-sig or investigate a particular policy further, and why. A well-executed single-sig setup can remain rational for substantial value when it covers the actual threats.
- For multisig, timelocks, Miniscript, decaying multisig or inheritance, ask: What threat does this solve? What new failures appear? What metadata must survive? What recovery must be tested? Who must understand it after I am gone? Can a simpler system solve it?

- **Expected Result:** My decision has a named threat, explicit recovery requirements and an explanation of the added cost.
- **Troubleshooting / Help:** Choosing single-sig after this exercise is a successful result. Studying a more complex policy does not oblige you to adopt it.

**Notes**

- Include the psychological cost in the comparison: do you postpone recovery because the procedure feels intimidating, or depend on one expert to remember its hidden assumptions? Simplicity earns its place when it makes competent operation and recovery repeatable. Complexity earns its place when the additional authority or failure resistance is worth maintaining.

**Key Takeaway:** Every added signer or rule needs a benefit that survives comparison with its operational cost.

**Sources & Internal/External References**

- [Core 31.1 · wallet management](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)
- [Single-Sig and Multisig from First Principles](/bitcoin-core/single-sig-and-multisig-from-first-principles/)
- [The Hardware Wallet Detour](/bitcoin-core/the-hardware-wallet-detour/)

*Review metadata:* Source reviewed `2026-09-16` | Review note: Official documentation reviewed for this lesson. Learning exercises record the learner’s own results; no physical Debian installation or air-gap test is claimed.

---

### Lesson 3.14: Taproot is an output format, not an automatic quorum

- **Lesson ID:** `taproot-model`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/taproot-mental-model`
- **Kind:** `reading` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `single-sig-mastery`, `complexity-after-the-lab`
- **Diagram:** `taproot-timelock-tree`
- **Origin:** First-principles curriculum v4

**Summary**

Understand key paths and script paths before writing a policy.

**Objective**

Understand key paths and script paths before writing a policy.

**What You Learn / Do**

Understand key paths and script paths before writing a policy.

**Why It Matters**

A Taproot output can permit more than one route to spending.

**Primary Risk / Failure Mode**

An overlooked key path can bypass a script policy that looks stricter.

**Core Explanation**

Taproot outputs can be spent through a key path, with a signature for the output key, or through a committed script path. A commitment fixes the permitted scripts without displaying all of them in advance.

A plain tr(KEY) descriptor is a key-path single-sig example. Putting a 2-of-3 script inside tr does not itself disable the key path. If someone knows the relevant internal private key, that alternate authority must be accounted for.

Core 31.1 supports tr, multi_a and sortedmulti_a in Taproot script trees, and supported Miniscript expressions inside wsh and tr. “Supported” does not mean every imaginable policy is accepted. Core checks expression and safety constraints; the test must also prove that the policy matches your intention.

**Key Takeaway:** Taproot can authorize through a key path or specified script paths. A Taproot address by itself does not mean multisig.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [BIP 341: Taproot rules and internal key considerations](https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

### Lesson 3.15: Inspect a Taproot descriptor and its actual spending authority

- **Lesson ID:** `taproot-descriptors`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/taproot-descriptors-and-recovery-artifacts`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `taproot-model`
- **Diagram:** `taproot-timelock-tree`
- **Origin:** First-principles curriculum v4

**Summary**

Connect the notation to a tested key-path payment.

**Objective**

Connect the notation to a tested key-path payment.

**What You Learn / Do**

Connect the notation to a tested key-path payment.

**Why It Matters**

The name of an output type does not tell you who can spend.

**Primary Risk / Failure Mode**

Treating Taproot as synonymous with multisig can hide a single-key path.

**Core Explanation**

The laboratory creates tr(PUB_A), imports it into a coordinator and signer, funds it and spends it through a PSBT. This tests the ordinary Taproot key path on Core 31.1.

The following read-only commands show the public policy and derive its address. The corresponding signer wallet contains the matching private contribution. Recovery needs that key and the descriptor configuration; changing a display label cannot change authority.

**Guided Steps**

#### Step 1 (`taproot-inspect-v4`): Check the actual policy

- Read getdescriptorinfo and the lab’s public descriptor. Compare its single key with the 2-of-3 policy from the earlier exercise. Review the Taproot spend assertion in the runnable lab.

*Command context:* System terminal · public Taproot lab descriptor
```bash
online getdescriptorinfo "tr($PUB_A)"
online -rpcwallet=taproot-watch listdescriptors
```

- **Expected Result:** You can explain why this Taproot example is single-sig.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Key Takeaway:** Preserve every intended spending path and test the implementation you use. A successful key-path test does not validate an arbitrary script tree.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [Bitcoin Core 31.1: PSBT workflow](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/psbt.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Core 31.1 source and RPC help reviewed; executable examples checked on isolated macOS Regtest. This verifies software behavior, not physical air gaps or organizational independence. | Practical review (`2026-09-13`): Automated Core 31.1 Regtest integration: encrypted recovery, offline PSBT, all 2-of-3 pairs, Taproot key path and delayed Miniscript recovery. Physical distribution is outside this test.

---

### Lesson 3.16: Add a delayed recovery path only when you mean it

- **Lesson ID:** `timelocked-recovery`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/timelocked-recovery`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `taproot-descriptors`
- **Interactive Widget:** `descriptor-xray`
- **Origin:** First-principles curriculum v4

**Summary**

Test a real Miniscript policy before and after its delay.

**Objective**

Test a real Miniscript policy before and after its delay.

**What You Learn / Do**

Test a real Miniscript policy before and after its delay.

**Why It Matters**

A recovery branch changes who may spend as time passes.

**Primary Risk / Failure Mode**

A mature recovery key can become enough to spend even while the normal quorum still exists.

**Core Explanation**

The laboratory policy allows two of three signers immediately, or a separate child key controlled by signer C after the output has aged six blocks. This is a deliberate reduction of required authority over time. Six blocks is a short testing parameter, not a recommendation for inheritance.

Miniscript is a structured way to compose script conditions so software can reason about how to satisfy them. In this example, multi expresses the normal threshold, or_d offers the alternate branch, pk requires the recovery signature, and older(6) imposes a relative block delay. The recovery child key differs from C’s normal child key because Core rejects this expression with duplicated public keys.

The delay relates to each output’s confirmation, not a countdown from opening the wallet. Spending the recovery path needs a transaction version and input sequence that meet BIP 68/112 rules. The lab explicitly sets sequence to 6. Old untouched outputs eventually remain eligible for the recovery branch; “decay” is not a background program changing your keys.

Core also includes a documented functional test for a policy that decays at specified absolute block heights. That is a different clock. Do not substitute calendar dates, absolute heights and relative delays for each other.

**Guided Steps**

#### Step 1 (`policy-v4`): Read the precise recovery condition

- Parse the public expression below. Confirm that the normal branch requires two of A/B/C and that the delayed branch uses the distinct RECOVERY_C child key. Compare the returned descriptor with the lab wallet.

*Command context:* System terminal · generated public recovery keys
```bash
online getdescriptorinfo "wsh(or_d(multi(2,$PUB_A,$PUB_B,$PUB_C),and_v(v:pk($RECOVERY_C),older(6))))"
online -rpcwallet=recovery-watch listdescriptors
```

- **Expected Result:** The expression is accepted by Core and you can explain each branch.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 2 (`sign-delayed-v4`): Sign before the time condition is satisfied

- Use the fresh RECOVERY_PSBT from session.sh. It already includes the required sequence value. Sign only with C’s restored policy wallet and finalize. The existence of a complete signature does not make the transaction immediately acceptable.

*Command context:* System terminal · disposable recovery transaction
```bash
offline -rpcwallet=restored-policy-signer walletpassphrase PUBLIC-REGTEST-OLD-DO-NOT-USE 60
RECOVERY_SIGNED=$(offline -rpcwallet=restored-policy-signer walletprocesspsbt "$RECOVERY_PSBT" true ALL true false)
offline -rpcwallet=restored-policy-signer walletlock
RECOVERY_PART=$(printf '%s' "$RECOVERY_SIGNED" | python3 -c 'import json,sys; print(json.load(sys.stdin)["psbt"])')
RECOVERY_FINAL=$(online finalizepsbt "$RECOVERY_PART")
RECOVERY_HEX=$(printf '%s' "$RECOVERY_FINAL" | python3 -c 'import json,sys; d=json.load(sys.stdin); assert d["complete"]; print(d["hex"])')
online testmempoolaccept "[\"$RECOVERY_HEX\"]"
```

- **Expected Result:** A complete signed transaction exists, but time validity must still be checked.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

#### Step 3 (`mature-v4`): Compare rejection and acceptance

- Before enough new blocks, expect allowed false with a non-final sequence-related rejection. If you already mined enough blocks in other exercises, rerun the lab and use its fresh recovery PSBT to observe the early rejection.
- Mine six more Regtest blocks, check again and only then broadcast if allowed is true. The scripted lab separately proves the ordinary quorum path can spend without waiting.

*Command context:* System terminal · local Regtest timing exercise
```bash
online generatetoaddress 6 "$MINE_ADDRESS"
online testmempoolaccept "[\"$RECOVERY_HEX\"]"
# Continue only after allowed is true:
online sendrawtransaction "$RECOVERY_HEX"
online generatetoaddress 1 "$MINE_ADDRESS"
```

- **Expected Result:** The recovery transaction changes from rejected to accepted as the output reaches the required age.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Key Takeaway:** The recovery branch relaxes this policy only after its relative block delay. A valid signature can exist before the transaction is eligible to spend.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [BIP 68: relative lock times](https://github.com/bitcoin/bips/blob/master/bip-0068.mediawiki)
- [BIP 112: CHECKSEQUENCEVERIFY](https://github.com/bitcoin/bips/blob/master/bip-0112.mediawiki)
- [Bitcoin Core 31.1: executable decaying multisig example](https://github.com/bitcoin/bitcoin/blob/v31.1/test/functional/wallet_miniscript_decaying_multisig_descriptor_psbt.py)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Core 31.1 source and RPC help reviewed; executable examples checked on isolated macOS Regtest. This verifies software behavior, not physical air gaps or organizational independence. | Practical review (`2026-09-13`): Automated Core 31.1 Regtest integration: encrypted recovery, offline PSBT, all 2-of-3 pairs, Taproot key path and delayed Miniscript recovery. Physical distribution is outside this test.

---

### Lesson 3.17: Test every permitted path and every intended rejection

- **Lesson ID:** `taproot-path-tests`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/test-every-recovery-path`
- **Kind:** `practice` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 20–40 min active
- **Prerequisites:** `single-sig-mastery`, `timelocked-recovery`
- **Origin:** First-principles curriculum v4

**Summary**

Review the whole policy before calling it a recovery plan.

**Objective**

Review the whole policy before calling it a recovery plan.

**What You Learn / Do**

Review the whole policy before calling it a recovery plan.

**Why It Matters**

A policy is only as restrictive as its easiest available spending path.

**Primary Risk / Failure Mode**

A forgotten key path, matured delay or missing backup can defeat the intended authority.

**Core Explanation**

For every branch, name the keys, data, time condition and transaction settings needed to spend. Include any Taproot key path. Record who can satisfy each condition now and who can satisfy it later.

Test one signature when two are required, the wrong signer, an immature timelock and a missing policy record. Then test the valid paths, including a restored wallet and a replacement coordinator. Success in one branch tells you little about the others.

The runnable lab verifies a wsh Miniscript delayed branch and an ordinary Taproot key path. It does not claim that an arbitrary custom Taproot script tree or production inheritance design has been tested. A new policy needs its own tests and recovery review.

**Guided Steps**

#### Step 1 (`matrix-v4`): Write and execute the policy matrix

- For the policy you are studying, record expected success and failure for each branch. Compare the result before and after any time condition. Stop the lab with online stop and offline stop when you finish.

*Command context:* System terminal · finish the disposable lab
```bash
online stop
offline stop
```

- **Expected Result:** You know which authority exists now, which will exist later and what evidence supports that conclusion.
- **Troubleshooting / Help:** Stop at this step if the result differs. Recheck the selected network, wallet and files, then review the linked official documentation. Do not mark the result as confirmed until you can explain the difference.

**Key Takeaway:** Every intended recovery route needs its own positive and negative tests, including restoration of the artifacts that route depends on.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: descriptors and Miniscript](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [BIP 68: relative lock times](https://github.com/bitcoin/bips/blob/master/bip-0068.mediawiki)
- [Bitcoin Core 31.1: PSBT workflow](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/psbt.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Core 31.1 source and RPC help reviewed; executable examples checked on isolated macOS Regtest. This verifies software behavior, not physical air gaps or organizational independence. | Practical review (`2026-09-13`): Automated Core 31.1 Regtest integration: encrypted recovery, offline PSBT, all 2-of-3 pairs, Taproot key path and delayed Miniscript recovery. Physical distribution is outside this test.

---

### Lesson 3.18: Before adopting a policy: justify and recover it

- **Lesson ID:** `advanced-mastery`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/advanced-mastery`
- **Kind:** `checkpoint` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `single-sig-mastery`, `taproot-path-tests`
- **Origin:** First-principles curriculum v4

**Summary**

Demonstrate the skills before adding the next building block.

**Objective**

Demonstrate the skills before adding the next building block.

**What You Learn / Do**

Demonstrate the skills before adding the next building block.

**Why It Matters**

A familiar-looking screen is not evidence that you can recover or operate the system.

**Primary Risk / Failure Mode**

Skipping a missing skill turns the next layer into something you cannot diagnose.

**Core Explanation**

Do this without following the earlier lesson line by line. If you need the instructions, return to the exercise, repeat it, and try again later.

Tick each outcome only after you have demonstrated it. These checks record your own assessment in this browser; they are not a certification or a substitute for the actual exercise.

**Scenario Drill (`drill-multisig-descriptor-loss`)**

- **Prompt:** Dave stores three independent 2-of-3 signer keys in three separate cities, confident that losing any one city cannot freeze his coins. He assumes two surviving keys alone are enough to rebuild the wallet in Bitcoin Core years later.
- **Question:** Why can Dave's heirs still lose everything if one key and the coordinator computer are lost?
  - `quorum` **[CORRECT]**: In a 2-of-3 policy, recovering addresses and constructing a spend requires the full policy descriptor (including all three public keys and derivation paths), not just two keys. — *Correct. Keys alone are not the whole multisig recovery. Without the complete descriptor or third xpub, two surviving signers cannot reconstruct the exact P2WSH/Taproot script or locate the UTXOs.*
  - `timelock`: Bitcoin Core automatically freezes 2-of-3 scripts after one year unless refreshed on-chain. — *Plain 2-of-3 scripts do not expire; missing public policy metadata is what breaks recovery.*
  - `passphrase`: Two keys can spend, but only if all three keys shared the exact same wallet passphrase. — *Independent signers should have independent passphrases; the missing piece is the shared policy descriptor.*

**Completion Checklist**

- [ ] I can name the authorization threat that requires more than single-sig.
- [ ] I can explain all spending paths, including any Taproot key path and delayed recovery branch.
- [ ] I have observed both valid spends and the expected rejected attempts.
- [ ] I can restore the required signer wallets and complete public policy from backups.
- [ ] I can identify the metadata that must survive and the person who must understand this after I am gone.
- [ ] I have compared the policy with a simpler system that might solve the same problem.
- [ ] I can explain the added device, software, human and maintenance costs.
- [ ] I know which software tests I performed and which physical or organizational assumptions remain untested.

**Key Takeaway:** You can explain the added authority rules, demonstrate their failure cases and recover the tested policy from its saved artifacts.

**Sources & Internal/External References**

- [Bitcoin Core 31.1: wallet creation, backup and restoration](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/managing-wallets.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---

## Chapter 19: Optional interfaces and further work

### Lesson 3.19: Optional: Core Explorer as an advanced interface

- **Lesson ID:** `core-explorer`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/core-explorer`
- **Kind:** `reading` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Core Explorer project README reviewed 2026-09-13; no release compatibility certification` | **Estimated Time:** 8–12 min
- **Prerequisites:** `single-sig-mastery`, `advanced-mastery`
- **Origin:** First-principles curriculum v4

**Summary**

Understand what an additional GUI changes and what it still depends on.

**Objective**

Understand what an additional GUI changes and what it still depends on.

**What You Learn / Do**

Understand what an additional GUI changes and what it still depends on.

**Why It Matters**

Core’s ordinary GUI does not expose every descriptor or spending-policy workflow.

**Primary Risk / Failure Mode**

A convenience layer can still ask Core to perform a harmful action if you do not review it.

**Core Explanation**

Core Explorer aims to be a user-friendly interface for advanced Bitcoin Core capabilities through its JSON-RPC. Its stated scope includes descriptor inspection, coin selection, PSBT review, multisig policy construction and offline signing. Bitcoin Core remains the backend for keys, signing and validation.

The interface is optional. The base course and the advanced laboratory work without it. Learn the underlying Core primitives first. The GUI can then reduce operational work: abstraction after understanding, not abstraction instead of understanding.

Core Explorer is the author’s experimental, unaudited interface. Its repository is currently private, and this course provides no public installation path. Its documented testing is mainly macOS and Regtest; it is not a recommendation for meaningful mainnet funds. An additional interface is still additional software to verify and maintain: using Core for cryptography does not make every request from that interface harmless.

**Key Takeaway:** An optional interface can make Core’s primitives easier to use, while adding its own software to verify and maintain.

**Sources & Internal/External References**

- [Core 31.1 · Public descriptor primitives used by optional interfaces](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/descriptors.md)
- [Core 31.1 · PSBT workflow](https://github.com/bitcoin/bitcoin/blob/v31.1/doc/psbt.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Author’s local project documentation reviewed. Repository visibility checked: private. No public release, hands-on validation or security audit is claimed.

---

### Lesson 3.20: Ask a technical question without exposing a wallet

- **Lesson ID:** `lab-community`
- **Canonical Anchor URL:** `/bitcoin-core/self-custody/#lesson/community-questions-and-clarifications`
- **Kind:** `reading` | **Required:** Optional | **Status:** `published` | **Verification:** `source-reviewed`
- **Reference Version:** `Bitcoin Core 31.1` | **Estimated Time:** 8–12 min
- **Prerequisites:** `single-sig-mastery`, `core-explorer`
- **Origin:** First-principles curriculum v4

**Summary**

Describe a reproducible problem using public test data.

**Objective**

Describe a reproducible problem using public test data.

**What You Learn / Do**

Describe a reproducible problem using public test data.

**Why It Matters**

A good question can be answered without giving another person your spending secrets.

**Primary Risk / Failure Mode**

Support impersonation and accidental disclosure can turn troubleshooting into theft.

**Core Explanation**

State the Core version, operating system, network, exact operation, expected result and observed result. Reproduce on a disposable Regtest wallet and include only the minimum public example needed.

Do not publish a real wallet file, private descriptor, passphrase, seed, authentication cookie or complete personal transaction history. A public descriptor can expose a wallet’s activity even though it cannot spend. Replace real data with a fresh test reproduction.

Use the project’s established public issue or discussion channels. A private message from someone claiming to be support is not evidence of identity. No legitimate troubleshooting step requires you to give a stranger the secrets needed to spend.

**Completion Checklist**

- [ ] I can describe the problem with versioned steps and disposable test data.

**Key Takeaway:** A useful technical question includes public test conditions and observed results while keeping private wallet material out of the conversation.

**Sources & Internal/External References**

- [Bitcoin Core contribution and issue guidance](https://github.com/bitcoin/bitcoin/blob/v31.1/CONTRIBUTING.md)

*Review metadata:* Source reviewed `2026-09-13` | Review note: Content and cited sources reviewed on 2026-09-13. Any hands-on evidence is listed separately. Source review is not a claim that every platform or physical procedure was tested.

---
