import { nodeBuild, vaultBuild } from "../iso-releases"
export const DEBIAN_IMAGES_PATH = "/bitcoin-core/debian-images/"

export function DebianImagesNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      id="debian-images"
      className={`debian-images-notice ${compact ? "debian-images-notice--compact" : ""}`}
    >
      <div className="debian-images-notice__copy">
        <p className="debian-images-eyebrow">Available now · Vault and Node</p>
        <h2>Dedicated Debian GNU/Linux images for Bitcoin Core.</h2>
        <p>
          Both images are optimized for Bitcoin Core. Each gives a dedicated computer a
          minimal environment with just the tools it needs. The Vault and Node tools
          and build recipes are fully open source.
        </p>
        <p>
          <strong>Vault {vaultBuild.tag} stays offline.</strong> Use it to create your wallet,
          encrypt a backup with OpenPGP and sign payments. Its private session runs in
          memory and clears when you shut down.
        </p>
        <p>
          <strong>Node {nodeBuild.tag} stays online.</strong> Its watch-only wallet lets you check your balance
          and prepare a payment as a partially signed Bitcoin transaction (PSBT). Take the
          PSBT to Vault to sign it, then bring it back to Node to broadcast the payment.
        </p>
        <p>
          Vault {vaultBuild.tag} publishes source archives, SHA-256 checksums, and a signed
          OpenPGP manifest.{" "}
          {nodeBuild.signatureStatus === "pending"
            ? `Node ${nodeBuild.tag} (Release Candidate) currently publishes its source archive, provenance records, and SHA-256 checksum manifest, with the detached OpenPGP .asc signature issued upon final v0.1.0 promotion.`
            : `Node ${nodeBuild.tag} publishes source archives and signed checksums.`}{" "}
          Before writing your USB, verify every signed checksum manifest with my confirmed
          signing key, compare your ISO with its SHA-256 entry, and read the full verification status.
          Installing the online Node erases the selected disk. Start with a
          disposable wallet and prove a backup and restore before relying on it.
        </p>
        <div className="debian-notice-links">
          <a href={DEBIAN_IMAGES_PATH}>Downloads and verification →</a>
          <a href="/bitcoin-core/self-custody/?setup=vault-node#lesson/prepare-offline-signer">Follow the Vault and Node walkthrough →</a>
        </div>
      </div>
      <div className="debian-images-notice__art">
        <a
          className="debian-images-notice__debian"
          href="https://www.debian.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="debian-software-icon">
            <img src="/software/debian.svg" alt="" width="48" height="48" loading="lazy" decoding="async" />
          </span>
          <span>Debian GNU/Linux</span>
        </a>
        <img
          className="debian-images-notice__tux"
          src="/illustrations/tux-bitcoin.webp"
          alt="Linux Tux with the orange Bitcoin logo on his belly"
          width="600"
          height="670"
          loading="lazy"
          decoding="async"
        />
      </div>
    </aside>
  )
}
