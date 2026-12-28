import 'package:flutter/material.dart';

import '../../core/config/app_config.dart';
import '../../core/theme/theme_controller.dart';
import '../../shared/widgets/page_container.dart';

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Scaffold(
      appBar: AppBar(
        title: const Text(AppConfig.appName),
        actions: [
          IconButton(
            tooltip: 'Ganti tema',
            icon: Icon(isDark ? Icons.light_mode : Icons.dark_mode),
            onPressed: () =>
                ThemeScope.of(context)
                    .setMode(isDark ? ThemeMode.light : ThemeMode.dark),
          ),
        ],
      ),
      body: const PageContainer(child: Text('Halaman awal siap dikembangkan.')),
    );
  }
}
