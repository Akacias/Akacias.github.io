import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const works = defineCollection({
  // One folder per work. The folder name is the page address.
  loader: glob({ pattern: '*/index.md', base: './src/content/works', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) => {
    // Every block can be placed: how wide, and on which side.
    const place = {
      size: z.enum(['small', 'medium', 'wide', 'full']).default('wide'),
      align: z.enum(['left', 'center', 'right']).default('left'),
      heading: z.string().optional(),
      caption: z.string().optional(),
    };
    const block = z.discriminatedUnion('type', [
      z.strictObject({ type: z.literal('text'), text: z.string(), ...place }),
      z.strictObject({
        type: z.literal('video'),
        title: z.string().optional(),
        file: z.string().optional(), // a file in the work's folder, or a full web address
        youtube: z.string().optional(),
        vimeo: z.string().optional(),
        poster: image().optional(),
        ...place,
      }).refine((v) => [v.file, v.youtube, v.vimeo].filter(Boolean).length === 1, 'A video needs exactly one of: file, youtube, vimeo'),
      z.strictObject({ type: z.literal('audio'), tracks: z.array(z.strictObject({ title: z.string(), file: z.string(), note: z.string().optional() })).min(1), ...place }),
      z.strictObject({ type: z.literal('layers'), intro: z.string().optional(), layers: z.array(z.strictObject({ title: z.string(), file: z.string(), on: z.boolean().default(true) })).min(2), ...place }),
      z.strictObject({ type: z.literal('soundcloud'), url: z.url(), title: z.string().optional(), ...place }),
      z.strictObject({ type: z.literal('score'), note: z.string().optional(), ...place }), // shows every image in the score/ folder
      z.strictObject({ type: z.literal('gallery'), ...place }), // shows every image in the gallery/ folder
      z.strictObject({ type: z.literal('image'), image: image(), alt: z.string(), ...place }),
    ]);

    return z.strictObject({
      title: z.string(),
      translation: z.string().optional(), // the title in English
      year: z.union([z.number().int(), z.string()]).optional(), // or words, such as "In development"
      summary: z.string(),
      sections: z.array(z.enum(['games-media', 'music'])).min(1),
      category: z.string().optional(), // the group under All works on the Music page
      facts: z.array(z.strictObject({ label: z.string(), text: z.string() })).default([]),
      background: image(),
      position: z.string().default('50% 50%'), // which part of the picture stays visible
      notation: z.boolean().default(false), // black-on-white score pages: shown as white on black
      cover: image().optional(), // picture for lists, if different from the background
      lettering: image().optional(), // hand-drawn title shown instead of typed text
      accent: z.string().optional(),
      highlight: z.number().optional(), // under Selected pieces on the Music page, in this order
      selected: z.number().optional(), // on the home page, in this order
      companion: z.strictObject({ work: z.string(), text: z.string() }).optional(),
      blocks: z.array(block).default([]),
      draft: z.boolean().default(false), // only visible in the local preview
    }).refine((w) => !w.sections.includes('music') || w.category, 'A work in the music section needs a category');
  },
});

export const collections = { works };
