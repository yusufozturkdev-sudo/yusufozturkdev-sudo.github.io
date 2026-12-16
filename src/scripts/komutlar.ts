// Yazıdaki terminalin bildiği komutlar. Yeni komut eklemek için buraya bir satır yaz.
export function cevapla(girdi: string): string {
  const komut = girdi.trim().replace(/\s+/g, ' ');
  const kucuk = komut.toLocaleLowerCase('tr');
  const ilk = komut.toLowerCase().split(' ')[0];
  if (ilk === 'help' || ilk === 'yardım' || ilk === 'yardim') return 'ls, whoami, date, sudo, clear\nbir de içinde süre olan her iş. örnek: 10 dakika ingilizce çalış';
  if (ilk === 'ls') return 'bahaneler/  seri-yarin-basliyor.txt  su-balonu*';
  if (ilk === 'whoami') return 'misafir';
  if (ilk === 'pwd') return '/home/misafir/ertelenenler';
  if (ilk === 'date') return 'bugün';
  if (ilk === 'sudo') return 'misafir yetkili değil. bu deneme kayda geçti.';
  if (ilk === 'exit') return 'sekmeyi kapat, işine bak. en iyisi.';
  if (/(^| )(\d+|bir|iki|üç|beş|on|yarım) ?(dk|dakika|saat)( |$)/.test(kucuk)) return 'tamam, bunu tanıyorum. başla.';
  return `${komut.split(' ')[0]}: command not found`;
}
