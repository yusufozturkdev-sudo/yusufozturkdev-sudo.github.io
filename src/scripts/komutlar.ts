// Yazıdaki terminalin bildiği komutlar. Yeni komut eklemek için iki dile de bir satır yaz.
export type Dil = 'tr' | 'en';

const CEVAPLAR: Record<Dil, Record<string, string>> = {
  tr: {
    help: 'ls, whoami, date, sudo, clear\nbir de içinde süre olan her iş. örnek: 10 dakika ingilizce çalış',
    ls: 'bahaneler/  seri-yarin-basliyor.txt  su-balonu*',
    whoami: 'misafir',
    pwd: '/home/misafir/ertelenenler',
    date: 'bugün',
    sudo: 'misafir yetkili değil. bu deneme kayda geçti.',
    exit: 'sekmeyi kapat, işine bak. en iyisi.',
    sureli: 'tamam, bunu tanıyorum. başla.',
  },
  en: {
    help: 'ls, whoami, date, sudo, clear\nand any task with a time in it. try: read for 10 minutes',
    ls: 'excuses/  the-streak-starts-tomorrow.txt  water-balloon*',
    whoami: 'guest',
    pwd: '/home/guest/later',
    date: 'today',
    sudo: 'guest is not in the sudoers file. this incident will be reported.',
    exit: 'close the tab and get to work. best option.',
    sureli: 'ok, I know this one. go.',
  },
};
const SURE: Record<Dil, RegExp> = {
  tr: /(^| )(\d+|bir|iki|üç|beş|on|yarım) ?(dk|dakika|saat)( |$)/,
  en: /(^| )(\d+|one|two|five|ten|half an?|an?)[ -]?(m|min|mins|minutes?|h|hours?)( |$)/,
};

export function cevapla(girdi: string, dil: Dil = 'tr'): string {
  const komut = girdi.trim().replace(/\s+/g, ' ');
  const ilk = komut.toLowerCase().split(' ')[0];
  const ad = ilk === 'yardım' || ilk === 'yardim' ? 'help' : ilk;
  if (ad !== 'sureli' && Object.hasOwn(CEVAPLAR[dil], ad)) return CEVAPLAR[dil][ad];
  if (SURE[dil].test(komut.toLocaleLowerCase(dil))) return CEVAPLAR[dil].sureli;
  return `${komut.split(' ')[0]}: command not found`;
}
