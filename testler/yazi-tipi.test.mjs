// Türkçe harflerin her biri, tarayıcının o harf için indireceği dosyada gerçekten var mı?
// Yoksa harf yedek yazı tipiyle çizilir ve sayfada sırıtır ("ı" bir kere böyle kaçtı).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';

const HARFLER = 'abcçdefgğhıijklmnoöprsştuüvyzqwxâîûABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZQWXÂÎÛ0123456789.,;:!?\'"’‘“”…–-()/$%&@ ';

/** WOFF2 dosyasındaki karakter kodlarını okur. */
function karakterler(yol) {
  const b = readFileSync(yol);
  let i = 48, konum = 0, cmap;
  const sayi = () => { let n = 0, d; do { d = b[i++]; n = n * 128 + (d & 127); } while (d & 128); return n; };
  for (let k = b.readUInt16BE(12); k > 0; k--) {
    const bayrak = b[i++], no = bayrak & 63, donusum = bayrak >> 6;
    const ad = no === 63 ? b.toString('latin1', i, (i += 4)) : no;
    let boy = sayi();
    if (no === 10 || no === 11 ? donusum !== 3 : donusum !== 0) boy = sayi(); // glyf ve loca ters işler
    if (ad === 0 || ad === 'cmap') cmap = [konum, boy];
    konum += boy;
  }
  const c = brotliDecompressSync(b.subarray(i, i + b.readUInt32BE(20))).subarray(cmap[0], cmap[0] + cmap[1]);
  const var_ = new Set();
  for (let t = 0; t < c.readUInt16BE(2); t++) {
    const o = c.readUInt32BE(8 + t * 8), bicim = c.readUInt16BE(o);
    if (bicim === 12) for (let g = 0; g < c.readUInt32BE(o + 12); g++) {
      for (let k = c.readUInt32BE(o + 16 + g * 12); k <= c.readUInt32BE(o + 20 + g * 12); k++) var_.add(k);
    } else if (bicim === 4) {
      const n = c.readUInt16BE(o + 6);
      for (let s = 0; s < n; s += 2) {
        const son = c.readUInt16BE(o + 14 + s), bas = c.readUInt16BE(o + 16 + n + s), fark = c.readUInt16BE(o + 16 + 2 * n + s), yer = o + 16 + 3 * n + s, kay = c.readUInt16BE(yer);
        for (let k = bas; k <= son && k < 0xffff; k++) {
          const g = kay ? c.readUInt16BE(yer + kay + 2 * (k - bas)) : k;
          if (g && (g + fark) & 0xffff) var_.add(k);
        }
      }
    }
  }
  return var_;
}

const yuzler = [...readFileSync('src/styles/genel.css', 'utf8').matchAll(/@font-face\s*{([^}]+)}/g)].map(([, g]) => ({
  aile: g.match(/font-family:\s*([^;]+)/)[1].replace(/'/g, ''),
  dosya: 'public' + g.match(/url\('([^']+)'\)/)[1],
  aralik: g.match(/unicode-range:\s*([^;]+)/)[1].split(',').map((a) => { const [x, y = x] = a.trim().slice(2).split('-'); return [parseInt(x, 16), parseInt(y, 16)]; }),
}));

for (const aile of new Set(yuzler.map((y) => y.aile))) {
  test(`${aile}: Türkçe harflerin hepsi var`, () => {
    const bunun = yuzler.filter((y) => y.aile === aile).map((y) => ({ ...y, var_: karakterler(y.dosya) }));
    const eksik = [...HARFLER].filter((h) => {
      const k = h.codePointAt(0);
      return !bunun.some((y) => y.aralik.some(([a, z]) => k >= a && k <= z) && y.var_.has(k));
    });
    assert.deepEqual(eksik, []);
  });
}
