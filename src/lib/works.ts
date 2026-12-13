import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { settings } from './settings';

export type Work = CollectionEntry<'works'>;
export type Section = 'games-media' | 'music';

// Works without a number for a year ("In development") come first, works with no year last.
const when = (w: Work) => (typeof w.data.year === 'number' ? w.data.year : w.data.year ? 9999 : 0);

/** Every published work, newest first. Drafts appear only in the local preview. */
export async function allWorks(): Promise<Work[]> {
  const works = await getCollection('works', ({ data }) => import.meta.env.DEV || !data.draft);
  return works.sort((a, b) => when(b) - when(a) || a.data.title.localeCompare(b.data.title, 'lv'));
}

export const inSection = (works: Work[], section: Section) => works.filter((w) => w.data.sections.includes(section));

/** Groups in the order set in settings.yaml; categories not listed there follow. */
export function byCategory(works: Work[]) {
  const names = new Set<string>([...settings.categories, ...works.map((w) => w.data.category!)]);
  return [...names].map((name) => ({ name, works: works.filter((w) => w.data.category === name) })).filter((g) => g.works.length);
}

const media = import.meta.glob<string>('../content/works/*/**/*.{mp3,m4a,ogg,wav,mp4,webm}', { eager: true, query: '?url', import: 'default' });
const pictures = import.meta.glob<ImageMetadata>('../content/works/*/{score,gallery}/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });

/** Turns "theme.mp3" into its address on the site. Full web addresses pass through. */
export function mediaUrl(work: string, file: string): string {
  if (/^https?:/.test(file)) return file;
  const found = media[`../content/works/${work}/${file}`];
  if (!found) throw new Error(`The work "${work}" asks for the file "${file}", but it is not in its folder`);
  return found;
}

/** All pictures in a work's score/ or gallery/ folder, in file-name order. */
export function picturesIn(work: string, folder: 'score' | 'gallery'): ImageMetadata[] {
  const start = `../content/works/${work}/${folder}/`;
  return Object.keys(pictures)
    .filter((path) => path.startsWith(start))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
    .map((path) => pictures[path]);
}

/** What a visitor will find on the page, for the list of works. */
export function offers(work: Work): string[] {
  const types = new Set(work.data.blocks.map((b) => b.type));
  return [
    types.has('video') && 'Video',
    (types.has('audio') || types.has('soundcloud') || types.has('layers')) && 'Audio',
    types.has('score') && 'Score',
  ].filter((x): x is string => !!x);
}
