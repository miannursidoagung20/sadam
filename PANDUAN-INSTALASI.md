# SADaM v2.0 — Panduan Instalasi
**Frontend di GitHub Pages + Backend Google Apps Script (REST API)**

## Gambaran
```
Peramban pengguna ──► GitHub Pages  (index.html, css/, js/)          ← frontend statis (BARU)
        │
        └─ fetch() JSON ──► Google Apps Script Web App (…/exec) ──► Google Sheets "DB_SADaM" + Google Drive
                              backend (Kode.gs)                       ← data TIDAK berpindah
```
- **Data tidak dipindahkan.** Spreadsheet, Drive, akun pengguna, dan semua isinya tetap sama.
- Yang baru hanya **dua alamat**: alamat API (`…/exec`) dan alamat situs (`username.github.io/…`).
- Peralihan **paralel**: Blogger lama tetap berjalan sampai alamat baru terbukti baik. Tidak ada yang perlu dipulihkan bila ingin kembali.

---
## Bagian A — Backend (Google Apps Script) · ±10 menit
Prasyarat: proyek Apps Script SADaM yang sekarang (yang terhubung ke Spreadsheet DB_SADaM).

1. Buka proyek Apps Script SADaM (Spreadsheet → **Ekstensi → Apps Script**, atau script.google.com).
2. Buka berkas **`Kode.gs`**, tekan **Ctrl+A**, hapus, lalu tempel seluruh isi `Kode.gs` v2.0.
   *Berkas `Index`, `Stylesheet`, dan `JavaScript` (HTML) sudah tidak dipakai. Biarkan dulu, hapus nanti setelah Blogger dipensiunkan.*
3. **`appsscript.json`** tidak berubah dari versi sebelumnya. Bila belum terlihat di editor: **Project Settings → centang "Show appsscript.json manifest file in editor"**. Pastikan bagian `webapp` berisi `"executeAs": "USER_DEPLOYING"` dan `"access": "ANYONE_ANONYMOUS"`.
4. Simpan (**Ctrl+S**).
5. Klik **Deploy → New deployment** → ikon ⚙ **Select type → Web app**.
   - Description: `SADaM API v2.0`
   - **Execute as: Me**
   - **Who has access: Anyone**
   - Klik **Deploy**. Bila diminta izin: **Authorize access → pilih akun → Advanced → Go to … → Allow** (izinnya sama seperti sebelumnya).
   > ⚠️ **Gunakan "New deployment", jangan "Manage deployments → Edit" pada deployment lama.** Mengedit deployment lama akan mengubah Blogger Anda yang sedang berjalan.
6. Salin **Web app URL** (berakhiran **`/exec`**). Inilah alamat API Anda.
7. **Uji:** tempel `URL-API-ANDA?action=ping` di peramban. Harus tampil JSON seperti:
   `{"success":true,"data":{"app":"SADaM","versi":"2.0","waktu":"…"},"message":"OK"}`
   Bila yang tampil halaman login Google atau halaman HTML → lihat **Bagian F**.

---
## Bagian B — Frontend
1. Ekstrak **`sadam-frontend.zip`**. Hasilnya folder **`sadam-frontend`** yang **langsung berisi `index.html`**.
   **Folder inilah yang menjadi repositori GitHub** (`git init` dijalankan di dalam folder ini).
2. Buka **`js/config.js`** (Notepad atau VS Code). Ganti `PASTE_URL_WEB_APP_GAS_DI_SINI` dengan URL dari langkah A6 (tetap di dalam tanda kutip). Simpan.
3. **Uji lokal:** klik dua kali `index.html`. Di layar masuk klik **"Cek koneksi server"**: harus tampil hijau *"Terhubung… sinkron"*. Lalu masuk dengan akun Anda seperti biasa.
4. **Publikasi ke GitHub Pages** — dipandu langkah demi langkah di chat. Ringkasannya:
   1. Pasang Git dan buat akun GitHub.
   2. Buat repositori **publik** (mis. `sadam`) di GitHub.
   3. Di folder `sadam-frontend`: `git init` → `git add .` → `git commit -m "SADaM v2.0"`.
   4. Hubungkan ke repositori dan `git push`.
   5. Di GitHub: **Settings → Pages → Branch: `main`, folder: `/ (root)` → Save**.
   6. Tunggu ±1 menit; alamatnya `https://USERNAME.github.io/sadam/`.

