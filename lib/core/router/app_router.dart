import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../presentation/app.dart';
import '../../presentation/screens/analyses/analysis_reader_screen.dart';
import '../../core/models/analysis_model.dart';
import '../../presentation/screens/premium/subscription_screen.dart';
import '../../admin/presentation/layouts/admin_layout.dart';
import '../../admin/presentation/screens/dashboard/admin_dashboard_screen.dart';
import '../../admin/presentation/screens/news/admin_news_list_screen.dart';
import '../../admin/presentation/screens/news/admin_news_editor_screen.dart';
import '../../presentation/screens/notifications_screen.dart';

class AppRouter {
  static final GlobalKey<NavigatorState> rootNavigatorKey = GlobalKey<NavigatorState>();
  static final GlobalKey<NavigatorState> adminNavigatorKey = GlobalKey<NavigatorState>();

  static final GoRouter router = GoRouter(
    navigatorKey: rootNavigatorKey,
    initialLocation: '/',
    routes: [
      GoRoute(
        path: '/',
        builder: (context, state) => const MainAppContent(),
      ),
      GoRoute(
        path: '/subscription',
        builder: (context, state) => const SubscriptionScreen(),
      ),
      GoRoute(
        path: '/notifications',
        builder: (context, state) => const NotificationsScreen(),
      ),
      GoRoute(
        path: '/analyses/:id',
        builder: (context, state) {
          final extra = state.extra;
          // Robust conversion: if we get a Map (JsonMap), convert it back to Analysis
          final analysis = extra is Analysis 
              ? extra 
              : (extra is Map<String, dynamic> 
                  ? Analysis.fromJson(extra) 
                  : null);
          
          if (analysis == null) {
             return const Scaffold(body: Center(child: Text("Erreur de navigation")));
          }
          return AnalysisReaderScreen(analysis: analysis);
        },
      ),
      ShellRoute(
        navigatorKey: adminNavigatorKey,
        builder: (context, state, child) => AdminLayout(child: child),
        routes: [
          GoRoute(
            path: '/admin',
            builder: (context, state) => const AdminDashboardScreen(),
          ),
          GoRoute(
            path: '/admin/news',
            builder: (context, state) => const AdminNewsListScreen(),
          ),
          GoRoute(
            path: '/admin/news/new',
            builder: (context, state) => const AdminNewsEditorScreen(),
          ),
          GoRoute(
            path: '/admin/news/edit/:id',
            builder: (context, state) {
              final id = state.pathParameters['id'];
              return AdminNewsEditorScreen(newsId: id);
            },
          ),
        ],
      ),
    ],
  );
}
