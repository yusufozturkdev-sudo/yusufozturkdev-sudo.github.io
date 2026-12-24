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
test('İngilizce terminal İngilizce cevap verir', () => {
  assert.equal(cevapla('study', 'en'), 'study: command not found');
  for (const g of ['read for 10 minutes', 'STUDY LINUX 25 MIN', 'ten minutes of english', 'walk half an hour']) assert.equal(cevapla(g, 'en'), 'ok, I know this one. go.', g);
  assert.equal(cevapla('whoami', 'en'), 'guest');
  assert.match(cevapla('sudo su', 'en'), /will be reported/);
});
test('nesne alanları komut sanılmaz', () => {
  for (const g of ['constructor', '__proto__', 'sureli', 'toString']) assert.equal(cevapla(g), `${g}: command not found`);
});
test('kafandaki dosya okunur ve silinir', () => {
  assert.match(cevapla('cat kafam.txt'), /sayısalcı değilim/);
  assert.match(cevapla('cat my_head.txt', 'en'), /math person/);
  for (const g of ['sil 1', 'rm kafam.txt']) assert.match(cevapla(g), /^silindi/);
  assert.match(cevapla('delete line 1', 'en'), /^deleted/);
});
