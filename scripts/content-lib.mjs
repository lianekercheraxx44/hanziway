// Shared helpers for generating grammar / reading / culture entries.
// Frontmatter values are emitted with JSON.stringify, which is valid YAML
// for double-quoted scalars (JSON escapes are a subset of YAML escapes).
import { writeFileSync } from 'node:fs';

function frontmatter(pairs) {
  const lines = ['---'];
  for (const [key, value] of pairs) {
    lines.push(`${key}: ${JSON.stringify(value)}`);
  }
  lines.push('---', '');
  return lines.join('\n');
}

export function writeGrammar(g, date = '2026-12-18') {
  const fm = frontmatter([
    ['title', g.title],
    ['level', g.level],
    ['pattern', g.pattern],
    ['summary', g.summary],
    ['publishedAt', date],
  ]);
  writeFileSync(`src/content/grammar/${g.slug}.md`, fm + g.body.trim() + '\n', 'utf8');
  return g.slug;
}

export function writeReading(r, date = '2026-12-18') {
  const fm = frontmatter([
    ['title', r.title],
    ['level', r.level],
    ['summary', r.summary],
    ['wordCount', r.wordCount],
    ['readTime', r.readTime],
    ['publishedAt', date],
  ]);
  writeFileSync(`src/content/reading/${r.slug}.md`, fm + r.body.trim() + '\n', 'utf8');
  return r.slug;
}

export function writeCulture(c, date = '2026-12-18') {
  const fm = frontmatter([
    ['title', c.title],
    ['category', c.category],
    ['summary', c.summary],
    ['publishedAt', date],
  ]);
  writeFileSync(`src/content/culture/${c.slug}.md`, fm + c.body.trim() + '\n', 'utf8');
  return c.slug;
}
