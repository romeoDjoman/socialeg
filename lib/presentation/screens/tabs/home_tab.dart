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

class HomeTab extends StatefulWidget {
  const HomeTab({super.key});

  @override
  State<HomeTab> createState() => _HomeTabState();
}

class _HomeTabState extends State<HomeTab> {
  final ScrollController _tickerController = ScrollController();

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
            padding: const EdgeInsets.fromLTRB(24.0, 24.0, 24.0, 0.0),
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
                  style: textTheme.bodyLarge?.copyWith(
                    color: colors.onSurface.withOpacity(0.6),
                    fontWeight: FontWeight.w500,
                  ),
                ),
                const SizedBox(height: 16),
                GestureDetector(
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
                      color: colors.onSurface.withOpacity(0.05),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Row(
                      children: [
                        Icon(LucideIcons.search,
                            size: 20, color: colors.onSurface.withOpacity(0.5)),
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
        ),

        // Actualités
        SliverToBoxAdapter(
          child: Padding(
            padding:
                const EdgeInsets.symmetric(horizontal: 24.0, vertical: 24.0),
            child: _buildActualitesSection(context),
          ),
        ),

        // Ressources Juridiques Header
        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24.0, 0.0, 24.0, 12.0),
            child: Text(
              'RESSOURCES JURIDIQUES',
              style: textTheme.labelLarge?.copyWith(
                color: colors.onSurface.withOpacity(0.6),
                fontWeight: FontWeight.w600,
                letterSpacing: 0.5,
              ),
            ).animate().fadeIn(delay: 200.ms).slideX(begin: -0.1, end: 0),
          ),
        ),

        // Ressources Juridiques Grid
        SliverPadding(
          padding: const EdgeInsets.symmetric(horizontal: 24.0),
          sliver: resourceProvider.isLoading
              ? const SliverToBoxAdapter(
                  child: Center(child: CircularProgressIndicator()))
              : SliverGrid(
                  gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                    crossAxisCount: 2,
                    crossAxisSpacing: 16,
                    mainAxisSpacing: 16,
                    childAspectRatio: 0.58,
                  ),
                  delegate: SliverChildBuilderDelegate(
                    (context, index) {
                      final domain = domains[index];
                      final Color pColor = _getColor(domain['color']);
                      final IconData pIcon = _getIconData(domain['icon']);
                      final String? imageUrl =
                          domain['image']?['url'] ?? domain['imageUrl'];

                      final String enrichedDesc =
                          "${domain['description'] ?? ''}. Accédez aux textes intégraux.";

                      return InkWell(
                        onTap: () {
                          final domainId = domain['slugId']?.toString() ??
                              domain['id']?.toString() ??
                              '';
                          context
                              .read<ResourceProvider>()
                              .setSelectedLegalDomain(domainId);
                          MainTabScreen.setTabIndex(1);
                        },
                        borderRadius: BorderRadius.circular(20),
                        child: Container(
                          decoration: BoxDecoration(
                            color: Theme.of(context).cardColor,
                            borderRadius: BorderRadius.circular(20),
                            boxShadow: [
                              BoxShadow(
                                color: Colors.black.withOpacity(0.04),
                                blurRadius: 12,
                                offset: const Offset(0, 4),
                              ),
                            ],
                          ),
                          clipBehavior: Clip.antiAlias,
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              // Magazine Cover Style Image
                              AspectRatio(
                                aspectRatio: 1 / 1.1,
                                child: Container(
                                  margin: const EdgeInsets.all(8),
                                  decoration: BoxDecoration(
                                    color: pColor.withOpacity(0.1),
                                    borderRadius: BorderRadius.circular(12),
                                    boxShadow: [
                                      BoxShadow(
                                        color: pColor.withOpacity(0.2),
                                        blurRadius: 8,
                                        offset: const Offset(0, 4),
                                      ),
                                    ],
                                  ),
                                  clipBehavior: Clip.antiAlias,
                                  child: imageUrl != null
                                      ? Image.network(
                                          ApiConstants.getFullUrl(imageUrl),
                                          fit: BoxFit.cover,
                                          errorBuilder: (_, __, ___) => Icon(
                                              pIcon,
                                              color: pColor,
                                              size: 40),
                                        )
                                      : Center(
                                          child: Icon(pIcon,
                                              color: pColor, size: 40)),
                                ),
                              ),
                              Padding(
                                padding:
                                    const EdgeInsets.fromLTRB(12, 4, 12, 12),
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      domain['name'] ?? '',
                                      style: textTheme.titleSmall?.copyWith(
                                        fontWeight: FontWeight.w800,
                                        height: 1.1,
                                        fontSize: 14,
                                      ),
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                    ),
                                    const SizedBox(height: 6),
                                    Text(
                                      enrichedDesc,
                                      style: textTheme.bodySmall?.copyWith(
                                        color:
                                            colors.onSurface.withOpacity(0.6),
                                        height: 1.4,
                                        fontSize: 11.5,
                                      ),
                                      maxLines: 3,
                                      overflow: TextOverflow.ellipsis,
                                    ),
                                    const SizedBox(height: 10),
                                    Row(
                                      children: [
                                        Icon(LucideIcons.bookOpen,
                                            size: 12, color: pColor),
                                        const SizedBox(width: 4),
                                        Text(
                                          "Textes & Codes",
                                          style: textTheme.labelSmall?.copyWith(
                                            color: pColor,
                                            fontWeight: FontWeight.w700,
                                            fontSize: 9,
                                          ),
                                        ),
                                      ],
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                        ),
                      )
                          .animate()
                          .fadeIn(
                              delay: Duration(milliseconds: 200 + (index * 50)))
                          .slideY(begin: 0.1, end: 0);
                    },
                    childCount: domains.length,
                  ),
                ),
        ),

        // Premium Promo
        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.all(24.0),
            child: _buildPremiumPromotionSection(context),
          ),
        ),

        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24.0, 0.0, 24.0, 40.0),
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
            Text(
              'ACTUALITÉS',
              style: textTheme.labelLarge?.copyWith(
                color: colors.onSurface.withOpacity(0.6),
                fontWeight: FontWeight.w600,
                letterSpacing: 0.5,
              ),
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
        // ── TICKER ──────────────────────────────────────────────────
        _buildNewsTicker(context),
        const SizedBox(height: 16),

        // Horizontal scrollable cards
        SizedBox(
          height: 260,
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
                                // True Image from backend with Hero Animation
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
                                // Text content
                                Expanded(
                                  child: Padding(
                                    padding: const EdgeInsets.all(16),
                                    child: Column(
                                      crossAxisAlignment:
                                          CrossAxisAlignment.start,
                                      children: [
                                        Row(
                                          mainAxisAlignment:
                                              MainAxisAlignment.spaceBetween,
                                          children: [
                                            Container(
                                              padding:
                                                  const EdgeInsets.symmetric(
                                                      horizontal: 8,
                                                      vertical: 4),
                                              decoration: BoxDecoration(
                                                color: colors.primary
                                                    .withOpacity(0.1),
                                                borderRadius:
                                                    BorderRadius.circular(6),
                                              ),
                                              child: Text(
                                                (actu['category'] ??
                                                        'Actualité')
                                                    .toUpperCase(),
                                                style: textTheme.labelSmall
                                                    ?.copyWith(
                                                  color: colors.primary,
                                                  fontWeight: FontWeight.w800,
                                                  letterSpacing: 0.5,
                                                  fontSize: 9,
                                                ),
                                              ),
                                            ),
                                            Text(
                                              _formatDate(actu['publishDate']),
                                              style: textTheme.labelSmall
                                                  ?.copyWith(
                                                color: colors.onSurface
                                                    .withOpacity(0.4),
                                                fontWeight: FontWeight.w600,
                                                fontSize: 9,
                                              ),
                                            ),
                                          ],
                                        ),
                                        const SizedBox(height: 10),
                                        Text(
                                          actu['title'] ?? '',
                                          style: textTheme.titleSmall?.copyWith(
                                            fontWeight: FontWeight.w800,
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
                                            style:
                                                textTheme.bodySmall?.copyWith(
                                              color: colors.onSurface
                                                  .withOpacity(0.5),
                                              height: 1.4,
                                            ),
                                            maxLines: 2,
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
            Text(
              'OUTILS',
              style: textTheme.labelLarge?.copyWith(
                color: colors.onSurface.withOpacity(0.6),
                fontWeight: FontWeight.w600,
                letterSpacing: 0.5,
              ),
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
          height: 120,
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
                                fontSize: 9,
                              ),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              tool['title'] as String,
                              style: textTheme.titleSmall?.copyWith(
                                fontWeight: FontWeight.w700,
                                color: colors.onSurface,
                              ),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                            ),
                            const SizedBox(height: 4),
                            Text(
                              tool['desc'] as String,
                              style: textTheme.bodySmall?.copyWith(
                                color: colors.onSurface.withOpacity(0.5),
                                height: 1.3,
                              ),
                              maxLines: 2,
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
            padding: const EdgeInsets.symmetric(horizontal: 12),
            decoration: BoxDecoration(
              color: colors.secondary,
              borderRadius: const BorderRadius.only(
                topRight: Radius.circular(8),
                bottomRight: Radius.circular(8),
              ),
            ),
            alignment: Alignment.center,
            child: Text(
              "FLASH INFO",
              style: textTheme.labelSmall?.copyWith(
                color: Colors.white,
                fontWeight: FontWeight.w900,
                fontSize: 9,
                letterSpacing: 0.5,
              ),
            ),
          ),
          const SizedBox(width: 12),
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
                      color: colors.onSurface.withOpacity(0.8),
                    ),
                  ),
                ),
                const SizedBox(width: 100), // Gap before repeat
              ],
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
                              color: colors.primary.withOpacity(0.5),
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
                          color: colors.onSurface.withOpacity(0.5),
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
