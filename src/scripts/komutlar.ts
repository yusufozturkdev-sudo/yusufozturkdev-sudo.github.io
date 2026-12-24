// Yazıdaki terminalin bildiği komutlar. Yeni komut eklemek için iki dile de bir satır yaz.
export type Dil = 'tr' | 'en';

const CEVAPLAR: Record<Dil, Record<string, string>> = {
  tr: {
    help: 'ls, cat, sil, whoami, date, sudo, clear\nbir de içinde süre olan her iş. örnek: 10 dakika ingilizce çalış',
    ls: 'bahaneler/  kafam.txt  seri-yarin-basliyor.txt  su-balonu*',
    cat: 'ben sayısalcı değilim.\nbenden yabancı dil olmaz.\nbu saatten sonra zor.',
    rm: 'silindi. yarın geri gelirse bir daha sil.',
    whoami: 'misafir',
    pwd: '/home/misafir/ertelenenler',
    date: 'bugün',
    sudo: 'misafir yetkili değil. bu deneme kayda geçti.',
    exit: 'sekmeyi kapat, işine bak. en iyisi.',
    sureli: 'tamam, bunu tanıyorum. başla.',
  },
  en: {
    help: 'ls, cat, delete, whoami, date, sudo, clear\nand any task with a time in it. try: read for 10 minutes',
    ls: 'excuses/  my_head.txt  the-streak-starts-tomorrow.txt  water-balloon*',
    cat: 'i\'m not a math person.\ni\'m bad at languages.\nit\'s too late for me now.',
    rm: 'deleted. if it comes back tomorrow, delete it again.',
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
  const ad = ilk === 'yardım' || ilk === 'yardim' ? 'help' : ilk === 'sil' || ilk === 'delete' ? 'rm' : ilk;
  if (ad !== 'sureli' && Object.hasOwn(CEVAPLAR[dil], ad)) return CEVAPLAR[dil][ad];
  if (SURE[dil].test(komut.toLocaleLowerCase(dil))) return CEVAPLAR[dil].sureli;
  return `${komut.split(' ')[0]}: command not found`;
}
