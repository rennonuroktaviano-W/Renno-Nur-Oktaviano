# Dokumen desain portofolio: City Bird

Status: disetujui dan dibangun di `web/` sebagai satu halaman panjang tanpa navbar dan header.

## 1. Pemahaman produk

**Konsep:** merpati, warga New York yang paling asli, menjadi maskot programmer. Ia menemani pengunjung sepanjang scroll dan mengantarkan pesan ke Renno.

**Masalah yang diselesaikan:** portofolio programmer sering terlihat sama dan kaku. City Bird memberi karakter yang mudah diingat, sambil tetap menunjukkan karya dan keahlian dengan jelas.

**Pembeda:** maskot punya fungsi. Ia berjalan mengikuti tahapan proyek, membawa surat saat formulir dikirim, dan kembali membawa surat jika gagal.

**Tujuan:** pengunjung mengirim pesan, membaca kode, atau mengunduh CV.

**Konsep yang tidak dipakai:** subway, gedung, bodega, tembok poster, dan The Block (maket kota 3D).

## 2. Pengguna dan hak akses

| Peran | Kebutuhan | Yang bisa dilakukan |
|---|---|---|
| Calon klien | Tahu apa yang bisa dibuat dan cara mulai | Melihat proyek dan layanan, mengirim pesan proyek |
| Perekrut | Memeriksa keahlian dan buktinya | Memeriksa keahlian, membaca kode, mengunduh CV, mengirim pesan lowongan |
| Pemilik (Renno) | Memperbarui isi | Mengubah data lewat kode. Tidak ada login atau halaman admin |

## 3. Struktur halaman

Semua isi berada di satu alamat (`/`) dan dibaca dengan scroll ke bawah. Tidak ada menu.

```mermaid
flowchart TD
  Hero --> Work[Selected work: lima proyek]
  Work --> Flock[Pita warna dan merpati]
  Flock --> Skills[Expertise, proven in practice]
  Skills --> Clients[Untuk klien]
  Clients --> Steps[How we work together]
  Steps --> Experience[Pengalaman di PT Deswa]
  Experience --> Hiring[Untuk perekrut]
  Hiring --> Contact[Let's work together]
  Contact --> Footer
  Skills -.-> Work
  Clients -.-> Work
  Steps -.-> Contact
```

| Bagian | Tujuan | Isi utama |
|---|---|---|
| Hero | Menjelaskan Renno dalam beberapa detik | Kota bergerak, maskot, tombol ke proyek |
| Work | Memahami tiap sistem | Lima panel yang menumpuk saat di-scroll, modul yang bisa dibuka, tautan |
| Skills | Membuktikan keahlian | Pilih teknologi, lalu muncul proyek yang memakainya |
| Clients | Meyakinkan pemilik usaha | Web, mobile, dan backend |
| Steps | Menjelaskan cara kerja | Merpati berjalan melewati empat tahap mengikuti scroll, lalu lepas landas di tahap Launch |
| Experience | Membuktikan pengalaman kerja | Magang, kontrak freelance, dan HRIS Dignity |
| Hiring | Meyakinkan perekrut | Profil dan CV |
| Contact | Menerima pesan | Formulir proyek atau lowongan, email, tautan sosial |
| Not found | Mengembalikan pengunjung | Tautan ke halaman utama |

Alamat lama `/profil`, `/proyek`, dan `/kontak` dialihkan ke bagian yang sesuai.

## 4. Alur utama

**Calon klien:** melihat proyek, layanan, dan tahapan, lalu menekan "Discuss your project". Formulir terbuka dengan pilihan "A project".

**Perekrut:** memilih teknologi, membuka proyek bukti dan kodenya, lalu menekan "Discuss a role". Formulir terbuka dengan pilihan "A role".

**Formulir kontak:**

1. Pengunjung memilih proyek atau lowongan. Kolom perusahaan hanya muncul untuk lowongan.
2. Isian diperiksa saat dikirim. Pesan kesalahan muncul di bawah kolomnya dan hilang saat diperbaiki.
3. Pesan dikirim langsung ke email Renno lewat Resend. Membalas email itu langsung menuju pengunjung.
4. Jika gagal, isian tetap ada dan pengunjung bisa mencoba lagi, membuka aplikasi email, atau menyalin pesan.
5. Jika `RESEND_API_KEY` belum diisi, aplikasi email pengunjung terbuka dengan pesan yang sudah terisi.

## 5. Data

Satu proyek berisi: nama, ringkasan, platform, teknologi, tautan kode, tautan aplikasi (opsional), dan daftar modul. Satu modul berisi nama dan penjelasan. Bagian keahlian mengambil bukti dari teknologi milik proyek, jadi tidak ada data ganda.

