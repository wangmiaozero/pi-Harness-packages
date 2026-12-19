/** Check the WebP canvas without decoding a potentially large image. */
export const MAX_PREVIEW_BYTES = 4 * 1024 * 1024

export function assertScreenshot(data, label = 'preview.webp') {
  const invalid = () => { throw new Error(`${label} must be a landscape WebP screenshot up to 4 MiB`) }
  if (!data || data.length < 25 || data.length > MAX_PREVIEW_BYTES ||
      data.toString('latin1', 0, 4) !== 'RIFF' || data.readUInt32LE(4) + 8 !== data.length ||
      data.toString('latin1', 8, 12) !== 'WEBP') invalid()
  let width, height
  for (let pos = 12; pos + 8 <= data.length;) {
    const kind = data.toString('latin1', pos, pos + 4)
    const size = data.readUInt32LE(pos + 4)
    pos += 8
    if (pos + size > data.length) invalid()
    if (kind === 'VP8L' && size >= 5 && data[pos] === 0x2f) {
      const bits = data.readUInt32LE(pos + 1)
      width = (bits & 0x3fff) + 1
      height = ((bits >>> 14) & 0x3fff) + 1
      break
    }
    if (kind === 'VP8 ' && size >= 10 && data.readUIntBE(pos + 3, 3) === 0x9d012a) {
      width = data.readUInt16LE(pos + 6) & 0x3fff
      height = data.readUInt16LE(pos + 8) & 0x3fff
      break
    }
    pos += size + (size & 1)
  }
  if (!width || !height || height <= 1 || width <= height) invalid()
}
