/* Rekod markah terbaik setiap misi (disimpan pada peranti murid sahaja). */
var Markah = (function () {
  var KUNCI = 'inventorx.markah';
  function baca() {
    try { return JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch (e) { return {}; }
  }
  function lencana(markah, maks) {
    var p = markah / maks;
    if (p >= 0.8) return { ikon: '🥇', nama: 'Detektif Inventif Emas' };
    if (p >= 0.6) return { ikon: '🥈', nama: 'Detektif Inventif Perak' };
    return { ikon: '🥉', nama: 'Detektif Pelatih' };
  }
  function simpan(misi, markah, maks) {
    var semua = baca();
    if (!semua[misi] || markah > semua[misi].markah) semua[misi] = { markah: markah, maks: maks };
    try { localStorage.setItem(KUNCI, JSON.stringify(semua)); } catch (e) { /* storan disekat */ }
  }
  return { baca: baca, simpan: simpan, lencana: lencana };
})();
