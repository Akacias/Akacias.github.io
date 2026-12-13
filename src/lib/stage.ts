// What the large player on the Music page needs to know about each recording.
import { getImage } from 'astro:assets';
import { mediaUrl, type Work } from './works';
import { waveform } from './peaks';
import { drawing } from './sound';

/** Every recording in a work's audio blocks, in order. */
export async function recordings(work: Work) {
  const { title, summary, background, position, notation, accent, blocks } = work.data;
  const files = blocks.flatMap((b) => (b.type === 'audio' ? b.tracks : []));
  if (!files.length) return [];
  const picture = (await getImage({ src: background, width: Math.min(background.width, 2200), format: 'webp' })).src;
  return Promise.all(files.map(async (t) => ({
    title: t.title, note: title === t.title ? summary : title, href: `/${work.id}`,
    url: mediaUrl(work.id, t.file), wave: await waveform(`content/works/${work.id}`, t.file),
    picture, position, notation, accent: accent ?? '',
  })));
}
export type Recording = Awaited<ReturnType<typeof recordings>>[number];

/** `parts` are the other recordings of the same work: its one button also stands for them. */
export const attributes = (t: Recording, label = t.title, parts: Recording[] = []) => ({
  'data-url': t.url, 'data-title': t.title, 'data-work': t.note, 'data-href': t.href, 'data-picture': t.picture,
  'data-accent': t.accent, 'data-wave': t.wave ? drawing(t.wave.peaks) : '',
  ...(parts.length && { 'data-label': label, 'data-parts': parts.map((p) => p.url).join('|') }),
});
