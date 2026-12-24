# Nikhil Nathi: portfolio

The source of [nikhilnathi.vercel.app](https://nikhilnathi.vercel.app). One page: ShortsSmith first, then the other projects, each with a real screen recording.

## How it is built

Plain HTML, CSS and a small script in `index.html`. No framework, no build step, no trackers and no requests to other sites.

```
index.html        the whole page; project cards are rendered from the `projects` array near the bottom
assets/video/     ShortsSmith sample clips (ss-*.mp4) and one screen recording per project
assets/img/       poster frames for the videos
assets/fonts/     Archivo (SIL Open Font License), self-hosted
resume.pdf
```

Recordings play only while they are on screen, and show normal video controls instead when the visitor has asked for reduced motion.

## Changing it

- **Add or edit a project:** edit its entry in the `projects` array. `repo` is the public repository name; leave it out for a private repository and the card shows "Code on request" instead of a dead link.
- **Replace a recording:** drop `assets/video/<id>.mp4` (H.264, no audio, under about 2 MB) and a poster at `assets/img/<id>.jpg`.
- **Figures in the red band** are typed by hand in `index.html`. Update the "as of" date when you change them.

## Run it locally

```bash
python3 -m http.server 8000
```

## Deploy

Vercel, framework preset "Other", no build command, output directory at the repository root.
