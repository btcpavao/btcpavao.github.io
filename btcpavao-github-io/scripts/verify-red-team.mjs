import assert from "node:assert/strict"
import { mkdtemp, readFile, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { build } from "esbuild"

const dir = await mkdtemp(path.join(tmpdir(), "red-team-verify-"))

try {
  const privacyOut = path.join(dir, "privacy.mjs")
  const engineOut = path.join(dir, "engine.mjs")
  const sampleOut = path.join(dir, "sample.mjs")
  const tokenOut = path.join(dir, "token.mjs")
  const workerOut = path.join(dir, "worker.mjs")
  const videoOut = path.join(dir, "video.mjs")

  await Promise.all([
    build({
      entryPoints: ["src/red-team/privacy-guard.ts"],
      outfile: privacyOut,
      bundle: true,
      platform: "node",
      format: "esm",
      logLevel: "silent",
    }),
    build({
      entryPoints: ["src/red-team/failure-engine.ts"],
      outfile: engineOut,
      bundle: true,
      platform: "node",
      format: "esm",
      logLevel: "silent",
    }),
    build({
      entryPoints: ["src/red-team/sample-blueprint.ts"],
      outfile: sampleOut,
      bundle: true,
      platform: "node",
      format: "esm",
      logLevel: "silent",
    }),
    build({
      entryPoints: ["worker/red-team-token.ts"],
      outfile: tokenOut,
      bundle: true,
      platform: "node",
      format: "esm",
      logLevel: "silent",
    }),
    build({
      entryPoints: ["worker/index.ts"],
      outfile: workerOut,
      bundle: true,
      platform: "node",
      format: "esm",
      logLevel: "silent",
    }),
    build({
      entryPoints: ["src/red-team/video-catalog.ts"],
      outfile: videoOut,
      bundle: true,
      platform: "node",
      format: "esm",
      logLevel: "silent",
    }),
  ])

  const { scanForSensitiveData, validateRedTeamIntake } = await import(
    pathToFileURL(privacyOut).href
  )
  const { evaluateCustodyArchitecture, evaluateFragilityCheck } = await import(
    pathToFileURL(engineOut).href
  )
  const { SAMPLE_INTAKE, SAMPLE_FOLLOWUP_QUESTIONS, SAMPLE_BLUEPRINT_PACK } =
    await import(pathToFileURL(sampleOut).href)
  const { mintCapabilityToken, verifyCapabilityToken } = await import(
    pathToFileURL(tokenOut).href
  )
  const { createAskPavaoHandler } = await import(pathToFileURL(workerOut).href)
  const { resolveVideoOrGuideUrl } = await import(pathToFileURL(videoOut).href)

  let checks = 0
  async function check(name, fn) {
    await fn()
    checks++
    console.log(`✓ ${name}`)
  }

  await check(
    "Privacy guard blocks BIP39 phrases, xpub/zpub, addresses, WIF, PGP, emails, street addresses, and balances",
    async () => {
      const blockedSamples = [
        ["bip39_sequence_blocked", "abandon ability able about above absent"],
        [
          "extended_key_blocked",
          "Using xpub6CUGRUonZSQ4TWtTMmzXdrXDtypWKiKrhko4egpiMZbpiaQL2jkwSB1icqYh2cfDfVxdx4df189oLKnC5fSwqPfgyP3hooxujYzAu3fDVmz",
        ],
        [
          "extended_key_blocked",
          "zpub6rFR7y4Q2AijBEqTUquhVz398htDFrtymD9xYYfG1m4wAcvPhXNfE3EfH1r1ADqtfSdVCToUG868RvUUkgDKf31mGDtKsAYz2oz2AGutZYs",
        ],
        [
          "bitcoin_address_blocked",
          "Send from bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq",
        ],
        [
          "bitcoin_address_blocked",
          "Legacy address 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa",
        ],
        [
          "private_key_blocked",
          "5HueCGU8rMjxEXxiPuD5BDku4MkFqeZyd4dZ1jvhTVqvbTLvyTJ",
        ],
        ["pgp_material_blocked", "-----BEGIN PGP PRIVATE KEY BLOCK-----"],
        ["email_blocked", "Contact reader@example.com for details"],
        ["physical_identity_blocked", "Hidden at 742 Evergreen Street"],
        ["holdings_amount_blocked", "Protecting 2.5 BTC worth $250,000"],
      ]
      for (const [expectedCode, sample] of blockedSamples) {
        const res = scanForSensitiveData({ notes: sample })
        assert.equal(res.ok, false, `Expected block for: ${sample}`)
        assert.equal(res.code, expectedCode)
      }

      assert.equal(
        scanForSensitiveData({
          notes:
            "Using [DEVICE_1] with [BACKUP_A] at [LOCATION_A] for [TRUSTED_PERSON_1].",
        }).ok,
        true
      )
      assert.equal(scanForSensitiveData(SAMPLE_INTAKE).ok, true)
      assert.ok(validateRedTeamIntake(SAMPLE_INTAKE))
    }
  )

  await check(
    "Failure engine grades Profile 1 (multi-vendor 2-of-3 without independent descriptor backup) accurately",
    async () => {
      const audit = evaluateCustodyArchitecture({
        ...SAMPLE_INTAKE,
        multisigAndMetadata: "multisig_descriptor_missing_or_with_seed",
        recoveryProof: "tested_partial_only",
        passphraseHandling: "separated_physical_or_encrypted",
        familyContinuity: "zero_secret_written_playbook",
      })
      const metadata = audit.findings.find(
        (f) => f.scenarioId === "metadata_lockout"
      )
      const vendor = audit.findings.find(
        (f) => f.scenarioId === "vendor_supply_chain"
      )
      assert.equal(metadata.grade, "CRITICAL_FAIL")
      assert.ok(metadata.reasonCodes.includes("MULTISIG_DESCRIPTOR_SPOF"))
      assert.equal(vendor.grade, "FRAGILE")
      assert.ok(vendor.reasonCodes.includes("MULTI_VENDOR_INTEROP_RISK"))
    }
  )

  await check(
    "Failure engine grades Profile 2 (single HW wallet + metal BIP39 in 1 location + memorized passphrase) accurately",
    async () => {
      const audit = evaluateCustodyArchitecture({
        rootSecret: "bip39_plus_passphrase",
        hardwareEnvironment: "single_hardware_wallet",
        verificationAndNode: "third_party_or_vendor_server",
        targetednessAndSupplyChain: "shipped_home_visible_items",
        multisigAndMetadata: "singlesig_simple",
        backupDistribution: "single_location",
        passphraseHandling: "memorized_only",
        recoveryProof: "never_tested",
        familyContinuity: "none",
        trustedPerson: "non_technical_partner",
        additionalNotes: "",
      })
      for (const id of [
        "fire_physical_loss",
        "burglary_targetedness",
        "primary_holder_death",
        "passphrase_bitrot",
      ]) {
        const finding = audit.findings.find((f) => f.scenarioId === id)
        assert.equal(finding.grade, "CRITICAL_FAIL", `Expected CRITICAL_FAIL on ${id}`)
      }
    }
  )

  await check(
    "Failure engine grades Profile 3 (exchange beginner with zero restore drills) and routes to Signet practice",
    async () => {
      const audit = evaluateCustodyArchitecture({
        rootSecret: "exchange_or_custodial",
        hardwareEnvironment: "everyday_computer",
        verificationAndNode: "exchange_only",
        targetednessAndSupplyChain: "custodial_kyc_only",
        multisigAndMetadata: "singlesig_simple",
        backupDistribution: "none",
        passphraseHandling: "none",
        recoveryProof: "never_tested",
        familyContinuity: "none",
        trustedPerson: "no_designated_person",
        additionalNotes: "",
      })
      assert.equal(audit.overallVerdict, "CRITICAL_FAIL")
      assert.equal(audit.recommendedTargetTrack, "practice_first_signet")
      assert.equal(
        audit.findings.find((f) => f.scenarioId === "passphrase_bitrot").grade,
        "CRITICAL_FAIL"
      )
      assert.equal(
        audit.findings.find((f) => f.scenarioId === "primary_holder_death").grade,
        "CRITICAL_FAIL"
      )
    }
  )

  await check(
    "Failure engine grades Profile 4 (verified Bitcoin Core + Debian Vault/Node + OpenPGP + tested restore + family manual) PASS across all 6 scenarios",
    async () => {
      const audit = evaluateCustodyArchitecture({
        rootSecret: "bitcoin_core_gpg_wallet",
        hardwareEnvironment: "debian_vault_and_node",
        verificationAndNode: "own_verified_core_node",
        targetednessAndSupplyChain: "commodity_hardware_minimal_signal",
        multisigAndMetadata: "singlesig_simple",
        backupDistribution: "two_plus_locations",
        passphraseHandling: "separated_physical_or_encrypted",
        recoveryProof: "tested_full_clean_restore",
        familyContinuity: "zero_secret_written_playbook",
        trustedPerson: "non_technical_partner",
        additionalNotes: "",
      })
      assert.equal(audit.overallVerdict, "PASS")
      assert.equal(audit.recommendedTargetTrack, "harden_core_continuity")
      assert.equal(audit.findings.length, 6)
      for (const f of audit.findings) {
        assert.equal(f.grade, "PASS", `Expected PASS on ${f.scenarioId}`)
      }
    }
  )

  await check(
    "Fragility check evaluates cleanly and maps presets without errors",
    async () => {
      const res = evaluateFragilityCheck({
        custodyModel: "single_hw",
        backupFormat: "plaintext_bip39",
        backupLocations: "single",
        passphraseRisk: "memorized_only",
        restoreDrill: "never",
        nodeValidation: "third_party",
        targetedness: "shipped_hw_metal",
        familyPlan: "none_or_verbal",
      })
      assert.equal(res.riskLevel, "CRITICAL")
      assert.ok(res.blindSpots.length >= 2)
      assert.equal(res.presetIntake.recoveryProof, "never_tested")
    }
  )

  await check(
    "HMAC capability tokens verify valid tokens and reject tampered, expired, or wrong-secret tokens",
    async () => {
      const secret = "synthetic-hmac-secret-for-tests"
      const now = 1_700_000_000_000
      const token = await mintCapabilityToken(secret, {
        id: "testtoken12345",
        exp: now + 60_000,
        tier: "early_access",
      })
      const valid = await verifyCapabilityToken(secret, token, now)
      assert.deepEqual(valid, {
        id: "testtoken12345",
        exp: now + 60_000,
        tier: "early_access",
      })

      assert.equal(await verifyCapabilityToken("wrong-secret", token, now), null)
      assert.equal(
        await verifyCapabilityToken(secret, token, now + 120_000),
        null
      )
      const tampered = token.slice(0, -4) + "AAAA"
      assert.equal(await verifyCapabilityToken(secret, tampered, now), null)
    }
  )

  await check(
    "Video catalog resolves canonical guide URLs without broken paths",
    async () => {
      const target = resolveVideoOrGuideUrl("iso_verification")
      assert.equal(
        target.url,
        "https://btcpavao.com/bitcoin-core/debian-images/verification/"
      )
      assert.equal(target.isVideo, false)
    }
  )

  await check(
    "Worker /api/red-team endpoints enforce origin, content-type, byte limit, token auth, privacy guard, rate limit, and server-side audit",
    async () => {
      const secret = "synthetic-worker-token-secret"
      const token = await mintCapabilityToken(secret, {
        id: "workercheck01",
        exp: Date.now() + 86_400_000,
        tier: "blueprint",
      })

      let rateAllowed = true
      const env = {
        APP_ORIGIN: "https://btcpavao.com",
        TURNSTILE_SECRET_KEY: "synthetic",
        RED_TEAM_TOKEN_SECRET: secret,
        GEMINI_API_KEY: "synthetic-gemini-key",
        RED_TEAM_LIMITER: {
          limit: async () => ({ success: rateAllowed }),
        },
        ASK_PAVAO_LIMITER: { limit: async () => ({ success: true }) },
        ASK_PAVAO_EMAIL: { send: async () => ({ messageId: "mock" }) },
      }

      const handle = createAskPavaoHandler({
        redTeam: {
          generateFollowups: async () => [...SAMPLE_FOLLOWUP_QUESTIONS],
          generateBlueprint: async () => SAMPLE_BLUEPRINT_PACK,
        },
      })

      const callApi = (pathname, body, overrides = {}) =>
        handle(
          new Request(`https://btcpavao.com${pathname}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Origin: env.APP_ORIGIN,
              "CF-Connecting-IP": "198.51.100.42",
              ...overrides.headers,
            },
            body: typeof body === "string" ? body : JSON.stringify(body),
          }),
          env
        )

      // Origin & content-type & body-limit checks
      assert.equal(
        (
          await callApi(
            "/api/red-team/verify-token",
            { token },
            { headers: { Origin: "https://evil.example" } }
          )
        ).status,
        403
      )
      assert.equal(
        (
          await callApi(
            "/api/red-team/verify-token",
            { token },
            { headers: { "Content-Type": "text/plain" } }
          )
        ).status,
        415
      )
      assert.equal(
        (
          await callApi(
            "/api/red-team/verify-token",
            '{"token":"' + "x".repeat(34000) + '"}'
          )
        ).status,
        413
      )

      // Invalid token rejected
      assert.equal(
        (await callApi("/api/red-team/verify-token", { token: "RT1.bad.sig" }))
          .status,
        401
      )

      // Valid verify-token
      const verifyResp = await callApi("/api/red-team/verify-token", { token })
      assert.equal(verifyResp.status, 200)
      assert.equal(verifyResp.headers.get("Cache-Control"), "no-store")
      assert.equal((await verifyResp.json()).tier, "blueprint")

      // Privacy guard blocks sensitive input on /followups
      const sensitiveResp = await callApi("/api/red-team/followups", {
        token,
        intake: {
          ...SAMPLE_INTAKE,
          additionalNotes: "abandon ability able about above absent",
        },
      })
      assert.equal(sensitiveResp.status, 422)

      // Valid /followups recomputes deterministic audit server-side
      const followupsResp = await callApi("/api/red-team/followups", {
        token,
        intake: SAMPLE_INTAKE,
      })
      assert.equal(followupsResp.status, 200)
      const followupsData = await followupsResp.json()
      assert.equal(followupsData.deterministicAudit.overallVerdict, "CRITICAL_FAIL")
      assert.ok(followupsData.questions.length >= 3)

      // Valid /blueprint returns deterministic audit + 3 documents
      const blueprintResp = await callApi("/api/red-team/blueprint", {
        token,
        intake: SAMPLE_INTAKE,
        followUpAnswers: [
          {
            id: "q_descriptor_spof",
            answer: "[TRUSTED_PERSON_1] does not have independent access yet.",
          },
        ],
      })
      assert.equal(blueprintResp.status, 200)
      const blueprintData = await blueprintResp.json()
      assert.equal(blueprintData.deterministicAudit.overallVerdict, "CRITICAL_FAIL")
      assert.equal(blueprintData.blueprint.audit.scenarioAnalyses.length, 6)

      // Rate limit enforcement
      rateAllowed = false
      const limitedResp = await callApi("/api/red-team/verify-token", { token })
      assert.equal(limitedResp.status, 429)

      // Zero console.* in worker/red-team*.ts
      for (const file of [
        "worker/red-team.ts",
        "worker/red-team-ai.ts",
        "worker/red-team-token.ts",
      ]) {
        const src = await readFile(file, "utf8")
        assert.ok(!/console\./.test(src), `Found console.* in ${file}`)
      }
    }
  )

  await check(
    "Public /bitcoin-core/red-team/ removes $129 paywall, hides RT1 behind ?operator=1, and exposes free 6-scenario audit + /work-with-me/ bridge",
    async () => {
      const pageSrc = await readFile("src/red-team/red-team-page.tsx", "utf8")
      assert.ok(!pageSrc.includes("$129"), "src/red-team/red-team-page.tsx must not contain $129")
      assert.ok(
        !pageSrc.includes("OPENNODE_CHECKOUT_URL"),
        "src/red-team/red-team-page.tsx must not reference OPENNODE_CHECKOUT_URL"
      )
      assert.ok(
        pageSrc.includes('params.get("operator") === "1"') &&
          pageSrc.includes('window.location.hash === "#operator"'),
        "Operator RT1 gate must check ?operator=1 or #operator"
      )

      const fragSrc = await readFile(
        "src/components/custody-fragility-check.tsx",
        "utf8"
      )
      assert.ok(!fragSrc.includes("$129"), "custody-fragility-check.tsx must not mention $129")

      let builtHtml = null
      try {
        builtHtml = await readFile("dist/bitcoin-core/red-team/index.html", "utf8")
      } catch {
        // Optional when run before build; asserted whenever dist/ exists.
      }
      if (builtHtml) {
        assert.ok(!builtHtml.includes("$129"), "Built /bitcoin-core/red-team/ must not contain $129")
        assert.ok(
          !builtHtml.includes("Enter operator RT1 access token"),
          "Built /bitcoin-core/red-team/ must hide RT1 token form in default public HTML"
        )
        assert.ok(
          builtHtml.includes("Fire or single-location physical destruction") &&
            builtHtml.includes("Metadata, derivation path, and descriptor lockout"),
          "Built /bitcoin-core/red-team/ must render the 6 deterministic scenarios immediately"
        )
        assert.ok(
          builtHtml.includes("/bitcoin-core/self-custody/") &&
            builtHtml.includes("/bitcoin-core/debian-images/") &&
            builtHtml.includes("/work-with-me/#diagnostic") &&
            builtHtml.includes("/work-with-me/#private-vault"),
          "Built /bitcoin-core/red-team/ must include self-guided and /work-with-me/ bridge links"
        )
      }
    }
  )

  console.log(`\n${checks} Red-Team architecture, security, and Worker checks passed.`)
} finally {
  await rm(dir, { recursive: true, force: true })
}
