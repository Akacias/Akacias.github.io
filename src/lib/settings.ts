import { load } from 'js-yaml';
import type { ImageMetadata } from 'astro';
import raw from '../settings.yaml?raw';

export const settings = load(raw) as any;

const images = import.meta.glob<ImageMetadata>('../images/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
export function siteImage(name: string): ImageMetadata {
  const found = images[`../images/${name}`];
  if (!found) throw new Error(`settings.yaml asks for the picture "${name}", but it is not in src/images`);
  return found;
}
