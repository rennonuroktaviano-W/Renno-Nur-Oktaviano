import 'package:flutter/material.dart';

import '../features/home/home_page.dart';

abstract final class AppRouter {
  static const home = '/';

  static Route<void> onGenerateRoute(RouteSettings settings) {
    return MaterialPageRoute<void>(
      settings: settings,
      builder: (_) => switch (settings.name) {
        home => const HomePage(),
        _ => const Scaffold(
          body: Center(child: Text('Halaman tidak ditemukan.')),
        ),
      },
    );
  }
}
