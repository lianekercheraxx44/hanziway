import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://learnchinese.com.de',
  output: 'static',
  integrations: [
    sitemap({
      serialize(item) {
        // @astrojs/sitemap passes the URL as item.loc (absolute) in current versions.
        const loc = Object.values(item).find((v) => typeof v === 'string' && String(v).startsWith('http'));
        const p = loc ? String(loc).replace('https://learnchinese.com.de', '') : '/';
        let priority = 0.6;
        if (p === '/' || p === '') priority = 1.0;
        else if (/^\/(hsk|vocabulary|grammar|reading|culture)\/?$/.test(p)) priority = 0.9;
        else if (/^\/hsk\/\d+\/?$/.test(p)) priority = 0.8;
        return { ...item, priority, changefreq: 'weekly' };
      },
    }),
  ],
});
