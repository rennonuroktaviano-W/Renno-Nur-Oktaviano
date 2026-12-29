# Dokumen desain portofolio: The Block

Status: menunggu persetujuan. Website di `web/` belum memakai desain ini.

## 1. Pemahaman produk

**Konsep:** portofolio sebagai maket kota karya arsitek. Setiap aplikasi adalah gedung bertingkat gaya Manhattan, dan setiap lantai adalah modul yang dipakai orang. Gedung bisa dibuka untuk melihat cara sistemnya tersusun.

**Masalah yang diselesaikan:** portofolio biasa hanya menampilkan gambar layar. Karya Renno adalah sistem dengan beberapa peran pengguna, dan hal itu tidak terlihat dari satu gambar.

**Pembeda:** pengunjung memahami isi sistem lewat bentuk gedungnya, bukan lewat daftar fitur.

**Tujuan:** pengunjung mengirim pesan, membaca kode, atau mengunduh CV.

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
  Case --> Next[Next building]
  Clients --> Case
  Clients --> Contact
  Hiring --> Case
  Hiring --> CV[Download CV]
  Hiring --> Contact
```

| Halaman | Tujuan | Isi utama |
|---|---|---|
| Home | Menjelaskan Renno dalam beberapa detik | Maket 3D, pemilih gedung, dua jalur pengunjung |
| Work | Menemukan proyek yang relevan | Filter platform, pencarian nama dan teknologi, daftar proyek |
| Case study | Memahami satu sistem | Gedung terbuka per lantai, platform, teknologi, tautan kode dan aplikasi |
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

Satu proyek berisi: nama, ringkasan, platform, teknologi, tautan kode, tautan aplikasi (opsional), dan daftar lantai. Satu lantai berisi nama dan penjelasan. Halaman keahlian mengambil bukti dari teknologi milik proyek, jadi tidak ada data ganda.

## 6. Kondisi khusus

| Kondisi | Perilaku |
|---|---|
| Pencarian kosong hasil | Penjelasan, contoh kata kunci, dan tombol hapus filter |
| Proyek tanpa aplikasi online | Tautan aplikasi tidak ditampilkan |
| CV belum tersedia | Prototipe menampilkan dialog. Di website akhir tombol langsung mengunduh |
| Salin email ditolak browser | Teks meminta pengunjung menyalin manual |
| Pengurangan gerakan aktif | Gedung langsung tampil tanpa animasi |
| Pengguna keyboard atau pembaca layar | Semua gedung dan lantai tersedia sebagai tombol di samping maket |

## 7. Identitas visual

- **Kepribadian:** tepat, tenang, dan percaya diri.
- **Bentuk:** kotak tegas tanpa sudut membulat. Siluet gedung menyempit ke atas seperti gedung klasik Manhattan.
- **Warna:** maket abu dan putih, dengan satu gedung menyala oranye. Oranye hanya untuk pilihan aktif dan langkah berikutnya.
- **Huruf:** Funnel Display untuk judul, Funnel Sans untuk teks.
- **Ikon:** hanya panah pemutar maket. Navigasi memakai kata.
- **Mode malam:** maket yang sama dengan jendela menyala.

| Nama | Siang | Malam |
|---|---|---|
| Latar | `#dfe3e6` | `#10151b` |
| Panel | `#f7f8f9` | `#1b232c` |
| Teks | `#14171a` | `#eef2f5` |
| Teks pendukung | `#4b545c` | `#a9b5c0` |
| Aksen | `#ff5126` | `#ff5126` |
| Kesalahan | `#a81616` | `#ff9a8f` |

**Jarak dan ukuran:** tepi halaman 4% dari lebar layar dan minimal 18px. Tombol minimal 44px. Teks 17 sampai 21px.

**Komponen:** tombol utama, tombol teks, pilihan berkelompok, kolom isian, baris proyek, panel lantai, dialog, menu HP, maket kota, dan gedung terbuka.

**Gerakan:** gedung naik saat halaman dibuka, lantai berpindah saat dipilih, dan maket bisa diputar. Tidak ada animasi yang menghalangi membaca.

## 8. Cakupan prototipe

- [x] Tujuh halaman saling terhubung
- [x] Filter, pencarian, dan hasil kosong
- [x] Pilih gedung, pilih lantai, dan pindah proyek
- [x] Keahlian dengan proyek bukti
- [x] Validasi, proses kirim, berhasil, dan gagal
- [x] Dialog CV dan menu HP
- [x] Mode siang dan malam
- [x] Tidak melewati layar pada lebar 390, 820, dan 1280px
- [ ] Uji di HP asli
- [ ] Uji dengan pembaca layar

Formulir di prototipe hanya simulasi dan tidak mengirim pesan.

## 9. Asumsi

- Tahapan proyek (Survey, Blueprint, Construction, Opening day) adalah usulan, belum dikonfirmasi Renno.
- Penjelasan lantai disusun dari ringkasan proyek di GitHub dan perlu diperiksa Renno.
- Tinggi gedung adalah pilihan visual, bukan ukuran proyek.
- Data contoh formulir, seperti Maya Putri, adalah rekaan.

## 10. Keputusan yang belum selesai

1. File CV dalam bahasa Inggris.
2. Gambar layar kelima proyek.
3. Cara formulir mengirim pesan: layanan email atau hanya tautan email.
4. Peran Renno, tahun, dan hasil nyata tiap proyek.
5. Alamat domain.
