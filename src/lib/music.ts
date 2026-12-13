import { load } from 'js-yaml';
import raw from '../music/tracks.yaml?raw';

const files = import.meta.glob<string>('../music/*.{mp3,m4a,ogg,wav}', { eager: true, query: '?url', import: 'default' });

/** The tracks in src/music/tracks.yaml, each with its address on the site. */
export const styleTracks = (load(raw) as { title: string; file: string; note?: string }[]).map((t) => {
  const url = files[`../music/${t.file}`];
  if (!url) throw new Error(`tracks.yaml asks for "${t.file}", but it is not in src/music`);
  return { ...t, url };
});
