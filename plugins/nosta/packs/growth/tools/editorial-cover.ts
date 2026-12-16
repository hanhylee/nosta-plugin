// Deterministic axonometric editorial cover plates rendered at 2x resolution
// and averaged into a 1200x750 warm-ink indexed PNG. Zero external dependencies.
import * as zlib from "node:zlib";

export const COVER_MOTIFS = [
  "bridge",
  "review",
  "fork",
  "court",
  "steps",
  "tower",
  "branches",
  "arcade",
  "missing",
  "columns",
  "path",
] as const;

export type CoverMotif = (typeof COVER_MOTIFS)[number];

export type CoverRenderResult = {
  cover: string;
  alt: string;
  motif: CoverMotif;
  bytes: number;
};

type Vec2 = readonly [number, number];
type Vec3 = readonly [number, number, number];
type CoverCanvas = { pixels: Buffer };
type PngRaster = { bytes: Buffer };
type PngChunkInput = { key: string; data: Buffer };
type ScanlineSpan = { y: number; x0: number; x1: number; tone: number };
type BlockSpec = {
  x: number;
  y: number;
  z: number;
  a: number;
  b: number;
  c: number;
};
type GateSpec = { x: number; y: number; z: number; b: number };
type StairsSpec = { x: number; y: number; z: number; n: number; b: number };
type PlinthSpec = { x: number; y: number; a: number; b: number };
type LineSpec = { a: Vec2; b: Vec2; ink?: number; width?: number };

const COVER_W = 1200;
const COVER_H = 750;
const SCALE_W = COVER_W * 2;
const SCALE_H = COVER_H * 2;

const MOTIF_DESCRIPTIONS: Record<CoverMotif, string> = {
  bridge: "Two stone portals joined by a bridge carrying a single block.",
  review: "Three sample blocks beside a stepped inspection gate.",
  fork: "A staircase and a path of blocks leading to separate arches.",
  court: "A central block inside two courtyard walls with a single gate.",
  steps: "Three parallel staircases with different numbers of steps.",
  tower: "A stepped stone tower built from four aligned layers.",
  branches: "A path branching from one arch toward two matching portals.",
  arcade: "Three matching arches aligned on a common foundation.",
  missing: "Eight blocks on a square grid with the ninth block set aside.",
  columns: "Five stone columns of different heights on a shared base.",
  path: "Two runs of stepping stones joined by a raised gateway.",
};

const CRC32_TABLE = buildCrc32Table();

function buildCrc32Table(): Uint32Array {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
}

