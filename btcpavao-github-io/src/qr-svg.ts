// Minimal ISO/IEC 18004 Byte-mode QR Code encoder (Versions 1-10, Error Correction L).
// Zero external dependencies; renders crisp vector QR modules locally in the browser.

const GF_EXP = new Uint8Array(512)
const GF_LOG = new Uint8Array(256)

{
  let x = 1
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x
    GF_LOG[x] = i
    x <<= 1
    if (x & 0x100) x ^= 0x11d
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255]
}

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0
  return GF_EXP[GF_LOG[a] + GF_LOG[b]]
}

function rsGeneratorPoly(ecLength: number): number[] {
  let poly = [1]
  for (let i = 0; i < ecLength; i++) {
    const next = new Array<number>(poly.length + 1).fill(0)
    const factor = GF_EXP[i]
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j]
      next[j + 1] ^= gfMul(poly[j], factor)
    }
    poly = next
  }
  return poly
}

function rsComputeEc(data: readonly number[], ecLength: number): number[] {
  const gen = rsGeneratorPoly(ecLength)
  const buf = new Array<number>(data.length + ecLength).fill(0)
  for (let i = 0; i < data.length; i++) buf[i] = data[i]
  for (let i = 0; i < data.length; i++) {
    const lead = buf[i]
    if (lead === 0) continue
    for (let j = 0; j < gen.length; j++) {
      buf[i + j] ^= gfMul(gen[j], lead)
    }
  }
  return buf.slice(data.length)
}

type VersionSpec = {
  version: number
  ecPerBlock: number
  blocks: readonly (readonly [count: number, dataCw: number])[]
  align: readonly number[]
}

const VERSION_SPECS: readonly VersionSpec[] = [
  { version: 1, ecPerBlock: 7, blocks: [[1, 19]], align: [] },
  { version: 2, ecPerBlock: 10, blocks: [[1, 34]], align: [6, 18] },
  { version: 3, ecPerBlock: 15, blocks: [[1, 55]], align: [6, 22] },
  { version: 4, ecPerBlock: 20, blocks: [[1, 80]], align: [6, 26] },
  { version: 5, ecPerBlock: 26, blocks: [[1, 108]], align: [6, 30] },
  { version: 6, ecPerBlock: 18, blocks: [[2, 68]], align: [6, 34] },
  { version: 7, ecPerBlock: 20, blocks: [[2, 78]], align: [6, 22, 38] },
  { version: 8, ecPerBlock: 24, blocks: [[2, 97]], align: [6, 24, 42] },
  { version: 9, ecPerBlock: 30, blocks: [[2, 116]], align: [6, 26, 46] },
  { version: 10, ecPerBlock: 18, blocks: [[2, 68], [2, 69]], align: [6, 28, 50] },
]

function totalDataCodewords(spec: VersionSpec): number {
  return spec.blocks.reduce((sum, [count, cw]) => sum + count * cw, 0)
}

function chooseSpec(byteCount: number): VersionSpec {
  for (const spec of VERSION_SPECS) {
    const countBits = spec.version <= 9 ? 8 : 16
    const maxBytes = Math.floor((totalDataCodewords(spec) * 8 - 4 - countBits) / 8)
    if (byteCount <= maxBytes) return spec
  }
  throw new RangeError(`QR payload exceeds Version 10 capacity (${byteCount} bytes)`)
}

function bchFormatBits(mask: number): number {
  const data = (0b01 << 3) | (mask & 7) // Error Correction Level L = 01
  let d = data << 10
  for (let i = 4; i >= 0; i--) {
    if ((d >> (i + 10)) & 1) d ^= 0x537 << i
  }
  return ((data << 10) | d) ^ 0x5412
}

function bchVersionBits(version: number): number {
  let d = version << 12
  for (let i = 5; i >= 0; i--) {
    if ((d >> (i + 12)) & 1) d ^= 0x1f25 << i
  }
  return (version << 12) | d
}

function buildCodewords(bytes: Uint8Array, spec: VersionSpec): number[] {
  const dataCapacity = totalDataCodewords(spec)
  const bits: number[] = []
  const pushBits = (value: number, width: number) => {
    for (let i = width - 1; i >= 0; i--) bits.push((value >> i) & 1)
  }

  pushBits(0b0100, 4) // Byte mode
  pushBits(bytes.length, spec.version <= 9 ? 8 : 16)
  for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8)

  const maxBits = dataCapacity * 8
  pushBits(0, Math.min(4, maxBits - bits.length))
  while (bits.length % 8 !== 0) bits.push(0)

  const dataCw: number[] = []
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0
    for (let b = 0; b < 8; b++) val = (val << 1) | bits[i + b]
    dataCw.push(val)
  }
  const pads = [0xec, 0x11]
  for (let i = 0; dataCw.length < dataCapacity; i++) dataCw.push(pads[i % 2])

  const dataBlocks: number[][] = []
  const ecBlocks: number[][] = []
  let offset = 0
  for (const [count, cw] of spec.blocks) {
    for (let b = 0; b < count; b++) {
      const slice = dataCw.slice(offset, offset + cw)
      offset += cw
      dataBlocks.push(slice)
      ecBlocks.push(rsComputeEc(slice, spec.ecPerBlock))
    }
  }

  const out: number[] = []
  const maxDataLen = Math.max(...dataBlocks.map((b) => b.length))
  for (let i = 0; i < maxDataLen; i++) {
    for (const block of dataBlocks) if (i < block.length) out.push(block[i])
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (const block of ecBlocks) out.push(block[i])
  }
  return out
}

