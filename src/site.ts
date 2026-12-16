import { getCollection, type CollectionEntry } from 'astro:content';

export const SITE = {
  ad: 'yusuf öztürk',
  tanim: 'yazılım mühendisliği öğrencisiyim, siber güvenlik öğreniyorum. takıldığım yerleri buraya yazıyorum.',
  github: 'https://github.com/yusufozturkdev-sudo',
  linkedin: 'https://www.linkedin.com/in/yusufozturkdev',
};

export type Yazi = CollectionEntry<'yazilar'>;

/** Yayındaki yazılar, en yenisi başta. Taslaklar yalnızca bilgisayarında çalışırken görünür. */
export async function yazilariGetir(): Promise<Yazi[]> {
  const hepsi = await getCollection('yazilar', (y) => import.meta.env.DEV || !y.data.taslak);
  return hepsi.sort((a, b) => b.data.tarih.valueOf() - a.data.tarih.valueOf());
}

export const tarihYaz = (t: Date) =>
  t.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).toLocaleLowerCase('tr');

export const isoGun = (t: Date) => t.toISOString().slice(0, 10);

/** Dakikada 200 kelimeyle okuma süresi. */
export const sureYaz = (metin = '') => `${Math.max(1, Math.round(metin.split(/\s+/).filter(Boolean).length / 200))} dakikalık yazı`;

const SIRA = ['ilk', 'ikinci', 'üçüncü', 'dördüncü', 'beşinci', 'altıncı', 'yedinci', 'sekizinci', 'dokuzuncu', 'onuncu'];
export const siraYaz = (n: number) => `${SIRA[n - 1] ?? `${n}.`} yazı`;
