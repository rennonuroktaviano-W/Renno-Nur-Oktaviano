# Porto Mobile

Aplikasi Flutter untuk Android dan iOS.

```bash
flutter pub get
flutter run --dart-define=API_URL=https://alamat-api
```

`API_URL` boleh dikosongkan selama belum memakai API.

## Struktur `lib/`

- `app/`: aplikasi utama dan navigasi.
- `core/`: konfigurasi, tema, dan state global.
- `features/`: halaman dan logic per fitur.
- `shared/`: widget yang dipakai bersama.
- `services/`: komunikasi API.

State memakai `ChangeNotifier` bawaan Flutter. Application ID masih `com.example.porto` dan harus diganti sebelum rilis.

Pemeriksaan: `flutter analyze` dan `flutter test`.

## Kendala build Android di Windows

Jika muncul `Unable to establish loopback connection`, jalankan dari folder `flutter/` di PowerShell:

```powershell
New-Item -ItemType Directory -Force build/tmp
$env:JAVA_TOOL_OPTIONS = "-Djdk.net.unixdomain.tmpdir=$($PWD.Path.Replace('\','/'))/build/tmp"
flutter build apk --debug
```
