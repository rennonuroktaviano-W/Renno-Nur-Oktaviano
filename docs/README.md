# Panduan pengembangan

- Kerjakan web hanya di `web/` dan mobile hanya di `flutter/`.
- Jangan mencampur dependency npm dan Dart.
- Web dan mobile berkomunikasi dengan backend melalui API. Backend belum ditentukan.
- Jangan commit `.env` atau kredensial.
- Catat pekerjaan selesai di `DEVELOPMENT_ACTIVITY_LOG.md`.

## Konfigurasi environment

| Aplikasi | Variabel | Cara mengisi |
|---|---|---|
| Web | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_API_URL` | Salin `web/.env.example` ke `web/.env.local` |
| Mobile | `API_URL` | `flutter run --dart-define=API_URL=https://...` |

Nilai tersebut dapat dibaca pengguna aplikasi, jadi jangan diisi rahasia.

## Pemeriksaan sebelum commit

Di `web/`: `npm run lint` dan `npm run build`.

Di `flutter/`: `flutter analyze` dan `flutter test`.