---
## Bagian C — Uji penerimaan (centang satu per satu)
| # | Uji | Hasil yang benar |
|---|---|---|
| 1 | Buka alamat GitHub Pages | layar masuk tampil (dengan foto latar bila sudah diatur) |
| 2 | Klik **Cek koneksi server** | hijau, "sinkron", waktu respons tertera |
| 3 | Login Super Admin | Dashboard tampil dengan data yang sama seperti di Blogger |
| 4 | Dialog **Tampilan** | tertulis `SADaM v2.13 · server v2.5` (versi tampilan boleh lebih baru dari server) |
| 5 | Catat satu pembayaran uji → buka kwitansi | kwitansi tampil, nomor berurutan |
| 6 | Cetak kwitansi | jendela cetak terbuka, tata letak sama |
| 7 | Buka Laporan Bulanan | angka sama dengan di Blogger |
| 8 | Login **Wali Kelas** | hanya data kelasnya; tanpa tombol cetak kwitansi |
| 9 | Unggah / lihat foto latar | tampil di layar masuk dan Dashboard |
| 10 | Catat transaksi di GitHub Pages, lalu cek di Blogger lama | muncul di keduanya (satu Spreadsheet) |

---
## Bagian D — Peralihan paralel dan pembatalan
- Selama masa uji **dua alamat berjalan bersamaan** dan memakai **Spreadsheet yang sama**: transaksi dari salah satunya langsung terlihat di yang lain.
- Semua pengguna **login ulang satu kali** di alamat baru (penyimpanan sesi terpisah per alamat).
- Setelah yakin: umumkan alamat baru. Nasib Blogger lama (dipensiunkan / diberi tautan) diputuskan kemudian.
- **Pembatalan:** cukup kembali memakai Blogger lama. Tidak ada data yang perlu dipulihkan; repositori GitHub boleh dibiarkan atau dihapus.

---
## Bagian E — Memperbarui di kemudian hari
- **Frontend:** ganti berkas di folder → `git add .` → `git commit -m "update"` → `git push` → tunggu ±1 menit → **Ctrl+Shift+R** di peramban.
- **Backend:** ganti isi `Kode.gs` → **Deploy → Manage deployments → ✏ (pada deployment "SADaM API v2.0") → Version: New version → Deploy**. Alamat `/exec` tidak berubah.
- **Pembaruan tampilan saja** (mis. berkas `index.html`, `css/style.css`, `js/app.js`) cukup dengan `git push`; **backend tidak perlu diganti**. Jangan menimpa `js/config.js` (berisi alamat server Anda).
- **Cek kecocokan:** dialog **Tampilan** menampilkan `SADaM vX · server vY`. Peringatan **"Pembaruan belum lengkap"** hanya muncul bila backend **lebih lama** dari yang dibutuhkan tampilan (batas minimal ditulis di peringatan itu).

---
## Bagian F — Pemecahan masalah
| Gejala | Penyebab | Solusi |
|---|---|---|
| "Konfigurasi belum lengkap" | `js/config.js` belum diisi / URL salah | isi `GAS_URL` dengan URL berakhiran `/exec` |
| "Tidak dapat terhubung ke server" | internet mati; URL salah; akses bukan **Anyone**; ekstensi pemblokir iklan memblokir `script.google.com` | cek internet; ulangi A5–A6; matikan pemblokir untuk situs ini |
| "Server tidak mengembalikan data yang benar" | akses **Only myself**; URL berakhiran `/dev`; deployment dihapus | buat **New deployment** dengan akses **Anyone**; salin URL `/exec` |
| "Aksi tidak dikenal" saat login | `Kode.gs` di server masih versi lama | ulangi Bagian A (ganti `Kode.gs` → New deployment/New version) |
| Halaman GitHub 404 | Pages belum aktif; `index.html` tidak berada di akar repositori (salah folder) | aktifkan Pages (B4-5); pastikan `git init` dijalankan di folder yang berisi `index.html` |
| Fitur baru tidak muncul | cache peramban / Pages belum selesai | tunggu ±1 menit; **Ctrl+Shift+R** |
| Diminta login ulang | alamat baru | normal, hanya sekali |
| Foto latar tidak tampil | berbagi Drive diblokir akun Workspace | gunakan akun Google pribadi pemilik aplikasi |

