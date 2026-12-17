import { useMemo } from "react"

import { encodeQrMatrix } from "@/qr-svg"

export function QrCodeSvg({
  value,
  caption,
  size = 104,
}: {
  value: string
  caption?: string
  size?: number
}) {
  const matrix = useMemo(() => encodeQrMatrix(value), [value])
  const count = matrix.length
  const quiet = 2
  const viewBoxSize = count + quiet * 2

  return (
    <figure className="inline-flex flex-col items-center gap-1.5 rounded-xl border border-border/70 bg-white p-2.5 text-neutral-900">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        role="img"
        aria-label={caption ? `QR code for ${caption}` : `QR code for ${value}`}
        shapeRendering="crispEdges"
      >
        <rect
          width={viewBoxSize}
          height={viewBoxSize}
          fill="#ffffff"
        />
        {matrix.map((row, r) =>
          row.map((cell, c) =>
            cell ? (
              <rect
                key={`${r}-${c}`}
                x={c + quiet}
                y={r + quiet}
                width={1}
                height={1}
                fill="#111111"
              />
            ) : null
          )
        )}
      </svg>
      {caption ? (
        <figcaption className="max-w-[140px] text-center text-[10px] leading-tight font-medium text-neutral-700">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
