import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart';
import 'package:provider/provider.dart';
import 'package:flutter_web_plugins/url_strategy.dart';

import 'core/theme/app_theme.dart';
import 'core/router/app_router.dart';
import 'contexts/auth_provider.dart';
import 'contexts/subscription_provider.dart';
import 'contexts/box_provider.dart';
import 'contexts/notifications_provider.dart';
import 'contexts/resource_provider.dart';
import 'contexts/news_provider.dart';
import 'contexts/article_provider.dart';
import 'contexts/legal_resource_provider.dart';
import 'contexts/analysis_provider.dart';
import 'contexts/magazine_provider.dart';
import 'contexts/expert_provider.dart';
import 'contexts/tools_provider.dart';
import 'contexts/global_search_provider.dart';
import 'contexts/lexicon_provider.dart';
import 'package:flutter_stripe/flutter_stripe.dart';
import 'core/services/user_preferences_service.dart';

import 'core/services/push_notification_service.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  usePathUrlStrategy();

  // Initialize Stripe with your Publishable Key (pk_test_...)
  Stripe.publishableKey =
      "pk_test_51TXLDlE414k8Zzo0ksOzRBLUigO3pSO0ufyIvUQI5GZDogmuPvUyquDqDJuYbbGqrt1UnMVejdvK7A35HBXIW4wd00NdzXy9pM";
  if (!kIsWeb) {
    await Stripe.instance.applySettings();
  }

  final prefsService = UserPreferencesService();
  await prefsService.init();

  runApp(SocialegApp(prefsService: prefsService));
}

class SocialegApp extends StatefulWidget {
  final UserPreferencesService prefsService;
  const SocialegApp({super.key, required this.prefsService});

  @override
  State<SocialegApp> createState() => _SocialegAppState();
}

class _SocialegAppState extends State<SocialegApp> {
  final PushNotificationService _pushService = PushNotificationService();
  bool _initializedPush = false;

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AuthStateProvider()),
        ChangeNotifierProvider(create: (_) => SubscriptionProvider()),
        ChangeNotifierProvider(create: (_) => BoxStateProvider()),
        ChangeNotifierProvider(create: (_) => NotificationsStateProvider()),
        ChangeNotifierProvider(create: (_) => ResourceProvider()),
        ChangeNotifierProvider(create: (_) => NewsProvider()),
        ChangeNotifierProvider(create: (_) => ArticleProvider()),
        ChangeNotifierProvider(create: (_) => LegalResourceProvider()),
        ChangeNotifierProvider(create: (_) => AnalysisProvider()),
        ChangeNotifierProvider(create: (_) => MagazineProvider()),
        ChangeNotifierProvider(create: (_) => ExpertProvider()),
        ChangeNotifierProvider(create: (_) => ToolsProvider()),
        ChangeNotifierProvider(create: (_) => GlobalSearchProvider()),
        ChangeNotifierProvider(create: (_) => LexiconProvider()),
        ChangeNotifierProvider.value(value: prefsService),
      ],
      child: Consumer2<UserPreferencesService, AuthStateProvider>(
        builder: (context, prefs, auth, _) {
          if (!_initializedPush) {
            _initializedPush = true;
            _pushService.init(auth);
          }
          return MaterialApp.router(
            title: 'Socialeg',
            debugShowCheckedModeBanner: false,
            theme: AppTheme.lightTheme,
            darkTheme: AppTheme.darkTheme,
            themeMode: prefs.isDarkMode ? ThemeMode.dark : ThemeMode.light,
            routerConfig: AppRouter.router,
          );
        },
      ),
    );
  }
}
