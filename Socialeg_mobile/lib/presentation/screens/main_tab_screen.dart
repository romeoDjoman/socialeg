import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:go_router/go_router.dart';

import '../../core/theme/app_design_system.dart';
import '../../contexts/auth_provider.dart';
import '../../contexts/box_provider.dart';
import '../../contexts/notifications_provider.dart';
import '../../contexts/resource_provider.dart';
import '../../core/services/user_preferences_service.dart';

import 'tabs/home_tab.dart';
import 'tabs/news_tab.dart';
import 'tabs/legal_resources_tab.dart';
import 'tabs/analyses_tab.dart';
import 'tabs/tools_tab.dart';
import 'tabs/settings_tab.dart';
import 'box_screen.dart';
import 'drawers/notifications_drawer.dart';
import 'search/global_search_screen.dart';
import '../components/privacy_consent_banner.dart';

class MainTabScreen extends StatefulWidget {
  const MainTabScreen({super.key});

  static final GlobalKey<_MainTabScreenState> navigationKey =
      GlobalKey<_MainTabScreenState>();

  @override
  State<MainTabScreen> createState() => _MainTabScreenState();

  static void setTabIndex(int index) {
    navigationKey.currentState?.setState(() {
      navigationKey.currentState?._currentIndex = index;
    });
  }
}

class _MainTabScreenState extends State<MainTabScreen> {
  int _currentIndex = 2; // Default to Home (center)
  bool _isNotificationsOpen = false;

