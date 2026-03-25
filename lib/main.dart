import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import 'core/theme/app_theme.dart';
import 'presentation/app.dart';
import 'contexts/auth_provider.dart';
import 'contexts/cart_provider.dart';
import 'contexts/box_provider.dart';
import 'contexts/notifications_provider.dart';
import 'contexts/resource_provider.dart';
import 'contexts/news_provider.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const FlinscLegalApp());
}

class FlinscLegalApp extends StatelessWidget {
  const FlinscLegalApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthStateProvider()),
        ChangeNotifierProvider(create: (_) => CartStateProvider()),
        ChangeNotifierProvider(create: (_) => BoxStateProvider()),
        ChangeNotifierProvider(create: (_) => NotificationsStateProvider()),
        ChangeNotifierProvider(create: (_) => ResourceProvider()),
        ChangeNotifierProvider(create: (_) => NewsProvider()),
      ],
      child: MaterialApp(
        title: 'Flinsc Legal',
        debugShowCheckedModeBanner: false,
        theme: AppTheme.lightTheme,
        darkTheme: AppTheme.darkTheme,
        themeMode: ThemeMode.light, // Set light mode as default per user request
        home: const MainAppContent(),
      ),
    );
  }
}
