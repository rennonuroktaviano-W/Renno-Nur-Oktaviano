# Porto

Monorepo berisi aplikasi web dan mobile Porto. Tujuan produk dan backend belum ditentukan; repository ini adalah fondasi awal yang siap dikembangkan.

## Struktur

```text
web/      Aplikasi web (Next.js)
flutter/  Aplikasi mobile Android dan iOS (Flutter)
docs/     Panduan pengembangan
```

## Teknologi

- Web: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, ESLint.
- Mobile: Flutter, Dart, Material Design.

Dependency dikelola terpisah di `web/package.json` dan `flutter/pubspec.yaml`.

## Kebutuhan instalasi

- Node.js dan npm.
- Flutter dengan Dart 3.13.7 atau lebih baru.
- Android Studio/Android SDK untuk Android; macOS dan Xcode untuk iOS.

## Menjalankan web

```bash
cd web
npm install
npm run dev
```

## Menjalankan mobile

```bash
cd flutter
flutter pub get
flutter run
```

Lihat [README web](web/README.md), [README mobile](flutter/README.md), dan [panduan pengembangan](docs/README.md).
