(function () {
  'use strict';
  var URL_ARJS = 'https://raw.githack.com/AR-js-org/AR.js/3.4.7/aframe/build/aframe-ar.js';
  var $ = function (id) { return document.getElementById(id); };
  var meja = null, scene = null, skala = 1;

  if (window.self !== window.top) $('amaran-iframe').hidden = false;

  function ralat(teks) {
    $('ralat').textContent = teks;
    $('ralat').hidden = false;
    $('btn-mula').disabled = false;
  }

  function mesejKamera(e) {
    var n = e && e.name;
    if (n === 'NotAllowedError' || n === 'SecurityError') return 'Kebenaran kamera ditolak. Benarkan kamera dalam tetapan pelayar, atau guna Mod 3D.';
    if (n === 'NotFoundError' || n === 'OverconstrainedError') return 'Tiada kamera ditemui. Guna Mod 3D.';
    if (n === 'NotReadableError') return 'Kamera sedang digunakan aplikasi lain. Tutup aplikasi itu dan cuba lagi.';
    return 'Kamera tidak dapat dimulakan. Guna Mod 3D.';
  }

  function muatSkrip(src) {
    return new Promise(function (ok, gagal) {
      var s = document.createElement('script');
      s.src = src; s.onload = ok;
      s.onerror = function () { s.remove(); gagal(); };
      document.head.appendChild(s);
    });
  }

  function mulaAR() {
    $('ralat').hidden = true;
    if (!window.isSecureContext) return ralat('Kamera memerlukan HTTPS (atau localhost).');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return ralat('Pelayar ini tidak menyokong kamera. Guna Mod 3D.');
    if (!window.AFRAME) return ralat('Pustaka 3D gagal dimuatkan. Semak internet dan muat semula halaman.');
    $('btn-mula').disabled = true;

    // Minta kebenaran dahulu supaya ralat dapat dipaparkan dengan jelas
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
      .then(function (aliran) {
        aliran.getTracks().forEach(function (t) { t.stop(); });
        muatSkrip(URL_ARJS).then(function () { binaScene(true); }, function () {
          ralat('Pustaka AR gagal dimuatkan. Semak internet dan cuba lagi.');
        });
      }, function (e) { ralat(mesejKamera(e)); });
  }

  function binaScene(guna_ar) {
    if (!window.AFRAME) return ralat('Pustaka 3D gagal dimuatkan. Semak internet dan muat semula halaman.');
    $('mula').hidden = true;
    $('hud').hidden = false;
    $('panel').hidden = false;
    document.body.classList.add(guna_ar ? 'mod-ar' : 'mod-3d');

    scene = document.createElement('a-scene');
    scene.setAttribute('embedded', '');
    scene.setAttribute('vr-mode-ui', 'enabled: false');
    scene.setAttribute('device-orientation-permission-ui', 'enabled: false');
    scene.setAttribute('renderer', 'alpha: true; antialias: true');
    meja = binaMeja();
    var kamera = document.createElement('a-entity');

    if (guna_ar) {
      scene.setAttribute('arjs', 'sourceType: webcam; debugUIEnabled: false');
      kamera.setAttribute('camera', '');
      var marker = document.createElement('a-marker');
      marker.setAttribute('preset', 'hiro');
      marker.setAttribute('emitevents', 'true');
      marker.setAttribute('smooth', 'true');
      marker.appendChild(meja);
      marker.addEventListener('markerFound', function () { $('status').textContent = '✅ Marker dikesan'; });
      marker.addEventListener('markerLost', function () { $('status').textContent = '🔍 Halakan kamera pada marker Hiro'; });
      scene.appendChild(marker);
      $('status').textContent = '🔍 Halakan kamera pada marker Hiro';
    } else {
      kamera.setAttribute('camera', '');
      kamera.setAttribute('look-controls', 'enabled: false');
      kamera.setAttribute('position', '0 2 3');
      kamera.setAttribute('rotation', '-25 0 0');
      meja.setAttribute('rotation', '0 30 0');
      scene.appendChild(meja);
      $('zum').hidden = false;
      $('status').textContent = 'Mod 3D (bukan AR): seret untuk memusingkan meja';
    }
    scene.appendChild(kamera);
    $('pentas').appendChild(scene);
  }

  function pilih(kunci) {
    serlahkan(meja, kunci);
    $('info').textContent = BAHAGIAN[kunci].nama + ': ' + BAHAGIAN[kunci].info;
  }

  // Kesan komponen yang diketik menggunakan sinar dari kamera
  function ketik(x, y) {
    if (!scene || !scene.camera || !scene.canvas || !meja.object3D.parent) return;
    if (!meja.object3D.parent.visible) return; // marker belum dikesan
    var r = scene.canvas.getBoundingClientRect();
    var T = window.AFRAME.THREE;
    var kam = scene.camera;
    var titik = new T.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    kam.projectionMatrixInverse.copy(kam.projectionMatrix).invert(); // AR.js menetapkan matriks sendiri
    scene.object3D.updateMatrixWorld(true);
    var sinar = new T.Raycaster();
    sinar.setFromCamera(titik, kam);
    var kena = sinar.intersectObject(meja.object3D, true)[0];
    if (!kena) return;
    var o = kena.object;
    while (o && !(o.el && o.el.dataset.bahagian)) o = o.parent;
    if (o) pilih(o.el.dataset.bahagian);
  }

  var tekan = null;
  $('pentas').addEventListener('pointerdown', function (e) {
    tekan = { x: e.clientX, y: e.clientY, akhir: e.clientX, gerak: 0 };
  });
  window.addEventListener('pointermove', function (e) {
    if (!tekan) return;
    var dx = e.clientX - tekan.akhir;
    tekan.akhir = e.clientX;
    tekan.gerak = Math.max(tekan.gerak, Math.hypot(e.clientX - tekan.x, e.clientY - tekan.y));
    if (document.body.classList.contains('mod-3d')) meja.object3D.rotation.y += dx * 0.01;
  });
  window.addEventListener('pointerup', function (e) {
    if (tekan && tekan.gerak < 8) ketik(e.clientX, e.clientY);
    tekan = null;
  });
  window.addEventListener('pointercancel', function () { tekan = null; });

  Object.keys(BAHAGIAN).forEach(function (kunci) {
    var b = document.createElement('button');
    b.className = 'btn kecil';
    b.textContent = BAHAGIAN[kunci].nama;
    b.addEventListener('click', function () { pilih(kunci); });
    $('butang-bahagian').appendChild(b);
  });

  document.querySelectorAll('[data-zum]').forEach(function (b) {
    b.addEventListener('click', function () {
      skala = Math.min(2.5, Math.max(0.4, skala * Number(b.dataset.zum)));
      meja.object3D.scale.set(skala, skala, skala);
    });
  });

  function hentiKamera() {
    document.querySelectorAll('video').forEach(function (v) {
      if (v.srcObject) v.srcObject.getTracks().forEach(function (t) { t.stop(); });
    });
  }
  // Muat semula halaman: cara paling bersih untuk membuang AR.js
  $('btn-tamat').addEventListener('click', function () { hentiKamera(); location.reload(); });
  window.addEventListener('pagehide', hentiKamera);
  $('btn-mula').addEventListener('click', mulaAR);
  $('btn-3d').addEventListener('click', function () { binaScene(false); });
})();
