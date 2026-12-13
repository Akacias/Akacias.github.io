export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** Only one thing on the site makes sound at a time. */
export function quiet(except: Element) {
  document.querySelectorAll('video-box, layer-mixer, player-bar').forEach((el) => el !== except && el.dispatchEvent(new Event('quiet')));
}

/** A waveform as one SVG line. */
export const drawing = (peaks: number[]) => peaks.map((p, i) => { const h = Math.max(1, p * 28); return `M${i * 3 + 1} ${30 - h}v${h * 2}`; }).join('');
