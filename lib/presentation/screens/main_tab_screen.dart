import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:go_router/go_router.dart';
import '../components/socialeg_logo.dart';

import '../../contexts/auth_provider.dart';

import '../../contexts/box_provider.dart';
import '../../contexts/notifications_provider.dart';
import '../../contexts/resource_provider.dart';
import 'tabs/home_tab.dart';
import 'tabs/news_tab.dart';
import 'tabs/legal_resources_tab.dart';
import 'tabs/box_tab.dart';
import 'tabs/tools_tab.dart';
import 'tabs/settings_tab.dart';
import 'drawers/box_drawer.dart';

import 'drawers/notifications_drawer.dart';
import 'search/global_search_screen.dart';
import '../components/privacy_consent_banner.dart';
import '../../core/services/user_preferences_service.dart';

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
  int _currentIndex = 2; // Default to Library (center)
  bool _isBoxOpen = false;

  bool _isNotificationsOpen = false;

  // Tab views
  final List<Widget> _tabs = [
    const NewsTab(),
    const LegalResourcesTab(),
    const HomeTab(),
    const BoxTab(),
    const ToolsTab(),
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
    // Audit 4.4: Show review prompt after 3 successful consultations
    if (prefs.successfulConsultations >= 3 &&
        !(_prefs?.getBool('review_prompt_shown') ?? false)) {
      _showReviewDialog();
    }
  }

  // Temporary storage for review prompt flag until unified in prefs
  SharedPreferences? _prefs;
  Future<void> _showReviewDialog() async {
    _prefs = await SharedPreferences.getInstance();
    if (_prefs!.getBool('review_prompt_shown') ?? false) return;

    if (!mounted) return;

    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        title: const Text("Vous aimez Socialeg ?"),
        content: const Text(
            "Votre avis nous aide à améliorer l'accès au droit en Côte d'Ivoire. Souhaitez-vous nous laisser une note sur le Store ?"),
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
              // In a real app, trigger in_app_review or open store link
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: Theme.of(context).colorScheme.primary,
              foregroundColor: Theme.of(context).colorScheme.onPrimary,
              shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12)),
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

    final resourceProvider = context.watch<ResourceProvider>();

    final user = auth.currentUser;
    final String firstName = user?['firstName']?.toString() ??
        user?['username']?.toString() ??
        (user?['displayName']?.toString() ?? 'Utilisateur')
            .split('|')[0]
            .split(' ')[0];

    final String userType = user?['profileType']?.toString() ??
        ((user?['displayName']?.toString() ?? '').split('|').length == 2
            ? user!['displayName'].toString().split('|')[1]
            : 'Particulier');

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
                  expandedHeight: 80,
                  toolbarHeight: 64,
                  backgroundColor: Theme.of(context)
                      .scaffoldBackgroundColor
                      .withValues(alpha: 0.95),
                  elevation: 0,
                  automaticallyImplyLeading: false,
                  flexibleSpace: FlexibleSpaceBar(
                    background: LayoutBuilder(builder: (context, constraints) {
                      final double statusBarHeight =
                          MediaQuery.of(context).padding.top;
                      final double maxExtent = 80 + statusBarHeight;
                      final double minExtent = 64 + statusBarHeight;
                      final double currentExtent = constraints.biggest.height;

                      final double delta =
                          (currentExtent - minExtent) / (maxExtent - minExtent);
                      final double t = delta.clamp(0.0, 1.0);

                      return Container(
                        padding:
                            EdgeInsets.fromLTRB(24, statusBarHeight, 24, 0),
                        alignment: Alignment.center,
                        child: Row(
                          children: [
                            // Left: Profile
                            GestureDetector(
                              onTap: () {
                                Navigator.push(
                                  context,
                                  MaterialPageRoute(
                                      builder: (context) =>
                                          const SettingsTab()),
                                );
                              },
                              child: Transform.scale(
                                scale: 0.9 + (0.1 * t),
                                child: Container(
                                  width: 36,
                                  height: 36,
                                  decoration: BoxDecoration(
                                    color:
                                        colors.primary.withValues(alpha: 0.1),
                                    shape: BoxShape.circle,
                                  ),
                                  alignment: Alignment.center,
                                  child: Text(
                                    firstName.isNotEmpty
                                        ? firstName[0].toUpperCase()
                                        : 'U',
                                    style: TextStyle(
                                      color: colors.primary,
                                      fontSize: 14,
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                ),
                              ),
                            ),

                            // Center: Logo
                            Expanded(
                              child: Center(
                                child: Opacity(
                                  opacity: 0.8 + (0.2 * t),
                                  child: Transform.scale(
                                    scale: 0.85 + (0.15 * t),
                                    child: const SocialegLogo(
                                      size: 19,
                                      showText: false,
                                      hasBorder: true,
                                    ),
                                  ),
                                ),
                              ),
                            ),

                            // Right: Actions
                            Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                _buildActionButton(
                                  icon: LucideIcons.search,
                                  scale: 0.9 + (0.1 * t),
                                  onTap: () {
                                    Navigator.push(
                                        context,
                                        MaterialPageRoute(
                                            builder: (_) =>
                                                const GlobalSearchScreen()));
                                  },
                                ),
                                const SizedBox(width: 6),
                                _buildActionButton(
                                  icon: LucideIcons.archive,
                                  scale: 0.9 + (0.1 * t),
                                  count: box.totalItems,
                                  onTap: () {
                                    setState(() => _isBoxOpen = true);
                                  },
                                ),
                                const SizedBox(width: 6),
                                if (t > 0.8) ...[
                                  _buildActionButton(
                                    icon: LucideIcons.star,
                                    scale: 0.9 + (0.1 * t),
                                    onTap: () {
                                      // TODO: Open Subscription Screen
                                    },
                                  ),
                                  const SizedBox(width: 6),
                                ],
                                _buildActionButton(
                                  icon: LucideIcons.bell,
                                  scale: 0.9 + (0.1 * t),
                                  count: notifications.unreadCount,
                                  isDot: true,
                                  onTap: () {
                                    context.push('/notifications');
                                  },
                                ),
                              ],
                            )
                          ],
                        ),
                      );
                    }),
                  ),
                ),
              ];
            },
            body: _tabs[_currentIndex],
          ),
          bottomNavigationBar: Container(
            decoration: BoxDecoration(
              color: Theme.of(context).scaffoldBackgroundColor,
              border: Border(
                  top: BorderSide(
                      color: Theme.of(context)
                          .dividerColor
                          .withValues(alpha: 0.4))),
            ),
            child: SafeArea(
              child: SizedBox(
                height: 72,
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceAround,
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children: [
                    Expanded(
                        child: _buildNavItem(
                            0, LucideIcons.newspaper, 'Actualités')),
                    Expanded(
                        child:
                            _buildNavItem(1, LucideIcons.scale, 'Ressources')),
                    Expanded(child: _buildCenterNavButton('Accueil')),
                    Expanded(
                        child:
                            _buildNavItem(3, LucideIcons.feather, 'Analyses')),
                    Expanded(
                        child:
                            _buildNavItem(4, LucideIcons.briefcase, 'Outils')),
                  ],
                ),
              ),
            ),
          ),
        ),
        // Overlays for drawers inside Scaffold body to overlap UI correctly
        if (_isBoxOpen)
          BoxDrawer(onClose: () => setState(() => _isBoxOpen = false)),

        if (_isNotificationsOpen)
          NotificationsDrawer(
              onClose: () => setState(() => _isNotificationsOpen = false)),

        const PrivacyConsentBanner(),
      ],
    );
  }

  Widget _buildActionButton({
    required IconData icon,
    int count = 0,
    bool isDot = false,
    double scale = 1.0,
    required VoidCallback onTap,
  }) {
    final colors = Theme.of(context).colorScheme;
    return GestureDetector(
      onTap: onTap,
      child: Transform.scale(
        scale: scale,
        child: Stack(
          clipBehavior: Clip.none,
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
                right: -4,
                top: -4,
                child: Container(
                  width: 20,
                  height: 20,
                  decoration: BoxDecoration(
                    color: colors.primary,
                    shape: BoxShape.circle,
                  ),
                  alignment: Alignment.center,
                  child: Text(
                    count.toString(),
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 10,
                      fontWeight: FontWeight.w600,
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
                        width: 2),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _buildNavItem(int index, IconData icon, String label,
      {int badgeCount = 0}) {
    final isSelected = _currentIndex == index;
    final colors = Theme.of(context).colorScheme;

    return GestureDetector(
      onTap: () {
        if (index == 1 && _currentIndex == 1) {
          // If already on Legal Resources tab, reset filter
          context.read<ResourceProvider>().setSelectedLegalDomain(null);
        }
        setState(() => _currentIndex = index);
      },
      behavior: HitTestBehavior.opaque,
      child: Stack(
        clipBehavior: Clip.none,
        alignment: Alignment.center,
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 8),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  icon,
                  size: 24,
                  color: isSelected
                      ? colors.onSurface
                      : colors.onSurface.withValues(alpha: 0.5),
                ),
                const SizedBox(height: 4),
                Text(
                  label,
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight:
                        isSelected ? FontWeight.w600 : FontWeight.normal,
                    color: isSelected
                        ? colors.onSurface
                        : colors.onSurface.withValues(alpha: 0.5),
                  ),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
          ),
          if (badgeCount > 0)
            Positioned(
              right: 8,
              top: 8,
              child: Container(
                width: 8,
                height: 8,
                decoration: BoxDecoration(
                  color: colors.primary,
                  shape: BoxShape.circle,
                ),
              ),
            ),
        ],
      ),
    );
  }

  Widget _buildCenterNavButton(String label) {
    final isSelected = _currentIndex == 2;
    final colors = Theme.of(context).colorScheme;

    return GestureDetector(
      onTap: () => setState(() => _currentIndex = 2),
      behavior: HitTestBehavior.opaque,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Transform.translate(
            offset: const Offset(0, -8),
            child: Container(
              width: isSelected ? 48 : 44,
              height: isSelected ? 48 : 44,
              decoration: BoxDecoration(
                color: isSelected
                    ? colors.primary
                    : colors.primary.withValues(alpha: 0.8),
                borderRadius: BorderRadius.circular(16),
                boxShadow: [
                  if (isSelected)
                    BoxShadow(
                      color: colors.primary.withValues(alpha: 0.4),
                      blurRadius: 16,
                      offset: const Offset(0, 8),
                    )
                  else
                    BoxShadow(
                      color: Colors.black.withValues(alpha: 0.1),
                      blurRadius: 8,
                      offset: const Offset(0, 4),
                    ),
                ],
              ),
              alignment: Alignment.center,
              child: const Icon(
                Icons.home_rounded,
                size: 26,
                color: Colors.white,
              ),
            ),
          ),
          Transform.translate(
            offset: const Offset(0, -4),
            child: Text(
              label,
              style: TextStyle(
                fontSize: 10,
                fontWeight: isSelected ? FontWeight.w600 : FontWeight.normal,
                color: isSelected
                    ? colors.primary
                    : colors.primary.withValues(alpha: 0.8),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