---
## Bagian G — Memasang sebagai aplikasi (tanpa bilah alamat)
Setelah dipasang, SADaM punya **ikon sendiri di layar utama** dan terbuka **layar penuh tanpa bilah alamat browser**.

**Android (Chrome):** buka alamat situs → tombol **⋮** (kanan atas) → **Instal aplikasi** (atau **Tambahkan ke layar utama**) → **Instal**. Buka dari ikon **SADaM** di layar utama.
**iPhone/iPad (Safari):** buka alamat situs → tombol **Bagikan** → **Tambah ke Layar Utama** → **Tambah**.

Yang perlu diketahui:
- Efeknya **hanya bila dibuka dari ikon**. Dibuka dari tab browser biasa, bilah alamat tetap ada.
- Setiap perangkat memasangnya sendiri. Pembaruan lewat `git push` otomatis terlihat (aplikasi tidak menyimpan salinan lama).
- Gerak/tombol **kembali** berpindah ke halaman SADaM sebelumnya, tidak langsung menutup aplikasi.
- **Bila "Instal aplikasi" tidak muncul / ikon tidak tampil:** buka **☰ → Tampilan & akun → Tentang aplikasi → Cek pemasangan aplikasi**. Aplikasi memeriksa sendiri manifest, setiap ikon (ada/tidak, **persegi atau tidak**), HTTPS, dan layanan, lalu menyebut apa yang kurang. Penyebab paling umum: berkas baru (`manifest.webmanifest`, `sw.js`, folder `icons`) belum ikut di-`git push`, atau ikon **tidak persegi** (Chrome menolak ikon seperti itu).
- **Mengganti ikon:** timpa berkas di folder `icons` (`icon-192.png`, `icon-512.png`, `maskable-512.png` untuk Android; `apple-touch-icon.png` 180×180 untuk iPhone) dengan gambar **persegi** berukuran sama (192×192, 512×512, 180×180 — gambar lebar seperti 1200×1080 akan ditolak), lalu `git push`. Ikon yang sudah terpasang di HP berubah setelah aplikasi dihapus dan dipasang ulang.
- Nama di bawah ikon adalah **SADaM** (diatur di `manifest.webmanifest`).

---
## Bagian H — Buku Kas Umum (mulai v2.5)
Menu **☰ → Buku Kas Umum**, dan di HP juga tombol **Buku Kas** di menu bawah (Super Admin, Bendahara, dan Kepala Madrasah; **Wali Kelas** mendapat **Buku Kas Kelas**, lihat di bawah). Menu bawah Super Admin/Bendahara: Beranda · Buku Kas · **Bayar** (tengah) · Rekap · Pengeluaran; **Tagihan** tetap di ☰ dan terbuka dengan menyentuh kartu **Tunggakan Aktif** di Dashboard. Ada juga kartu **"Hari ini"** di Dashboard yang membukanya.
- **Harian:** pilih tanggal (◀ ▶ atau "Hari ini"). Berisi pemasukan, pengeluaran, selisih, saldo kas, rincian per metode / pos / petugas, daftar transaksi, dan kwitansi yang dibatalkan (tidak dihitung). Catatan yang diinput pada tanggal lain dari tanggal transaksinya diberi tanda **"dicatat belakangan"**.
- **Bulanan:** satu baris per hari bertransaksi dengan **saldo berjalan**; sentuh satu hari untuk melihat rinciannya. Bulan mengikuti pilihan bulan di bilah atas.
- **Cetak (A4)**, **Simpan PDF ke Drive**, dan **Bagikan WhatsApp** (ringkasan teks; Anda memilih penerimanya di WhatsApp) tersedia untuk harian maupun bulanan.
- **Wali Kelas (Buku Kas Kelas, hanya dilihat):** berisi pembayaran siswa **kelas yang diampu** saja, harian dan bulanan, per metode dan per pos, beserta kwitansi yang dibatalkan. **Tanpa** pengeluaran, saldo kas sekolah, cetak, PDF, dan WhatsApp. Menu bawah Wali Kelas: Beranda · Tagihan · Buku Kas · Rekap. Pembayaran saudara kandung di kelas lain tidak ikut tampil.
- Saldo dihitung dari seluruh transaksi aktif sebelumnya, sama dengan kartu "Saldo Bersih Kas" di Dashboard. Kas yang ada sebelum aplikasi dipakai tidak ikut terhitung.
- Pembaruan ini hanya mengubah tampilan: **backend tidak perlu diganti**.

