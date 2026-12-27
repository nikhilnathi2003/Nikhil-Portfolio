# Nikhil Goud Nathi · portfolio

The site at [nikhilnathi.vercel.app](https://nikhilnathi.vercel.app). Plain HTML, CSS and JavaScript. There is no build step and nothing to install. Smooth scrolling and the scroll animations use GSAP and Lenis, kept in `assets/vendor/` so the site loads nothing from other servers.

## Pages

| File | What it is |
|---|---|
| `index.html` | Main page: introduction, ShortsSmith, the projects grouped into categories, about and contact. It shows pictures only, no videos. |
| `shortssmith.html` | The ShortsSmith case study: what it is, the numbers, how a video gets made, and the hard parts. |
| `project.html?p=<id>` | One page per project, with a recording of it running. |

## Editing

- **Projects** are all in `assets/projects.js`. Add an entry there and it appears on the main page under its category and gets its own page. Put its recording at `assets/video/<id>.mp4` and its picture at `assets/img/<id>.jpg`.
- **Categories** are the `CATS` list at the top of the same file.
- **Numbers** such as registered users are written in `index.html` and `shortssmith.html`. Search for `class="stats"`. A number with `data-count` counts up when it scrolls into view; change both the attribute and the text.
- **Look** (colours, fonts, spacing) is in `assets/site.css`. The colours are the variables at the top.
- **Motion** is in `assets/site.js`. With JavaScript off, or with the reduced-motion setting on, the pages show everything without animation.
- **Résumé** is `resume.pdf`. Replace the file to update it.

## Preview on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Vercel serves the repository as it is: framework preset "Other", no build command, output directory left empty.
