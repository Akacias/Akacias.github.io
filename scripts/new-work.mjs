// npm run new -- "Title of the work"
import { mkdir, writeFile, access } from 'node:fs/promises';
const title = process.argv.slice(2).join(' ').trim();
if (!title) { console.error('Give the work a title:  npm run new -- "Title of the work"'); process.exit(1); }
const slug = title.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dir = `src/content/works/${slug}`;
if (await access(dir).then(() => true, () => false)) { console.error(`${dir} already exists.`); process.exit(1); }
await mkdir(`${dir}/score`, { recursive: true });
await mkdir(`${dir}/gallery`);
await writeFile(`${dir}/index.md`, `---
title: ${JSON.stringify(title)}
year: ${new Date().getFullYear()}
summary: One sentence that says what it is.
sections: [music]               # games-media, music, or both
category: Choir                 # the group under All works
background: ./background.jpg    # add this picture to the folder
draft: true                     # remove this line to publish
facts:
  - { label: For, text: Mixed choir }
blocks: []
---

The text about the work.
`);
console.log(`Made ${dir}\nAdd background.jpg to that folder, then edit index.md.`);
