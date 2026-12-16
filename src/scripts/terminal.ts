// Yazılardaki ```terminal bloklarını çalışan küçük bir terminale çevirir.
// Okuyucunun yazdığı hiçbir şey bir yere gönderilmez, sayfada da yalnızca düz metin olarak gösterilir.
import { cevapla } from './komutlar';

const EN_FAZLA = 6;

function kur(kod: HTMLElement) {
  const kutu = kod.parentElement!;
  const dil = kod.closest('[lang]')?.getAttribute('lang') === 'en' ? 'en' : 'tr';
  kutu.classList.add('terminal');
  const satir = (metin: string, komut = false) => {
    const s = document.createElement('span');
    s.className = komut ? 'satir komut' : 'satir';
    s.textContent = metin;
    return s;
  };
  kod.replaceChildren(...kod.textContent!.trimEnd().split('\n').map((m) => satir(m, m.startsWith('$ '))));

  const gecmis = document.createElement('div');
  gecmis.setAttribute('role', 'log');
  const form = document.createElement('form');
  const etiket = document.createElement('label');
  etiket.className = 'imlec';
  const ad = document.createElement('span');
  ad.className = 'gizli';
  ad.textContent = dil === 'en' ? 'Type a command' : 'Terminale bir komut yaz';
  const giris = document.createElement('input');
  Object.assign(giris, { type: 'text', autocomplete: 'off', spellcheck: false, maxLength: 80, enterKeyHint: 'send' });
  giris.setAttribute('autocapitalize', 'off');
  giris.setAttribute('autocorrect', 'off');
  etiket.append(ad, giris);
  form.append('$', etiket);
  kutu.append(gecmis, form);

  form.addEventListener('submit', (o) => {
    o.preventDefault();
    const yazilan = giris.value.trim();
    giris.value = '';
    if (!yazilan) return;
    if (/^(clear|temizle)$/i.test(yazilan)) return gecmis.replaceChildren();
    const kayit = document.createElement('div');
    kayit.append(satir(`$ ${yazilan}`, true), satir(cevapla(yazilan, dil)));
    gecmis.append(kayit);
    while (gecmis.children.length > EN_FAZLA) gecmis.firstElementChild!.remove();
  });
  kutu.addEventListener('click', () => { if (!getSelection()?.toString()) giris.focus({ preventScroll: true }); });
}

document.querySelectorAll<HTMLElement>('pre > code.language-terminal').forEach(kur);
