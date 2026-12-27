# Nikhil Goud Nathi · portfolio

The site at [nikhilnathi.vercel.app](https://nikhilnathi.vercel.app). Plain HTML, CSS and JavaScript. There is no build step and nothing to install. Smooth scrolling and the scroll animations use GSAP and Lenis, kept in `assets/vendor/` so the site loads nothing from other servers.

## Pages

| File | What it is |
|---|---|
| `index.html` | Main page: name and introduction, what I have done, what I studied, what I work with, then the projects by category with ShortsSmith first, then contact. Pictures only, no videos. |
| `shortssmith.html` | Everything about ShortsSmith: the product, the numbers, demo videos, how a video gets made, the hard parts. |
| `project.html?p=<id>` | One page per project, in the same layout: summary, demo video, my part, what is in it. |

Every inner page has a "Back to main page" link at the top and the bottom.

## Editing

- **Projects** are all in `assets/projects.js`. Categories show in the order of the `CATS` list and projects in the order they are written, so keep the strongest first. Add an entry and it appears on the main page and gets its own page. Put its demo video at `assets/video/<id>.mp4` and its picture at `assets/img/<id>.jpg`. Delete an entry to take a project off the site.
- **ShortsSmith demo videos** are the `.clip` buttons in `shortssmith.html`. The four there now are placeholders. To swap one, put the new clip at `assets/video/ss-<name>.mp4` with a still at `assets/img/ss-<name>.jpg` and change the two file names in that button.
- **Experience and education** are the two `class="xp"` lists in `index.html`.
- **Numbers** such as registered users are written in `index.html` and `shortssmith.html`. Search for `class="stats"`. A number with `data-count` counts up when it scrolls into view; change both the attribute and the text.
- **Look** (colours, fonts, spacing) is in `assets/site.css`. The colours are the variables at the top.
- **Motion** is in `assets/site.js`: the intro counter, the sheet that wipes between pages, smooth scrolling, the scroll animations and the pointer dot. With JavaScript off, or with the reduced-motion setting on, the pages show everything without animation.
- **Résumé** is `resume.pdf`. Replace the file to update it.

## Preview on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Vercel serves the repository as it is: framework preset "Other", no build command, output directory left empty.
