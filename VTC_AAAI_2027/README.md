# VTC project page

Standalone academic project page for **Importance-Distortion Optimized Video Token Codec for Efficient Video MLLMs**, AAAI 2027.

The site is plain HTML, CSS, and JavaScript. All figures and the favicon are included locally. It has no build step, external font, runtime CDN, or dependency on the parent research repository.

## Preview

Set `ROOT` to this directory's absolute path:

```bash
export ROOT=/absolute/path/to/project_page_vtc
python -m http.server 8000 --directory "$ROOT"
```

Open `http://localhost:8000`. Opening `index.html` directly also works; clipboard behavior depends on the browser.

## Edit

- `index.html`: content, authors, figures, tables, and citation.
- `styles.css`: responsive layout and visual style.
- `script.js`: empty publication resource URLs, result tabs, figure dialog, and citation copying.
- `assets/`: self-contained figures cropped from the supplied manuscript; see `assets/README.md` for provenance.

The Paper, Supplementary, Code, and arXiv values in `resourceLinks` are intentionally empty. Their rendered links point to `./`, returning to the project page. Fill these values when the resources become public.

## Publication target

- Repository: `CarefreeSun/CarefreeSun.github.io`
- Branch: `master`
- Directory: `VTC_AAAI_2027/`
- URL: `https://carefreesun.github.io/VTC_AAAI_2027/`

Copy this directory's contents into the target project directory. Keep asset paths relative. The page needs no changes to the personal site's theme or configuration.

The BibTeX entry includes the supplied author order, title, venue, and year. It intentionally omits proceedings volume, pages, DOI, and resource URLs that are not available yet.
