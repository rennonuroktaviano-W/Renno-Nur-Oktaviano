import 'dart:convert';
import 'dart:io';

import '../core/config/app_config.dart';

class ApiException implements Exception {
  const ApiException(this.message, {this.statusCode});

  final String message;
  final int? statusCode;

  @override
  String toString() => message;
}

/// Titik masuk tunggal untuk permintaan JSON ke backend.
class ApiClient {
  ApiClient({this.baseUrl = AppConfig.apiUrl});

  final String baseUrl;
  final HttpClient _http = HttpClient();

  Future<Object?> get(String path) async {
    if (baseUrl.isEmpty) {
      throw const ApiException('API_URL belum diatur.');
    }

    final base = baseUrl.replaceFirst(RegExp(r'/+$'), '');
    final uri = Uri.parse('$base/${path.replaceFirst(RegExp(r'^/+'), '')}');
    final request = await _http.getUrl(uri);
    request.headers.set(HttpHeaders.acceptHeader, 'application/json');
    final response = await request.close();
    final body = await utf8.decodeStream(response);

    if (response.statusCode < 200 || response.statusCode >= 300) {
      throw ApiException(
        'Permintaan API gagal (${response.statusCode}).',
        statusCode: response.statusCode,
      );
    }
    return jsonDecode(body);
  }

  void close() => _http.close();
}
