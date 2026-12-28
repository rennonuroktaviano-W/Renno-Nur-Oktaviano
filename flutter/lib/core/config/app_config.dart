abstract final class AppConfig {
  static const appName = 'Porto';

  /// Diisi lewat `--dart-define=API_URL=...` saat menjalankan aplikasi.
  static const apiUrl = String.fromEnvironment('API_URL');
}
