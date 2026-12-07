import {
  checklistKey,
  requiredChecks,
  type LearningRequirements,
} from "./curriculum-learning"

type SyncLesson = LearningRequirements & {
  id: string
  slug: string
  status: string
  verification: string
  optional?: boolean
  checklist?: string[]
  explanation?: string[]
}

export type CurriculumSyncState = {
  completionMarks: ReadonlySet<string>
  checklistItems: ReadonlySet<string>
  lastAvailableSlug: string | null
  imagesSelected: boolean
}

export type DecodedCurriculumSyncState = {
  completionMarks: Set<string>
  checklistItems: Set<string>
  lastAvailableSlug: string | null
  imagesSelected: boolean
}

const SYNC_PREFIX = "BCP1."
const FORMAT_VERSION = 1

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = ""
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i])
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "")
}

function base64UrlToBytes(input: string): Uint8Array | null {
  if (!/^[A-Za-z0-9_-]+$/.test(input)) return null
  const padded = input.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (input.length % 4)) % 4)
  try {
    const binary = atob(padded)
    const out = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i)
    return out
  } catch {
    return null
  }
}

function crc16Ccitt(bytes: readonly number[]): number {
  let crc = 0xffff
  for (const byte of bytes) {
    crc ^= (byte & 0xff) << 8
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc & 0x8000) !== 0 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
    }
  }
  return crc
}

function pushVarint(target: number[], value: bigint) {
  let v = value
  while (v >= 0x80n) {
    target.push(Number((v & 0x7fn) | 0x80n))
    v >>= 7n
  }
  target.push(Number(v))
}

function readVarint(bytes: Uint8Array, offset: number): { value: bigint; nextOffset: number } | null {
  let result = 0n
  let shift = 0n
  let pos = offset
  while (pos < bytes.length) {
    const byte = bytes[pos++]
    result |= BigInt(byte & 0x7f) << shift
    if ((byte & 0x80) === 0) return { value: result, nextOffset: pos }
    shift += 7n
    if (shift > 63n) return null
  }
  return null
}

export function encodeCurriculumSyncCode(
  lessons: readonly SyncLesson[],
  state: CurriculumSyncState
): string {
  const maskByteCount = Math.ceil(lessons.length / 8)
  const completedBits = new Array<number>(maskByteCount).fill(0)
  const partials: Array<{ lessonIndex: number; checkMask: bigint }> = []

  lessons.forEach((lesson, lessonIndex) => {
    if (state.completionMarks.has(lesson.id)) {
      completedBits[lessonIndex >> 3] |= 1 << (lessonIndex & 7)
      return
    }
    const keys = requiredChecks(lesson)
    let checkMask = 0n
    keys.forEach((key, checkIndex) => {
      if (state.checklistItems.has(key)) checkMask |= 1n << BigInt(checkIndex)
    })
    if (checkMask !== 0n) partials.push({ lessonIndex, checkMask })
  })

  const lastIndex = state.lastAvailableSlug
    ? lessons.findIndex((lesson) => lesson.slug === state.lastAvailableSlug)
    : -1
  const hasLast = lastIndex >= 0 && lastIndex < 255
  const flags = (state.imagesSelected ? 1 : 0) | (hasLast ? 2 : 0)

  const payload: number[] = [
    FORMAT_VERSION,
    flags,
    hasLast ? lastIndex : 255,
    ...completedBits,
    partials.length,
  ]
  for (const part of partials) {
    payload.push(part.lessonIndex)
    pushVarint(payload, part.checkMask)
  }

  const crc = crc16Ccitt([lessons.length & 0xff, (lessons.length >> 8) & 0xff, ...payload])
  payload.push((crc >> 8) & 0xff, crc & 0xff)

  return SYNC_PREFIX + bytesToBase64Url(Uint8Array.from(payload))
}

function extractToken(rawInput: string): string | null {
  const trimmed = rawInput.trim()
  if (!trimmed) return null
  if (trimmed.startsWith(SYNC_PREFIX)) return trimmed.slice(SYNC_PREFIX.length)
  try {
    const url = new URL(trimmed, "https://btcpavao.com")
    const param = url.searchParams.get("sync")?.trim()
    if (param && param.startsWith(SYNC_PREFIX)) return param.slice(SYNC_PREFIX.length)
  } catch {
    return null
  }
  return null
}

