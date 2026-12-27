(function () {
  'use strict';
  var MISI = [
    ['Detektif Masalah', 'Pengenalpastian masalah'],
    ['Operasi Penyelesaian', 'Proses penyelesaian masalah'],
    ['Makmal Produk 3D', 'Analisis fungsi'],
    ['Jejak Punca Masalah', 'Model fungsi dan analisis berantai punca dan kesan'],
    ['Percanggahan Fizikal', 'Pemisahan ruang dan masa'],
    ['Galeri 14 Prinsip Inventif', '7 prinsip ruang dan 7 prinsip masa'],
    ['Studio Pereka Cipta', 'Cadangan, justifikasi dan lakaran']
  ];
  var KUNCI = 'inventorx.murid';

  var senarai = document.getElementById('senarai-misi');
  var rekodSemua = Markah.baca();
  var siap = Object.keys(rekodSemua).length;
  document.getElementById('bar-misi').value = siap;
  document.getElementById('teks-misi').textContent = siap + ' daripada 7 misi selesai';
  MISI.forEach(function (m, i) {
    var li = document.createElement('li');
    li.className = 'card';
    li.innerHTML = '<h3></h3><p></p>';
    li.querySelector('h3').textContent = 'Misi ' + (i + 1) + ': ' + m[0];
    li.querySelector('p').textContent = m[1];
    var rekod = rekodSemua['misi' + (i + 1)];
    if (rekod) {
      var l = Markah.lencana(rekod.markah, rekod.maks);
      var p = document.createElement('p');
      p.className = 'ok';
      p.textContent = '✔ Selesai · ' + l.ikon + ' ' + l.nama + ' · ' + rekod.markah + '/' + rekod.maks;
      li.appendChild(p);
    }
    var tindakan = document.createElement(i === 0 ? 'a' : 'button');
    tindakan.className = 'btn';
    if (i === 0) { tindakan.href = 'misi1.html'; tindakan.textContent = rekod ? '↻ Main semula' : '▶ Mula misi'; }
    else { tindakan.disabled = true; tindakan.textContent = '🔒 Akan datang'; }
    li.appendChild(tindakan);
    senarai.appendChild(li);
  });

  function paparView() {
    var id = location.hash.slice(1);
    if (!['utama', 'misi', 'panduan'].includes(id)) id = 'utama';
    document.querySelectorAll('.view').forEach(function (v) { v.hidden = v.id !== id; });
    document.querySelectorAll('nav a').forEach(function (a) {
      a.classList.toggle('aktif', a.dataset.view === id);
    });
  }
  window.addEventListener('hashchange', paparView);
  paparView();

  var nama = document.getElementById('nama');
  var kelas = document.getElementById('kelas');
  var sapaan = document.getElementById('sapaan');
  try {
    var lama = JSON.parse(localStorage.getItem(KUNCI));
    if (lama) { nama.value = lama.nama; kelas.value = lama.kelas; }
  } catch (e) { /* storan disekat: teruskan tanpanya */ }

  document.getElementById('borang').addEventListener('submit', function (e) {
    e.preventDefault();
    var murid = { nama: nama.value.trim(), kelas: kelas.value.trim() };
    if (!murid.nama || !murid.kelas) { sapaan.textContent = 'Isi nama dan kelas.'; return; }
    try { localStorage.setItem(KUNCI, JSON.stringify(murid)); } catch (err) { /* abaikan */ }
    sapaan.textContent = 'Selamat datang, ' + murid.nama + ' (' + murid.kelas + ')!';
    location.hash = 'misi';
  });
})();
