# Dokumen desain portofolio: City Bird

Status: menunggu persetujuan. Website di `web/` belum memakai desain ini.

## 1. Pemahaman produk

**Konsep:** merpati, warga New York yang paling asli, menjadi maskot programmer. Ia menemani pengunjung di setiap halaman dan mengantarkan pesan ke Renno.

**Masalah yang diselesaikan:** portofolio programmer sering terlihat sama dan kaku. City Bird memberi karakter yang mudah diingat, sambil tetap menunjukkan karya dan keahlian dengan jelas.

**Pembeda:** maskot punya fungsi. Ia berjalan mengikuti tahapan proyek, membawa surat saat formulir dikirim, dan kembali membawa surat jika gagal.

**Tujuan:** pengunjung mengirim pesan, membaca kode, atau mengunduh CV.

**Konsep yang tidak dipakai:** subway, gedung, bodega, tembok poster, dan The Block (maket kota 3D).

## 2. Pengguna dan hak akses

| Peran | Kebutuhan | Yang bisa dilakukan |
|---|---|---|
| Calon klien | Tahu apa yang bisa dibuat dan cara mulai | Melihat semua halaman, mengirim pesan proyek |
| Perekrut | Memeriksa keahlian dan buktinya | Melihat semua halaman, membaca kode, mengunduh CV, mengirim pesan lowongan |
| Pemilik (Renno) | Memperbarui isi | Mengubah data lewat kode. Tidak ada login atau halaman admin |

## 3. Struktur halaman

```mermaid
flowchart TD
  Home --> Work
  Home --> Clients[For clients]
  Home --> Hiring[For hiring teams]
  Home --> Case[Case study]
  Work --> Case
  Case --> Next[Next stop]
  Clients --> Case
  Clients --> Contact
  Hiring --> Case
  Hiring --> CV[Download CV]
  Hiring --> Contact
```

| Halaman | Tujuan | Isi utama |
|---|---|---|
| Home | Menjelaskan Renno dalam beberapa detik | Kota bergerak, maskot, tiga proyek, dua jalur pengunjung |
| Work | Menemukan proyek yang relevan | Filter platform, pencarian nama dan teknologi, daftar proyek |
| Case study | Memahami satu sistem | Adegan bergerak, modul yang bisa dibuka, platform, teknologi, tautan kode dan aplikasi |
| For clients | Meyakinkan pemilik usaha | Web, mobile, backend, dan tahapan proyek |
| For hiring teams | Meyakinkan perekrut | Profil, keahlian beserta proyek buktinya, CV |
| Contact | Menerima pesan | Formulir proyek atau lowongan, email, tautan sosial |
| Not found | Mengembalikan pengunjung | Tautan ke beranda dan daftar proyek |

## 4. Alur utama

**Calon klien:** Home, For clients, Case study sebagai bukti, Contact dengan pilihan "A project", lalu pesan terkirim.

**Perekrut:** Home, For hiring teams, pilih teknologi, buka proyek bukti, baca kode, unduh CV atau Contact dengan pilihan "A role".

**Formulir kontak:**

1. Pengunjung memilih proyek atau lowongan. Kolom perusahaan hanya muncul untuk lowongan.
2. Isian diperiksa saat dikirim. Pesan kesalahan muncul di bawah kolomnya dan hilang saat diperbaiki.
3. Tombol nonaktif selama pengiriman agar pesan tidak terkirim dua kali.
4. Jika berhasil, nama dan email pengirim ditampilkan kembali.
5. Jika gagal, isian tetap ada dan email langsung ditawarkan.

## 5. Data

Satu proyek berisi: nama, ringkasan, platform, teknologi, tautan kode, tautan aplikasi (opsional), dan daftar modul. Satu modul berisi nama dan penjelasan. Halaman keahlian mengambil bukti dari teknologi milik proyek, jadi tidak ada data ganda.

## 6. Kondisi khusus

