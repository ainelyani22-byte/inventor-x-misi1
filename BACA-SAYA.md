# INVENTOR X: AR MISSION (Fasa 4: Misi 1)

## Fail
| Fail | Fungsi |
| --- | --- |
| index.html | Halaman utama, nama/kelas, navigasi, senarai tujuh misi |
| ar.html | Makmal AR: mula/tamat, mesej ralat, panel komponen |
| marker.html | Halaman untuk mencetak marker Hiro |
| css/style.css | Reka bentuk (biru gelap, ungu, cyan, putih) |
| js/app.js | Navigasi dan simpanan nama/kelas (pada peranti sahaja) |
| js/ar.js | Kamera, AR.js, ketikan komponen, mod 3D sandaran |
| js/meja3d.js | Model meja prosedural dan maklumat komponen |

Pustaka (perlu internet): A-Frame 1.6.0 (aframe.io), AR.js 3.4.7 (raw.githack.com),
imej marker (raw.githubusercontent.com). Rangkaian sekolah mungkin menyekat laman ini.

## Hoskan melalui HTTPS (contoh: GitHub Pages)
1. Buat repositori GitHub baharu (public).
2. Muat naik SEMUA fail, kekalkan folder css dan js.
3. Settings > Pages > Deploy from a branch > main > /(root) > Save.
4. Buka https://NAMA-PENGGUNA.github.io/NAMA-REPO/

Membuka fail terus dari komputer (file://) bukan cara ujian yang sah untuk kamera.

## Google Sites
Letakkan BUTANG (Insert > Button) yang membuka pautan di atas. Jangan bergantung pada
Insert > Embed: kamera dalam halaman terbenam biasanya disekat.

## Senarai semak ujian (Fasa 3)
Uji pada telefon Android (Chrome) dan iPhone (Safari) jika ada.

| # | Ujian | Jangkaan | Lulus? |
| --- | --- | --- | --- |
| 1 | Isi nama dan kelas | Pergi ke halaman Misi | |
| 2 | Tekan Mula AR, benarkan kamera | Kamera belakang dipaparkan | |
| 3 | Halakan pada marker | "Marker dikesan", meja muncul di atas marker | |
| 4 | Bergerak mengelilingi marker | Sudut pandang meja berubah | |
| 5 | Ketik skru, kaki, muka meja, buku | Komponen menjadi kuning, info betul | |
| 6 | Jauhkan marker | Meja hilang, arahan "Halakan kamera" muncul | |
| 7 | Tekan Tamat | Kembali ke skrin mula, lampu kamera padam | |
| 8 | Tolak kebenaran kamera | Mesej ralat dan Mod 3D boleh digunakan | |
| 9 | Pusing telefon (melintang) | Meja masih sejajar dengan marker | |

Jika gagal, catat model telefon, pelayar, nombor ujian dan ambil tangkapan skrin.

## Fail baharu Fasa 4
misi1.html, css/misi.css, js/enjin-ar.js, js/markah.js, js/misi1-kes.js, js/misi1.js, RANCANGAN-MISI.md

## Kemas kini GitHub Pages
Repositori > Add file > Upload files > seret SEMUA isi folder (termasuk css dan js) > Commit changes.
Tunggu beberapa minit, kemudian muat semula halaman.
