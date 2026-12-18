const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;
const PNG_COLOR_CHANNELS: Record<number, number> = {
  0: 1,
  2: 3,
  3: 1,
  4: 2,
  6: 4,
};
const PNG_ALLOWED_BIT_DEPTHS: Readonly<Record<number, readonly number[]>> = {
  0: [1, 2, 4, 8, 16],
  2: [8, 16],
  3: [1, 2, 4, 8],
  4: [8, 16],
  6: [8, 16],
};

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

export function computeCrc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (const byte of bytes) {
    c = CRC32_TABLE[(c ^ byte) & 0xff]! ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

export type ParsedPngStructure = {
  idats: Uint8Array[];
  idatBytes: number;
  expectedScanlines: number;
  stride: number;
};

type PngIhdr = { bitDepth: number; colorType: number };

function isAsciiLetter(byte: number): boolean {
  return (byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122);
}

function parsePngIhdr(input: {
  raw: Uint8Array;
  view: DataView;
  dataStart: number;
  width: number;
  height: number;
}): PngIhdr | null {
  const { raw, view, dataStart, width, height } = input;
  if (
    view.getUint32(dataStart, false) !== width ||
    view.getUint32(dataStart + 4, false) !== height
  ) {
    return null;
  }
  const bitDepth = raw[dataStart + 8]!;
  const colorType = raw[dataStart + 9]!;
  const allowedDepths = PNG_ALLOWED_BIT_DEPTHS[colorType];
  const valid =
    allowedDepths !== undefined &&
    allowedDepths.includes(bitDepth) &&
    raw[dataStart + 10] === 0 &&
    raw[dataStart + 11] === 0 &&
    raw[dataStart + 12] === 0;
  return valid ? { bitDepth, colorType } : null;
}

type PngChunkScan = {
  ihdr: PngIhdr | null;
  seenPlte: boolean;
  endedIdat: boolean;
  seenIend: boolean;
  idats: Uint8Array[];
  idatBytes: number;
};

function scanPngPostIhdrChunk(
  input: {
    raw: Uint8Array;
    type: string;
    firstTypeByte: number;
    dataStart: number;
    dataEnd: number;
    len: number;
  },
  state: PngChunkScan,
): boolean {
  const { raw, type, firstTypeByte, dataStart, dataEnd, len } = input;
  const ihdr = state.ihdr!;
  if (type === "IHDR") return false;
  if (type === "PLTE") {
    if (
      state.seenPlte ||
      state.idats.length > 0 ||
      ihdr.colorType === 0 ||
      ihdr.colorType === 4 ||
      len === 0 ||
      len % 3 !== 0 ||
      len > 768
    ) {
      return false;
    }
    if (ihdr.colorType === 3 && len / 3 > 1 << ihdr.bitDepth) return false;
    state.seenPlte = true;
    return true;
  }
  if (type === "IDAT") {
    if (state.endedIdat) return false;
    state.idats.push(raw.subarray(dataStart, dataEnd));
    state.idatBytes += len;
    return true;
  }
  if (state.idats.length > 0) state.endedIdat = true;
  if (type === "IEND") {
    if (len !== 0) return false;
    state.seenIend = true;
    return true;
  }
  return (firstTypeByte & 0x20) !== 0;
}

function scanPngChunk(
  input: {
    raw: Uint8Array;
    view: DataView;
    off: number;
    width: number;
    height: number;
  },
  state: PngChunkScan,
): number | null {
  const { raw, view, off, width, height } = input;
  if (state.seenIend || off + 12 > raw.byteLength) return null;
  const len = view.getUint32(off, false);
  const dataStart = off + 8;
  const dataEnd = dataStart + len;
  if (dataEnd + 4 > raw.byteLength) return null;
  const b0 = raw[off + 4]!;
  const b1 = raw[off + 5]!;
  const b2 = raw[off + 6]!;
  const b3 = raw[off + 7]!;
  if (
    !isAsciiLetter(b0) ||
    !isAsciiLetter(b1) ||
    !isAsciiLetter(b2) ||
    !isAsciiLetter(b3)
  ) {
    return null;
  }
  const crcOk =
    computeCrc32(raw.subarray(off + 4, dataEnd)) ===
    view.getUint32(dataEnd, false);
  if (!crcOk) return null;
  const type = String.fromCharCode(b0, b1, b2, b3);
  if (!state.ihdr) {
    if (type !== "IHDR" || len !== 13) return null;
    state.ihdr = parsePngIhdr({ raw, view, dataStart, width, height });
    return state.ihdr ? dataEnd + 4 : null;
  }
  return scanPngPostIhdrChunk(
    { raw, type, firstTypeByte: b0, dataStart, dataEnd, len },
    state,
  )
    ? dataEnd + 4
    : null;
}

export function parsePngStructure(
  raw: Uint8Array,
  expected: { width: number; height: number; maxDecodedBytes?: number },
): ParsedPngStructure | null {
  if (
    expected.width <= 0 ||
    expected.height <= 0 ||
    raw.byteLength < 33 ||
    !PNG_SIG.every((b, i) => raw[i] === b)
  ) {
    return null;
  }
  const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const state: PngChunkScan = {
    ihdr: null,
    seenPlte: false,
    endedIdat: false,
    seenIend: false,
    idats: [],
    idatBytes: 0,
  };
  let off = 8;
  while (off < raw.byteLength) {
    const next = scanPngChunk(
      { raw, view, off, width: expected.width, height: expected.height },
      state,
    );
    if (next === null) return null;
    off = next;
  }
  if (!state.ihdr || !state.seenIend || state.idats.length === 0) return null;
  if (state.ihdr.colorType === 3 && !state.seenPlte) return null;
  const channels = PNG_COLOR_CHANNELS[state.ihdr.colorType]!;
  const stride =
    1 + Math.ceil((expected.width * channels * state.ihdr.bitDepth) / 8);
  const expectedScanlines = expected.height * stride;
  if (
    !Number.isSafeInteger(expectedScanlines) ||
    expectedScanlines <= 0 ||
    (expected.maxDecodedBytes !== undefined &&
      expectedScanlines > expected.maxDecodedBytes)
  ) {
    return null;
  }
  return {
    idats: state.idats,
    idatBytes: state.idatBytes,
    expectedScanlines,
    stride,
  };
}

export function pngScanlines({
  expectedScanlines,
  stride,
}: ParsedPngStructure) {
  let total = 0;
  return {
    accept(bytes: Uint8Array): boolean {
      if (total + bytes.byteLength > expectedScanlines) return false;
      const remainder = total % stride;
      const firstFilter = remainder === 0 ? 0 : stride - remainder;
      for (let i = firstFilter; i < bytes.byteLength; i += stride) {
        if (bytes[i]! > 4) return false;
      }
      total += bytes.byteLength;
      return true;
    },
    complete: () => total === expectedScanlines,
  };
}
