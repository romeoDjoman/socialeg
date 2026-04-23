import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../../contexts/resource_provider.dart';
import '../../../contexts/news_provider.dart';
import '../main_tab_screen.dart';
import '../details/news_detail_screen.dart';
import '../search/global_search_screen.dart';
import '../../../contexts/tools_provider.dart';

class HomeTab extends StatefulWidget {
  const HomeTab({super.key});

  @override
  State<HomeTab> createState() => _HomeTabState();
}

class _HomeTabState extends State<HomeTab> {
  IconData _getIconData(String? iconName) {
    switch (iconName) {
      case 'bookOpen': return LucideIcons.bookOpen;
      case 'shield': return LucideIcons.shield;
      case 'briefcase': return LucideIcons.briefcase;
      case 'scale': return LucideIcons.scale;
      case 'fileText': return LucideIcons.fileText;
      case 'fileCheck': return LucideIcons.fileCheck;
      case 'lightbulb': return LucideIcons.lightbulb;
      default: return LucideIcons.folder;
    }
  }

  Color _getColor(String? hexCode) {
    if (hexCode == null || !hexCode.startsWith('#')) return Colors.blue;
    try {
      return Color(int.parse(hexCode.replaceFirst('#', '0xFF')));
    } catch (_) {
      return Colors.blue;
    }
  }

  @override
  Widget build(BuildContext context) {
    return _buildMainContent(context);
  }

