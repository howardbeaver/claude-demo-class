# MyVideoPlayer

A single-page video portfolio: a hero video player with a thumbnail gallery below it.
Click any thumbnail to load and play that video in the hero area.

Built as plain HTML, CSS, and JavaScript — no framework, no build step.

## Project structure

```
claude-demo-class/
├── index.html          # the whole page
├── css/style.css       # all styling
├── js/script.js        # thumbnail → hero player logic
├── images/
│   └── background.jpg  # page background
├── posters/
│   ├── sue-vid1-thumb.png   # gallery thumbnails
│   ├── sue-vid1-frame.jpg   # hero poster frames, preloaded in index.html
│   └── ...
└── video/
    ├── sue-vid1.mp4
    ├── sue-vid2.mp4
    └── sue-vid3.mp4
```

The repository root is the web root. Vercel serves these files exactly as they sit
here, so nothing moves between local development and production.

## Path rules

Two rules keep this project working identically on macOS, on GitHub, and on Vercel:

1. **All filenames are lowercase with hyphens.** macOS filesystems are
   case-*insensitive*; the Linux servers behind Vercel are case-*sensitive*.
   `Video/Sue-Vid1.MP4` works on a Mac and returns a 404 in production.
2. **All asset references are relative — never absolute.** No path in this project
   begins with a `/`. A leading slash means "from the server root," which is a
   different place locally than it is on a host.

   Relative paths resolve from the file doing the referencing, so the two file
   types differ, and both are correct:

   | File | Reference | Why |
   | --- | --- | --- |
   | `index.html` | `video/sue-vid1.mp4` | HTML resolves from the page, which sits at the root |
   | `css/style.css` | `../images/background.jpg` | CSS `url()` resolves from the stylesheet, one level down |

## Adding more videos

Any MP4 added to `video/` must be **faststart** — its `moov` box has to sit at the
front of the file, before `mdat`. Many editors write `moov` last, which means a
browser cannot render a single frame until it has downloaded the entire file.
On a local disk that is instant and the problem is invisible; over a network the
video stalls and shows an empty frame.

To check and fix with ffmpeg:

```bash
ffmpeg -v error -i input.mp4 -c copy -movflags +faststart output.mp4
```

`-c copy` means nothing is re-encoded — it only relocates the index.

## Running locally

Serve over HTTP rather than double-clicking `index.html`, so local behavior matches
the server:

```bash
npx serve .
```

Then open the URL it prints (usually http://localhost:3000).

## Deploying

Push to GitHub, then import the repository at vercel.com. No build command and no
output directory are needed — it is a static site.
