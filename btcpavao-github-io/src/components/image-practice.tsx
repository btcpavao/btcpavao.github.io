import type { ReactNode } from "react"
import { ArrowRight, Download, ExternalLink, LockKeyhole, Network, Repeat2 } from "lucide-react"
import { ZoomableImage } from "@/components/zoomable-image"
import type { ImagePractice } from "@/curriculum/image-practice"
import { capturesFor } from "@/curriculum/practice-captures"

export function PracticeFigures({ slug, step }: { slug: string; step?: string }) {
  const captures = capturesFor(slug, step)
  if (!captures.length) return null
  return (
    <div className="practice-figures">
      {captures.map(({ src, fullSrc, alt, caption, context, width, height }) => (
        <figure key={src} className="practice-capture">
          <ZoomableImage
            src={src}
            fullSrc={fullSrc}
            alt={alt}
            width={width}
            height={height}
            style={{
              aspectRatio: `${width} / ${height}`,
              maxWidth: `min(100%, ${width}px)`,
            }}
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <span className="practice-capture__context">{context}</span>
            <span>{caption}</span>
            <a href={fullSrc ?? src} aria-label={"Full size: " + alt}>Full size</a>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function PracticeLinks({ links }: Pick<ImagePractice, "links">) {
  if (!links?.length) return null
  return (
    <ul className="image-practice-links">
      {links.map(({ href, label, download }) => {
        const Icon = download ? Download : href.startsWith("/") ? ArrowRight : ExternalLink
        return (
          <li key={href}>
            <a href={href} download={download}>{label}<Icon aria-hidden="true" size={14} /></a>
          </li>
        )
      })}
    </ul>
  )
}

export function PracticeRole({ role }: Pick<ImagePractice, "role">) {
  const Icon = role === "Vault" ? LockKeyhole : role === "Node" ? Network : Repeat2
  return <span className="practice-role"><Icon aria-hidden="true" size={16} />{role}</span>
}

export function ImagePracticeNote({ note, slug, step, children }: { note?: ImagePractice; slug: string; step?: string; children?: ReactNode }) {
  if (!note) return <PracticeFigures slug={slug} step={step} />
  return (
    <aside className="image-practice-note" aria-label={note.title}>
      <p className="image-practice-role"><PracticeRole role={note.role} /></p>
      <h3>{note.title}</h3>
      {note.instructions.map(line => <p key={line}>{line}</p>)}
      {children}
      <PracticeFigures slug={slug} step={step} />
      {note.result && <p className="image-practice-outcome"><strong>Check your result.</strong> {note.result}</p>}
      <PracticeLinks links={note.links} />
    </aside>
  )
}

export function PracticeSetupChoice({ images, onChange }: { images: boolean; onChange: (images: boolean) => void }) {
  return (
    <div className="practice-setup-choice" role="radiogroup" aria-labelledby="practice-setup-title">
      <p id="practice-setup-title" className="practice-setup-choice__title">Choose your setup</p>
      <div>
        <label><input type="radio" name="practice-setup" checked={!images} onChange={() => onChange(false)} />Bitcoin Core on Debian</label>
        <label><input type="radio" name="practice-setup" checked={images} onChange={() => onChange(true)} />Vault &amp; Node</label>
      </div>
      <p>
        Reference commands and the downloadable Regtest lab target Bitcoin Core 31.1+; Vault v1.0.1 and Node v1.0.0 interface captures run Bitcoin Core 32.1.
      </p>
      {images && <p>Browse the examples with <strong>Next example</strong>. Confirm a result after you reproduce it on your own practice setup.</p>}
    </div>
  )
}
