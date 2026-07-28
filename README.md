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
│   ├── sue-vid1-frame.png   # hero poster frames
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
2. **All asset references are relative with no leading slash** — `video/sue-vid1.mp4`,
   never `/video/sue-vid1.mp4` or `../video/sue-vid1.mp4`.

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