Pengalaman kerja ada di `web/src/lib/experience.ts` dan harus sama dengan CV di `docs/cv/cv.html`.

## 6. Kondisi khusus

| Kondisi | Perilaku |
|---|---|
| Proyek tanpa aplikasi online | Tautan aplikasi tidak ditampilkan |
| CV | Diunduh dari bagian Hiring. Sumbernya `docs/cv/cv.html` |
| Gambar layar belum tersedia | Tidak ditampilkan penanda apa pun; proyek memakai ilustrasi |
| Layar pendek atau kecil | Panel proyek tidak menumpuk agar semua isi terbaca |
| Salin email ditolak browser | Teks meminta pengunjung menyalin manual |
| Pengurangan gerakan aktif | Semua animasi mati dan semua isi langsung tampil |
| Pengunjung terganggu gerakan | Tombol "Pause motion" di footer menghentikan animasi, dengan gambar lampu penyeberangan |
| Pengguna keyboard atau pembaca layar | Semua kontrol berupa tombol atau tautan asli, dan gambar hiasan disembunyikan dari pembaca layar |

## 7. Identitas visual

- **Kepribadian:** ramai, cerdik, dan ramah.
- **Gaya bahasa:** profesional, jelas, dan ramah. Manfaat untuk orang disebut lebih dulu. Nama teknologi hanya ada di bagian Skills dan CV.
- **Bentuk:** bidang warna besar, sudut membulat, dan ilustrasi datar tanpa gradasi.
- **Warna:** diambil dari kilau leher dan kaki merpati, bukan kuning taksi atau hitam merah.
- **Huruf:** Bowlby One untuk judul, Figtree untuk teks.
- **Tema:** satu tema terang. Bagian bawah halaman memakai warna terung.

| Nama | Warna | Dipakai untuk |
|---|---|---|
| Terung | `#2b0f3a` | Teks, tombol utama, bagian bawah |
| Anggrek | `#f59bdb` | Hero, Contact, dan Toko Madura |
| Toska | `#19c5a3` | Clients dan Villora |
| Koral | `#ff6d4d` | Hiring dan Swasana POS |
| Pistachio | `#dcf27a` | Sorotan dan RecyTrack |
| Periwinkle | `#93a4ff` | SILKA Finance, Experience, dan halaman 404 |
| Lilac | `#efe4ff` | Latar isi |

**Daftar gerakan**

| Bagian | Gerakan |
|---|---|
| Judul | Huruf melompat masuk dan bergerak saat disentuh |
| Hero | Kereta lewat, jendela berkedip, awan bergeser, matahari berputar, latar mengikuti kursor |
| Footer | Stasiun subway bawah tanah: kereta datang membawa Renno dan merpati, berhenti, lalu berangkat |
| Karakter Renno | Berdiri di kiri laptop menggenggam kopi beruap, memakai headset yang kabelnya menjuntai di depan tembok sampai ke laptop, mengangguk mengikuti irama, berkedip, melirik kursor, dan mengangkat gelas saat disentuh kursor |
| Merpati | Mendarat saat halaman dibuka, menoleh, melompat kecil, melambai saat disentuh kursor, dan berputar di langit saat diklik atau setiap 16 detik |
| Kartu proyek | Adegan berbeda tiap proyek, dan kartu miring mengikuti kursor |
| Antarbagian | Tiga pita warna dengan merpati berformasi, berputar, dan berguling mengikuti scroll |
| Tombol dan pilihan | Warna mengisi, memantul, dan mengecil saat ditekan |
| Klik di mana saja | Bulu berhamburan |
| Formulir | Kolom terangkat saat aktif, dan merpati terbang membawa surat |

## 8. Pemeriksaan website

- [x] Tidak melewati layar pada lebar 320, 360, 390, 820, 1024, dan 1280px
- [x] Modul, keahlian, pemeriksaan formulir, tautan antarbagian, dan penghenti gerakan
- [x] Animasi sekitar 60 fps di laptop dan 46 sampai 54 fps di simulasi HP lambat. Scroll sangat cepat di simulasi HP turun ke 21 fps
- [ ] Uji kelancaran animasi di HP asli
- [ ] Uji dengan pembaca layar

## 9. Asumsi

- Tahapan proyek (Discover, Design, Build, Launch) adalah usulan, belum dikonfirmasi Renno.
- Penjelasan modul disusun dari ringkasan proyek di GitHub dan perlu diperiksa Renno.

## 10. Keputusan yang belum selesai

1. Pendidikan untuk CV.
2. Gambar layar kelima proyek.
3. Kunci Resend untuk formulir kontak, di `.env.local` dan di hosting.
4. Peran Renno, tahun, dan hasil nyata tiap proyek.
5. Alamat domain.
