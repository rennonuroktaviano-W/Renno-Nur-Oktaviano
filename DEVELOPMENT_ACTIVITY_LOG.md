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
