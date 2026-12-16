// Derlenmiş siteyi (dist/) denetler. Önce: npm run build
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { inflateSync } from 'node:zlib';

const gez = (d) => readdirSync(d).flatMap((a) => (statSync(join(d, a)).isDirectory() ? gez(join(d, a)) : [join(d, a)]));
const sayfalar = gez('dist').filter((d) => d.endsWith('.html'));
const oku = (d) => readFileSync(d, 'utf8');
const yazilar = readdirSync('src/yazilar').filter((a) => a.endsWith('.md') && !/^taslak:\s*true/m.test(oku(`src/yazilar/${a}`))).map((a) => a.slice(0, -3));

test('her yazının sayfası, paylaşım görseli ve RSS kaydı var', () => {
  assert.ok(yazilar.length > 0);
  const rss = oku('dist/rss.xml');
  for (const y of yazilar) {
    assert.ok(existsSync(`dist/${y}/index.html`), `${y} sayfası yok`);
    assert.ok(statSync(`dist/og/${y}.png`).size > 3000, `${y} görseli boş`);
    assert.ok(rss.includes(`/${y}/`), `${y} RSS'te yok`);
  }
});
test('site içi bağlantıların hepsi bir dosyaya çıkıyor', () => {
  for (const s of sayfalar) for (const [, u] of oku(s).matchAll(/(?:href|src)="(\/[^"#]*)"/g)) {
    const d = join('dist', decodeURI(u), u.endsWith('/') ? 'index.html' : '');
    assert.ok(existsSync(d), `${s}: ${u} bulunamadı`);
  }
});
test('RSS okuyucular akışı bulur ama ziyaretçi ham XML sayfasına düşmez', () => {
  for (const s of sayfalar) {
    assert.match(oku(s), /<link rel="alternate" type="application\/rss\+xml"[^>]+href="\/rss\.xml"/, s);
    assert.doesNotMatch(oku(s), /<a [^>]*href="[^"]*\.xml"/, s);
  }
});
test('dışarıdan dosya yüklenmiyor ve güvenlik politikası var', () => {
  for (const s of sayfalar) {
    const h = oku(s);
    assert.doesNotMatch(h, /<(?:script|img|iframe|link rel="stylesheet")[^>]+(?:src|href)="https?:/);
    assert.match(h, /http-equiv="content-security-policy"[^>]+default-src 'none'/);
    assert.doesNotMatch(h, / style="/, `${s}: satır içi stil güvenlik politikasına takılır`);
  }
});
test('paylaşım bilgileri eksiksiz', () => {
  for (const y of yazilar) {
    const h = oku(`dist/${y}/index.html`);
    for (const a of ['og:title', 'og:description', 'og:image', 'og:url']) assert.match(h, new RegExp(`property="${a}" content="[^"]+"`), `${y}: ${a}`);
    assert.match(h, /<html lang="tr"/);
  }
});

/** PNG'yi açar, siyah olmayan piksellerin kenarlara uzaklığını verir. */
function bosluklar(dosya) {
  const b = readFileSync(dosya);
  const en = b.readUInt32BE(16), boy = b.readUInt32BE(20), k = b[25] === 6 ? 4 : 3;
  const parca = [];
  for (let i = 8; i < b.length; ) { const u = b.readUInt32BE(i); if (b.toString('latin1', i + 4, i + 8) === 'IDAT') parca.push(b.subarray(i + 8, i + 8 + u)); i += u + 12; }
  const h = inflateSync(Buffer.concat(parca)), sira = en * k, o = Buffer.alloc(sira * boy);
  let ust = boy, alt = 0, sol = en, sag = 0;
  for (let y = 0; y < boy; y++) {
    const f = h[y * (sira + 1)];
    for (let x = 0; x < sira; x++) {
      const a = x >= k ? o[y * sira + x - k] : 0, c = y ? o[(y - 1) * sira + x] : 0, d = y && x >= k ? o[(y - 1) * sira + x - k] : 0;
      const p = a + c - d, pa = Math.abs(p - a), pc = Math.abs(p - c), pd = Math.abs(p - d);
      o[y * sira + x] = h[y * (sira + 1) + 1 + x] + [0, a, c, (a + c) >> 1, pa <= pc && pa <= pd ? a : pc <= pd ? c : d][f];
      if (x % k < 3 && o[y * sira + x] > 60) { const px = (x / k) | 0; ust = Math.min(ust, y); alt = Math.max(alt, y); sol = Math.min(sol, px); sag = Math.max(sag, px); }
    }
  }
  return { en, boy, ust, alt: boy - 1 - alt, sol, sag: en - 1 - sag };
}
test('paylaşım görselinde yazı kenardan taşmıyor', () => {
  for (const a of readdirSync('dist/og')) {
    const b = bosluklar(join('dist/og', a));
    assert.deepEqual([b.en, b.boy], [1200, 627]);
    for (const y of ['ust', 'alt', 'sol', 'sag']) assert.ok(b[y] >= 40, `${a}: ${y} kenarında yalnızca ${b[y]} piksel kaldı`);
  }
});
test('İngilizce çeviriler bir yazıya bağlı ve sayfada görünüyor', () => {
  for (const a of readdirSync('src/yazilar-en')) {
    const y = a.slice(0, -3);
    assert.ok(existsSync(`src/yazilar/${a}`), `${a} için Türkçe yazı yok`);
    if (!yazilar.includes(y)) continue;
    const h = oku(`dist/${y}/index.html`);
    assert.match(h, /<article[^>]+id="english"[^>]+lang="en"/);
    assert.match(h, /href="#english"/);
  }
});
