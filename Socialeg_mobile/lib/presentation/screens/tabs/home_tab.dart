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
import '../../../contexts/auth_provider.dart';
import '../../../core/api_constants.dart';
import '../lexicon/lexicon_screen.dart';
import '../legal/legal_domain_screen.dart';

class HomeTab extends StatefulWidget {
  const HomeTab({super.key});

  @override
  State<HomeTab> createState() => _HomeTabState();
}

class _HomeTabState extends State<HomeTab> {
  final ScrollController _tickerController = ScrollController();
  bool _showTicker = true;

  @override
  void initState() {
    super.initState();
    _startTickerAnimation();
  }

  @override
  void dispose() {
    _tickerController.dispose();
    super.dispose();
  }

  void _startTickerAnimation() async {
    await Future.delayed(const Duration(seconds: 1));
    if (!mounted) return;

    while (mounted) {
      if (_tickerController.hasClients) {
        final maxScroll = _tickerController.position.maxScrollExtent;
        if (maxScroll > 0) {
          await _tickerController.animateTo(
            maxScroll,
            duration: Duration(
                milliseconds: (maxScroll * 30).toInt()), // Adjust speed here
            curve: Curves.linear,
          );
          if (mounted && _tickerController.hasClients) {
            _tickerController.jumpTo(0);
          }
        }
      }
      await Future.delayed(const Duration(milliseconds: 50));
    }
  }

