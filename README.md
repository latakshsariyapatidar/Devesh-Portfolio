# Devesh, video editor

A portfolio that behaves like the job it describes. A static React site with Three.js (React Three Fiber), GSAP, Lenis, Motion and two React Bits components.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

## Put it online

`npm run build` writes the whole site to `dist`. There is no server or database.

On Vercel, import the GitHub repository and deploy; `vercel.json` has the settings. On another host, use `npm run build` as the build command, `dist` as the output folder, and send unknown paths to `index.html` so links like `/work/bairan` open directly.

## Make it yours

| What | Where |
| --- | --- |
| Name, email, social links | `src/content/site.js` |
| Home page copy | `src/content/home.js` |
| Films and reels: titles, descriptions, order | `src/content/projects.js` |
| Colours, type, spacing | `src/styles/tokens.css` |

### Add a film or reel

1. Put the master file in `masters/`.
2. Add it to `films` in `scripts/media/config.js` with a slug, its format and duration, and where the end card starts. If it has letterbox bars, set `picture` to the share of the height between them.
3. Add an entry with the same slug to `src/content/projects.js`. `format: 'horizontal'` plays in Work, `format: 'vertical'` hangs in Reels.
4. Run `npm run media`.

`npm run media` uses a bundled ffmpeg to make the web version with sound, a silent preview, a poster and the scrubber stills. It skips files that exist; add `-- --force` to rebuild everything. The masters stay out of git because of their size, so keep a backup of them.

## Structure

```
src
  app/          app shell and routes
  pages/        one file per route
  features/     one folder per section: hero, trim, work, reels, kinds, project
  components/   shared UI; reactbits/ holds vendored React Bits code
  three/        shared WebGL: canvas wrapper, shaders, video textures
  hooks/  lib/  content/  styles/
public          web videos, images and fonts
masters         original exports (not in git)
scripts/media   turns the masters into web files
```

`components/reactbits` comes from [React Bits](https://reactbits.dev) (MIT + Commons Clause). The Anybody and Hanken Grotesk fonts use the SIL Open Font License.