export function computeCrc32(data: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i += 1) {
    c = (CRC32_TABLE[(c ^ (data[i] ?? 0)) & 0xff] ?? 0) ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngCrc32(chunk: PngChunkInput): number {
  const native = (zlib as { crc32?: (buf: Uint8Array) => number }).crc32;
  return typeof native === "function"
    ? native(chunk.data) >>> 0
    : computeCrc32(chunk.data);
}

function project(point: Vec3): Vec2 {
  const [x, y, z] = point;
  return [SCALE_W / 2 + (x - y) * 74, SCALE_H * 0.57 + (x + y) * 39 - z * 86];
}

function drawLine(pixels: Buffer, spec: LineSpec): void {
  const ink = spec.ink ?? 90;
  const width = spec.width ?? 1;
  const dx = spec.b[0] - spec.a[0];
  const dy = spec.b[1] - spec.a[1];
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
  for (let i = 0; i <= steps; i += 1) {
    const x = Math.round(spec.a[0] + (dx * i) / steps);
    const y = Math.round(spec.a[1] + (dy * i) / steps);
    for (let j = -width; j <= width; j += 1) {
      if (y + j >= 0 && y + j < SCALE_H && x > width && x < SCALE_W - width) {
        const row = (y + j) * SCALE_W;
        pixels.fill(ink, row + x - width, row + x + width + 1);
      }
    }
  }
}

function fillScanlineSpan(pixels: Buffer, span: ScanlineSpan): void {
  const { y, x0, x1, tone } = span;
  if (y < 0 || y >= SCALE_H || x0 < 0 || x1 >= SCALE_W) {
    throw new Error("plate overflow");
  }
  pixels.fill(tone, y * SCALE_W + x0, y * SCALE_W + x1);
  if (tone < 230) {
    const offset = (((y - x0) % 9) + 9) % 9;
    for (let x = x0 + offset; x < x1; x += 9) {
      pixels[y * SCALE_W + x] = tone - 46;
    }
  }
}

function drawFace(
  pixels: Buffer,
  spec: { points: Vec3[]; tone: number },
): void {
  const projected = spec.points.map(project);
  const ys = projected.map((pt) => pt[1]);
  const minY = Math.ceil(Math.min(...ys));
  const maxY = Math.max(...ys);
  for (let y = minY; y < maxY; y += 1) {
    const edges: number[] = [];
    for (let i = 0; i < projected.length; i += 1) {
      const p0 = projected[i]!;
      const p1 = projected[(i + 1) % projected.length]!;
      if (p0[1] > y !== p1[1] > y) {
        edges.push(
          Math.round(p0[0] + ((p1[0] - p0[0]) * (y - p0[1])) / (p1[1] - p0[1])),
        );
      }
    }
    edges.sort((a, b) => a - b);
    for (let i = 0; i + 1 < edges.length; i += 2) {
      fillScanlineSpan(pixels, {
        y,
        x0: edges[i]!,
        x1: edges[i + 1]!,
        tone: spec.tone,
      });
    }
  }
  for (let i = 0; i < projected.length; i += 1) {
    drawLine(pixels, {
      a: projected[i]!,
      b: projected[(i + 1) % projected.length]!,
      ink: 79,
    });
  }
}

function drawBlock(pixels: Buffer, spec: BlockSpec): void {
  const { x, y, z, a, b, c } = spec;
  const X = x + a;
  const Y = y + b;
  const Z = z + c;
  drawFace(pixels, {
    points: [
      [x, Y, z],
      [X, Y, z],
      [X, Y, Z],
      [x, Y, Z],
    ],
    tone: 222,
  });
  drawFace(pixels, {
    points: [
      [X, y, z],
      [X, Y, z],
      [X, Y, Z],
      [X, y, Z],
    ],
    tone: 187,
  });
  drawFace(pixels, {
    points: [
      [x, y, Z],
      [X, y, Z],
      [X, Y, Z],
      [x, Y, Z],
    ],
    tone: 245,
  });
}

function buildGateEdge(y: number, spec: { z: number; b: number }): Vec2[] {
  const { z, b } = spec;
  const edge: Vec2[] = [
    [y, z],
    [y, z + 3],
    [y + b, z + 3],
    [y + b, z],
    [y + b - 0.48, z],
  ];
  for (let i = 0; i <= 36; i += 1) {
    const t = (Math.PI * i) / 36;
    edge.push([
      y + b / 2 + (b / 2 - 0.48) * Math.cos(t),
      z + 1.2 + 1.25 * Math.sin(t),
    ]);
  }
  edge.push([y + 0.48, z]);
  return edge;
}

function drawGate(pixels: Buffer, spec: GateSpec): void {
  const { x, y, z, b } = spec;
  const edge = buildGateEdge(y, { z, b });
  const front: Vec3[] = edge.map(([ey, ez]) => [x + 1, ey, ez]);
  drawFace(pixels, {
    points: edge.map(([ey, ez]) => [x, ey, ez]),
    tone: 224,
  });
  for (let i = 4; i < 24; i += 1) {
    const cur = edge[i]!;
    const next = edge[i + 1]!;
    drawFace(pixels, {
      points: [
        [x, cur[0], cur[1]],
        [x, next[0], next[1]],
        front[i + 1]!,
        front[i]!,
      ],
      tone: 208,
    });
  }
  drawFace(pixels, { points: front, tone: 194 });
  drawFace(pixels, {
    points: [
      [x, y + b, z],
      [x + 1, y + b, z],
      [x + 1, y + b, z + 3],
      [x, y + b, z + 3],
    ],
    tone: 222,
  });
  drawBlock(pixels, {
    x: x - 0.08,
    y: y - 0.08,
    z: z + 3,
    a: 1.16,
    b: b + 0.16,
    c: 0.16,
  });
}

function drawStairs(pixels: Buffer, spec: StairsSpec): void {
  const { x, y, z, n, b } = spec;
  for (let i = 0; i < n; i += 1) {
    drawBlock(pixels, {
      x: x + i * 0.45,
      y,
      z,
      a: 0.45,
      b,
      c: (n - i) * 0.22,
    });
  }
}

function drawPlinth(pixels: Buffer, spec: PlinthSpec): void {
  const { x, y, a, b } = spec;
  drawBlock(pixels, { x, y, z: -0.44, a, b, c: 0.3 });
  drawBlock(pixels, {
    x: x + 0.12,
    y: y + 0.12,
    z: -0.14,
    a: a - 0.24,
    b: b - 0.24,
    c: 0.14,
  });
}

function drawGridBackdrop(canvas: CoverCanvas): void {
  const { pixels } = canvas;
  for (const k of [-5, 0, 5]) {
    drawLine(pixels, {
      a: project([-9, k, 0]),
      b: project([9, k, 0]),
      ink: 218,
      width: 0,
    });
    drawLine(pixels, {
      a: project([k, -9, 0]),
      b: project([k, 9, 0]),
      ink: 218,
      width: 0,
    });
  }
  for (let i = 0; i < 540; i += 1) {
    const a = project([7.6 * Math.cos(i / 86), 7.6 * Math.sin(i / 86), 0]);
    const b = project([
      7.6 * Math.cos((i + 1) / 86),
      7.6 * Math.sin((i + 1) / 86),
      0,
    ]);
    drawLine(pixels, { a, b, ink: 210, width: 0 });
  }
  for (const x of [-4, 4]) {
    for (const y of [-3, 3]) {
      drawLine(pixels, {
        a: project([x, y, -1]),
        b: project([x, y, 4]),
        ink: 216,
        width: 0,
      });
    }
  }
}

const SCENES: Record<CoverMotif, (pixels: Buffer) => void> = {
  bridge(pixels) {
    drawPlinth(pixels, { x: -7, y: -3, a: 4, b: 6 });
    drawPlinth(pixels, { x: 3, y: -3, a: 4, b: 6 });
    drawBlock(pixels, { x: -5, y: -1, z: 0, a: 10, b: 2, c: 0.38 });
    for (const y of [-1, 0.82]) {
      drawBlock(pixels, { x: -5, y, z: 0.38, a: 10, b: 0.18, c: 0.4 });
    }
    drawGate(pixels, { x: -5.5, y: -1.8, z: 0, b: 3.6 });
    drawGate(pixels, { x: 4.5, y: -1.8, z: 0, b: 3.6 });
    drawBlock(pixels, { x: -0.6, y: -0.6, z: 0.38, a: 1.2, b: 1.2, c: 1.2 });
  },
  review(pixels) {
    drawPlinth(pixels, { x: -5, y: -5, a: 10, b: 10 });
    for (const k of [-3, 0, 3]) {
      drawBlock(pixels, { x: -3.7, y: k - 1, z: 0, a: 3, b: 2, c: 0.55 });
      drawBlock(pixels, {
        x: -3.3,
        y: k - 0.65,
        z: 0.55,
        a: 1.3,
        b: 1.3,
        c: 1.3,
      });
    }
    drawGate(pixels, { x: 0.2, y: -2, z: 0, b: 4 });
    drawStairs(pixels, { x: 1.3, y: -1.5, z: 0, n: 6, b: 3 });
  },
  fork(pixels) {
    drawPlinth(pixels, { x: -6, y: -4, a: 12, b: 8 });
    drawGate(pixels, { x: -4, y: -3.4, z: 0, b: 3 });
    drawStairs(pixels, { x: -2.8, y: -3, z: 0, n: 8, b: 2.2 });
    drawGate(pixels, { x: -4, y: 0.4, z: 0, b: 3 });
    drawBlock(pixels, { x: -2.8, y: 1, z: 0, a: 7, b: 1.8, c: 0.4 });
    for (let i = 0; i < 4; i += 1) {
      drawBlock(pixels, {
        x: -2 + i * 1.6,
        y: 1.35,
        z: 0.4,
        a: 1,
        b: 1,
        c: 1,
      });
    }
  },
  court(pixels) {
    drawPlinth(pixels, { x: -5, y: -5, a: 10, b: 10 });
    for (const k of [4, 2.9]) {
      drawBlock(pixels, { x: -k, y: -k, z: 0, a: 2 * k, b: 0.4, c: 1.35 });
      drawBlock(pixels, { x: -k, y: -k, z: 0, a: 0.4, b: 2 * k, c: 1.35 });
      drawBlock(pixels, { x: -k, y: k - 0.4, z: 0, a: 2 * k, b: 0.4, c: 1.35 });
      for (const y of [-k, 1.5]) {
        drawBlock(pixels, { x: k - 0.4, y, z: 0, a: 0.4, b: k - 1.5, c: 1.35 });
      }
    }
    drawBlock(pixels, { x: -1, y: -1, z: 0, a: 2, b: 2, c: 2.4 });
    drawGate(pixels, { x: 3.2, y: -1.5, z: 0, b: 3 });
  },
  steps(pixels) {
    drawPlinth(pixels, { x: -6, y: -4, a: 12, b: 8 });
    for (let i = 0; i < 3; i += 1) {
      const y = i * 2.4 - 3.4;
      drawBlock(pixels, { x: -4, y, z: 0, a: 2, b: 2, c: 1.1 + i * 0.66 });
      drawStairs(pixels, { x: -2, y, z: 0, n: 5 + i * 3, b: 2 });
    }
  },
  tower(pixels) {
    drawPlinth(pixels, { x: -4, y: -4, a: 8, b: 8 });
    for (let i = 0; i < 4; i += 1) {
      const s = 3.65 - i * 0.65;
      drawBlock(pixels, {
        x: -s,
        y: -s,
        z: i * 0.94,
        a: s * 2,
        b: s * 2,
        c: 0.7,
      });
      drawBlock(pixels, {
        x: -s - 0.1,
        y: -s - 0.1,
        z: i * 0.94 + 0.7,
        a: 2 * s + 0.2,
        b: 2 * s + 0.2,
        c: 0.24,
      });
    }
    drawStairs(pixels, { x: 3.5, y: -1, z: 0, n: 4, b: 2 });
  },
  branches(pixels) {
    drawPlinth(pixels, { x: -6, y: -4, a: 12, b: 8 });
    drawGate(pixels, { x: -4.7, y: -1.7, z: 0, b: 3.4 });
    drawBlock(pixels, { x: -3.7, y: -0.55, z: 0, a: 4, b: 1.1, c: 0.32 });
    drawBlock(pixels, { x: 0.3, y: -3, z: 0, a: 1, b: 6, c: 0.32 });
    for (const y of [-3, 1.9]) {
      drawBlock(pixels, { x: 1.3, y, z: 0, a: 2, b: 1.1, c: 0.32 });
      drawGate(pixels, { x: 3.3, y: y - 0.8, z: 0, b: 2.7 });
    }
  },
  arcade(pixels) {
    drawPlinth(pixels, { x: -6, y: -3, a: 12, b: 6 });
    for (const x of [-4.8, -0.5, 3.8]) {
      drawGate(pixels, { x, y: -2, z: 0, b: 4 });
    }
    drawStairs(pixels, { x: 5, y: -1.3, z: -0.44, n: 3, b: 2.6 });
  },
  missing(pixels) {
    drawPlinth(pixels, { x: -5, y: -5, a: 10, b: 10 });
    for (const y of [-4, -1, 2]) {
      for (const x of [-4, -1, 2]) {
        if (x !== 2 || y !== 2) {
          drawBlock(pixels, { x, y, z: 0, a: 2.2, b: 2.2, c: 1.35 });
        }
      }
    }
    drawBlock(pixels, { x: 5, y: 2, z: 0, a: 2.2, b: 2.2, c: 1.35 });
  },
  columns(pixels) {
    drawPlinth(pixels, { x: -6, y: -3, a: 12, b: 6 });
    const heights = [1.3, 2.7, 2.1, 3.35, 1.8];
    for (let i = 0; i < 5; i += 1) {
      const x = -5.4 + i * 2.3;
      const z = heights[i]!;
      drawBlock(pixels, { x, y: -1, z: 0, a: 1.7, b: 2, c: 0.3 });
      drawBlock(pixels, {
        x: x + 0.25,
        y: -0.75,
        z: 0.3,
        a: 1.2,
        b: 1.5,
        c: z,
      });
      drawBlock(pixels, { x, y: -1, z: z + 0.3, a: 1.7, b: 2, c: 0.16 });
    }
  },
  path(pixels) {
    drawPlinth(pixels, { x: -6, y: -4, a: 12, b: 8 });
    for (let i = 0; i < 5; i += 1) {
      drawBlock(pixels, {
        x: -5 + i * 1.6,
        y: -3,
        z: 0,
        a: 1.4,
        b: 1.4,
        c: 0.4 + i * 0.22,
      });
    }
    drawGate(pixels, { x: 2.6, y: -3.5, z: 0, b: 3 });
    drawBlock(pixels, { x: 3, y: -0.5, z: 0, a: 0.35, b: 3, c: 0.3 });
    for (let i = 0; i < 4; i += 1) {
      drawBlock(pixels, {
        x: 1 - i * 1.8,
        y: 1.6,
        z: 0,
        a: 1.5,
        b: 1.5,
        c: 0.48,
      });
    }
  },
};

function downsampleRaster(canvas: CoverCanvas): PngRaster {
  const { pixels } = canvas;
  const raster = Buffer.alloc((COVER_W + 1) * COVER_H);
  for (let y = 0; y < COVER_H; y += 1) {
    for (let x = 0; x < COVER_W; x += 1) {
      const idx = y * 2 * SCALE_W + x * 2;
      const sum =
        (pixels[idx] ?? 0) +
        (pixels[idx + 1] ?? 0) +
        (pixels[idx + SCALE_W] ?? 0) +
        (pixels[idx + SCALE_W + 1] ?? 0);
      raster[y * (COVER_W + 1) + 1 + x] = Math.round(sum / 4);
    }
  }
  return { bytes: raster };
}

function makePngChunk(chunk: PngChunkInput): Buffer {
  const buf = Buffer.alloc(chunk.data.length + 12);
  buf.writeUInt32BE(chunk.data.length, 0);
  buf.write(chunk.key, 4, "ascii");
  chunk.data.copy(buf, 8);
  buf.writeUInt32BE(
    pngCrc32({ key: chunk.key, data: buf.subarray(4, -4) }),
    buf.length - 4,
  );
  return buf;
}

function buildWarmInkPalette(): Buffer {
  const palette = Buffer.alloc(768);
  for (let i = 0; i < 256; i += 1) {
    const warmth = Math.min(1, (255 - i) / 45);
    palette.set(
      [Math.min(255, i + warmth * 13), i, Math.max(0, i - warmth * 21 - 3)],
      i * 3,
    );
  }
  return palette;
}

function encodeIndexedPng(raster: PngRaster): Buffer {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(COVER_W, 0);
  header.writeUInt32BE(COVER_H, 4);
  header[8] = 8;
  header[9] = 3;
  return Buffer.concat([
    Buffer.from("89504e470d0a1a0a", "hex"),
    makePngChunk({ key: "IHDR", data: header }),
    makePngChunk({ key: "PLTE", data: buildWarmInkPalette() }),
    makePngChunk({
      key: "IDAT",
      data: zlib.deflateSync(raster.bytes, { level: 9 }),
    }),
    makePngChunk({ key: "IEND", data: Buffer.alloc(0) }),
  ]);
}

function isCoverMotif(value: string): value is CoverMotif {
  return Object.hasOwn(SCENES, value);
}

export function selectCoverMotif(
  slug: string,
  requestedMotif?: string,
): CoverMotif {
  const requested = (requestedMotif ?? "").trim().toLowerCase();
  if (isCoverMotif(requested)) return requested;
  let hash = 0x811c9dc5;
  for (let i = 0; i < slug.length; i += 1) {
    hash ^= slug.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return COVER_MOTIFS[hash % COVER_MOTIFS.length] ?? "bridge";
}

export function renderCover(motif: CoverMotif): CoverRenderResult {
  if (!isCoverMotif(motif)) {
    throw new Error(`unknown editorial cover motif: ${motif}`);
  }
  const pixels = Buffer.alloc(SCALE_W * SCALE_H, 248);
  const canvas: CoverCanvas = { pixels };
  drawGridBackdrop(canvas);
  SCENES[motif](pixels);
  const png = encodeIndexedPng(downsampleRaster(canvas));
  return {
    cover: png.toString("base64"),
    alt: MOTIF_DESCRIPTIONS[motif],
    motif,
    bytes: png.byteLength,
  };
}
