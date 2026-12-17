# app-lab1

A small static app lab in the style of [cf6](https://github.com/imarfanc/cf6): a cf6-like sidebar that lists only apps, and explainer articles.

Live: https://imarfanc.github.io/app-lab1/

## What's in it

| Path | Holds |
| --- | --- |
| `src/apps.yaml` | Every app in the sidebar, by folder |
| `src/articles/` | One Markdown file per article, with its sources in the front matter |
| `src/svgs/` | One SVG file per icon, drawn for this site, using `currentColor` |
| `src/shell/` | The shell and the static sidebar |
| `src/components/` | The icon, the article view and the Markdown renderer |
| `src/apps/` | Home and About |

Articles: Skydive explained, Skydive safety and limits, GPT-6.3 Astra explained, Astra 6.3 in numbers.

## Stack

React 19, Ant Design 6 (no `@ant-design/icons`), marked, KaTeX, Mermaid, Shiki, Three.js, yaml and the iA Writer fonts, built with Vite.

```bash
npm install
npm run dev
npm run build   # writes dist/, with a copy of index.html for each app
```

## Adding an article

1. Add `src/articles/<id>.md` with `title`, `summary`, `updated`, `sources` and optional `next` front matter.
2. Add an app with the same `id` to a section in `src/apps.yaml`.
3. Pick an icon from `src/svgs/`, or add a new `.svg` there.

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.
