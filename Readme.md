# Lonjezo Chingayipe, portfolio

Personal portfolio, built as plain static pages and hosted on GitHub Pages.

**Live site:** [lonjezano.github.io](https://lonjezano.github.io)

## How it is made

Plain HTML, CSS and JavaScript. No framework, no libraries and no requests to other sites. A small Node script writes the pages from one content file.

```
├── index.html            # Homepage (generated)
├── work/                 # One page per case (generated)
├── sitemap.xml           # Generated
├── assets/
│   ├── site.css          # Styles, edit directly
│   ├── site.js           # Demonstrations and email composer, edit directly
│   ├── fonts/            # Mona Sans and STIX Two Text, with their licences
│   └── img/          # Screenshots, logo.svg, icons and the share image
├── src/
│   ├── content.mjs       # Everything the site says
│   ├── demos.mjs         # Markup of the working demonstrations
│   └── build.mjs         # Page templates, writes the generated files
├── favicon.png
└── google6e25d8222db24d11.html   # Google Search Console verification, keep
```

## Changing something

1. Edit `src/content.mjs` for words, `assets/site.css` for looks (all colours are in the `:root` block at the top), or `src/build.mjs` for page structure.
2. Rebuild the pages. This needs Node 18 or later and nothing installed:

   ```bash
   npm run site
   ```

3. Look at it locally, then open <http://localhost:8000>:

   ```bash
   python3 -m http.server 8000
   ```

Do not edit `index.html` or the files in `work/` by hand. The next build replaces them.

## Publishing

GitHub Pages serves the root of the `main` branch. Commit the generated files together with the source, then push.

## Left over from the previous design

`app.css`, `styles.css`, the `build` and `dev` scripts and the packages in `package.json` belong to the earlier Tailwind and Alpine.js version. The current pages do not use them.
