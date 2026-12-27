/* Meja 3D dibina secara prosedural (tiada fail model luaran).
   Fakta komponen: Buku Teks RBT Tingkatan 2, Jadual 1.2.2. */
var BAHAGIAN = {
  muka:  { nama: 'Muka meja', info: 'Komponen. Muka meja memegang buku.' },
  kaki:  { nama: 'Kaki meja', info: 'Komponen. Kaki meja memegang muka meja.' },
  skru:  { nama: 'Skru',      info: 'Komponen. Skru memegang kaki meja dan muka meja.' },
  buku:  { nama: 'Buku',      info: 'Objek (penerima kesan). Buku dipegang oleh meja.' },
  lantai:{ nama: 'Lantai',    info: 'Supersistem (faktor persekitaran). Lantai memegang kaki meja.' }
};

function binaMeja() {
  var meja = document.createElement('a-entity');

  function tambah(tag, bahagian, warna, atribut) {
    var el = document.createElement(tag);
    Object.keys(atribut).forEach(function (k) { el.setAttribute(k, atribut[k]); });
    el.setAttribute('material', 'color: ' + warna);
    el.dataset.bahagian = bahagian;
    el.dataset.warna = warna;
    meja.appendChild(el);
  }

  tambah('a-box', 'lantai', '#475569', { width: 2, height: 0.04, depth: 1.5, position: '0 0.02 0' });
  [[-0.65, -0.4], [0.65, -0.4], [-0.65, 0.4], [0.65, 0.4]].forEach(function (p) {
    tambah('a-box', 'kaki', '#8b5cf6', { width: 0.12, height: 0.8, depth: 0.12, position: p[0] + ' 0.44 ' + p[1] });
    // kepala skru di muka hadapan atau belakang setiap kaki
    var z = p[1] + (p[1] > 0 ? 0.075 : -0.075);
    tambah('a-sphere', 'skru', '#e2e8f0', { radius: 0.045, position: p[0] + ' 0.77 ' + z });
  });
  tambah('a-box', 'muka', '#c084fc', { width: 1.5, height: 0.1, depth: 1, position: '0 0.89 0' });
  tambah('a-box', 'buku', '#22d3ee', { width: 0.45, height: 0.1, depth: 0.32, position: '-0.25 0.99 0', rotation: '0 20 0' });
  return meja;
}

function serlahkan(meja, kunci) {
  meja.querySelectorAll('[data-bahagian]').forEach(function (el) {
    el.setAttribute('material', 'color', el.dataset.bahagian === kunci ? '#fde047' : el.dataset.warna);
  });
}
