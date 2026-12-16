import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE, yazilariGetir } from '../site';

export async function GET(baglam: APIContext) {
  const yazilar = await yazilariGetir();
  return rss({
    title: SITE.ad,
    description: SITE.tanim,
    site: baglam.site!,
    customData: '<language>tr</language>',
    items: yazilar.map((y) => ({ title: y.data.baslik, description: y.data.ozet, pubDate: y.data.tarih, link: `/${y.id}/` })),
  });
}
