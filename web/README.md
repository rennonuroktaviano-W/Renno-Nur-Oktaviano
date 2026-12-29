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

Website berjalan di Vercel, proyek `rennonuroktaviano`. Isi `NEXT_PUBLIC_SITE_URL` dan `RESEND_API_KEY` di Environment Variables, lalu jalankan dari folder `web/`:

```bash
vercel deploy --prod
```

Perubahan environment baru berlaku setelah deploy ulang.

## Struktur `src/`

- `app/`: halaman, layout, dan metadata SEO.
- `components/`: komponen UI.
- `hooks/`: React hooks.
- `services/`: komunikasi API.
- `lib/`: konfigurasi aplikasi.
- `types/`: tipe TypeScript.
- `utils/`: fungsi bantu.

Pemeriksaan: `npm run lint` dan `npm run build`.
