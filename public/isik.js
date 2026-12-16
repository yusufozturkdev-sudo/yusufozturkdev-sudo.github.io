// Sayfanın ışığı. Son yazıdan sonraki ilk 14 gün tam yanar, 60. güne kadar yavaşça kısılır.
// Sönükken bile okunabilir kalır (en düşük kontrast 4,5:1). JavaScript kapalıysa ışık tam yanar.
(() => {
  const kok = document.documentElement;
  const [y, a, g] = (kok.dataset.son || '').split('-').map(Number);
  if (!y) return;
  const simdi = new Date();
  const gun = Math.max(0, Math.round((Date.UTC(simdi.getFullYear(), simdi.getMonth(), simdi.getDate()) - Date.UTC(y, a - 1, g)) / 864e5));
  kok.style.setProperty('--isik', String(Math.min(1, Math.max(0, 1 - (gun - 14) / 46))));
  addEventListener('DOMContentLoaded', () => {
    const not = document.getElementById('son-yazi');
    if (not) not.textContent = gun === 0 ? 'Son yazı bugün geldi.' : gun === 1 ? 'Son yazı dün geldi.' : `Son yazı ${gun} gün önce geldi.`;
  });
})();
