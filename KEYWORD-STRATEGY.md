# HanziWay Keyword & Content Strategy

Target audience: overseas learners of Chinese (English interface). Secondary: German-speaking region (`.com.de` domain). All content is original — never copy HSK past papers or textbook passages.

## 1. Keyword clusters (search intent)

### Core / head terms (homepage + HSK hub pages)
- learn Chinese online / learn Mandarin online
- Chinese for beginners
- HSK vocabulary / HSK 1 words / HSK 2 words ... HSK 6 words
- HSK grammar / Chinese grammar guide
- Chinese reading practice / graded Chinese reader
- learn Chinese characters / Chinese pinyin guide

### Vocabulary cluster (`/vocabulary/` + detail pages)
- "learn Chinese" + [word] + meaning / pinyin / example
- HSK [1-6] vocabulary list / high frequency Chinese words
- Chinese words for beginners / everyday Chinese vocabulary
- [word] pinyin / how to say [word] in Chinese / [word] example sentence

### Grammar cluster (`/grammar/` + detail pages)
- Chinese grammar [point] explained (e.g. 是字句, 吗 question, measure words, 不 vs 没)
- HSK [1-6] grammar points
- Chinese sentence structure / Chinese word order
- how to ask questions in Chinese / Chinese negation

### Reading cluster (`/reading/` + detail pages)
- Chinese reading practice for beginners / HSK [2-4] reading
- graded Chinese reader / short Chinese stories with pinyin
- Chinese reading comprehension with English translation

### Culture cluster (`/culture/` + detail pages)
- Chinese greetings / Chinese culture for beginners
- Chinese characters explained / how Chinese characters work
- Chinese tones guide / Mandarin tones for beginners
- Chinese etiquette / Chinese festivals

### HSK exam prep cluster (`/hsk/[level]/`)
- HSK [1-6] vocabulary list / HSK [1-6] grammar
- HSK [1-6] preparation tips / how to pass HSK [level]
- HSK [level] word count / HSK levels explained

## 2. Rotating content calendar (daily automation)

The daily job cycles **vocabulary → grammar → reading → culture**, one new item per day. For each slot, pick the next unused topic from the queues below (skip anything already in `src/content/`).

### Vocabulary queue (one word per day, HSK level in brackets)
- 你好 (HSK1) · 谢谢 (HSK1) · 学生 (HSK1) · 老师 (HSK1) · 水 (HSK1)
- 家 (HSK1) · 今天 (HSK1) · 明天 (HSK1) · 年 (HSK1) · 岁 (HSK1)
- 电话 (HSK2) · 电脑 (HSK2) · 工作 (HSK2) · 时候 (HSK2) · 天气 (HSK2)
- 便宜 (HSK2) · 贵 (HSK2) · 走路 (HSK2) · 行李 (HSK3) · 习惯 (HSK3)
- 日历 (HSK3) · 决定 (HSK3) · 重要 (HSK3) · 环境 (HSK4) · 经验 (HSK4)

### Grammar queue
- 在 (zài) + location · 有 (yǒu) sentences · 的 + noun modifiers
- 去/来 + place · time words + 了 · 正在 (progressive)
- 想 / 要 / 会 (modal verbs) · 给 (gěi) double object · 比 (bǐ) comparisons
- 得 (de) complements · 把 (bǎ) sentences · 被 (bèi) passive
- 一...就... · 越...越... · 虽然...但是...

### Reading queue (graded readers, 120–280 characters)
- At the tea shop (HSK1) · My family (HSK1) · A busy morning (HSK2)
- Weekend plans (HSK2) · A trip to the park (HSK2) · Shopping for clothes (HSK3)
- A letter home (HSK3) · Learning to cook (HSK3) · A train journey (HSK4)
- A job interview (HSK4) · A festival memory (HSK4)

### Culture queue
- ChineseNew Year / Spring Festival · Mid-Autumn Festival · Dragon Boat Festival
- Chinese tea culture · Table manners in China · Gift-giving customs
- Chinese zodiac · The meaning of red · Chinese calligraphy
- Pinyin and tones in daily life · Regional cuisines

## 3. On-page SEO rules (apply to every new page)

- Title tag: lead with the keyword, end with brand, e.g. `HSK 2 Grammar: Measure Words | HanziWay`.
- Meta description: 140–160 chars, include the keyword once + a benefit.
- H1: contains the primary keyword naturally.
- First 100 words: use the keyword once, then a close variant.
- Add 1–2 internal links to related items in the same column (the detail-page template already renders a "More …" block).
- Image alt text: describe in English with the keyword where relevant.
- publishedAt = today's date; keep `changefreq`/canonical consistent with the template.

### Vocabulary illustrations (required for every vocabulary post)
- Hand-draw an original flat SVG illustration and save it as `public/images/vocabulary/<slug>.svg` (slug must match the Markdown filename — the detail page resolves this path automatically).
- SVG spec: `viewBox="0 0 400 260"`, rounded background rect `rx=20` in `#f4f1ea`, a soft circular backdrop (#e9eef0 / #f6e3df / #eef1e6), flat shapes with `stroke="#1a2332"`, and only the brand palette: red `#b23a2e`, jade `#2f7d6e`, gold `#c08a2e`, ink `#1a2332`, paper `#f4f1ea`.
- The picture must make the meaning obvious: literal objects/people for concrete words, symbolic shapes for abstract ones (lightbulb = to know, heart = to like, clock = time).
- Match the style of existing `xuexi.svg`, `pengyou.svg`, `chi.svg`. Set the word's `imageAlt` frontmatter field with an English description (accessibility + SEO).

## 4. Measurement cadence (weekly brief)

- Google Search Console: indexed pages, impressions, clicks, average position, top queries.
- Bing Webmaster: indexed pages, crawl status, any sitemap errors.
- Watch which clusters gain impressions; double down on the winners in the next rotation.
- Report to user weekly: 3–5 lines, conclusions only.

## 5. IndexNow (fast inclusion on Bing/DuckDuckGo)

After each publish, run `node scripts/indexnow.mjs <new-page-url>` (already wired into the daily automation). Key file lives at the site root; it must stay reachable. No action needed from the user.
