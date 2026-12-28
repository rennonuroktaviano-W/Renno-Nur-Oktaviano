# Panduan pengembangan

- Kode aplikasi berada di `web/`.
- Web berkomunikasi dengan backend melalui API. Backend belum ditentukan.
- Jangan commit `.env` atau kredensial.
- Catat pekerjaan selesai di `DEVELOPMENT_ACTIVITY_LOG.md`.

## Konfigurasi environment

Salin `web/.env.example` ke `web/.env.local`, lalu isi `NEXT_PUBLIC_SITE_URL` dan `NEXT_PUBLIC_API_URL`.

Nilai tersebut dapat dibaca pengguna aplikasi, jadi jangan diisi rahasia.

## Pemeriksaan sebelum commit

Di `web/`: `npm run lint` dan `npm run build`.