---
## Bagian I — Pembaruan backend 2.1 dan frontend 2.8
**Urutan wajib:** (1) cadangan, (2) backend, (3) frontend. Frontend 2.8 membutuhkan backend 2.1; bila terbalik, aplikasi menampilkan peringatan "Pembaruan belum lengkap".
1. **Cadangan dulu:** Pengguna & Sistem → **Cadangkan ke Drive Sekarang**.
2. **Backend:** buka proyek Apps Script, ganti seluruh isi **Kode.gs** dengan berkas baru, **Simpan**, lalu **Deploy → Manage deployments → ✏ → Version: New version → Deploy** (alamat /exec tidak berubah). Uji `ALAMAT-ANDA/exec?action=ping`: harus menampilkan versi **2.1**.
3. **Frontend:** salin berkas dari ZIP pembaruan lalu `git add .`, `git commit`, `git push`.

**Fitur baru**
- **Tagih di muka (bayar di awal)** di kasir kini berlaku untuk **semua jenis tagihan**: bulanan, dan non-bulanan seperti Khataman, PAT, LKS (tahun ajaran aktif). Jenis per wali dibuat untuk wali siswa itu dengan memperhitungkan semua anaknya. Infak sukarela dicatat lewat Opsi tambahan, seragam lewat tab Seragam.
- **Hapus tagihan belum dibayar** (Super Admin): Data Master → Jenis Pembayaran & Tarif → ikon penghapus (🧽) pada jenis yang dimaksud. Pilih periode → **Lihat pratinjau** → ketik `HAPUS n` → hapus. Hanya tagihan yang **belum dibayar sama sekali** yang terhapus; yang sudah dibayar, dicicil, atau pernah dibayar lalu dibatalkan tetap ada. Iuran bulanan pada **bulan yang sudah lewat tidak dapat dihapus** (itu tunggakan nyata). **Cadangan Spreadsheet dibuat otomatis** sebelum menghapus, dan tindakannya tercatat di Log Audit. Tagihan bisa dibuat lagi nanti lewat "Buat Tagihan"; siswa yang sudah punya tagihan dilewati.
- **Saldo awal kas:** Pengaturan → Format & Pesan → *Saldo awal kas (Rp)*, angka bulat tanpa titik. Dipakai pada Saldo Bersih Kas (Dashboard) dan saldo Buku Kas Umum.
- **Alat pemulihan** untuk pemilik (dijalankan dari editor Apps Script): lihat **PANDUAN-PEMULIHAN.md**.

---
## Bagian J — Peran Admin (backend 2.2, frontend 2.9)
Peran **Admin** (tata usaha) mengelola data induk dan akun Wali Kelas, serta boleh **melihat** keuangan, tanpa mencatat uang.

| | Super Admin | Admin | Bendahara | Kepala | Wali Kelas |
|---|---|---|---|---|---|
| Siswa, wali, kelas, impor data siswa | ✓ | ✓ | – | – | – |
| Jenis, tarif, keringanan, item seragam, tahun ajaran, kenaikan kelas, buat tagihan | ✓ | – | – | – | – |
| Akun Wali Kelas (buat, ubah, reset password, hapus) | ✓ | ✓ | – | – | – |
| Akun peran lain, Pengaturan, Log Audit, cadangan/pemulihan, tutup buku | ✓ | – | – | – | – |
| Catat pembayaran, pengeluaran, seragam; batal/hapus kwitansi; pengingat WA | ✓ | – | ✓ (sebagian) | – | – |
| Lihat Dashboard, Tagihan, Rekap, Laporan Bulanan, Buku Kas Umum (cetak/PDF) | ✓ | ✓ | ✓ | ✓ | kelasnya saja |

**Pagar keamanan (dijaga di server, bukan hanya di tampilan):**
- Admin **tidak dapat** membuat, mengubah, mereset, mengganti username, atau menghapus akun selain Wali Kelas, dan tidak dapat menaikkan peran siapa pun (termasuk dirinya).
- Admin **tidak dapat** menyentuh tarif, jenis pembayaran, item seragam, atau tahun ajaran.
- Penghapusan siswa oleh Admin **maksimal 10 per proses** (penghapusan massal tetap Super Admin). Siswa yang punya riwayat pembayaran tetap tidak dapat dihapus oleh siapa pun.
- Admin hanya menerima daftar akun Wali Kelas dan permintaan reset milik Wali Kelas.