function createTemplate(spec: VersionSpec) {
  const size = 17 + 4 * spec.version
  const modules: boolean[][] = Array.from({ length: size }, () => new Array<boolean>(size).fill(false))
  const isFunc: boolean[][] = Array.from({ length: size }, () => new Array<boolean>(size).fill(false))

  const setFunc = (r: number, c: number, val: boolean) => {
    modules[r][c] = val
    isFunc[r][c] = true
  }

  const drawFinder = (top: number, left: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = top + dr
        const c = left + dc
        if (r < 0 || r >= size || c < 0 || c >= size) continue
        const inCore = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6
        const dark =
          inCore &&
          (dr === 0 ||
            dr === 6 ||
            dc === 0 ||
            dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4))
        setFunc(r, c, dark)
      }
    }
  }

  drawFinder(0, 0)
  drawFinder(0, size - 7)
  drawFinder(size - 7, 0)

  for (let i = 8; i < size - 8; i++) {
    setFunc(6, i, i % 2 === 0)
    setFunc(i, 6, i % 2 === 0)
  }

  for (const r of spec.align) {
    for (const c of spec.align) {
      if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) {
        continue
      }
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1
          setFunc(r + dr, c + dc, dark)
        }
      }
    }
  }

  setFunc(size - 8, 8, true) // Dark module

  // Reserve format info areas
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      isFunc[8][i] = true
      isFunc[i][8] = true
    }
  }
  for (let i = 0; i < 8; i++) isFunc[8][size - 1 - i] = true
  for (let i = 0; i < 7; i++) isFunc[size - 1 - i][8] = true

  // Version info for >= 7
  if (spec.version >= 7) {
    const vBits = bchVersionBits(spec.version)
    for (let i = 0; i < 18; i++) {
      const bit = ((vBits >> i) & 1) === 1
      const a = Math.floor(i / 3)
      const b = size - 11 + (i % 3)
      setFunc(a, b, bit)
      setFunc(b, a, bit)
    }
  }

  return { size, modules, isFunc }
}

function drawFormat(modules: boolean[][], size: number, mask: number) {
  const bits = bchFormatBits(mask)
  for (let i = 0; i <= 5; i++) modules[i][8] = ((bits >> i) & 1) === 1
  modules[7][8] = ((bits >> 6) & 1) === 1
  modules[8][8] = ((bits >> 7) & 1) === 1
  modules[8][7] = ((bits >> 8) & 1) === 1
  for (let i = 9; i < 15; i++) modules[8][14 - i] = ((bits >> i) & 1) === 1

  for (let i = 0; i < 8; i++) modules[8][size - 1 - i] = ((bits >> i) & 1) === 1
  for (let i = 8; i < 15; i++) modules[size - 15 + i][8] = ((bits >> i) & 1) === 1
}

function maskCondition(mask: number, r: number, c: number): boolean {
  switch (mask) {
    case 0: return (r + c) % 2 === 0
    case 1: return r % 2 === 0
    case 2: return c % 3 === 0
    case 3: return (r + c) % 3 === 0
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0
    default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
  }
}

function penaltyScore(modules: boolean[][], size: number): number {
  let score = 0
  for (let r = 0; r < size; r++) {
    let runColor = modules[r][0]
    let runLen = 1
    for (let c = 1; c < size; c++) {
      if (modules[r][c] === runColor) {
        runLen++
      } else {
        if (runLen >= 5) score += 3 + (runLen - 5)
        runColor = modules[r][c]
        runLen = 1
      }
    }
    if (runLen >= 5) score += 3 + (runLen - 5)
  }
  for (let c = 0; c < size; c++) {
    let runColor = modules[0][c]
    let runLen = 1
    for (let r = 1; r < size; r++) {
      if (modules[r][c] === runColor) {
        runLen++
      } else {
        if (runLen >= 5) score += 3 + (runLen - 5)
        runColor = modules[r][c]
        runLen = 1
      }
    }
    if (runLen >= 5) score += 3 + (runLen - 5)
  }
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const m = modules[r][c]
      if (m === modules[r][c + 1] && m === modules[r + 1][c] && m === modules[r + 1][c + 1]) {
        score += 3
      }
    }
  }
  return score
}

export function encodeQrMatrix(text: string): boolean[][] {
  const bytes = new TextEncoder().encode(text)
  const spec = chooseSpec(bytes.length)
  const codewords = buildCodewords(bytes, spec)
  const { size, modules, isFunc } = createTemplate(spec)

  let bitIndex = 0
  const totalBits = codewords.length * 8
  let upward = true
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let vert = 0; vert < size; vert++) {
      const r = upward ? size - 1 - vert : vert
      for (let j = 0; j < 2; j++) {
        const c = right - j
        if (isFunc[r][c]) continue
        let bit = false
        if (bitIndex < totalBits) {
          bit = ((codewords[bitIndex >> 3] >> (7 - (bitIndex & 7))) & 1) === 1
          bitIndex++
        }
        modules[r][c] = bit
      }
    }
    upward = !upward
  }

  let bestMask = 0
  let bestScore = Infinity
  let bestGrid = modules

  for (let mask = 0; mask < 8; mask++) {
    const grid = modules.map((row, r) =>
      row.map((cell, c) => (isFunc[r][c] ? cell : cell !== maskCondition(mask, r, c)))
    )
    drawFormat(grid, size, mask)
    const score = penaltyScore(grid, size)
    if (score < bestScore) {
      bestScore = score
      bestMask = mask
      bestGrid = grid
    }
  }

  void bestMask
  return bestGrid
}
