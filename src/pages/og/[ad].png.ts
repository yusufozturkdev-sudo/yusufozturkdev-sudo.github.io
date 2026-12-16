// Yazı LinkedIn'de paylaşılınca görünen görsel. Her yeni yazı için kendiliğinden üretilir.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { SITE, yazilariGetir } from '../../site';

const oku = (ad: string) => readFileSync(resolve('src/og', ad));
const fonts = (['baslik-latin', 'baslik-tr', 'metin-latin', 'metin-tr'] as const).map((name) => ({ name, data: oku(`${name}.ttf`), weight: 400 as const, style: 'normal' as const }));

export async function getStaticPaths() {
  const yazilar = await yazilariGetir();
  return [{ params: { ad: 'ana' }, props: { baslik: SITE.ad, alt: 'Blog' } }, ...yazilar.map((y) => ({ params: { ad: y.id }, props: { baslik: y.data.baslik, alt: SITE.ad } }))];
}

export async function GET({ props }: { props: { baslik: string; alt: string } }) {
  const boy = props.baslik.length > 46 ? 80 : props.baslik.length > 24 ? 100 : 126;
  // Yazı tipi satır kutusunun altına taşıyor, o yüzden başlık alttan değil ortadan hizalanır.
  const agac = {
    type: 'div',
    props: {
      style: { width: 1200, height: 627, background: '#000', display: 'flex', flexDirection: 'column', padding: '64px 80px' },
      children: [
        { type: 'div', props: { style: { fontFamily: 'metin-latin, metin-tr', fontSize: 34, color: '#9a9a9a' }, children: props.alt } },
        {
          type: 'div',
          props: {
            style: { display: 'flex', flexGrow: 1, alignItems: 'center' },
            children: { type: 'div', props: { style: { width: 1000, fontFamily: 'baslik-latin, baslik-tr', fontSize: boy, lineHeight: 1.08, letterSpacing: '-0.03em', color: '#fff' }, children: props.baslik } },
          },
        },
      ],
    },
  };
  const svg = await satori(agac as never, { width: 1200, height: 627, fonts });
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), { headers: { 'Content-Type': 'image/png' } });
}
