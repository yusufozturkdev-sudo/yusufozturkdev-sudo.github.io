import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://yusufozturkdev-sudo.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Sitede renk yok, kod blokları da renklendirilmez.
  markdown: { syntaxHighlight: false },
  // Sayfa sadece kendi dosyalarını çalıştırabilir, dışarıdan hiçbir şey yükleyemez.
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self'", "font-src 'self'", "base-uri 'none'", "form-action 'none'"],
    },
  },
});
