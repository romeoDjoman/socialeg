import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../contexts/auth_provider.dart';
import 'screens/splash_screen.dart';
import 'screens/onboarding_screen.dart';
import 'screens/auth_screen.dart';
import 'screens/main_tab_screen.dart';

enum AppState { splash, onboarding, auth, mainApp }

class MainAppContent extends StatefulWidget {
  const MainAppContent({super.key});

  @override
  State<MainAppContent> createState() => _MainAppContentState();
}

class _MainAppContentState extends State<MainAppContent> {
  AppState _appState = AppState.splash;

  @override
  void initState() {
    super.initState();
    Future.delayed(const Duration(seconds: 2), () {
      if (!mounted) return;
      // Si un token est déjà enregistré, on restaure la session directement
      final auth = context.read<AuthStateProvider>();
      setState(() {
        _appState = auth.token != null ? AppState.mainApp : AppState.onboarding;
      });
    });
  }

  void _completeOnboarding() {
    setState(() {
      _appState = AppState.auth;
    });
  }

  void _completeAuth() {
    setState(() {
      _appState = AppState.mainApp;
    });
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedSwitcher(
      duration: const Duration(milliseconds: 300),
      child: switch (_appState) {
        AppState.splash => const SplashScreen(),
        AppState.onboarding => OnboardingScreen(onComplete: _completeOnboarding),
        AppState.auth => AuthScreen(onSuccess: _completeAuth),
        AppState.mainApp => const MainTabScreen(),
      },
    );
  }
}
