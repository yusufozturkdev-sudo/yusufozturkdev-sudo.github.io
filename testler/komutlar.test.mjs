import test from 'node:test';
import assert from 'node:assert/strict';
import { cevapla } from '../src/scripts/komutlar.ts';

test('belirsiz iş tanınmaz', () => {
  assert.equal(cevapla('ders çalış'), 'ders: command not found');
  assert.equal(cevapla('  siber   güvenlikçi ol '), 'siber: command not found');
});
test('süresi olan iş tanınır', () => {
  for (const g of ['10 dakika ingilizce çalış', 'on dakika kitap oku', '25 dk linux', 'YARIM SAAT YÜRÜ', 'kelime ezberle 5dk']) assert.equal(cevapla(g), 'tamam, bunu tanıyorum. başla.', g);
});
test('bilinen komutlar', () => {
  assert.equal(cevapla('whoami'), 'misafir');
  assert.equal(cevapla('WHOAMI'), 'misafir');
  assert.equal(cevapla('date'), 'bugün');
  assert.match(cevapla('sudo rm -rf /'), /kayda geçti/);
  assert.match(cevapla('help'), /whoami/);
});
test('yazılan metin olduğu gibi döner, HTML olarak yorumlanmaz', () => {
  assert.equal(cevapla('<img src=x onerror=alert(1)>'), '<img: command not found');
});
