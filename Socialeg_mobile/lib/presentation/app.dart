import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../contexts/auth_provider.dart';
import 'screens/splash_screen.dart';
import 'screens/onboarding_screen.dart';
import 'screens/auth_screen.dart';
import 'screens/main_tab_screen.dart';

class MainAppContent extends StatefulWidget {
  const MainAppContent({super.key});

  @override
  State<MainAppContent> createState() => _MainAppContentState();
}

class _MainAppContentState extends State<MainAppContent> {
  bool _showSplash = true;

  @override
  void initState() {
    super.initState();
    Future.delayed(const Duration(milliseconds: 3500), () {
      if (mounted) {
        setState(() {
          _showSplash = false;
        });
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthStateProvider>();

    Widget content;
    if (_showSplash || !auth.isInitialized) {
      content = const SplashScreen(key: ValueKey('splash'));
    } else if (auth.token != null) {
      content = MainTabScreen(key: MainTabScreen.navigationKey);
    } else if (auth.hasSeenOnboarding) {
      content = AuthScreen(key: const ValueKey('auth'), onSuccess: () {});
    } else {
      content = OnboardingScreen(key: const ValueKey('onboarding'), onComplete: () {
        auth.completeOnboarding();
      });
    }

    return AnimatedSwitcher(
      duration: const Duration(milliseconds: 300),
      child: content,
    );
  }
}