  IconData _getIconData(String? iconName) {
    switch (iconName) {
      case 'bookOpen':
        return LucideIcons.bookOpen;
      case 'shield':
        return LucideIcons.shield;
      case 'briefcase':
        return LucideIcons.briefcase;
      case 'scale':
        return LucideIcons.scale;
      case 'fileText':
        return LucideIcons.fileText;
      case 'fileCheck':
        return LucideIcons.fileCheck;
      case 'lightbulb':
        return LucideIcons.lightbulb;
      default:
        return LucideIcons.folder;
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

  String _getContentString(dynamic content) {
    if (content == null) return '';
    if (content is String) return content;
    if (content is List) {
      try {
        final buffer = StringBuffer();
        for (var block in content) {
          if (block is Map && block.containsKey('children')) {
            final children = block['children'];
            if (children is List) {
              for (var child in children) {
                if (child is Map && child.containsKey('text')) {
                  buffer.write(child['text']);
                }
              }
            }
          }
        }
        return buffer.toString();
      } catch (_) {}
    }
    return content.toString();
  }

  String _getCategoryName(dynamic category) {
    if (category == null) return 'Actualité';
    if (category is String) return category;
    if (category is List && category.isNotEmpty) {
      final first = category.first;
      if (first is Map && first.containsKey('name')) {
        return first['name']?.toString() ?? 'Actualité';
      }
      return first.toString();
    }
    if (category is Map && category.containsKey('name')) {
      return category['name']?.toString() ?? 'Actualité';
    }
    return category.toString();
  }

  String _getReadTime(dynamic content) {
    final rawText = _getContentString(content);
    if (rawText.isEmpty) return '1 min';
    final wordCount = rawText.split(' ').length;
    final minutes = (wordCount / 200).ceil();
    return '$minutes min';
  }

  Color _getCategoryColor(dynamic category, Color defaultColor) {
    final name = _getCategoryName(category).toLowerCase();
    if (name.contains('loi') || name.contains('légis') || name.contains('legis')) {
      return const Color(0xFF0C66E4); // Premium Blue
    } else if (name.contains('juris') || name.contains('décision') || name.contains('decision')) {
      return const Color(0xFF22C55E); // Emerald Green
    } else if (name.contains('fiscal') || name.contains('impôt') || name.contains('impot')) {
      return const Color(0xFFF97316); // Warm Orange
    } else if (name.contains('social') || name.contains('travail')) {
      return const Color(0xFFEC4899); // Pink
    }
    return defaultColor;
  }

  String _formatDate(String? isoDate) {
    if (isoDate == null) return '';
    try {
      final date = DateTime.parse(isoDate);
      return '${date.day.toString().padLeft(2, '0')} ${[
        'Jan',
        'Fév',
        'Mar',
        'Avr',
        'Mai',
        'Juin',
        'Juil',
        'Aoû',
        'Sep',
        'Oct',
        'Nov',
        'Déc'
      ][date.month - 1]} ${date.year}';
    } catch (_) {
      return isoDate;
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

    return CustomScrollView(
      physics: const BouncingScrollPhysics(),
      slivers: [
        // Search Header
        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24.0, 24.0, 24.0, 8.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                RichText(
                  text: TextSpan(
                    style: textTheme.displayMedium?.copyWith(
                      fontWeight: FontWeight.w900,
                      color: colors.primary,
                    ),
                    children: [
                      const TextSpan(text: 'Socia'),
                      TextSpan(
                        text: 'l',
                        style: TextStyle(color: colors.secondary),
                      ),
                      const TextSpan(text: 'eg'),
                    ],
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  'Le droit à votre portée',
                  style: textTheme.bodyMedium?.copyWith(
                    color: colors.onSurface.withValues(alpha: 0.65),
                    fontWeight: FontWeight.w500,
                    fontSize: 15,
                  ),
                ),
                const SizedBox(height: 16),
                 Hero(
                   tag: 'global_search_bar',
                   child: Material(
                     color: Colors.transparent,
                     child: GestureDetector(
                       onTap: () {
                         Navigator.push(
                             context,
                             MaterialPageRoute(
                                 builder: (_) => const GlobalSearchScreen()));
                       },
                       child: Container(
                         padding: const EdgeInsets.symmetric(
                             horizontal: 16, vertical: 14),
                         decoration: BoxDecoration(
                           color: colors.onSurface.withValues(alpha: 0.04),
                           borderRadius: BorderRadius.circular(16),
                           border: Border.all(
                               color: colors.onSurface.withValues(alpha: 0.08),
                               width: 1.5),
                         ),
                         child: Row(
                           children: [
                             Icon(LucideIcons.search,
                                 size: 20,
                                 color: colors.onSurface.withValues(alpha: 0.4)),
                             const SizedBox(width: 12),
                             Text(
                               'Rechercher un document...',
                               style: textTheme.bodyLarge?.copyWith(
                                 color: colors.onSurface.withValues(alpha: 0.5),
                                 fontSize: 14.5,
                                 fontWeight: FontWeight.w500,
                               ),
                             ),
                           ],
                         ),
                       ),
                     ),
                   ),
                 ),
                  if (_showTicker) ...[
                    const SizedBox(height: 16),
                    _buildNewsTicker(context),
                  ],
               ],
             ),
           ),
        ),

        // Actualités
        SliverToBoxAdapter(
          child: Padding(
            padding:
                const EdgeInsets.fromLTRB(24.0, 24.0, 24.0, 0.0),
            child: _buildActualitesSection(context),
          ),
        ),

        // Ressources Juridiques Header
        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24.0, 32.0, 24.0, 12.0),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Row(
                  children: [
                    Container(
                      width: 4,
                      height: 16,
                      decoration: BoxDecoration(
                        color: colors.primary,
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(
                      'RESSOURCES JURIDIQUES',
                      style: textTheme.titleSmall?.copyWith(
                        color: colors.onSurface.withValues(alpha: 0.8),
                        fontWeight: FontWeight.w900,
                        letterSpacing: 0.7,
                        fontSize: 13,
                      ),
                    ),
                  ],
                ),
                GestureDetector(
                  onTap: () {
                    context.read<ResourceProvider>().setSelectedLegalDomain(null);
                    MainTabScreen.setTabIndex(1);
                  },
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
                      Icon(LucideIcons.chevronRight,
                          size: 16, color: colors.primary),
                    ],
                  ),
                ),
              ],
            ).animate().fadeIn(delay: 200.ms).slideX(begin: -0.05, end: 0),
          ),
        ),

        // Ressources Juridiques Grid
        SliverPadding(
          padding: const EdgeInsets.symmetric(horizontal: 24.0),
          sliver: resourceProvider.isLoading
              ? const SliverToBoxAdapter(
                  child: Center(child: CircularProgressIndicator()))
              : SliverList(
                  delegate: SliverChildBuilderDelegate(
                    (context, index) {
                      final domain = domains[index];
                      final Color pColor = _getColor(domain['color']);
                      final IconData pIcon = _getIconData(domain['icon']);

                      return Padding(
                        padding: const EdgeInsets.only(bottom: 14.0),
                        child: InkWell(
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (context) =>
                                    LegalDomainScreen(domain: domain),
                              ),
                            );
                          },
                          borderRadius: BorderRadius.circular(20),
                          child: Container(
                            padding: const EdgeInsets.all(16),
                            decoration: BoxDecoration(
                              color: Theme.of(context).cardColor,
                              borderRadius: BorderRadius.circular(20),
                              border: Border.all(
                                  color: pColor.withValues(alpha: 0.15),
                                  width: 1.5),
                              gradient: LinearGradient(
                                colors: [
                                  pColor.withValues(alpha: 0.05),
                                  Theme.of(context).cardColor,
                                ],
                                begin: Alignment.topLeft,
                                end: Alignment.bottomRight,
                              ),
                              boxShadow: [
                                BoxShadow(
                                  color: pColor.withValues(alpha: 0.03),
                                  blurRadius: 16,
                                  offset: const Offset(0, 8),
                                ),
                              ],
                            ),
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.center,
                              children: [
                                // Left Side: Icon Portal Circular Badge
                                Container(
                                  width: 56,
                                  height: 56,
                                  decoration: BoxDecoration(
                                    color: pColor.withValues(alpha: 0.12),
                                    shape: BoxShape.circle,
                                    border: Border.all(
                                        color: pColor.withValues(alpha: 0.25),
                                        width: 1.5),
                                  ),
                                  child: Icon(
                                    pIcon,
                                    color: pColor,
                                    size: 26,
                                  ),
                                ),
                                const SizedBox(width: 16),
                                // Center Side: Text Infos
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    mainAxisSize: MainAxisSize.min,
                                    children: [
                                      Text(
                                        domain['name'] ?? '',
                                        style: textTheme.titleMedium?.copyWith(
                                          fontWeight: FontWeight.w800,
                                          fontSize: 16,
                                          color: colors.onSurface,
                                          height: 1.2,
                                        ),
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                      ),
                                      const SizedBox(height: 6),
                                      Text(
                                        domain['description'] ?? '',
                                        style: textTheme.bodyMedium?.copyWith(
                                          color: colors.onSurface.withValues(alpha: 0.65),
                                          fontSize: 13.5,
                                          height: 1.4,
                                        ),
                                        maxLines: 3,
                                        overflow: TextOverflow.ellipsis,
                                      ),
                                    ],
                                  ),
                                ),
                                const SizedBox(width: 12),
                                // Right Side: Enter Indicator
                                Container(
                                  padding: const EdgeInsets.all(8),
                                  decoration: BoxDecoration(
                                    color: pColor.withValues(alpha: 0.08),
                                    shape: BoxShape.circle,
                                  ),
                                  child: Icon(
                                    LucideIcons.chevronRight,
                                    size: 18,
                                    color: pColor,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                      )
                          .animate()
                          .fadeIn(
                              delay: Duration(milliseconds: 150 + (index * 50)))
                          .slideY(begin: 0.08, end: 0);
                    },
                    childCount: domains.length,
                  ),
                ),
        ),

        // Premium Promo
        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24.0, 18.0, 24.0, 0.0),
            child: _buildPremiumPromotionSection(context),
          ),
        ),

        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24.0, 32.0, 24.0, 40.0),
            child: _buildOutilsSection(context),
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
            Row(
              children: [
                Container(
                  width: 4,
                  height: 16,
                  decoration: BoxDecoration(
                    color: colors.primary,
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
                const SizedBox(width: 8),
                Text(
                  'ACTUALITÉS',
                  style: textTheme.titleSmall?.copyWith(
                    color: colors.onSurface.withValues(alpha: 0.8),
                    fontWeight: FontWeight.w900,
                    letterSpacing: 0.7,
                    fontSize: 13,
                  ),
                ),
              ],
            ),
            GestureDetector(
              onTap: () => MainTabScreen.setTabIndex(0),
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
                  Icon(LucideIcons.chevronRight,
                      size: 16, color: colors.primary),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 16),

        // Horizontal scrollable cards
        SizedBox(
          height: 325,
          child: newsProvider.isLoading
              ? const Center(child: CircularProgressIndicator())
              : actualites.isEmpty
                  ? Center(
                      child:
                          Text('Aucune actualité', style: textTheme.bodyLarge))
                  : ListView.separated(
                      scrollDirection: Axis.horizontal,
                      clipBehavior: Clip.none,
                      itemCount: actualites.length,
                      separatorBuilder: (_, __) => const SizedBox(width: 14),
                      itemBuilder: (context, index) {
                        final actu = actualites[index];
                        final color = colors.primary;
                        final Color catColor = _getCategoryColor(actu['category'], colors.primary);
                        return GestureDetector(
                          onTap: () {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                builder: (context) =>
                                    NewsDetailScreen(news: actu),
                              ),
                            );
                          },
                          child: Container(
                            width: 220,
                            decoration: BoxDecoration(
                              color: Theme.of(context).cardColor,
                              borderRadius: BorderRadius.circular(24),
                              boxShadow: [
                                BoxShadow(
                                  color: Colors.black.withOpacity(0.06),
                                  blurRadius: 20,
                                  offset: const Offset(0, 10),
                                ),
                              ],
                            ),
                            clipBehavior: Clip.antiAlias,
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Stack(
                                  children: [
                                    AspectRatio(
                                      aspectRatio: 16 / 9,
                                      child: Hero(
                                        tag: 'news_image_${actu['id']}',
                                        child: Material(
                                          color: Colors.transparent,
                                          child: actu['imageUrl'] != null
                                              ? Image.network(
                                                  ApiConstants.getFullUrl(
                                                      actu['imageUrl']),
                                                  fit: BoxFit.cover,
                                                  errorBuilder: (ctx, err, stack) =>
                                                      _buildPlaceholderImage(
                                                          colors),
                                                )
                                              : _buildPlaceholderImage(colors),
                                        ),
                                      ),
                                    ),
                                    Positioned(
                                      top: 10,
                                      left: 10,
                                      child: Container(
                                        padding: const EdgeInsets.symmetric(
                                            horizontal: 8, vertical: 4),
                                        decoration: BoxDecoration(
                                          color: Color.lerp(catColor, Theme.of(context).cardColor, 0.85),
                                          borderRadius: BorderRadius.circular(6),
                                          border: Border.all(
                                              color: catColor.withValues(alpha: 0.3),
                                              width: 1),
                                          boxShadow: [
                                            BoxShadow(
                                              color: Colors.black.withOpacity(0.08),
                                              blurRadius: 4,
                                              offset: const Offset(0, 2),
                                            ),
                                          ],
                                        ),
                                        child: Text(
                                          _getCategoryName(actu['category']).toUpperCase(),
                                          style: textTheme.labelSmall?.copyWith(
                                            color: catColor,
                                            fontWeight: FontWeight.w900,
                                            letterSpacing: 0.5,
                                            fontSize: 9,
                                          ),
                                        ),
                                      ),
                                    ),
                                  ],
                                ),
                                // Text content
                                Expanded(
                                  child: Padding(
                                    padding: const EdgeInsets.all(16),
                                    child: Column(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                        Wrap(
                                          crossAxisAlignment: WrapCrossAlignment.center,
                                          spacing: 6,
                                          runSpacing: 4,
                                          children: [
                                            Icon(
                                              LucideIcons.clock,
                                              size: 11,
                                              color: colors.onSurface.withValues(alpha: 0.4),
                                            ),
                                            Text(
                                              _getReadTime(actu['content']),
                                              style: textTheme.labelSmall?.copyWith(
                                                color: colors.onSurface.withValues(alpha: 0.4),
                                                fontWeight: FontWeight.w700,
                                                fontSize: 10,
                                              ),
                                            ),
                                            Text(
                                              "•",
                                              style: textTheme.labelSmall?.copyWith(
                                                color: colors.onSurface.withValues(alpha: 0.3),
                                                fontSize: 10,
                                              ),
                                            ),
                                            Text(
                                              _formatDate(actu['publishDate']),
                                              style: textTheme.labelSmall?.copyWith(
                                                color: colors.onSurface.withOpacity(0.4),
                                                fontWeight: FontWeight.w600,
                                                fontSize: 10,
                                              ),
                                            ),
                                          ],
                                        ),
                                        const SizedBox(height: 10),
                                        Text(
                                          actu['title'] ?? '',
                                          style: textTheme.titleSmall?.copyWith(
                                            fontWeight: FontWeight.w800,
                                            fontSize: 16,
                                            height: 1.2,
                                            color: colors.onSurface,
                                          ),
                                          maxLines: 2,
                                          overflow: TextOverflow.ellipsis,
                                        ),
                                        const SizedBox(height: 6),
                                        Expanded(
                                          child: Text(
                                            actu['excerpt'] ??
                                                actu['content'] ??
                                                '',
                                            style: textTheme.bodySmall?.copyWith(
                                              color: colors.onSurface
                                                  .withValues(alpha: 0.65),
                                              fontSize: 13.5,
                                              height: 1.4,
                                            ),
                                            maxLines: 4,
                                            overflow: TextOverflow.ellipsis,
                                          ),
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

  Widget _buildPlaceholderImage(ColorScheme colors) {
    return Container(
      color: colors.onSurface.withOpacity(0.05),
      child: Center(
        child: Icon(LucideIcons.newspaper,
            size: 32, color: colors.onSurface.withOpacity(0.2)),
      ),
    );
  }

  Widget _buildOutilsSection(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    final List<Map<String, dynamic>> tools = [
      {
        'title': 'Lexique',
        'icon': LucideIcons.book,
        'desc': 'Dictionnaire des termes juridiques ivoiriens.'
      },
      {
        'title': 'Contrats',
        'icon': LucideIcons.fileSignature,
        'desc': 'Modèles de contrats de travail et prestations.'
      },
      {
        'title': 'Modèles',
        'icon': LucideIcons.fileOutput,
        'desc': 'Lettres types et documents administratifs.'
      },
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Row(
              children: [
                Container(
                  width: 4,
                  height: 16,
                  decoration: BoxDecoration(
                    color: colors.primary,
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
                const SizedBox(width: 8),
                Text(
                  'OUTILS',
                  style: textTheme.titleSmall?.copyWith(
                    color: colors.onSurface.withValues(alpha: 0.8),
                    fontWeight: FontWeight.w900,
                    letterSpacing: 0.7,
                    fontSize: 13,
                  ),
                ),
              ],
            ),
            GestureDetector(
              onTap: () =>
                  MainTabScreen.setTabIndex(4), // Redirige vers l'onglet Outils
              child: Row(
                children: [
                  Text(
                    'Tout voir',
                    style: textTheme.labelLarge?.copyWith(
                        color: colors.primary, fontWeight: FontWeight.w600),
                  ),
                  const SizedBox(width: 2),
                  Icon(LucideIcons.chevronRight,
                      size: 16, color: colors.primary),
                ],
              ),
            ),
          ],
        ).animate().fadeIn(delay: 300.ms).slideX(begin: -0.1, end: 0),
        const SizedBox(height: 16),
        SizedBox(
          height: 130,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            padding: EdgeInsets.zero,
            clipBehavior: Clip.none,
            itemCount: tools.length,
            separatorBuilder: (_, __) => const SizedBox(width: 14),
            itemBuilder: (context, index) {
              final tool = tools[index];
              final color = colors.primary;
              return GestureDetector(
                onTap: () {
                  if (tool['title'] == 'Lexique') {
                    Navigator.push(
                        context,
                        MaterialPageRoute(
                            builder: (_) => const LexiconScreen()));
                  } else {
                    context.read<ToolsProvider>().requestedCategoryName =
                        tool['title'] as String;
                    MainTabScreen.setTabIndex(4);
                  }
                },
                child: Container(
                  width: 260,
                  decoration: BoxDecoration(
                    color: Theme.of(context).cardColor,
                    borderRadius: BorderRadius.circular(16),
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black.withOpacity(0.04),
                        blurRadius: 10,
                        offset: const Offset(0, 4),
                      ),
                    ],
                  ),
                  padding: const EdgeInsets.all(12),
                  child: Row(
                    children: [
                      // Mini-Image (Icon based)
                      Container(
                        width: 96,
                        height: 96,
                        decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.05),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: Center(
                          child: Container(
                            padding: const EdgeInsets.all(12),
                            decoration: BoxDecoration(
                              color: color.withOpacity(0.1),
                              shape: BoxShape.circle,
                            ),
                            child: Icon(_getIconData(tool['icon']?.toString()),
                                size: 28, color: color),
                          ),
                        ),
                      ),
                      const SizedBox(width: 16),
                      // Text content
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Text(
                              "OUTILS",
                              style: textTheme.labelSmall?.copyWith(
                                color: colors.primary,
                                fontWeight: FontWeight.w800,
                                letterSpacing: 0.5,
                                fontSize: 10,
                              ),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              tool['title'] as String,
                              style: textTheme.titleSmall?.copyWith(
                                fontWeight: FontWeight.w800,
                                fontSize: 16,
                                color: colors.onSurface,
                              ),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                            ),
                            const SizedBox(height: 4),
                            Text(
                              tool['desc'] as String,
                              style: textTheme.bodySmall?.copyWith(
                                color: colors.onSurface.withValues(alpha: 0.65),
                                fontSize: 13.5,
                                height: 1.4,
                              ),
                              maxLines: 3,
                              overflow: TextOverflow.ellipsis,
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              )
                  .animate()
                  .fadeIn(delay: Duration(milliseconds: 300 + (index * 50)))
                  .slideY(begin: 0.1, end: 0);
            },
          ),
        ),
      ],
    );
  }

  Widget _buildNewsTicker(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    if (!_showTicker) return const SizedBox.shrink();

    return Container(
      height: 38,
      decoration: BoxDecoration(
        color: colors.secondary.withOpacity(0.05),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: colors.secondary.withOpacity(0.1)),
      ),
      clipBehavior: Clip.antiAlias,
      child: Row(
        children: [
          // Badge
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10),
            decoration: BoxDecoration(
              color: colors.secondary.withOpacity(0.15),
              borderRadius: const BorderRadius.only(
                topRight: Radius.circular(8),
                bottomRight: Radius.circular(8),
              ),
            ),
            alignment: Alignment.center,
            child: Icon(
              LucideIcons.megaphone,
              size: 16,
              color: colors.secondary,
            ),
          ),
          const SizedBox(width: 10),
          // Scrolling Text
          Expanded(
            child: ListView(
              controller: _tickerController,
              scrollDirection: Axis.horizontal,
              physics: const NeverScrollableScrollPhysics(),
              children: [
                Center(
                  child: Text(
                    "🚀 Nouveau Code de l'Urbanisme : Les 5 points clés à retenir pour vos projets immobiliers dès ce mois-ci. • 📄 Nouveau modèle de contrat de travail disponible dans l'onglet Outils. • ⚖️ Analyse : Impact de la nouvelle loi sur le foncier rural.",
                    style: textTheme.bodySmall?.copyWith(
                      fontWeight: FontWeight.w600,
                      color: colors.onSurface.withValues(alpha: 0.8),
                    ),
                  ),
                ),
                const SizedBox(width: 100), // Gap before repeat
              ],
            ),
          ),
          // Close button
          GestureDetector(
            onTap: () {
              setState(() {
                _showTicker = false;
              });
            },
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 10),
              child: Icon(
                LucideIcons.x,
                size: 16,
                color: colors.onSurface.withValues(alpha: 0.4),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildPremiumPromotionSection(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final authProvider = context.watch<AuthStateProvider>();
    final isSubscribed = authProvider.isSubscribed;
    final isTestMode = authProvider.isTestMode;

    // Don't show if already truly subscribed (keep it in test mode for preview)
    if (isSubscribed && !isTestMode) return const SizedBox.shrink();

    return Container(
      width: double.infinity,
      decoration: BoxDecoration(
        color: colors.onSurface.withOpacity(0.03),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: colors.onSurface.withOpacity(0.05)),
      ),
      child: Stack(
        children: [
          Positioned(
            right: -10,
            bottom: -10,
            child: Icon(
              LucideIcons.crown,
              size: 80,
              color: colors.primary.withOpacity(0.03),
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(16.0),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Icon(LucideIcons.sparkles,
                              size: 14, color: colors.secondary),
                          const SizedBox(width: 6),
                          Text(
                            "SOCIALEG PREMIUM",
                            style: textTheme.labelSmall?.copyWith(
                              color: Colors.grey[800],
                              fontWeight: FontWeight.w900,
                              letterSpacing: 1.0,
                              fontSize: 9,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 8),
                      Text(
                        "Accédez à l'expertise complète",
                        style: textTheme.titleSmall?.copyWith(
                          color: colors.onSurface,
                          fontWeight: FontWeight.w800,
                        ),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        "Textes intégraux, analyses et modèles.",
                        style: textTheme.bodySmall?.copyWith(
                          color: Colors.grey[800],
                          fontSize: 11,
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 12),
                ElevatedButton(
                  onPressed: () {
                    ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
                        content: Text("Redirection vers les offres...")));
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor: colors.primary,
                    foregroundColor: Colors.white,
                    padding: const EdgeInsets.symmetric(
                        horizontal: 16, vertical: 12),
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12),
                    ),
                    elevation: 0,
                  ),
                  child: Text(
                    "S'ABONNER",
                    style: textTheme.labelLarge?.copyWith(
                      fontWeight: FontWeight.w800,
                      color: Colors.white,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    ).animate().fadeIn(delay: 400.ms);
  }

  Widget _buildPremiumBenefit(IconData icon, String text) {
    return Row(
      children: [
        Container(
          padding: const EdgeInsets.all(4),
          decoration: BoxDecoration(
            color: Colors.white.withOpacity(0.1),
            shape: BoxShape.circle,
          ),
          child: Icon(icon, size: 14, color: const Color(0xFFFACC15)),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Text(
            text,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 13,
              fontWeight: FontWeight.w500,
            ),
          ),
        ),
      ],
    );
  }
}
