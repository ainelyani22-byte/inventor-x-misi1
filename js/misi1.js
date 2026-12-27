(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var MAKS = KES.length * 20;
  var SESI = 'inventorx.misi1';
  var keadaan = { i: 0, skor: 0 };
  var kes, selepas, diperiksa;

  // Sambung semula jika murid menekan Tamat di tengah misi
  try {
    var lama = JSON.parse(sessionStorage.getItem(SESI));
    if (lama && lama.i < KES.length) keadaan = lama;
  } catch (e) { /* abaikan */ }

  if (window.self !== window.top) $('amaran-iframe').hidden = false;

  function el(tag, teks, kelas, induk) {
    var e = document.createElement(tag);
    if (teks) e.textContent = teks;
    if (kelas) e.className = kelas;
    (induk || $('isi')).appendChild(e);
    return e;
  }
  function butang(teks, kelas, fn, induk) {
    var b = el('button', teks, 'btn ' + (kelas || ''), induk);
    b.addEventListener('click', fn);
    return b;
  }

  function binaModel() {
    var kumpulan = document.createElement('a-entity');
    kes.model(selepas).forEach(function (m) {
      var tag = { kotak: 'a-box', silinder: 'a-cylinder', bola: 'a-sphere' }[m[0]];
      var o = document.createElement(tag);
      o.setAttribute('position', m[3] + ' ' + m[4] + ' ' + m[5]);
      if (m[0] === 'kotak') { o.setAttribute('width', m[6]); o.setAttribute('height', m[7]); o.setAttribute('depth', m[8]); }
      else { o.setAttribute('radius', m[6]); if (m[0] === 'silinder') o.setAttribute('height', m[7]); }
      o.setAttribute('material', 'color: ' + m[2]);
      o.dataset.bahagian = m[1];
      o.dataset.warna = m[2];
      kumpulan.appendChild(o);
    });
    return kumpulan;
  }

  function hud() {
    $('kemajuan').textContent = 'Kes ' + Math.min(keadaan.i + 1, KES.length) + '/' + KES.length;
    $('markah').textContent = 'Markah ' + keadaan.skor + '/' + MAKS;
  }

  function periksa(kunci) {
    var b = kes.bahagian[kunci], nota = $('nota-periksa');
    if (!b || !nota) return;
    Enjin.serlah(kunci);
    nota.textContent = b[0] + ': ' + b[selepas ? 2 : 1];
    diperiksa[kunci] = true;
    // Sebelum: mesti jumpa bahagian bermasalah. Selepas: periksa SEMUA bahagian.
    var sedia = selepas ? Object.keys(kes.bahagian).every(function (k) { return diperiksa[k]; }) : diperiksa[kes.sasaran];
    if (sedia) $('btn-seterusnya').disabled = false;
  }

  function skrinPeriksa() {
    diperiksa = {};
    $('isi').textContent = '';
    Enjin.model(binaModel());
    el('h2', kes.tajuk + (selepas ? ' (selepas)' : ' (sebelum)'));
    el('p', selepas ? 'Penambahbaikan: ' + kes.tindakan + '.' : kes.situasi);
    el('p', selepas ? 'Periksa semua bahagian. Adakah timbul masalah baharu?' : 'Ketik objek atau butang untuk mencari punca masalah.');
    var baris = el('div');
    Object.keys(kes.bahagian).forEach(function (k) {
      butang(kes.bahagian[k][0], 'kecil kedua', function () { periksa(k); }, baris);
    });
    el('p', 'Belum ada pemerhatian.', 'pemerhatian').id = 'nota-periksa';
    var lanjut = butang(selepas ? 'Buat keputusan ➜' : '🔧 Cuba: ' + kes.tindakan, '', function () {
      if (selepas) return soalanJenis();
      selepas = true;
      skrinPeriksa();
    });
    lanjut.id = 'btn-seterusnya';
    lanjut.disabled = true;
    $('panel').scrollTop = 0;
  }

  function soalanJenis() {
    $('isi').textContent = '';
    el('h2', 'Keputusan: jenis masalah apakah ini?');
    var pilihan = el('div');
    var maklum = el('p');
    [['Masalah bukan inventif', false], ['Masalah inventif', true]].forEach(function (p) {
      butang(p[0], 'pilihan', function () {
        var betul = p[1] === kes.inventif;
        if (betul) keadaan.skor += 10;
        pilihan.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
        maklum.className = betul ? 'betul' : 'salah';
        maklum.textContent = (betul ? '✅ Betul. ' : '❌ Kurang tepat. ') +
          (kes.inventif ? 'Ini masalah inventif kerana penambahbaikan menimbulkan kesan sampingan.'
                        : 'Ini masalah bukan inventif kerana penambahbaikan tidak menimbulkan kesan sampingan.');
        hud();
        butang('Seterusnya: berikan sebab ➜', '', soalanSebab);
      }, pilihan);
    });
  }

  function soalanSebab() {
    $('isi').textContent = '';
    var salah = 0;
    el('h2', 'Apakah bukti daripada siasatan kamu?');
    var pilihan = el('div');
    var maklum = el('p');
    kes.sebab.map(function (t, i) { return { t: t, betul: i === 0 }; })
      .sort(function () { return Math.random() - 0.5; })
      .forEach(function (p) {
        var b = butang(p.t, 'pilihan kedua', function () {
          b.disabled = true;
          if (!p.betul) {
            salah++;
            maklum.className = 'salah';
            maklum.textContent = '❌ Itu bukan bukti yang tepat. Fikirkan: adakah masalah asal selesai, dan adakah timbul masalah baharu?';
            return;
          }
          keadaan.skor += salah === 0 ? 10 : salah === 1 ? 5 : 0;
          pilihan.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
          maklum.className = 'betul';
          maklum.textContent = '✅ Betul. ' + p.t;
          keadaan.i++;
          try { sessionStorage.setItem(SESI, JSON.stringify(keadaan)); } catch (e) { /* abaikan */ }
          $('markah').textContent = 'Markah ' + keadaan.skor + '/' + MAKS;
          butang(keadaan.i < KES.length ? 'Kes seterusnya ➜' : 'Lihat keputusan 🏆', '', mulaKes);
        }, pilihan);
      });
  }

  function keputusan() {
    Markah.simpan('misi1', keadaan.skor, MAKS);
    try { sessionStorage.removeItem(SESI); } catch (e) { /* abaikan */ }
    var l = Markah.lencana(keadaan.skor, MAKS), murid = null;
    try { murid = JSON.parse(localStorage.getItem('inventorx.murid')); } catch (e) { /* abaikan */ }
    $('isi').textContent = '';
    el('h2', 'Misi 1 selesai!');
    if (murid) el('p', murid.nama + ' · ' + murid.kelas);
    el('p', l.ikon, 'lencana');
    el('p', l.nama + ': ' + keadaan.skor + '/' + MAKS);
    butang('Main semula', 'kedua', function () { keadaan = { i: 0, skor: 0 }; mulaKes(); });
    var a = el('a', 'Kembali ke misi', 'btn');
    a.href = 'index.html#misi';
  }

  function mulaKes() {
    if (keadaan.i >= KES.length) return keputusan();
    kes = KES[keadaan.i];
    selepas = false;
    hud();
    skrinPeriksa();
  }

  function masuk(mod) {
    $('mula').hidden = true;
    $('hud').hidden = false;
    $('panel').hidden = false;
    Enjin.mula(mod, $('pentas'), $('status'));
    mulaKes();
  }

  Enjin.pasang($('pentas'), periksa);
  $('btn-mula').addEventListener('click', function () {
    $('ralat').hidden = true;
    $('btn-mula').disabled = true;
    Enjin.sediakanAR().then(function () { masuk('ar'); }, function (mesej) {
      $('ralat').textContent = mesej;
      $('ralat').hidden = false;
      $('btn-mula').disabled = false;
    });
  });
  $('btn-3d').addEventListener('click', function () { masuk('3d'); });
  $('btn-tamat').addEventListener('click', function () { Enjin.henti(); location.reload(); });
  $('btn-kecil').addEventListener('click', function () {
    var kecil = $('panel').classList.toggle('kecil');
    this.textContent = kecil ? '▲ Tunjukkan panel' : '▼ Sembunyikan panel';
  });
})();