  final List<Widget> _tabs = const [
    NewsTab(),
    LegalResourcesTab(),
    HomeTab(),
    AnalysesTab(),
    ToolsTab(),
  ];

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<NotificationsStateProvider>().fetchNotifications();
      _checkReviewPrompt();
    });
  }

  void _checkReviewPrompt() {
    final prefs = context.read<UserPreferencesService>();
    if (prefs.successfulConsultations >= 3 &&
        !(_prefs?.getBool('review_prompt_shown') ?? false)) {
      _showReviewDialog();
    }
  }

  SharedPreferences? _prefs;
  Future<void> _showReviewDialog() async {
    _prefs = await SharedPreferences.getInstance();
    if (_prefs!.getBool('review_prompt_shown') ?? false) return;

    if (!mounted) return;

    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        shape: const RoundedRectangleBorder(borderRadius: AppRadius.borderXl),
        title: const Text("Vous aimez Socialeg ?"),
        content: const Text(
          "Votre avis nous aide à améliorer l'accès au droit en Côte d'Ivoire. Souhaitez-vous nous laisser une note sur le Store ?",
        ),
        actions: [
          TextButton(
            onPressed: () {
              _prefs?.setBool('review_prompt_shown', true);
              Navigator.pop(context);
            },
            child: const Text("Plus tard"),
          ),
          ElevatedButton(
            onPressed: () {
              _prefs?.setBool('review_prompt_shown', true);
              Navigator.pop(context);
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: Theme.of(context).colorScheme.primary,
              foregroundColor: Theme.of(context).colorScheme.onPrimary,
              shape: const RoundedRectangleBorder(borderRadius: AppRadius.borderMd),
            ),
            child: const Text("Noter l'application"),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final auth = context.watch<AuthStateProvider>();
    final box = context.watch<BoxStateProvider>();
    final notifications = context.watch<NotificationsStateProvider>();

    final user = auth.currentUser;
    final String firstName = user?['firstName']?.toString() ??
        user?['username']?.toString() ??
        (user?['displayName']?.toString() ?? 'Utilisateur')
            .split('|')[0]
            .split(' ')[0];

    return Stack(
      children: [
        Scaffold(
          backgroundColor: Theme.of(context).scaffoldBackgroundColor,
          body: NestedScrollView(
            headerSliverBuilder: (context, innerBoxIsScrolled) {
              return [
                SliverAppBar(
                  floating: true,
                  snap: true,
                  pinned: false,
                  toolbarHeight: 64,
                  backgroundColor: Theme.of(context)
                      .scaffoldBackgroundColor
                      .withValues(alpha: 0.95),
                  elevation: 0,
                  automaticallyImplyLeading: false,
                  title: Row(
                    children: [
                      // Profile Avatar
                      GestureDetector(
                        onTap: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(builder: (_) => const SettingsTab()),
                          );
                        },
                        behavior: HitTestBehavior.opaque,
                        child: Container(
                          width: AppTouchTarget.minSize,
                          height: AppTouchTarget.minSize,
                          decoration: BoxDecoration(
                            color: colors.secondary.withValues(alpha: 0.12),
                            shape: BoxShape.circle,
                          ),
                          alignment: Alignment.center,
                          child: Text(
                            firstName.isNotEmpty ? firstName[0].toUpperCase() : 'U',
                            style: textTheme.titleMedium?.copyWith(
                              color: colors.secondary,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                        ),
                      ),
                      const Spacer(),
                      // Top Actions
                      Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          _buildHeaderIconButton(
                            icon: LucideIcons.search,
                            tooltip: 'Recherche globale',
                            onTap: () {
                              Navigator.push(
                                context,
                                MaterialPageRoute(builder: (_) => const GlobalSearchScreen()),
                              );
                            },
                          ),
                          const SizedBox(width: AppSpacing.sm),
                          _buildHeaderIconButton(
                            icon: LucideIcons.archive,
                            tooltip: 'Mes enregistrements',
                            count: box.bookmarks.length,
                            onTap: () {
                              Navigator.push(
                                context,
                                MaterialPageRoute(builder: (_) => const BoxScreen()),
                              );
                            },
                          ),
                          const SizedBox(width: AppSpacing.sm),
                          _buildHeaderIconButton(
                            icon: LucideIcons.bell,
                            tooltip: 'Notifications',
                            count: notifications.unreadCount,
                            isDot: true,
                            onTap: () {
                              context.push('/notifications');
                            },
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ];
            },
            body: IndexedStack(
              index: _currentIndex,
              children: _tabs,
            ),
          ),
          bottomNavigationBar: Container(
            decoration: BoxDecoration(
              color: Theme.of(context).scaffoldBackgroundColor,
              border: Border(
                top: BorderSide(
                  color: Theme.of(context).dividerColor.withValues(alpha: 0.4),
                ),
              ),
            ),
            child: SafeArea(
              child: SizedBox(
                height: 68,
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceAround,
                  children: [
                    Expanded(child: _buildNavItem(0, LucideIcons.newspaper, 'Actualités')),
                    Expanded(child: _buildNavItem(1, LucideIcons.scale, 'Textes officiels')),
                    Expanded(child: _buildCenterNavButton('Accueil')),
                    Expanded(child: _buildNavItem(3, LucideIcons.feather, 'Revues')),
                    Expanded(child: _buildNavItem(4, LucideIcons.briefcase, 'Pratique')),
                  ],
                ),
              ),
            ),
          ),
        ),

        if (_isNotificationsOpen)
          NotificationsDrawer(
            onClose: () => setState(() => _isNotificationsOpen = false),
          ),

        const PrivacyConsentBanner(),
      ],
    );
  }

  Widget _buildHeaderIconButton({
    required IconData icon,
    required String tooltip,
    int count = 0,
    bool isDot = false,
    required VoidCallback onTap,
  }) {
    final colors = Theme.of(context).colorScheme;

    return Semantics(
      label: tooltip,
      button: true,
      child: Material(
        color: Colors.transparent,
        shape: const CircleBorder(),
        clipBehavior: Clip.antiAlias,
        child: InkWell(
          onTap: onTap,
          child: SizedBox(
            width: AppTouchTarget.minSize,
            height: AppTouchTarget.minSize,
            child: Stack(
              clipBehavior: Clip.none,
              alignment: Alignment.center,
              children: [
                Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    color: colors.onSurface.withValues(alpha: 0.05),
                    shape: BoxShape.circle,
                  ),
                  alignment: Alignment.center,
                  child: Icon(icon, size: 20, color: colors.onSurface),
                ),
                if (count > 0 && !isDot)
                  Positioned(
                    right: 2,
                    top: 2,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
                      constraints: const BoxConstraints(minWidth: 18, minHeight: 18),
                      decoration: BoxDecoration(
                        color: colors.primary,
                        borderRadius: AppRadius.borderPill,
                      ),
                      alignment: Alignment.center,
                      child: Text(
                        count > 99 ? '99+' : count.toString(),
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 10,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                  ),
                if (count > 0 && isDot)
                  Positioned(
                    right: 6,
                    top: 6,
                    child: Container(
                      width: 8,
                      height: 8,
                      decoration: BoxDecoration(
                        color: colors.error,
                        shape: BoxShape.circle,
                        border: Border.all(
                          color: Theme.of(context).scaffoldBackgroundColor,
                          width: 1.5,
                        ),
                      ),
                    ),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildNavItem(int index, IconData icon, String label) {
    final isSelected = _currentIndex == index;
    final colors = Theme.of(context).colorScheme;

    return Semantics(
      selected: isSelected,
      label: label,
      button: true,
      child: InkWell(
        onTap: () {
          if (index == 1 && _currentIndex == 1) {
            context.read<ResourceProvider>().setSelectedLegalDomain(null);
          }
          setState(() => _currentIndex = index);
        },
        borderRadius: AppRadius.borderMd,
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: AppSpacing.xs),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(
                icon,
                size: 22,
                color: isSelected
                    ? colors.primary
                    : colors.onSurface.withValues(alpha: 0.5),
              ),
              const SizedBox(height: 2),
              FittedBox(
                fit: BoxFit.scaleDown,
                child: Text(
                  label,
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: isSelected ? FontWeight.w600 : FontWeight.w400,
                    color: isSelected
                        ? colors.primary
                        : colors.onSurface.withValues(alpha: 0.6),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildCenterNavButton(String label) {
    final isSelected = _currentIndex == 2;
    final colors = Theme.of(context).colorScheme;

    return Semantics(
      selected: isSelected,
      label: label,
      button: true,
      child: InkWell(
        onTap: () => setState(() => _currentIndex = 2),
        borderRadius: AppRadius.borderPill,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              width: 44,
              height: 44,
              decoration: BoxDecoration(
                color: isSelected ? colors.primary : colors.primary.withValues(alpha: 0.85),
                borderRadius: AppRadius.borderLg,
                boxShadow: isSelected ? AppShadows.floating(colors.primary) : null,
              ),
              alignment: Alignment.center,
              child: const Icon(
                Icons.home_rounded,
                size: 24,
                color: Colors.white,
              ),
            ),
            const SizedBox(height: 2),
            FittedBox(
              fit: BoxFit.scaleDown,
              child: Text(
                label,
                style: TextStyle(
                  fontSize: 11,
                  fontWeight: isSelected ? FontWeight.w600 : FontWeight.w400,
                  color: colors.primary,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
