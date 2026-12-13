import { readFile } from 'node:fs/promises';
import { MPEGDecoder } from 'mpg123-decoder';

const cache = new Map<string, Promise<{ peaks: number[]; seconds: number } | null>>();

// One file at a time: a long recording takes a lot of memory once unpacked.
let queue: Promise<unknown> = Promise.resolve();

/** Reads an mp3 while the site is built and returns its waveform. Other formats get a plain bar. */
export function waveform(folder: string, file: string, bars = 200) {
  if (!file.endsWith('.mp3') || /^https?:/.test(file)) return Promise.resolve(null);
  const path = `src/${folder}/${file}`;
  if (!cache.has(path)) {
    const result = queue.then(() => read(path, bars));
    queue = result.catch(() => null);
    cache.set(path, result);
  }
  return cache.get(path)!;
}

async function read(path: string, bars: number) {
  const decoder = new MPEGDecoder();
  await decoder.ready;
  const { channelData, samplesDecoded, sampleRate } = decoder.decode(new Uint8Array(await readFile(path)));
  decoder.free();
  const step = Math.max(1, Math.floor(samplesDecoded / bars));
  const peaks = Array.from({ length: bars }, (_, i) => {
    let sum = 0;
    for (let s = i * step; s < (i + 1) * step; s++) sum += (channelData[0][s] ?? 0) ** 2;
    return Math.sqrt(sum / step);
  });
  const top = Math.max(...peaks, 1e-6);
  return { peaks: peaks.map((p) => +(p / top).toFixed(2)), seconds: samplesDecoded / sampleRate };
}
