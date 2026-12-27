/* Kandungan Misi 1. Definisi: Buku Teks RBT Tingkatan 2 ms 2-4; DSKP 1.1.1.
   Situasi ialah contoh baharu (bukan daripada buku teks).
   Bentuk 3D: [bentuk, bahagian, warna, x, y, z, a, b, c]
     kotak: a=lebar b=tinggi c=dalam | silinder: a=jejari b=tinggi | bola: a=jejari */
var KES = [
{
  tajuk: 'Botol air bocor', sasaran: 'getah',
  situasi: 'Botol air Aina menitiskan air di dalam beg walaupun penutupnya sudah diketatkan.',
  tindakan: 'Ganti gelang getah dengan yang baharu',
  bahagian: {
    penutup: ['Penutup', 'Sudah diputar ketat, tetapi air masih keluar.', 'Dibuka dan ditutup semudah dahulu.'],
    getah: ['Gelang getah', 'Haus dan merekah. Air menitis di sini.', 'Rapat dengan penutup. Tiada air menitis.'],
    badan: ['Badan botol', 'Tiada retak atau lubang.', 'Berat dan saiz sama seperti dahulu.']
  },
  inventif: false,
  sebab: ['Kebocoran selesai dan tiada masalah baharu timbul.',
          'Botol menjadi lebih berat selepas gelang diganti.',
          'Gelang getah ialah komponen yang kecil.'],
  model: function (s) { return [
    ['silinder','badan','#38bdf8',0,0.45,0,0.3,0.9],
    ['silinder','getah', s ? '#22c55e' : '#57534e',0,0.93,0, s ? 0.24 : 0.2,0.07],
    ['silinder','penutup','#a855f7',0,1.06,0,0.23,0.18]
  ].concat(s ? [] : [['bola','getah','#bae6fd',0.27,0.8,0.1,0.05],['bola','getah','#bae6fd',0.34,0.6,0.1,0.04]]); }
},
{
  tajuk: 'Botol mudah kemek', sasaran: 'badan',
  situasi: 'Botol aluminium nipis Hakim kemek setiap kali terjatuh.',
  tindakan: 'Tukar badan kepada keluli yang sangat tebal',
  bahagian: {
    penutup: ['Penutup', 'Boleh ditutup rapat.', 'Masih boleh ditutup rapat.'],
    badan: ['Badan botol', 'Nipis dan mempunyai kesan kemek.', 'Tidak kemek apabila jatuh.'],
    tapak: ['Berat botol', 'Ringan dan mudah dibawa.', 'Jauh lebih berat. Hakim cepat lenguh membawanya.']
  },
  inventif: true,
  sebab: ['Botol menjadi kukuh, tetapi timbul kesan sampingan: botol menjadi berat.',
          'Botol masih mudah kemek selepas ditukar.',
          'Keluli ialah bahan yang berbeza daripada aluminium.'],
  model: function (s) { return [
    ['silinder','badan', s ? '#94a3b8' : '#38bdf8',0,0.5,0, s ? 0.38 : 0.28,0.9],
    ['silinder','penutup','#a855f7',0,1.04,0,0.18,0.16],
    ['silinder','tapak','#1e293b',0,0.04,0, s ? 0.42 : 0.3, s ? 0.16 : 0.06]
  ].concat(s ? [] : [['bola','badan','#0369a1',0.2,0.55,0.18,0.1]]); }
},
{
  tajuk: 'Zip beg tersangkut', sasaran: 'zip',
  situasi: 'Zip beg sekolah Mei Ling tersangkut kerana ada habuk dan benang pada giginya.',
  tindakan: 'Bersihkan habuk dan benang pada gigi zip',
  bahagian: {
    zip: ['Zip', 'Tersekat di tengah. Ada habuk dan benang.', 'Bergerak dengan lancar.'],
    kain: ['Kain beg', 'Tidak koyak.', 'Kekal elok dan tidak koyak.'],
    tali: ['Tali beg', 'Kuat dan selesa.', 'Kekal kuat dan selesa.']
  },
  inventif: false,
  sebab: ['Zip kembali lancar tanpa menjejaskan bahagian lain beg.',
          'Kain beg koyak selepas zip dibersihkan.',
          'Zip terletak di bahagian atas beg.'],
  model: function (s) { return [
    ['kotak','kain','#7c3aed',0,0.5,0,0.9,1,0.45],
    ['kotak','zip','#e2e8f0',0,0.85,0.24,0.75,0.07,0.04],
    ['kotak','tali','#22d3ee',-0.3,0.55,-0.27,0.12,0.9,0.08],
    ['kotak','tali','#22d3ee',0.3,0.55,-0.27,0.12,0.9,0.08]
  ].concat(s ? [] : [['bola','zip','#a16207',0,0.85,0.29,0.08]]); }
},
{
  tajuk: 'Buku tidak muat', sasaran: 'kain',
  situasi: 'Beg Ravi terlalu kecil. Dua buah bukunya terpaksa dipegang dengan tangan.',
  tindakan: 'Besarkan beg sebanyak dua kali ganda',
  bahagian: {
    kain: ['Ruang beg', 'Penuh. Dua buku tidak muat.', 'Semua buku muat.'],
    tali: ['Tali bahu', 'Selesa dipakai.', 'Bahu Ravi sakit kerana beg kini berat apabila diisi penuh.'],
    buku: ['Buku', 'Dua buku berada di luar beg.', 'Semua buku sudah disimpan di dalam beg.']
  },
  inventif: true,
  sebab: ['Semua buku muat, tetapi timbul kesan sampingan: beg berat dan bahu sakit.',
          'Buku masih tidak muat di dalam beg yang besar.',
          'Beg yang besar mempunyai lebih banyak kain.'],
  model: function (s) {
    var w = s ? 1.2 : 0.7, h = s ? 1.25 : 0.75;
    return [
      ['kotak','kain','#7c3aed',0,h/2,0,w,h, s ? 0.65 : 0.4],
      ['kotak','tali','#22d3ee',-w/4,h/2,-(s ? 0.37 : 0.24),0.12,h,0.07],
      ['kotak','tali','#22d3ee',w/4,h/2,-(s ? 0.37 : 0.24),0.12,h,0.07]
    ].concat(s ? [] : [['kotak','buku','#f97316',0.7,0.06,0.1,0.4,0.1,0.55],['kotak','buku','#22c55e',0.7,0.17,0.1,0.4,0.1,0.55]]);
  }
},
{
  tajuk: 'Meja belajar bergoyang', sasaran: 'skru',
  situasi: 'Meja belajar Sofia bergoyang ketika dia menulis kerana skru pada kakinya longgar.',
  tindakan: 'Ketatkan skru yang longgar',
  bahagian: {
    muka: ['Muka meja', 'Condong dan bergoyang.', 'Rata dan stabil.'],
    skru: ['Skru', 'Longgar dan terkeluar sedikit.', 'Ketat. Tiada kerosakan pada skru atau kayu.'],
    kaki: ['Kaki meja', 'Bergerak apabila ditolak.', 'Tidak bergerak. Berat meja sama seperti dahulu.']
  },
  inventif: false,
  sebab: ['Meja stabil semula dan tiada masalah baharu timbul.',
          'Meja menjadi terlalu berat untuk dialihkan.',
          'Meja belajar digunakan setiap hari.'],
  model: function (s) {
    var z = s ? 0.4 : 0.48;
    return [
      ['kotak','muka','#c084fc',0,0.85,0,1.4,0.1,0.8],
      ['kotak','kaki','#8b5cf6',-0.6,0.4,-0.3,0.1,0.8,0.1], ['kotak','kaki','#8b5cf6',0.6,0.4,-0.3,0.1,0.8,0.1],
      ['kotak','kaki','#8b5cf6',-0.6,0.4,0.3,0.1,0.8,0.1], ['kotak','kaki','#8b5cf6',0.6,0.4,0.3,0.1,0.8,0.1],
      ['bola','skru', s ? '#e2e8f0' : '#b45309',-0.6,0.74,z,0.06], ['bola','skru', s ? '#e2e8f0' : '#b45309',0.6,0.74,z,0.06]
    ];
  }
},
{
  tajuk: 'Kerusi lipat tidak kukuh', sasaran: 'kaki',
  situasi: 'Kerusi lipat di rumah Daniel bergoyang kerana rangka kakinya terlalu nipis.',
  tindakan: 'Ganti dengan rangka besi yang sangat tebal',
  bahagian: {
    duduk: ['Tempat duduk', 'Terasa bergoyang apabila diduduki.', 'Stabil apabila diduduki.'],
    kaki: ['Rangka kaki', 'Nipis dan mudah bengkok.', 'Tebal, kukuh dan tidak bengkok.'],
    sandar: ['Sandaran (angkat kerusi)', 'Ringan. Daniel boleh mengangkatnya dengan sebelah tangan.', 'Berat. Daniel perlu bantuan untuk mengangkat dan menyimpannya.']
  },
  inventif: true,
  sebab: ['Kerusi menjadi kukuh, tetapi timbul kesan sampingan: berat dan sukar disimpan.',
          'Kerusi masih bergoyang dengan rangka tebal.',
          'Besi boleh dicat dengan pelbagai warna.'],
  model: function (s) {
    var t = s ? 0.16 : 0.06, c = s ? '#64748b' : '#cbd5e1';
    return [
      ['kotak','duduk','#22d3ee',0,0.6,0,0.75,0.08,0.7],
      ['kotak','sandar','#7c3aed',0,1.15,-0.32,0.75,0.5,0.08],
      ['kotak','kaki',c,-0.32,0.3,-0.3,t,0.6,t], ['kotak','kaki',c,0.32,0.3,-0.3,t,0.6,t],
      ['kotak','kaki',c,-0.32,0.3,0.3,t,0.6,t], ['kotak','kaki',c,0.32,0.3,0.3,t,0.6,t]
    ];
  }
}
];
