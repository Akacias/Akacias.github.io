# vikmanis.eu

| To change | Open |
|---|---|
| Colours, page width, menu, links, intro texts, order of groups | `src/settings.yaml` |
| A work | `src/content/works/<name>/index.md` |
| The About text | `src/pages/about.md` |
| The Music by style list | `src/music/tracks.yaml`, with the mp3 files beside it |
| Pictures behind the main pages | `src/images/` |

## Add a work

1. Run `npm run new -- "Title of the work"`. This makes a folder in `src/content/works`. The folder name becomes the address, for example `vikmanis.eu/title-of-the-work`.
2. Put `background.jpg` in the folder, along with any score pages (`score/`), photos (`gallery/`), mp3 or mp4 files.
3. Edit `index.md`. Remove `draft: true` to publish.

The lists, filters and "Next" links update themselves. To put a work on the home page, add `selected: 6`; the number sets the order.

## Where a work appears

- `sections: [music]` puts it under All works on the Music page, in the group named by `category`. A new category makes a new group and filter.
- `highlight: 5` also shows it with a picture under Selected pieces; the number sets the order.
- A work with an `audio` block gets a play button on the Music page by itself. Its tracks play in order in the large player at the top.
- `sections: [games-media]` puts it on the Games & Media page. `[games-media, music]` does both.
- A track for Music by style needs only its mp3 in `src/music` and one line in `tracks.yaml`.

## Blocks

`blocks` is the content of a work's page, from top to bottom. Reorder them freely.

```yaml
blocks:
  - type: video
    file: film.mp4          # or  youtube: gaSmnoK44jg  or  vimeo: 123456
    poster: ./still.jpg
  - type: audio             # own player with waveform; keeps playing between pages
    tracks:
      - { title: First part, file: first.mp3 }
  - type: layers            # visitors switch loops on and off
    layers:
      - { title: Drums, file: drums.mp3 }
      - { title: Voices, file: voices.mp3, on: false }
  - type: score             # every picture in score/, by file name
  - type: gallery           # every picture in gallery/
  - type: image
    image: ./sketch.jpg
    alt: What the picture shows
  - type: text
    text: A paragraph between two blocks.
  - type: soundcloud
    url: https://soundcloud.com/...
```

Every block also takes `heading`, `caption`, `size` (`small`, `medium`, `wide`, `full`) and `align` (`left`, `center`, `right`).

## Other options for a work

- `translation: My furrow` shows the title in English under the original.
- `notation: true` shows a black-on-white background as white on black.
- `position: 50% 30%` chooses which part of the background stays visible.
- `accent: "#ff6a5c"` gives the page its own colour.
- `cover: ./cover.jpg` uses a different picture in lists.
- `lettering: ./title.jpg` shows drawn lettering (white on black) as the title.
- `companion` links two works that belong together.

## Preview and publish

`npm install` once, then `npm run dev` to preview. `npm run build` checks everything and stops with a message if a file is missing. Pushing to `main` on GitHub publishes the site.