**Cara membuat akun Admin:** Super Admin → Pengguna & Sistem → Pengguna → Tambah Akun → Peran **Admin**. Admin mendapat menu: Dashboard, Tagihan, Rekap, Buku Kas, Laporan, **Data Induk**, dan **Akun Wali Kelas**. Di HP, menu bawahnya: Beranda · Data Induk · Buku Kas · Tagihan · Rekap.

**Urutan memperbarui:** (1) Cadangkan ke Drive Sekarang, (2) ganti `Kode.gs` lalu **Deploy → Manage deployments → ✏ → Version: New version → Deploy**, uji `?action=ping` harus **2.2**, (3) frontend `git push`.

---
## Bagian K — Efisiensi data (backend 2.3, frontend 2.10)
- **Pemeriksaan ringan:** setiap menit aplikasi hanya menanyakan "ada yang berubah?" (balasan beberapa puluh karakter). **Seluruh data hanya diunduh bila memang berubah**, atau bila data sudah lebih dari 10 menit, dan saat tab dibuka kembali. Dulu seluruh data diunduh setiap menit.
- **Penyimpanan cepat yang aman:** bila penyimpanan browser penuh, salinan lama dihapus supaya angka basi tidak pernah tampil. Aplikasi tetap berjalan, hanya tanpa tampilan instan.
- **Kartu "Ukuran data & kecepatan"** (Pengguna & Sistem → tab Sistem, Super Admin): ukuran dan lama unduhan terakhir, penilaian (**Aman** < 2 MB, **Mulai besar** 2–5 MB, **Besar** > 5 MB), pemakaian penyimpanan browser, dan jumlah baris tiap sheet. Bila **Besar**, atau penyimpanan browser sering penuh, saatnya merencanakan arsip per tahun ajaran.
- Backend lama tetap dapat dipakai sementara: tampilan akan kembali ke cara lama (unduh penuh) sampai backend diperbarui.
- **Urutan memperbarui:** cadangan → `Kode.gs` + **New version** (uji `?action=ping` harus **2.3**) → frontend `git push`.

---
## Bagian L — Bukti bayar ke wali (WhatsApp)
- **Hanya Super Admin dan Bendahara.** Tombol **Kirim bukti ke wali** ada di kartu transaksi terakhir setelah menyimpan pembayaran, di pratinjau kwitansi, dan di tiap baris **Riwayat Transaksi & Kwitansi** (ikon WhatsApp). Bila perlu dikirim ulang, cukup tekan lagi.
- **Isi pesan hanya mencantumkan tanggal transaksi, tanpa jam.** Jam pada data adalah waktu input, yang bisa berbeda dari waktu pembayaran.
- Di pratinjau kwitansi ada kotak **Sertakan sisa tunggakan** (bawaan mati). Bila dicentang, pesan memuat jumlah sisa tagihan seluruh anak wali itu. Ada juga tombol **Salin teks** untuk dikirim lewat kanal lain.
- **Templat dapat diubah:** Pengaturan → Format & Pesan → *Templat pesan bukti bayar ke wali*. Placeholder: `{sapaan} {wali} {siswa} {kelas} {no} {tanggal} {pos} {total} {metode} {sisa} {madrasah}`. Kosongkan untuk memakai bawaan.
- Wali **tanpa nomor** atau **donatur luar**: WhatsApp terbuka tanpa penerima, lalu Anda memilih sendiri. Kwitansi yang **dibatalkan atau dihapus tidak dapat dikirim**.
- Pesan tidak pernah terkirim otomatis; selalu lewat tombol. WhatsApp hanya memastikan pesan **dibuka**, bukan terkirim.
- Hanya frontend: cukup `git push`.

---
## Bagian M — Pelacakan kirim dan foto nota (backend 2.4, frontend 2.12)
**Urutan memperbarui:** cadangan → `Kode.gs` + **New version** (uji `?action=ping` harus **2.4**) → frontend `git push`. Pada pembukaan pertama, sheet baru **KirimTerakhir** dan **NotaPengeluaran** dibuat otomatis.