export function decodeCurriculumSyncCode(
  lessons: readonly SyncLesson[],
  rawInput: string
): DecodedCurriculumSyncState | null {
  const token = extractToken(rawInput)
  if (!token) return null
  const bytes = base64UrlToBytes(token)
  if (!bytes) return null

  const primary = decodeSyncPayload(lessons, bytes)
  if (primary) return primary

  // Backward compatibility: allow v4.3 (98-lesson) sync tokens to import cleanly into Wave 2 (102 lessons).
  const preWave2Lessons = lessons.filter(
    (lesson) =>
      ![
        "utxo-labels-and-tor-privacy",
        "hw-migration-clean-break",
        "hw-migration-staged-utxos",
        "hw-migration-decommission",
      ].includes(lesson.id)
  )
  if (preWave2Lessons.length !== lessons.length && preWave2Lessons.length > 0) {
    return decodeSyncPayload(preWave2Lessons, bytes)
  }

  return null
}

function decodeSyncPayload(
  lessons: readonly SyncLesson[],
  bytes: Uint8Array
): DecodedCurriculumSyncState | null {
  const maskByteCount = Math.ceil(lessons.length / 8)
  const headerLength = 3 + maskByteCount + 1
  if (bytes.length < headerLength + 2) return null

  const payloadLength = bytes.length - 2
  const expectedCrc = (bytes[payloadLength] << 8) | bytes[payloadLength + 1]
  const actualCrc = crc16Ccitt([
    lessons.length & 0xff,
    (lessons.length >> 8) & 0xff,
    ...bytes.subarray(0, payloadLength),
  ])
  if (actualCrc !== expectedCrc) return null

  if (bytes[0] !== FORMAT_VERSION) return null
  const flags = bytes[1]
  if ((flags & ~0x03) !== 0) return null
  const imagesSelected = (flags & 1) !== 0
  const hasLast = (flags & 2) !== 0
  const lastIndex = bytes[2]

  let lastAvailableSlug: string | null = null
  if (hasLast) {
    if (lastIndex >= lessons.length) return null
    lastAvailableSlug = lessons[lastIndex].slug
  } else if (lastIndex !== 255) {
    return null
  }

  const completionMarks = new Set<string>()
  const checklistItems = new Set<string>()

  for (let i = 0; i < lessons.length; i++) {
    const isComplete = (bytes[3 + (i >> 3)] & (1 << (i & 7))) !== 0
    if (!isComplete) continue
    const lesson = lessons[i]
    completionMarks.add(lesson.id)
    for (const key of requiredChecks(lesson)) checklistItems.add(key)
    for (let c = 0; c < (lesson.checklist?.length ?? 0); c++) {
      checklistItems.add(checklistKey(lesson.id, c))
    }
  }

  const partialCount = bytes[3 + maskByteCount]
  if (partialCount > lessons.length) return null
  let offset = headerLength
  for (let p = 0; p < partialCount; p++) {
    if (offset >= payloadLength) return null
    const lessonIndex = bytes[offset++]
    if (lessonIndex >= lessons.length) return null
    const parsedMask = readVarint(bytes, offset)
    if (!parsedMask) return null
    offset = parsedMask.nextOffset
    const lesson = lessons[lessonIndex]
    const keys = requiredChecks(lesson)
    keys.forEach((key, checkIndex) => {
      if ((parsedMask.value & (1n << BigInt(checkIndex))) !== 0n) {
        checklistItems.add(key)
      }
    })
  }

  if (offset !== payloadLength) return null

  return {
    completionMarks,
    checklistItems,
    lastAvailableSlug,
    imagesSelected,
  }
}

export function createCurriculumSyncUrl(currentHref: string, syncCode: string): string {
  const url = new URL(currentHref, "https://btcpavao.com")
  url.pathname = "/bitcoin-core/self-custody/"
  url.search = ""
  url.hash = ""
  url.searchParams.set("sync", syncCode)
  return url.toString()
}

export function mergeCurriculumSyncState(
  current: CurriculumSyncState,
  incoming: DecodedCurriculumSyncState
): DecodedCurriculumSyncState {
  return {
    completionMarks: new Set([...current.completionMarks, ...incoming.completionMarks]),
    checklistItems: new Set([...current.checklistItems, ...incoming.checklistItems]),
    lastAvailableSlug: incoming.lastAvailableSlug ?? current.lastAvailableSlug,
    imagesSelected: current.imagesSelected || incoming.imagesSelected,
  }
}
