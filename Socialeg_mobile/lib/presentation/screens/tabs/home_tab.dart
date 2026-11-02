import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';

import '../../../core/theme/app_design_system.dart';
import '../../../contexts/resource_provider.dart';
import '../../../contexts/news_provider.dart';
import '../main_tab_screen.dart';
import '../details/news_detail_screen.dart';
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
        await _tickerController.animateTo(
          _tickerController.offset + 5000,
          duration: const Duration(seconds: 150),
          curve: Curves.linear,
        );
      } else {
        await Future.delayed(const Duration(milliseconds: 500));
      }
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
    if (name.contains('loi') ||
        name.contains('légis') ||
        name.contains('legis')) {
      return const Color(0xFF0C66E4);
    } else if (name.contains('juris') ||
        name.contains('décision') ||
        name.contains('decision')) {
      return const Color(0xFF22C55E);
    } else if (name.contains('fiscal') ||
        name.contains('impôt') ||
        name.contains('impot')) {
      return const Color(0xFFF97316);
    } else if (name.contains('social') || name.contains('travail')) {
      return const Color(0xFFEC4899);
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
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final resourceProvider = context.watch<ResourceProvider>();
    final newsProvider = context.watch<NewsProvider>();
    final domains = resourceProvider.domains;
    final articles = newsProvider.articles;

    final double screenWidth = MediaQuery.of(context).size.width;
    final int crossAxisCount =
        screenWidth > 900 ? 3 : (screenWidth > 600 ? 2 : 1);

    return CustomScrollView(
      physics: const BouncingScrollPhysics(),
      slivers: [
        // Title & Search Header
        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(
                AppSpacing.lg, AppSpacing.lg, AppSpacing.lg, AppSpacing.sm),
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
                const SizedBox(height: AppSpacing.xs),
                Text(
                  'Le droit à votre portée',
                  style: textTheme.bodyMedium?.copyWith(
                    color: colors.onSurface.withValues(alpha: 0.7),
                    fontWeight: FontWeight.w500,
                  ),
                ),
                const SizedBox(height: AppSpacing.md),
                if (_showTicker) ...[
                  _buildNewsTicker(context),
                ],
              ],
            ),
          ),
        ),

        // Latest News Section
        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: AppSpacing.lg),
            child: _buildActualitesSection(context),
          ),
        ),

        // Legal Resources Header
        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(
                AppSpacing.lg, AppSpacing.xl, AppSpacing.lg, AppSpacing.md),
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
                        borderRadius: AppRadius.borderXs,
                      ),
                    ),
                    const SizedBox(width: AppSpacing.sm),
                    Text(
                      'RESSOURCES JURIDIQUES',
                      style: textTheme.titleSmall?.copyWith(
                        color: colors.onSurface.withValues(alpha: 0.8),
                        fontWeight: FontWeight.w800,
                        letterSpacing: 0.7,
                        fontSize: 13,
                      ),
                    ),
                  ],
                ),
                InkWell(
                  onTap: () {
                    context
                        .read<ResourceProvider>()
                        .setSelectedLegalDomain(null);
                    MainTabScreen.setTabIndex(1);
                  },
                  borderRadius: AppRadius.borderSm,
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
            ).animate().fadeIn(duration: AppDurations.fast),
          ),
        ),

        // Responsive Legal Domains List / Grid
        SliverPadding(
          padding: const EdgeInsets.symmetric(horizontal: AppSpacing.lg),
          sliver: resourceProvider.isLoading
              ? const SliverToBoxAdapter(
                  child: Center(
                    child: Padding(
                      padding: EdgeInsets.all(AppSpacing.xl),
                      child: CircularProgressIndicator(),
                    ),
                  ),
                )
              : crossAxisCount == 1
                  ? SliverList(
                      delegate: SliverChildBuilderDelegate(
                        (context, index) {
                          final domain = domains[index];
                          return Padding(
                            padding:
                                const EdgeInsets.only(bottom: AppSpacing.md),
                            child: _buildDomainCard(context, domain, index),
                          );
                        },
                        childCount: domains.length,
                      ),
                    )
                  : SliverGrid(
                      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: crossAxisCount,
                        crossAxisSpacing: AppSpacing.md,
                        mainAxisSpacing: AppSpacing.md,
                        childAspectRatio: 2.2,
                      ),
                      delegate: SliverChildBuilderDelegate(
                        (context, index) {
                          final domain = domains[index];
                          return _buildDomainCard(context, domain, index);
                        },
                        childCount: domains.length,
                      ),
                    ),
        ),

        const SliverToBoxAdapter(
          child: SizedBox(height: AppSpacing.xxl),
        ),
      ],
    );
  }

  Widget _buildNewsTicker(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Container(
      padding: const EdgeInsets.symmetric(
          horizontal: AppSpacing.md, vertical: AppSpacing.sm),
      decoration: BoxDecoration(
        color: colors.primary.withValues(alpha: 0.06),
        borderRadius: AppRadius.borderMd,
        border: Border.all(color: colors.primary.withValues(alpha: 0.15)),
      ),
      child: Row(
        children: [
          Icon(LucideIcons.bellRing, size: 16, color: colors.primary),
          const SizedBox(width: AppSpacing.sm),
          Expanded(
            child: SizedBox(
              height: 20,
              child: ListView(
                controller: _tickerController,
                scrollDirection: Axis.horizontal,
                physics: const NeverScrollableScrollPhysics(),
                children: [
                  Text(
                    '⚡ NOUVEAU: Mises à jour récentes du Code du Travail 2026 en Côte d\'Ivoire • Nouvelles décisions juridiques disponibles • ',
                    style: textTheme.bodySmall?.copyWith(
                      color: colors.primary,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ],
              ),
            ),
          ),
          InkWell(
            onTap: () => setState(() => _showTicker = false),
            child: Icon(LucideIcons.x,
                size: 16, color: colors.onSurface.withValues(alpha: 0.5)),
          ),
        ],
      ),
    );
  }

  Widget _buildActualitesSection(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final newsProvider = context.watch<NewsProvider>();
    final articles = newsProvider.articles;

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
                    color: colors.secondary,
                    borderRadius: AppRadius.borderXs,
                  ),
                ),
                const SizedBox(width: AppSpacing.sm),
                Text(
                  'DERNIÈRES ACTUALITÉS',
                  style: textTheme.titleSmall?.copyWith(
                    color: colors.onSurface.withValues(alpha: 0.8),
                    fontWeight: FontWeight.w800,
                    letterSpacing: 0.7,
                    fontSize: 13,
                  ),
                ),
              ],
            ),
            InkWell(
              onTap: () => MainTabScreen.setTabIndex(0),
              child: Row(
                children: [
                  Text(
                    'Voir tout',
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
        const SizedBox(height: AppSpacing.md),
        if (newsProvider.isLoading)
          const Center(child: CircularProgressIndicator())
        else if (articles.isEmpty)
          Container(
            padding: const EdgeInsets.all(AppSpacing.lg),
            decoration: BoxDecoration(
              color: Theme.of(context).cardColor,
              borderRadius: AppRadius.borderLg,
              border:
                  Border.all(color: colors.onSurface.withValues(alpha: 0.08)),
            ),
            child: const Center(
              child: Text('Aucune actualité récente disponible.'),
            ),
          )
        else
          SizedBox(
            height: 180,
            child: ListView.builder(
              scrollDirection: Axis.horizontal,
              physics: const BouncingScrollPhysics(),
              itemCount: articles.length > 5 ? 5 : articles.length,
              itemBuilder: (context, index) {
                final article = articles[index];
                return Container(
                  width: 280,
                  margin: const EdgeInsets.only(right: AppSpacing.md),
                  child: InkWell(
                    onTap: () {
                      Navigator.push(
                        context,
                        MaterialPageRoute(
                          builder: (_) => NewsDetailScreen(article: article),
                        ),
                      );
                    },
                    borderRadius: AppRadius.borderLg,
                    child: Container(
                      padding: const EdgeInsets.all(AppSpacing.md),
                      decoration: BoxDecoration(
                        color: Theme.of(context).cardColor,
                        borderRadius: AppRadius.borderLg,
                        border: Border.all(
                          color: colors.onSurface.withValues(alpha: 0.08),
                        ),
                        boxShadow: AppShadows.soft(context),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(
                                horizontal: AppSpacing.sm, vertical: 2),
                            decoration: BoxDecoration(
                              color: colors.primary.withValues(alpha: 0.1),
                              borderRadius: AppRadius.borderSm,
                            ),
                            child: Text(
                              _getCategoryName(article['category']),
                              style: textTheme.labelSmall?.copyWith(
                                color: colors.primary,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                          ),
                          const SizedBox(height: AppSpacing.sm),
                          Text(
                            article['title']?.toString() ?? '',
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                            style: textTheme.titleMedium?.copyWith(
                              fontWeight: FontWeight.bold,
                              fontSize: 15,
                            ),
                          ),
                          const Spacer(),
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text(
                                _formatDate(article['publishedAt']?.toString()),
                                style: textTheme.bodySmall?.copyWith(
                                  fontSize: 12,
                                  color:
                                      colors.onSurface.withValues(alpha: 0.6),
                                ),
                              ),
                              Icon(LucideIcons.arrowRight,
                                  size: 16, color: colors.primary),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
      ],
    );
  }

  Widget _buildDomainCard(BuildContext context, dynamic domain, int index) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    final String name = domain['name']?.toString() ?? 'Domaine';
    final String description = domain['description']?.toString() ?? '';
    final IconData iconData = _getIconData(domain['icon']);
    final Color domainColor = _getColor(domain['color']);

    return InkWell(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (_) => LegalDomainScreen(domain: domain),
          ),
        );
      },
      borderRadius: AppRadius.borderLg,
      child: Container(
        padding: const EdgeInsets.all(AppSpacing.md),
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: AppRadius.borderLg,
          border: Border.all(color: colors.onSurface.withValues(alpha: 0.08)),
          boxShadow: AppShadows.soft(context),
        ),
        child: Row(
          children: [
            Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                color: domainColor.withValues(alpha: 0.12),
                borderRadius: AppRadius.borderMd,
              ),
              alignment: Alignment.center,
              child: Icon(iconData, color: domainColor, size: 24),
            ),
            const SizedBox(width: AppSpacing.md),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(
                    name,
                    style: textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.bold,
                      fontSize: 16,
                    ),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                  if (description.isNotEmpty) ...[
                    const SizedBox(height: 2),
                    Text(
                      description,
                      style: textTheme.bodySmall?.copyWith(
                        color: colors.onSurface.withValues(alpha: 0.6),
                        fontSize: 13,
                      ),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ],
              ),
            ),
            Icon(
              LucideIcons.chevronRight,
              color: colors.onSurface.withValues(alpha: 0.3),
              size: 20,
            ),
          ],
        ),
      ),
    ).animate().fadeIn(delay: Duration(milliseconds: 50 * index));
  }
}
