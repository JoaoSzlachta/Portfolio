const GRADIENTS: ReadonlyArray<readonly [number, number]> = [
  [1, 1],
  [-1, 1],
  [1, -1],
  [-1, -1],
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
];

function fade(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function lerp(a: number, b: number, t: number): number {
  return a + t * (b - a);
}

function buildPermutationTable(seed: number): Uint8Array {
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) {
    p[i] = i;
  }
  let state = seed >>> 0;
  for (let i = 255; i > 0; i--) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = p[i];
    p[i] = p[j];
    p[j] = tmp;
  }
  const perm = new Uint8Array(512);
  for (let i = 0; i < 512; i++) {
    perm[i] = p[i & 255];
  }
  return perm;
}

export class PerlinNoise2D {
  private readonly perm: Uint8Array;

  constructor(seed = 42) {
    this.perm = buildPermutationTable(seed);
  }

  sample(x: number, y: number): number {
    const xi = Math.floor(x) & 255;
    const yi = Math.floor(y) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);

    const u = fade(xf);
    const v = fade(yf);

    const aa = this.perm[this.perm[xi] + yi] % 8;
    const ab = this.perm[this.perm[xi] + yi + 1] % 8;
    const ba = this.perm[this.perm[xi + 1] + yi] % 8;
    const bb = this.perm[this.perm[xi + 1] + yi + 1] % 8;

    const dotAA = GRADIENTS[aa][0] * xf + GRADIENTS[aa][1] * yf;
    const dotBA = GRADIENTS[ba][0] * (xf - 1) + GRADIENTS[ba][1] * yf;
    const dotAB = GRADIENTS[ab][0] * xf + GRADIENTS[ab][1] * (yf - 1);
    const dotBB = GRADIENTS[bb][0] * (xf - 1) + GRADIENTS[bb][1] * (yf - 1);

    return lerp(lerp(dotAA, dotBA, u), lerp(dotAB, dotBB, u), v);
  }
}
