# Nikhil Nathi · portfolio

The site at [nikhilnathi.vercel.app](https://nikhilnathi.vercel.app). Plain HTML, CSS and a little JavaScript. There is no build step and nothing to install.

## Pages

| File | What it is |
|---|---|
| `index.html` | Main page: introduction, ShortsSmith, the projects grouped into categories, about and contact. It shows pictures only, no videos. |
| `shortssmith.html` | The ShortsSmith case study, with the videos the product generated. |
| `project.html?p=<id>` | One page per project, with a recording of it running. |

## Editing

- **Projects** are all in `assets/projects.js`. Add an entry there and it appears on the main page under its category and gets its own page. Put its recording at `assets/video/<id>.mp4` and its picture at `assets/img/<id>.jpg`.
- **Categories** are the `CATS` list at the top of the same file.
- **Numbers** such as registered users are written in `index.html` and `shortssmith.html`. Search for `class="facts"`.
- **Look** (colours, fonts, spacing) is in `assets/site.css`. The colours for light and dark are the variables at the top.
- **Résumé** is `resume.pdf`. Replace the file to update it.

## Preview on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Vercel serves the repository as it is: framework preset "Other", no build command, output directory left empty.