**Pelacakan "terakhir diingatkan" dan "bukti terkirim"** (Super Admin dan Bendahara)
- Dicatat di **server**, jadi semua perangkat dan petugas melihat hal yang sama. Dulu catatan di halaman Pengingat hanya tersimpan di browser tiap perangkat.
- Yang dicatat saat tombol WhatsApp **ditekan**: waktu, siapa, dan berapa kali. WhatsApp hanya memastikan pesan **dibuka**, bukan benar-benar terkirim. Tekan ganda dalam 10 detik dihitung sekali.
- Halaman **Pengingat**: tiap wali menampilkan "Terakhir: kemarin · Bendahara (2×)" atau "Belum pernah diingatkan"; tombol berubah menjadi **Ingatkan Lagi**; ada penyaring **Belum pernah diingatkan** dan **Belum / lebih dari 7 hari**. Kartu di **Tagihan** juga menampilkan "Terakhir diingatkan".
- **Bukti bayar:** pratinjau kwitansi menampilkan "Bukti terakhir dikirim …" atau "Belum pernah dikirim"; ikon WhatsApp di **Riwayat** diberi tanda centang bila sudah dikirim.

**Foto nota pengeluaran**
- Formulir pengeluaran punya kolom **Foto nota (opsional)** (kamera atau galeri). Foto **dikecilkan otomatis** di HP lalu diunggah setelah Simpan. Maksimal **3 foto** per pengeluaran. Menambah atau menghapus foto bisa juga dari formulir **ubah** pengeluaran.
- Tombol klip 📎 dengan jumlah foto muncul di daftar pengeluaran dan di Buku Kas Umum. Yang boleh **melihat**: Super Admin, Admin, Bendahara, Kepala. Yang boleh **menambah/menghapus**: Super Admin dan Bendahara. Menghapus foto perlu menekan tombol Hapus **dua kali**.
- Berkas disimpan **privat** di Drive (`SADaM_Madrasah/Nota`), tidak memiliki tautan berbagi, dan hanya dapat dibaca lewat aplikasi. Foto yang dihapus dipindah ke tempat sampah Drive (dapat dipulihkan 30 hari).
- **Perhatikan:** foto nota adalah berkas Drive terpisah, **tidak ikut** dalam salinan cadangan Spreadsheet. Perkiraan pemakaian ruang Drive: ±250 KB per foto.

---
## Bagian N — PDF privat (backend 2.5, frontend 2.13)
**Mengapa:** sebelumnya setiap PDF yang disimpan (kwitansi, Laporan Bulanan, Buku Kas Umum) diberi izin **"siapa pun yang memegang tautan dapat membuka"**. PDF itu memuat nama siswa dan nominal, jadi tautan yang diteruskan (misalnya ke grup WhatsApp) dapat dibuka siapa saja. Di Drive berkas seperti itu ditandai ikon dua orang.

**Sekarang:**
- PDF baru disimpan **privat** di Drive (`SADaM_Madrasah/PDF`), tanpa tautan berbagi, dan **langsung terunduh** di perangkat saat Anda menekan Simpan PDF. Tidak ada lagi tautan "Buka di Drive".
- Untuk mengirim PDF ke wali: kirim **berkasnya** dari folder Unduhan perangkat (lampirkan di WhatsApp), bukan tautan.
- Foto latar login tetap publik karena memang ditampilkan di layar masuk.

**Satu kali, untuk PDF lama:** buka proyek Apps Script → pilih fungsi **`cabutBerbagiPdf`** di bilah atas → **Run** → baca **Log eksekusi**, harus muncul "N berkas PDF kini privat". Setelah itu **tautan PDF lama yang pernah dikirim tidak dapat dibuka lagi** oleh siapa pun selain pemilik Drive.

**Urutan memperbarui:** cadangan → `Kode.gs` + **New version** (`?action=ping` harus **2.5**) → frontend `git push` → jalankan `cabutBerbagiPdf` sekali.

---
## Catatan keamanan
- Repositori GitHub gratis harus **publik**, tetapi **tidak berisi kredensial**: hanya kode tampilan dan alamat API.
- Alamat API bukan rahasia. Keamanan data dijaga oleh **login berperan di server**: setiap aksi diperiksa ulang, bukan hanya di tampilan.
- Server hanya membuka **55 fungsi** yang dipakai tampilan; fungsi setup, reset admin, pemicu cadangan, dan fungsi privat hanya dapat dijalankan dari editor.
- Jangan pernah menaruh berkas data, cadangan, atau Spreadsheet di repositori.