  Widget _buildMainContent(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final resourceProvider = context.watch<ResourceProvider>();
    final domains = resourceProvider.domains;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // Search Header
        Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Accueil',
                style: textTheme.displayMedium,
              ),
              const SizedBox(height: 4),
              Text(
                'Recherchez dans nos documents juridiques',
                style: textTheme.bodyMedium?.copyWith(
                  color: colors.onSurface.withOpacity(0.6),
                ),
              ),
              const SizedBox(height: 16),
              GestureDetector(
                onTap: () {
                  Navigator.push(context, MaterialPageRoute(builder: (_) => const GlobalSearchScreen()));
                },
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                  decoration: BoxDecoration(
                    color: colors.onSurface.withOpacity(0.05),
                    borderRadius: BorderRadius.circular(10), // ios search bar style
                  ),
                  child: Row(
                    children: [
                      Icon(LucideIcons.search, size: 20, color: colors.onSurface.withOpacity(0.5)),
                      const SizedBox(width: 12),
                      Text(
                        'Rechercher un document...',
                        style: textTheme.bodyLarge?.copyWith(
                          color: colors.onSurface.withOpacity(0.5),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),

        // Grid Content
        Expanded(
          child: ListView(
            padding: const EdgeInsets.symmetric(horizontal: 24.0).copyWith(bottom: 24.0),
            children: [
              // ── ACTUALITÉS ──────────────────────────────────────────────
              _buildActualitesSection(context),
              const SizedBox(height: 28),
              // ── RESSOURCES JURIDIQUES ────────────────────────────────────
              Text(
                'RESSOURCES JURIDIQUES',
                style: textTheme.labelLarge?.copyWith(
                  color: colors.onSurface.withOpacity(0.6),
                  fontWeight: FontWeight.w600,
                  letterSpacing: 0.5,
                ),
              ).animate().fadeIn(delay: 200.ms).slideX(begin: -0.1, end: 0),
              const SizedBox(height: 12),
              GridView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: 2,
                  crossAxisSpacing: 12,
                  mainAxisSpacing: 12,
                  childAspectRatio: 0.8,
                ),
                itemCount: resourceProvider.isLoading ? 4 : domains.length,
                itemBuilder: (context, index) {
                  if (resourceProvider.isLoading) {
                    return Container(
                      decoration: BoxDecoration(
                        color: Theme.of(context).cardColor,
                        borderRadius: BorderRadius.circular(15),
                        border: Border.all(color: Theme.of(context).dividerColor),
                      ),
                      child: const Center(child: CircularProgressIndicator()),
                    );
                  }
                  
                  final domain = domains[index];
                  final Color pColor = _getColor(domain['color']);
                  final IconData pIcon = _getIconData(domain['icon']);
                  
                  return InkWell(
                    onTap: () {
                      final domainId = domain['slugId']?.toString() ?? domain['id']?.toString() ?? '';
                      context.read<ResourceProvider>().setSelectedLegalDomain(domainId);
                      MainTabScreen.setTabIndex(1);
                    },
                    borderRadius: BorderRadius.circular(15),
                    child: Container(
                      decoration: BoxDecoration(
                        color: Theme.of(context).cardColor,
                        borderRadius: BorderRadius.circular(15),
                        border: Border.all(color: Theme.of(context).dividerColor),
                      ),
                      padding: const EdgeInsets.all(16),
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Container(
                            width:  48,
                            height: 48,
                            decoration: BoxDecoration(
                              color: pColor.withOpacity(0.1),
                              borderRadius: BorderRadius.circular(12),
                            ),
                            alignment: Alignment.center,
                            child: Icon(pIcon, color: pColor, size: 24),
                          ),
                          const SizedBox(height: 12),
                          Text(
                            domain['name'] ?? '',
                            style: textTheme.bodyLarge?.copyWith(fontWeight: FontWeight.w600, height: 1.2),
                            textAlign: TextAlign.center,
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                          ),
                          const SizedBox(height: 4),
                          Text(
                            domain['description'] ?? '',
                            style: textTheme.labelLarge?.copyWith(color: colors.onSurface.withOpacity(0.6), height: 1.2),
                            textAlign: TextAlign.center,
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                          ),
                          const Spacer(),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                            decoration: BoxDecoration(
                              color: pColor.withOpacity(0.1),
                              borderRadius: BorderRadius.circular(4),
                            ),
                            child: Text(
                              '${domain['resourceCount'] ?? 0} docs',
                              style: textTheme.labelLarge?.copyWith(
                                color: pColor,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ).animate().fadeIn(delay: Duration(milliseconds: 200 + (index * 50))).slideY(begin: 0.1, end: 0);
                },
              ),
              const SizedBox(height: 32),
              // ── OUTILS ──────────────────────────────────────────────────
              _buildOutilsSection(context),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildActualitesSection(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final newsProvider = context.watch<NewsProvider>();
    final actualites = newsProvider.newsList;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Section header
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Text(
              'ACTUALITÉS',
              style: textTheme.labelLarge?.copyWith(
                color: colors.onSurface.withOpacity(0.6),
                fontWeight: FontWeight.w600,
                letterSpacing: 0.5,
              ),
            ),
            GestureDetector(
              onTap: () {},
              child: Row(
                children: [
                  Text(
                    'Tout voir',
                    style: textTheme.labelLarge?.copyWith(
                      color: colors.primary,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                  const SizedBox(width: 2),
                  Icon(LucideIcons.chevronRight, size: 16, color: colors.primary),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 16),

        // Horizontal scrollable cards
        SizedBox(
          height: 260,
          child: newsProvider.isLoading 
              ? const Center(child: CircularProgressIndicator())
              : actualites.isEmpty 
                  ? Center(child: Text('Aucune actualité', style: textTheme.bodyLarge))
                  : ListView.separated(
                      scrollDirection: Axis.horizontal,
                      clipBehavior: Clip.none,
                      itemCount: actualites.length,
                      separatorBuilder: (_, __) => const SizedBox(width: 14),
                      itemBuilder: (context, index) {
                        final actu = actualites[index];
                        final color = _getColor(actu['colorHex']);
                        return GestureDetector(
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (context) => NewsDetailScreen(news: actu),
                              ),
                            );
                          },
                          child: Container(
                            width: 220,
                            decoration: BoxDecoration(
                              color: Theme.of(context).cardColor,
                              borderRadius: BorderRadius.circular(16),
                              border: Border.all(color: Theme.of(context).dividerColor),
                              boxShadow: [
                                BoxShadow(
                                  color: Colors.black.withOpacity(0.04),
                                  blurRadius: 10,
                                  offset: const Offset(0, 4),
                                ),
                              ],
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                // True Image from backend with Hero Animation
                                ClipRRect(
                                  borderRadius: const BorderRadius.vertical(top: Radius.circular(16)),
                                  child: Container(
                                    height: 110,
                                    width: double.infinity,
                                    color: color.withOpacity(0.15),
                                    alignment: Alignment.center,
                                    child: Stack(
                                      alignment: Alignment.center,
                                      fit: StackFit.expand,
                                      children: [
                                        Hero(
                                          tag: 'news_image_${actu['id']}',
                                          child: Material(
                                            color: Colors.transparent,
                                            child: actu['imageUrl'] != null
                                                ? Image.network(
                                                    actu['imageUrl'],
                                                    fit: BoxFit.cover,
                                                    errorBuilder: (ctx, err, stack) => Icon(LucideIcons.newspaper, size: 48, color: color.withOpacity(0.3)),
                                                  )
                                                : Icon(LucideIcons.newspaper, size: 48, color: color.withOpacity(0.3)),
                                          ),
                                        ),
                                        Positioned(
                                          top: 10, left: 10,
                                          child: Container(
                                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                                            decoration: BoxDecoration(
                                              color: color,
                                              borderRadius: BorderRadius.circular(6),
                                            ),
                                            child: Text(
                                              actu['category'] ?? 'Actualité',
                                              style: const TextStyle(
                                                color: Colors.white,
                                                fontSize: 10,
                                                fontWeight: FontWeight.bold,
                                              ),
                                            ),
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                ),
                                // Text content
                                Expanded(
                                  child: Padding(
                                    padding: const EdgeInsets.all(12),
                                    child: Column(
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          actu['title'] ?? '',
                                          style: textTheme.bodyMedium?.copyWith(
                                            fontWeight: FontWeight.w700,
                                            height: 1.3,
                                          ),
                                          maxLines: 2,
                                          overflow: TextOverflow.ellipsis,
                                        ),
                                        const SizedBox(height: 6),
                                        Expanded(
                                          child: Text(
                                            actu['excerpt'] ?? actu['content'] ?? '',
                                            style: textTheme.bodySmall?.copyWith(
                                              color: colors.onSurface.withOpacity(0.6),
                                              height: 1.4,
                                            ),
                                            maxLines: 3,
                                            overflow: TextOverflow.ellipsis,
                                          ),
                                        ),
                                        const SizedBox(height: 8),
                                        Row(
                                          children: [
                                            Text(
                                              'Lire plus',
                                              style: textTheme.labelMedium?.copyWith(
                                                color: colors.primary,
                                                fontWeight: FontWeight.w600,
                                              ),
                                            ),
                                            const SizedBox(width: 4),
                                            Icon(LucideIcons.arrowRight, size: 14, color: colors.primary),
                                          ],
                                        ),
                                      ],
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        );
                      },
                    ),
        ),
      ],
    );
  }

  Widget _buildOutilsSection(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    final List<Map<String, dynamic>> tools = [
      {'title': 'Contrats', 'icon': LucideIcons.fileSignature, 'color': const Color(0xFF6366F1)},
      {'title': 'Modèles', 'icon': LucideIcons.fileOutput, 'color': const Color(0xFF10B981)},
      {'title': 'Guides', 'icon': LucideIcons.library, 'color': const Color(0xFFF59E0B)},
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'OUTILS',
              style: textTheme.labelLarge?.copyWith(
                color: colors.onSurface.withOpacity(0.6),
                fontWeight: FontWeight.w600,
                letterSpacing: 0.5,
              ),
            ),
            GestureDetector(
              onTap: () => MainTabScreen.setTabIndex(4), // Redirige vers l'onglet Outils
              child: Row(
                children: [
                  Text(
                    'Voir tout',
                    style: textTheme.labelLarge?.copyWith(color: colors.primary, fontWeight: FontWeight.w600),
                  ),
                  const SizedBox(width: 2),
                  Icon(LucideIcons.chevronRight, size: 16, color: colors.primary),
                ],
              ),
            ),
          ],
        ).animate().fadeIn(delay: 300.ms).slideX(begin: -0.1, end: 0),
        const SizedBox(height: 16),
        SizedBox(
          height: 110,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            clipBehavior: Clip.none,
            itemCount: tools.length,
            separatorBuilder: (_, __) => const SizedBox(width: 12),
            itemBuilder: (context, index) {
              final tool = tools[index];
              final color = _getColor(tool['color']?.toString());
              return GestureDetector(
                onTap: () {
                  // Signal to ToolsProvider that we want a specific category
                  context.read<ToolsProvider>().requestedCategoryName = tool['title'] as String;
                  // Switch to Tools tab
                  MainTabScreen.setTabIndex(4);
                },
                child: Container(
                  width: 140,
                  decoration: BoxDecoration(
                    color: Theme.of(context).cardColor,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: Theme.of(context).dividerColor),
                  ),
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Container(
                        padding: const EdgeInsets.all(8),
                        decoration: BoxDecoration(
                          color: color.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: Icon(_getIconData(tool['icon']?.toString()), size: 20, color: color),
                      ),
                      Text(
                        tool['title'] as String,
                        style: textTheme.bodyLarge?.copyWith(fontWeight: FontWeight.w700),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ],
                  ),
                ),
              ).animate().fadeIn(delay: Duration(milliseconds: 300 + (index * 50))).slideY(begin: 0.1, end: 0);
            },
          ),
        ),
      ],
    );
  }

}
