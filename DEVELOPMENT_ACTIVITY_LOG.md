# DEVELOPMENT ACTIVITY LOG

## 28 Desember 2026

### Project: Porto
**Modul/Halaman:** Fondasi monorepo, web, dan mobile

**Ringkasan:** Menyiapkan monorepo awal dengan aplikasi Next.js dan Flutter.

#### Fixed
- [x] Mengatasi kegagalan build APK akibat folder socket Java di Windows dan mencatat caranya di `flutter/README.md`.

#### Add
- [x] Menambahkan aplikasi Next.js dengan TypeScript dan App Router di `web/`.
- [x] Menambahkan aplikasi Flutter di `flutter/`, build APK debug Android berhasil.
- [ ] Memeriksa build iOS (membutuhkan macOS dan Xcode).
- [x] Menambahkan metadata SEO, `robots.txt`, dan `sitemap.xml` pada web.
- [x] Menambahkan contoh environment web di `web/.env.example`.
- [x] Menambahkan test halaman awal, pergantian tema, dan API client pada mobile.
- [x] Menambahkan README utama, web, mobile, dan panduan di `docs/`.
- [x] Menambahkan `.gitignore` agar aturan agent dan kredensial tidak ikut commit.

#### UI Update
- [x] Membuat layout web dengan header dan footer.
- [x] Membuat halaman awal web.
- [x] Membuat halaman awal mobile.
- [x] Membuat tema terang dan gelap pada mobile.

#### Logic Update
- [x] Membuat state pergantian tema pada mobile.
- [x] Membuat navigasi dasar pada mobile.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- [x] Menyiapkan API client web, belum terhubung ke backend.
- [x] Menyiapkan API client mobile, belum terhubung ke backend.

**Commit terkait:**
- Menambahkan aplikasi web Next.js
- Menambahkan aplikasi mobile Flutter

---

### Project: Porto
**Modul/Halaman:** Struktur project

**Ringkasan:** Menghapus aplikasi Flutter agar project hanya memakai Next.js.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- Tidak ada perubahan pada bagian ini.

#### UI Update
- [x] Menghapus tampilan aplikasi mobile.

#### Logic Update
- [x] Menghapus kode aplikasi Flutter di folder `flutter/`.
- [x] Menyesuaikan `README.md` untuk project Next.js.
- [x] Menyesuaikan `docs/README.md` untuk project Next.js.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- [x] Menghapus API client mobile.

**Commit terkait:**
- Dicatat pada pembaruan log berikutnya, karena log ini ikut dalam commit penghapusan.

---

### Project: Porto
**Modul/Halaman:** Website portofolio (beranda, profil, proyek, kontak)

**Ringkasan:** Membuat website portofolio bertema peta subway New York dengan animasi di semua halaman.

#### Fixed
- [x] Memperbaiki tinggi hero agar muat dalam satu layar.
- [x] Memperbaiki halaman yang sedikit lebih lebar dari layar HP.

#### Add
- [x] Menambahkan beranda dengan tiga proyek pilihan dan daftar teknologi.
- [x] Menambahkan halaman profil.
- [x] Menambahkan halaman proyek berisi lima proyek dari GitHub.
- [x] Menambahkan halaman kontak dengan tombol salin email.
- [x] Menambahkan halaman 404.
- [x] Menambahkan pustaka animasi Motion.

#### UI Update
- [x] Membuat animasi jalur dan kereta pada hero.
- [x] Membuat huruf nama yang berubah lebar mengikuti kursor.
- [x] Membuat papan huruf berputar untuk peran dan teknologi.
- [x] Membuat panel proyek bertumpuk dengan garis stasiun yang tergambar.
- [x] Membuat pintu kereta yang terbuka mengikuti scroll.
- [x] Membuat transisi tiga jalur saat berpindah halaman.
- [x] Menyesuaikan tampilan untuk ukuran HP.

