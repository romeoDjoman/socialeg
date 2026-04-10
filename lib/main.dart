import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:flutter_web_plugins/url_strategy.dart';

import 'core/theme/app_theme.dart';
import 'core/router/app_router.dart';
import 'contexts/auth_provider.dart';
import 'contexts/cart_provider.dart';
import 'contexts/box_provider.dart';
import 'contexts/notifications_provider.dart';
import 'contexts/resource_provider.dart';
import 'contexts/news_provider.dart';
import 'contexts/article_provider.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  usePathUrlStrategy();
  runApp(const SocialegApp());
}

class SocialegApp extends StatelessWidget {
  const SocialegApp({super.key});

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
        ChangeNotifierProvider(create: (_) => ArticleProvider()),
      ],
      child: MaterialApp.router(
        title: 'Socialeg',
        debugShowCheckedModeBanner: false,
        theme: AppTheme.lightTheme,
        darkTheme: AppTheme.darkTheme,
        themeMode: ThemeMode.light, // Set light mode as default per user request
        routerConfig: AppRouter.router,
      ),
    );
  }
}