| Kondisi | Perilaku |
|---|---|
| Pencarian kosong hasil | Penjelasan, contoh kata kunci, dan tombol hapus filter |
| Proyek tanpa aplikasi online | Tautan aplikasi tidak ditampilkan |
| CV belum tersedia | Prototipe menampilkan dialog. Di website akhir tombol langsung mengunduh |
| Salin email ditolak browser | Teks meminta pengunjung menyalin manual |
| Pengurangan gerakan aktif | Semua animasi mati dan halaman berganti langsung |
| Pengunjung terganggu gerakan | Tombol "Pause motion" di bagian bawah menghentikan animasi |
| Pengguna keyboard atau pembaca layar | Semua kontrol berupa tombol atau tautan asli, dan gambar hiasan disembunyikan dari pembaca layar |

## 7. Identitas visual

- **Kepribadian:** ramai, cerdik, dan ramah.
- **Bentuk:** bidang warna besar, sudut membulat, dan ilustrasi datar tanpa gradasi.
- **Warna:** diambil dari kilau leher dan kaki merpati, bukan kuning taksi atau hitam merah.
- **Huruf:** Bowlby One untuk judul, Figtree untuk teks.
- **Tema:** satu tema terang. Bagian bawah halaman memakai warna terung.

| Nama | Warna | Dipakai untuk |
|---|---|---|
| Terung | `#2b0f3a` | Teks, tombol utama, bagian bawah |
| Anggrek | `#f59bdb` | Home dan Contact |
| Toska | `#19c5a3` | For clients dan Villora |
| Koral | `#ff6d4d` | For hiring teams dan Swasana POS |
| Pistachio | `#dcf27a` | Sorotan dan RecyTrack |
| Periwinkle | `#93a4ff` | Work dan SILKA Finance |
| Lilac | `#efe4ff` | Latar isi |

**Daftar gerakan**

| Bagian | Gerakan |
|---|---|
| Judul | Huruf melompat masuk dan bergerak saat disentuh |
| Hero | Kereta lewat, jendela berkedip, awan bergeser, matahari berputar, latar mengikuti kursor |
| Merpati | Mengangguk, berkedip, melirik kursor, dan terbang saat diklik |
| Kartu proyek | Adegan berbeda tiap proyek, dan kartu miring mengikuti kursor |
| Pindah halaman | Tiga pita warna dengan merpati terbang |
| Tombol dan pilihan | Warna mengisi, memantul, dan mengecil saat ditekan |
| Klik di mana saja | Bulu berhamburan |
| Formulir | Kolom terangkat saat aktif, dan merpati terbang membawa surat |

## 8. Cakupan prototipe

- [x] Tujuh halaman saling terhubung dengan transisi
- [x] Filter, pencarian, dan hasil kosong
- [x] Modul proyek, tahapan proyek, dan keahlian dengan proyek bukti
- [x] Validasi, proses kirim, berhasil, dan gagal
- [x] Dialog CV, menu HP, dan tombol penghenti gerakan
- [x] Tidak melewati layar pada lebar 360, 390, 820, dan 1280px
- [ ] Uji kelancaran animasi di HP asli
- [ ] Uji dengan pembaca layar

Formulir di prototipe hanya simulasi dan tidak mengirim pesan.

## 9. Asumsi

- Tahapan proyek (Scout, Sketch, Build, Launch) adalah usulan, belum dikonfirmasi Renno.
- Penjelasan modul disusun dari ringkasan proyek di GitHub dan perlu diperiksa Renno.
- Data contoh formulir, seperti Maya Putri, adalah rekaan.

## 10. Keputusan yang belum selesai

1. File CV dalam bahasa Inggris.
2. Gambar layar kelima proyek.
3. Cara formulir mengirim pesan: layanan email atau hanya tautan email.
4. Peran Renno, tahun, dan hasil nyata tiap proyek.
5. Alamat domain.
