/* Enjin AR untuk misi. Tetapan sama seperti js/ar.js yang sudah diuji
   (A-Frame 1.6.0, AR.js 3.4.7, marker Hiro). Makmal AR asal tidak diubah. */
var Enjin = (function () {
  'use strict';
  var URL_ARJS = 'https://raw.githack.com/AR-js-org/AR.js/3.4.7/aframe/build/aframe-ar.js';
  var scene = null, bekas = null, apabilaKetik = function () {}, mod = 'teks';

  function mesejKamera(e) {
    var n = e && e.name;
    if (n === 'NotAllowedError' || n === 'SecurityError') return 'Kebenaran kamera ditolak. Benarkan kamera, atau main tanpa kamera.';
    if (n === 'NotFoundError' || n === 'OverconstrainedError') return 'Tiada kamera ditemui. Main tanpa kamera.';
    if (n === 'NotReadableError') return 'Kamera sedang digunakan aplikasi lain.';
    return 'Kamera tidak dapat dimulakan. Main tanpa kamera.';
  }

  function muatSkrip(src) {
    return new Promise(function (ok, gagal) {
      var s = document.createElement('script');
      s.src = src; s.onload = ok;
      s.onerror = function () { s.remove(); gagal(); };
      document.head.appendChild(s);
    });
  }

  // Semak kamera dan muatkan AR.js. Gagal = Promise ditolak dengan mesej.
  function sediakanAR() {
    if (!window.isSecureContext) return Promise.reject('Kamera memerlukan HTTPS.');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return Promise.reject('Pelayar ini tidak menyokong kamera.');
    if (!window.AFRAME) return Promise.reject('Pustaka 3D gagal dimuatkan. Semak internet.');
    return navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false })
      .then(function (aliran) {
        aliran.getTracks().forEach(function (t) { t.stop(); });
        return muatSkrip(URL_ARJS).catch(function () { throw 'Pustaka AR gagal dimuatkan. Cuba lagi.'; });
      }, function (e) { throw mesejKamera(e); });
  }

  function mula(pilihan, pentas, status) {
    mod = window.AFRAME ? pilihan : 'teks';
    document.body.classList.add(mod === 'ar' ? 'mod-ar' : 'mod-3d');
    if (mod === 'teks') { status.textContent = 'Paparan 3D tidak tersedia. Guna butang komponen.'; return; }

    scene = document.createElement('a-scene');
    scene.setAttribute('embedded', '');
    scene.setAttribute('vr-mode-ui', 'enabled: false');
    scene.setAttribute('device-orientation-permission-ui', 'enabled: false');
    scene.setAttribute('renderer', 'alpha: true; antialias: true');
    bekas = document.createElement('a-entity');
    var kamera = document.createElement('a-entity');
    kamera.setAttribute('camera', '');

    if (mod === 'ar') {
      scene.setAttribute('arjs', 'sourceType: webcam; debugUIEnabled: false');
      var marker = document.createElement('a-marker');
      marker.setAttribute('preset', 'hiro');
      marker.setAttribute('emitevents', 'true');
      marker.setAttribute('smooth', 'true');
      marker.appendChild(bekas);
      var cari = '🔍 Halakan kamera pada marker Hiro';
      status.textContent = cari;
      marker.addEventListener('markerFound', function () { status.textContent = '✅ Marker dikesan'; });
      marker.addEventListener('markerLost', function () { status.textContent = cari; });
      scene.appendChild(marker);
    } else {
      kamera.setAttribute('look-controls', 'enabled: false');
      kamera.setAttribute('position', '0 1.3 3.2');
      kamera.setAttribute('rotation', '-25 0 0');
      bekas.setAttribute('rotation', '0 25 0');
      status.textContent = 'Mod 3D (bukan AR): seret untuk memusingkan';
      scene.appendChild(bekas);
    }
    scene.appendChild(kamera);
    pentas.appendChild(scene);
  }

  function model(el) {
    if (!bekas) return;
    while (bekas.firstChild) bekas.removeChild(bekas.firstChild);
    bekas.appendChild(el);
  }

  function serlah(kunci) {
    if (!bekas) return;
    bekas.querySelectorAll('[data-bahagian]').forEach(function (el) {
      el.setAttribute('material', 'color', el.dataset.bahagian === kunci ? '#fde047' : el.dataset.warna);
    });
  }

  function ketik(x, y) {
    if (!scene || !scene.camera || !scene.canvas || !bekas.object3D.parent) return;
    if (!bekas.object3D.parent.visible) return;
    var r = scene.canvas.getBoundingClientRect();
    var T = window.AFRAME.THREE, kam = scene.camera;
    var titik = new T.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    kam.projectionMatrixInverse.copy(kam.projectionMatrix).invert();
    scene.object3D.updateMatrixWorld(true);
    var sinar = new T.Raycaster();
    sinar.setFromCamera(titik, kam);
    var kena = sinar.intersectObject(bekas.object3D, true)[0];
    if (!kena) return;
    var o = kena.object;
    while (o && !(o.el && o.el.dataset.bahagian)) o = o.parent;
    if (o) apabilaKetik(o.el.dataset.bahagian);
  }

  var tekan = null;
  function pasang(pentas, fn) {
    apabilaKetik = fn;
    pentas.addEventListener('pointerdown', function (e) {
      tekan = { x: e.clientX, y: e.clientY, akhir: e.clientX, gerak: 0 };
    });
    window.addEventListener('pointermove', function (e) {
      if (!tekan) return;
      var dx = e.clientX - tekan.akhir;
      tekan.akhir = e.clientX;
      tekan.gerak = Math.max(tekan.gerak, Math.hypot(e.clientX - tekan.x, e.clientY - tekan.y));
      if (mod === '3d' && bekas && bekas.object3D) bekas.object3D.rotation.y += dx * 0.01;
    });
    window.addEventListener('pointerup', function (e) {
      if (tekan && tekan.gerak < 8) ketik(e.clientX, e.clientY);
      tekan = null;
    });
    window.addEventListener('pointercancel', function () { tekan = null; });
  }

  function henti() {
    document.querySelectorAll('video').forEach(function (v) {
      if (v.srcObject) v.srcObject.getTracks().forEach(function (t) { t.stop(); });
    });
  }
  window.addEventListener('pagehide', henti);

  return { sediakanAR: sediakanAR, mula: mula, pasang: pasang, model: model, serlah: serlah, henti: henti };
})();
