# Yusuf Öztürk, blog

Yayındaki adres: https://yusufozturkdev-sudo.github.io

*English below.*

## Fikir

Sitede renk yok, sadece ışık var. Yeni yazı gelince sayfa tam parlar. İlk 14 gün öyle kalır, sonra 60. güne kadar yavaşça kararır. Eski yazılar yenilerden daha sönüktür. En sönük hali bile okunur (kontrast en az 4,5:1).

Listenin başında hep "Yarın" yazan bir satır durur. İlk yazıyı okuyan sebebini bilir.

Yazılardaki terminal gerçekten çalışır. `ders çalış` yazınca tanımaz, `10 dakika linux çalış` yazınca tanır.

## Yeni yazı eklemek

1. `src/yazilar` içine bir dosya aç. Dosya adı yazının adresi olur: `bandit-ilk-bes.md`
2. Başına şunu yaz, altına da yazıyı:

   ```
   ---
   baslik: Bandit'te ilk beş seviye
   ozet: LinkedIn'de ve aramada görünecek bir iki cümle
   tarih: 2027-01-02
   ---
   ```

3. Kaydet ve gönder: `git add . && git commit -m "yeni yazı" && git push`

Birkaç dakika içinde yayında olur. Paylaşım görseli, RSS ve site haritası kendiliğinden hazırlanır. Yazı bitmediyse başına `taslak: true` ekle, yayına çıkmaz.

İngilizcesini eklemek için aynı adla `src/yazilar-en` içine bir dosya koy, başına yalnızca `baslik:` yaz. Yazının altında kendiliğinden görünür.

Terminal koymak için kod bloğunun adını `terminal` yap:

    ```terminal
    $ whoami
    misafir
    ```

## Bilgisayarda çalıştırmak

Node.js 22.12 veya üstü gerekir.

```
npm install
npm run dev       # http://localhost:4321
npm run build     # dist/ klasörüne derler
npm test          # derlenen siteyi denetler
```

## Dosyalar

| Yer | Ne işe yarar |
|---|---|
| `src/yazilar/` | Yazılar |
| `src/yazilar-en/` | İngilizce çeviriler |
| `src/site.ts` | Ad, tanıtım cümlesi, bağlantılar |
| `src/styles/genel.css` | Bütün görünüm |
| `public/isik.js` | Son yazıya göre ışığı hesaplar |
| `src/scripts/komutlar.ts` | Terminalin bildiği komutlar |
| `src/pages/og/` | LinkedIn paylaşım görselini üretir |
| `.github/workflows/yayin.yml` | Her gönderimde derler, test eder, yayınlar |

## Güvenlik

Site dışarıdan hiçbir dosya yüklemez, çerez ve takip kullanmaz. Sıkı bir içerik güvenlik politikası (CSP) vardır. Terminale yazılanlar hiçbir yere gönderilmez ve sayfaya yalnızca düz metin olarak basılır.

---

# Yusuf Öztürk, blog (English)

A personal blog in Turkish, built with Astro and hosted on GitHub Pages.

**Idea.** The site has no colour, only light. It is fully lit for 14 days after a new post, then slowly dims until day 60. Older posts are dimmer than newer ones. Text never drops below 4.5:1 contrast. The first row of the list always says "tomorrow", which is a joke from the first post. The terminal inside posts works: it rejects vague commands and accepts ones with a duration.

**New post.** Add a Markdown file to `src/yazilar` with `baslik` (title), `ozet` (summary) and `tarih` (date), then push. The share image, RSS feed and sitemap are generated. `taslak: true` keeps a draft out of the site. An English translation goes to `src/yazilar-en` under the same file name and appears below the Turkish text.

**Run it.** Node.js 22.12 or newer: `npm install`, `npm run dev`, `npm run build`, `npm test`.

**Security.** No third-party requests, cookies or tracking. A strict Content Security Policy is set. Terminal input never leaves the page and is only rendered as plain text.

## Haklar / Rights

Yazıların hakları Yusuf Öztürk'e aittir. All posts © Yusuf Öztürk.
Commissioner ve Fira Code yazı tipleri SIL Open Font License 1.1 ile kullanılır; lisansları `public/fonts` içindedir.
