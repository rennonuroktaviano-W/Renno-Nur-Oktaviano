import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:porto/app/app.dart';
import 'package:porto/services/api_client.dart';

void main() {
  testWidgets('menampilkan halaman awal dan mengganti tema', (tester) async {
    await tester.pumpWidget(const PortoApp());
    expect(find.text('Halaman awal siap dikembangkan.'), findsOneWidget);

    await tester.tap(find.byTooltip('Ganti tema'));
    await tester.pumpAndSettle();
    expect(
      tester.widget<MaterialApp>(find.byType(MaterialApp)).themeMode,
      ThemeMode.dark,
    );
  });

  test('menolak permintaan jika API_URL kosong', () {
    expect(ApiClient(baseUrl: '').get('/tes'), throwsA(isA<ApiException>()));
  });
}