#### Logic Update
- [x] Membuat filter proyek web dan mobile.
- [x] Mematikan animasi jika pengguna memilih pengurangan gerakan di perangkatnya.
- [x] Menambahkan semua halaman ke `sitemap.xml`.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Menghapus aplikasi Flutter dari project (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

## 29 Desember 2026

### Project: Porto
**Modul/Halaman:** Desain portofolio (dokumen dan prototipe)

**Ringkasan:** Menyusun dokumen desain dan prototipe interaktif konsep The Block. Kode website belum diubah.

#### Fixed
- [x] Memperbaiki menu prototipe yang melewati layar HP.

#### Add
- [x] Menambahkan `docs/desain-portofolio.md` berisi pengguna, struktur halaman, alur, identitas visual, dan keputusan yang belum selesai.

#### UI Update
- [x] Membuat tiga arah desain beranda sebagai pembanding.
- [x] Membuat prototipe tujuh halaman dengan maket kota 3D, mode malam, dan tampilan HP.

#### Logic Update
- [x] Mensimulasikan pencarian, filter, dan formulir kontak di prototipe.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Membuat website portofolio dengan animasi bertema subway New York (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Desain portofolio (konsep City Bird)

**Ringkasan:** Mengganti konsep The Block dengan City Bird yang lebih ramai, berwarna, dan penuh animasi. Kode website belum diubah.

#### Fixed
- [x] Memperbaiki sayap merpati yang tidak mengepak saat terbang.
- [x] Memperbaiki judul proyek yang menempel ke gambar.

#### Add
- [x] Menambahkan maskot merpati dan lima adegan proyek pada prototipe.

#### UI Update
- [x] Membuat ulang prototipe tujuh halaman dengan warna dan huruf baru.
- [x] Menambahkan animasi pada judul, kartu, tombol, formulir, dan perpindahan halaman.
- [x] Memperbarui identitas visual di `docs/desain-portofolio.md`.

#### Logic Update
- [x] Menambahkan tombol penghenti animasi pada prototipe.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Menambahkan dokumen desain portofolio konsep The Block (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Website portofolio City Bird

**Ringkasan:** Mengganti seluruh tampilan subway dengan City Bird dalam satu halaman scroll tanpa navbar dan header.

#### Fixed
- [x] Memperbaiki kartu bukti keahlian yang sempat menampilkan proyek yang salah.

#### Add
- [x] Menambahkan maskot merpati, lima adegan proyek, dan ikon situs.
- [x] Menambahkan penanda untuk CV dan gambar layar yang belum tersedia.

#### UI Update
- [x] Menggabungkan proyek, keahlian, layanan, profil, dan kontak menjadi satu halaman berbahasa Inggris.
- [x] Menambahkan animasi scroll, huruf judul, kartu, tombol, dan klik.
- [x] Menghapus halaman, navbar, dan komponen bertema subway.

#### Logic Update
- [x] Menambahkan pemeriksaan formulir kontak yang membuka aplikasi email pengunjung.
- [x] Mengalihkan alamat halaman lama ke bagian yang sesuai.
- [x] Menambahkan tombol penghenti animasi.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Mengganti konsep desain portofolio menjadi City Bird (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** CV

**Ringkasan:** Membuat CV satu halaman berbahasa Inggris dan memasangnya di website.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- [x] Menambahkan CV PDF beserta sumbernya di `docs/cv/`.

#### UI Update
- [x] Mengganti penanda CV di bagian perekrut dengan tombol unduh.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Membangun website portofolio City Bird dalam satu halaman scroll (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** CV (pengalaman kerja)

**Ringkasan:** Menulis ulang CV dengan pengalaman magang dan freelance di PT. Deswa Invisco Multitama.

#### Fixed
- [x] Memperbaiki perusahaan dan masa kerja freelance serta waktu magang.

#### Add
- [x] Menambahkan HRIS Dignity, Deswa CoreSystem, dan Reinsurance Report ke pengalaman kerja.

#### UI Update
- [x] Menambahkan kalimat pembuka dan menempatkan pengalaman kerja di atas proyek.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Menambahkan CV dan tombol unduh di website portofolio (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Pengalaman kerja dan performa animasi

**Ringkasan:** Menampilkan pengalaman di PT. Deswa Invisco Multitama pada website dan meringankan animasi.

#### Fixed
- [x] Memperbaiki animasi yang berat di HP karena gambar di luar layar tetap bergerak.

#### Add
- [x] Menambahkan bagian pengalaman kerja dengan adegan HRIS Dignity.

#### UI Update
- [x] Menambahkan merpati yang terbang dari masa magang ke kontrak mengikuti scroll.

#### Logic Update
- [x] Menghentikan animasi selama gambarnya tidak terlihat.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Memperbarui pengalaman kerja PT Deswa di CV (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** CV bahasa Indonesia

**Ringkasan:** Membuat CV versi bahasa Indonesia dengan isi yang sama dengan versi Inggris.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- [x] Menambahkan CV bahasa Indonesia beserta PDF di `docs/cv/`.

#### UI Update
- Tidak ada perubahan pada bagian ini.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Meringankan animasi yang tidak terlihat di layar (task sebelumnya)
- Menambahkan pengalaman kerja PT Deswa di halaman utama (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Pita berjalan

**Ringkasan:** Mengganti daftar teknologi di pita berjalan dengan kalimat santai.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- Tidak ada perubahan pada bagian ini.

#### UI Update
- [x] Mengganti isi kedua pita dan memperlambat gerakannya agar mudah dibaca.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Menambahkan CV versi bahasa Indonesia (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Tulisan seluruh halaman

**Ringkasan:** Membuat tulisan website lebih santai dan tetap profesional, dengan lebih sedikit istilah teknis.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- Tidak ada perubahan pada bagian ini.

#### UI Update
- [x] Mengganti kata di tiga pita merpati terbang.
- [x] Menulis ulang teks pembuka, proyek, layanan, tahap kerja, pengalaman, dan bagian perekrut.
- [x] Menampilkan nama teknologi hanya di bagian keahlian.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Mengganti isi pita berjalan dengan kalimat santai (task sebelumnya)
- Mengganti kata di pita merpati terbang
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Gaya bahasa seluruh website

**Ringkasan:** Mengubah tulisan seluruh website menjadi profesional, jelas, dan minim istilah teknis.

#### Fixed
- [x] Memperbaiki judul penutup yang terpotong di layar 320 piksel.

#### Add
- Tidak ada perubahan pada bagian ini.

#### UI Update
- [x] Menulis ulang judul, penjelasan, tombol, formulir, pita berjalan, dan halaman 404.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Membuat tulisan website lebih santai dan profesional (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Kotak fitur proyek dan HRIS Dignity

**Ringkasan:** Mengisi kotak fitur yang kosong dengan ilustrasi bergerak dan teks yang lebih besar.

#### Fixed
- [x] Memperbaiki judul fitur yang terlalu dekat dengan tepi kotak di layar 1024 piksel.

#### Add
- [x] Menambahkan 24 ilustrasi, satu untuk setiap fitur.

#### UI Update
- [x] Menata ulang kotak fitur untuk laptop dan HP.
- [x] Menggerakkan gambar hanya pada kotak yang dipilih atau disentuh kursor.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Mengubah tulisan seluruh website menjadi profesional (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Maskot merpati di seluruh halaman

**Ringkasan:** Membuat merpati lebih hidup dengan pose terbang baru, manuver di udara, dan tingkah saat berdiri.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- [x] Menambahkan pose terbang dengan dua sayap yang menekuk dan syal.
- [x] Menambahkan penerbangan berputar di bagian pembuka dan pengalaman.

#### UI Update
- [x] Mengubah pita warna menjadi penerbangan berformasi, berputar, dan berguling.
- [x] Membuat merpati berjalan, berbalik arah, dan lepas landas di bagian cara kerja.
- [x] Menambahkan gerakan menoleh, melompat kecil, dan melambai.

#### Logic Update
- [x] Menghentikan penerbangan saat gerakan dimatikan pengunjung atau perangkatnya.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Menambahkan ilustrasi bergerak pada kotak fitur proyek (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Formulir kontak

**Ringkasan:** Menyiapkan pengiriman pesan langsung ke email Renno. Pengiriman sungguhan menunggu kunci Resend.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- [x] Menambahkan tampilan pesan terkirim dan pesan gagal.

#### UI Update
- [x] Mengembalikan merpati bersama suratnya saat pengiriman gagal.

#### Logic Update
- [x] Mencegah pesan yang sama terkirim dua kali.
- [x] Menolak pesan dari bot dengan kolom jebakan.

#### Backend Update
- [x] Menambahkan pengiriman pesan di server dengan pemeriksaan ulang isian.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- [x] Menghubungkan formulir ke layanan Resend dan mengujinya dengan layanan tiruan.
- [x] Menguji pengiriman ke email Renno dengan kunci asli.

**Commit terkait:**
- Membuat merpati terbang dan bergerak lebih hidup (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Bagian pembuka

**Ringkasan:** Menambahkan karakter kartun Renno di kiri laptop, dengan merpati di kanan.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- [x] Menambahkan karakter Renno yang melambai, berkedip, dan melirik kursor.

#### UI Update
- [x] Menata ulang karakter, laptop, dan merpati supaya seimbang di laptop dan HP.
- [x] Membuat merpati terbang di belakang karakter.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Mengirim pesan formulir kontak langsung ke email (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Karakter Renno di bagian pembuka

**Ringkasan:** Menggambar ulang karakter Renno supaya lebih menarik dan memegang gelas kopi putih.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- [x] Menambahkan gelas kopi putih dengan animasi uap aroma.

#### UI Update
- [x] Menggambar ulang wajah, rambut, dan lengan karakter.
- [x] Mengganti lambaian tangan dengan gerakan mengangkat gelas.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Menambahkan karakter Renno di bagian pembuka (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Karakter Renno di bagian pembuka

**Ringkasan:** Memperbaiki tangan yang memegang gelas dan menambahkan headset berkabel.

#### Fixed
- [x] Memperbaiki posisi tangan dan jari supaya benar-benar menggenggam gelas.

#### Add
- [x] Menambahkan headset dengan kabel yang menjuntai ke bawah sampai ke laptop.
- [x] Menambahkan animasi not musik, denyut headset, dan aliran cahaya di kabel.

#### UI Update
- [x] Membuat kepala karakter mengangguk mengikuti irama.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Menggambar ulang karakter Renno dengan kopi beraroma (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Bagian proyek

**Ringkasan:** Menghapus tulisan "Screenshots coming soon" dari semua proyek.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- Tidak ada perubahan pada bagian ini.

#### UI Update
- [x] Menghapus penanda "Screenshots coming soon" di setiap proyek.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Memperbaiki genggaman kopi dan menambahkan headset berkabel (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Deployment

**Ringkasan:** Website sudah online di https://rennonuroktaviano.vercel.app.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- [x] Menambahkan alamat website dan cara deploy di README.

#### UI Update
- Tidak ada perubahan pada bagian ini.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- [x] Deploy website ke Vercel dan menguji halaman, CV, dan pengalihan alamat lama.
- [ ] Memasang kunci Resend di Vercel supaya formulir kontak terkirim langsung.

**Commit terkait:**
- Menghapus tulisan gambar layar yang belum tersedia (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

## 30 Desember 2026

### Project: Porto
**Modul/Halaman:** Footer dan alamat situs

**Ringkasan:** Mengubah footer menjadi stasiun subway dan memperbaiki alamat situs di sitemap.

#### Fixed
- [x] Memperbaiki alamat di sitemap dan robots yang masih menunjuk ke localhost saat online.

#### Add
- [x] Menambahkan stasiun subway dengan kereta yang membawa Renno dan merpati.

#### UI Update
- [x] Mengubah tautan media sosial, "Pause motion", dan "Back to the top" menjadi papan bergaya subway.
- [x] Menambahkan keterangan fungsi pada tombol "Pause motion".

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- [x] Mengganti alamat website di README ke akun Vercel pribadi.

**Commit terkait:**
- Menambahkan alamat website dan cara deploy (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** Footer

**Ringkasan:** Menghapus tombol "Pause motion" supaya semua animasi selalu aktif.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- Tidak ada perubahan pada bagian ini.

#### UI Update
- [x] Menghapus tombol "Pause motion" dan merapikan susunan footer.

#### Logic Update
- [x] Menghapus kode penghenti animasi. Pengaturan pengurangan gerakan di perangkat pengunjung tetap dihormati.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- Tidak ada perubahan pada bagian ini.

**Commit terkait:**
- Mengubah footer menjadi stasiun subway dan memperbaiki alamat situs (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** SEO dan bagian pembuka

**Ringkasan:** Menyiapkan website supaya mudah dikenali dan ditampilkan Google.

#### Fixed
- [x] Memperbaiki matahari di bagian pembuka yang terpotong di layar lebar.

#### Add
- [x] Menambahkan data terstruktur tentang Renno dan proyeknya, alamat canonical, dan gambar pratinjau tautan.

#### UI Update
- [x] Menambahkan "in Indonesia" pada kalimat perkenalan.

#### Logic Update
- [x] Memperjelas judul dan deskripsi untuk hasil pencarian.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- [ ] Mendaftarkan website di Google Search Console.

**Commit terkait:**
- Menghapus tombol Pause motion dari footer (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---

### Project: Porto
**Modul/Halaman:** SEO

**Ringkasan:** Memasang kode verifikasi Google Search Console.

#### Fixed
- Tidak ada perubahan pada bagian ini.

#### Add
- Tidak ada perubahan pada bagian ini.

#### UI Update
- Tidak ada perubahan pada bagian ini.

#### Logic Update
- Tidak ada perubahan pada bagian ini.

#### Backend Update
- Tidak ada perubahan pada bagian ini.

#### Database Update
- Tidak ada perubahan pada bagian ini.

#### Integration Update
- [x] Memasang kode verifikasi Google Search Console.
- [ ] Menyelesaikan verifikasi dan mengirim sitemap di Search Console.

**Commit terkait:**
- Menyiapkan website supaya mudah ditemukan di Google (task sebelumnya)
- Commit task ini dicatat pada pembaruan log berikutnya.

---
