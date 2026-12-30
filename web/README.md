# Porto Web

Website portofolio Renno Nur Oktaviano. Dibuat dengan Next.js, TypeScript, Tailwind CSS, dan Motion untuk animasi.

Data proyek ada di `src/lib/projects.ts`, sedangkan nama, email, dan media sosial ada di `src/lib/config.ts`.

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Untuk mengatur environment, salin `.env.example` menjadi `.env.local`.

Formulir kontak mengirim email lewat [Resend](https://resend.com). Daftar memakai email yang sama dengan `email` di `src/lib/config.ts`, lalu isi `RESEND_API_KEY`. Tanpa kunci, formulir membuka aplikasi email pengunjung.

## Deploy

Website berjalan di Vercel: https://renno-nur-oktaviano.vercel.app. Alamat situs terisi otomatis dari Vercel.

Supaya formulir kontak terkirim langsung, isi `RESEND_API_KEY` di Environment Variables, lalu deploy ulang.

## Pencarian Google

Judul dan deskripsi hasil pencarian ada di `src/lib/config.ts`, data terstruktur di `src/lib/structured-data.ts`, dan gambar pratinjau tautan di `src/app/opengraph-image.png`.

## Struktur `src/`

- `app/`: halaman, layout, dan metadata SEO.
- `components/`: komponen UI.
- `hooks/`: React hooks.
- `services/`: komunikasi API.
- `lib/`: konfigurasi aplikasi.
- `types/`: tipe TypeScript.
- `utils/`: fungsi bantu.

Pemeriksaan: `npm run lint` dan `npm run build`.
