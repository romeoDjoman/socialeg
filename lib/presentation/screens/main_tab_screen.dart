import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';

import '../../contexts/auth_provider.dart';
import '../../contexts/cart_provider.dart';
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
import 'drawers/cart_drawer.dart';
import 'drawers/notifications_drawer.dart';
import 'search/global_search_screen.dart';

class MainTabScreen extends StatefulWidget {
  const MainTabScreen({super.key});

  static final GlobalKey<_MainTabScreenState> navigationKey = GlobalKey<_MainTabScreenState>();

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
  bool _isCartOpen = false;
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
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final auth = context.watch<AuthStateProvider>();
    final cart = context.watch<CartStateProvider>();
    final box = context.watch<BoxStateProvider>();
    final notifications = context.watch<NotificationsStateProvider>();

    final resourceProvider = context.watch<ResourceProvider>();

    final user = auth.currentUser;
    final String fullName = user?['displayName']?.toString().split('|')[0] ?? 'Utilisateur';
    final String firstName = user?['firstName']?.toString() ?? fullName.split(' ')[0];
    final String userType = user?['displayName']?.toString().split('|').length == 2 
      ? user!['displayName'].toString().split('|')[1] 
      : 'Particulier';

    bool hideHeader = (_currentIndex == 1 && resourceProvider.selectedLegalDomainId != null);

    final scaffold = Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      appBar: hideHeader ? null : AppBar(
        backgroundColor: Theme.of(context).scaffoldBackgroundColor.withValues(alpha: 0.95),
        elevation: 0,
        toolbarHeight: 70,
        titleSpacing: 24,
        title: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            // Left: Profile
            GestureDetector(
              onTap: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const SettingsTab()),
                );
              },
              child: Row(
                children: [
                  Container(
                    width: 40,
                    height: 40,
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        colors: [colors.primary, colors.primary.withValues(alpha: 0.8)],
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                      ),
                      shape: BoxShape.circle,
                    ),
                    alignment: Alignment.center,
                    child: Text(
                      firstName.isNotEmpty ? firstName[0].toUpperCase() : 'U',
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 16,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        userType,
                        style: textTheme.labelLarge?.copyWith(
                          color: colors.onSurface.withValues(alpha: 0.6),
                        ),
                      ),
                      Text(
                        firstName,
                        style: textTheme.bodyLarge?.copyWith(
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
            // Right: Actions
            Row(
              children: [
                _buildActionButton(
                  icon: LucideIcons.search,
                  onTap: () {
                    // Open Global Search Overlay
                    Navigator.push(context, MaterialPageRoute(builder: (_) => const GlobalSearchScreen()));
                  },
                ),
                const SizedBox(width: 8),
                _buildActionButton(
                  icon: LucideIcons.archive,
                  count: box.totalItems,
                  onTap: () {
                    // Open Box Drawer
                    setState(() => _isBoxOpen = true);
                  },
                ),
                const SizedBox(width: 8),
                _buildActionButton(
                  icon: LucideIcons.shoppingCart,
                  count: cart.totalItems,
                  onTap: () {
                    // Open Cart Drawer
                    setState(() => _isCartOpen = true);
                  },
                ),
                const SizedBox(width: 8),
                _buildActionButton(
                  icon: LucideIcons.bell,
                  count: notifications.unreadCount,
                  isDot: true,
                  onTap: () {
                    // Open Notifications Drawer
                    setState(() => _isNotificationsOpen = true);
                  },
                ),
              ],
            )
          ],
        ),
      ),
      body: _tabs[_currentIndex],
      bottomNavigationBar: Container(
        decoration: BoxDecoration(
          color: Theme.of(context).scaffoldBackgroundColor,
          border: Border(top: BorderSide(color: Theme.of(context).dividerColor.withValues(alpha: 0.4))),
        ),
        child: SafeArea(
          child: SizedBox(
            height: 72,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                Expanded(child: _buildNavItem(0, LucideIcons.newspaper, 'Actualités')),
                Expanded(child: _buildNavItem(1, LucideIcons.scale, 'Ressources')),
                Expanded(child: _buildCenterNavButton('Accueil')),
                Expanded(child: _buildNavItem(3, LucideIcons.feather, 'Analyses')),
                Expanded(child: _buildNavItem(4, LucideIcons.briefcase, 'Outils')),
              ],
            ),
          ),
        ),
      ),
      // Overlays for drawers inside Scaffold body to overlap UI correctly
      floatingActionButton: null,
    );
    
    // Use Stack to put drawers above the Scaffold
    return Stack(
      children: [
        scaffold,
        if (_isBoxOpen)
          BoxDrawer(onClose: () => setState(() => _isBoxOpen = false)),
        if (_isCartOpen)
          CartDrawer(onClose: () => setState(() => _isCartOpen = false)),
        if (_isNotificationsOpen)
          NotificationsDrawer(onClose: () => setState(() => _isNotificationsOpen = false)),
      ],
    );
  }

  Widget _buildActionButton({
    required IconData icon,
    int count = 0,
    bool isDot = false,
    required VoidCallback onTap,
  }) {
    final colors = Theme.of(context).colorScheme;
    return GestureDetector(
      onTap: onTap,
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
                  border: Border.all(color: Theme.of(context).scaffoldBackgroundColor, width: 2),
                ),
              ),
            ),
        ],
      ),
    );
  }

  Widget _buildNavItem(int index, IconData icon, String label, {int badgeCount = 0}) {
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
                  color: isSelected ? colors.onSurface : colors.onSurface.withValues(alpha: 0.5),
                ),
                const SizedBox(height: 4),
                Text(
                  label,
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: isSelected ? FontWeight.w600 : FontWeight.normal,
                    color: isSelected ? colors.onSurface : colors.onSurface.withValues(alpha: 0.5),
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
                color: isSelected ? colors.primary : colors.primary.withValues(alpha: 0.8),
                shape: BoxShape.circle,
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
            LucideIcons.home,
            size: 24,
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
            color: isSelected ? colors.primary : colors.primary.withValues(alpha: 0.8),
          ),
        ),
      ),
    ],
  ),
);
  }
}
