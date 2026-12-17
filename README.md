# HanziWay

Original, HSK-aligned Chinese learning resources for learners around the world.

Site: https://learnchinese.com.de

## Stack

- Astro 5 (static output)
- Content collections in `src/content/` (Markdown)
- Sitemap via `@astrojs/sitemap`

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # preview the built site
```

## Deploying to Cloudflare Pages

1. In Cloudflare dashboard, go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select this repository.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/` (leave as default)
   - Node version: 20 or newer (set `NODE_VERSION=22` as an environment variable if needed)
4. Deploy. Subsequent pushes to the main branch deploy automatically.
5. Add the custom domain `learnchinese.com.de` under the project's **Custom domains**.

## Content model

Content lives in `src/content/` as Markdown with frontmatter:

| Collection | Fields |
|---|---|
| `vocabulary` | word, pinyin, meaning, level, pos, topic, example, exampleTranslation, publishedAt |
| `grammar` | title, level, pattern, summary, publishedAt |
| `reading` | title, level, summary, wordCount, readTime, publishedAt |
| `culture` | title, category, summary, publishedAt |

Levels use the values `HSK 1` through `HSK 6`. The schema is defined in `src/content.config.ts`.

All content is original. Do not reproduce past exam papers or copyrighted textbook material.

## Daily publishing workflow

A scheduled automation generates one new Markdown entry per day into the appropriate collection, then commits and pushes to this repository. Cloudflare Pages picks up the push and rebuilds automatically.

To publish manually:

```bash
# create a new file under src/content/<collection>/
git add .
git commit -m "content: add daily entry"
git push
```
