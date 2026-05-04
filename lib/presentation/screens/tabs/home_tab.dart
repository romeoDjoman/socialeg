import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../../contexts/resource_provider.dart';
import '../../../contexts/news_provider.dart';
import '../main_tab_screen.dart';
import '../details/news_detail_screen.dart';
import '../search/global_search_screen.dart';
import '../../../contexts/tools_provider.dart';
import '../../../contexts/auth_provider.dart';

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
            duration: Duration(milliseconds: (maxScroll * 30).toInt()), // Adjust speed here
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

  String _formatDate(String? isoDate) {
    if (isoDate == null) return '';
    try {
      final date = DateTime.parse(isoDate);
      return '${date.day.toString().padLeft(2, '0')} ${[
        'Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin',
        'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'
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

    return ListView(
      padding: const EdgeInsets.symmetric(horizontal: 24.0).copyWith(bottom: 24.0),
      physics: const BouncingScrollPhysics(),
      children: [
        // Search Header (Moved inside ListView)
        Padding(
          padding: const EdgeInsets.only(top: 24.0, bottom: 24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Socialeg',
                style: textTheme.displayMedium?.copyWith(
                  fontWeight: FontWeight.w900,
                  color: colors.primary,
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
                  childAspectRatio: 0.68, // Optimized for density
                ),
                itemCount: resourceProvider.isLoading ? 4 : domains.length,
                itemBuilder: (context, index) {
                  if (resourceProvider.isLoading) {
                    return Container(
                      decoration: BoxDecoration(
                        color: Theme.of(context).cardColor,
                        borderRadius: BorderRadius.circular(24),
                        border: Border.all(color: colors.onSurface.withOpacity(0.05)),
                      ),
                      child: const Center(child: CircularProgressIndicator()),
                    );
                  }
                  
                  final domain = domains[index];
                  final Color pColor = _getColor(domain['color']);
                  final IconData pIcon = _getIconData(domain['icon']);
                  
                  // Content strings
                  final String domainName = (domain['name'] ?? '').toString().toUpperCase();
                  final String baseDesc = domain['description'] ?? '';
                  final String enrichedDesc = "$baseDesc. Accédez aux textes intégraux, annotés et mis à jour par nos experts juridiques.";

                  return InkWell(
                    onTap: () {
                      final domainId = domain['slugId']?.toString() ?? domain['id']?.toString() ?? '';
                      context.read<ResourceProvider>().setSelectedLegalDomain(domainId);
                      MainTabScreen.setTabIndex(1);
                    },
                    borderRadius: BorderRadius.circular(24),
                    child: Container(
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
                      child: Stack(
                        children: [
                          Positioned(
                            left: 0, top: 0, bottom: 0,
                            child: Container(width: 6, color: pColor),
                          ),
                          Padding(
                            padding: const EdgeInsets.all(16.0),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                // Category Header
                                Text(
                                  "DROIT IVOIRIEN",
                                  style: textTheme.labelSmall?.copyWith(
                                    color: pColor,
                                    fontWeight: FontWeight.w900,
                                    letterSpacing: 1.0,
                                    fontSize: 8,
                                  ),
                                ),
                                const SizedBox(height: 6),
                                Row(
                                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Expanded(
                                      child: Text(
                                        domain['name'] ?? '',
                                        style: textTheme.titleSmall?.copyWith(
                                          fontWeight: FontWeight.w800,
                                          height: 1.1,
                                          color: colors.onSurface,
                                        ),
                                        maxLines: 2,
                                        overflow: TextOverflow.ellipsis,
                                      ),
                                    ),
                                    const SizedBox(width: 4),
                                    Icon(pIcon, color: pColor, size: 18),
                                  ],
                                ),
                                const SizedBox(height: 12),
                                Expanded(
                                  child: Text(
                                    enrichedDesc,
                                    style: textTheme.bodySmall?.copyWith(
                                      color: colors.onSurface.withOpacity(0.6),
                                      height: 1.4,
                                      fontSize: 11,
                                    ),
                                    maxLines: 5,
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                ),
                                const SizedBox(height: 14),
                                // Metadata Tags (Content Types)
                                Container(
                                  width: double.infinity,
                                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 6),
                                  decoration: BoxDecoration(
                                    color: colors.onSurface.withOpacity(0.03),
                                    borderRadius: BorderRadius.circular(8),
                                  ),
                                  child: Text(
                                    "Codes • Modèles • Analyses",
                                    style: textTheme.labelSmall?.copyWith(
                                      color: colors.onSurface.withOpacity(0.5),
                                      fontWeight: FontWeight.w700,
                                      fontSize: 9,
                                    ),
                                    textAlign: TextAlign.center,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  ).animate().fadeIn(delay: Duration(milliseconds: 200 + (index * 50))).slideY(begin: 0.1, end: 0);
                },
              ),
              const SizedBox(height: 32),
              // ── PROMO PREMIUM ───────────────────────────────────────────
              _buildPremiumPromotionSection(context),
              const SizedBox(height: 32),
              // ── OUTILS ──────────────────────────────────────────────────
              _buildOutilsSection(context),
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
                  Icon(LucideIcons.chevronRight, size: 16, color: colors.primary),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        // ── TICKER ──────────────────────────────────────────────────
        _buildNewsTicker(context),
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
                        final color = colors.primary;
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
                                              actu['imageUrl'],
                                              fit: BoxFit.cover,
                                              errorBuilder: (ctx, err, stack) => _buildPlaceholderImage(colors),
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
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        Row(
                                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                          children: [
                                            Container(
                                              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                                              decoration: BoxDecoration(
                                                color: colors.primary.withOpacity(0.1),
                                                borderRadius: BorderRadius.circular(6),
                                              ),
                                              child: Text(
                                                (actu['category'] ?? 'Actualité').toUpperCase(),
                                                style: textTheme.labelSmall?.copyWith(
                                                  color: colors.primary,
                                                  fontWeight: FontWeight.w800,
                                                  letterSpacing: 0.5,
                                                  fontSize: 9,
                                                ),
                                              ),
                                            ),
                                            Text(
                                              _formatDate(actu['publishDate']),
                                              style: textTheme.labelSmall?.copyWith(
                                                color: colors.onSurface.withOpacity(0.4),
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
                                            actu['excerpt'] ?? actu['content'] ?? '',
                                            style: textTheme.bodySmall?.copyWith(
                                              color: colors.onSurface.withOpacity(0.5),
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
        child: Icon(LucideIcons.newspaper, size: 32, color: colors.onSurface.withOpacity(0.2)),
      ),
    );
  }

  Widget _buildOutilsSection(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    final List<Map<String, dynamic>> tools = [
      {
        'title': 'Contrats',
        'icon': LucideIcons.fileSignature,
        'color': const Color(0xFF6366F1),
        'desc': 'Modèles de contrats de travail et prestations.'
      },
      {
        'title': 'Modèles',
        'icon': LucideIcons.fileOutput,
        'color': const Color(0xFF10B981),
        'desc': 'Lettres types et documents administratifs.'
      },
      {
        'title': 'Guides',
        'icon': LucideIcons.library,
        'color': const Color(0xFFF59E0B),
        'desc': 'Fiches pratiques sur vos droits au quotidien.'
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
          height: 120,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            clipBehavior: Clip.none,
            itemCount: tools.length,
            separatorBuilder: (_, __) => const SizedBox(width: 14),
            itemBuilder: (context, index) {
              final tool = tools[index];
              final color = tool['color'] as Color;
              return GestureDetector(
                onTap: () {
                  context.read<ToolsProvider>().requestedCategoryName = tool['title'] as String;
                  MainTabScreen.setTabIndex(4);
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
                            child: Icon(_getIconData(tool['icon']?.toString()), size: 28, color: color),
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
              ).animate().fadeIn(delay: Duration(milliseconds: 300 + (index * 50))).slideY(begin: 0.1, end: 0);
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
        color: colors.primary.withOpacity(0.05),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: colors.primary.withOpacity(0.1)),
      ),
      clipBehavior: Clip.antiAlias,
      child: Row(
        children: [
          // Badge
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12),
            decoration: BoxDecoration(
              color: colors.primary,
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
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            const Color(0xFF1E293B), // Deep Slate
            colors.primary.withOpacity(0.8),
          ],
        ),
        borderRadius: BorderRadius.circular(24),
        boxShadow: [
          BoxShadow(
            color: colors.primary.withOpacity(0.2),
            blurRadius: 20,
            offset: const Offset(0, 10),
          ),
        ],
      ),
      child: Stack(
        children: [
          // Background Decoration
          Positioned(
            right: -20,
            top: -20,
            child: Icon(
              LucideIcons.crown,
              size: 120,
              color: Colors.white.withOpacity(0.05),
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(24.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(
                        color: const Color(0xFFFACC15), // Gold
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Row(
                        children: [
                          const Icon(LucideIcons.sparkles, size: 12, color: Color(0xFF854D0E)),
                          const SizedBox(width: 4),
                          Text(
                            "PREMIUM",
                            style: textTheme.labelSmall?.copyWith(
                              color: const Color(0xFF854D0E),
                              fontWeight: FontWeight.w900,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                Text(
                  "Passez à Socialeg Premium",
                  style: textTheme.headlineSmall?.copyWith(
                    color: Colors.white,
                    fontWeight: FontWeight.w900,
                    letterSpacing: -0.5,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  "Accédez à l'expertise juridique complète en quelques clics.",
                  style: textTheme.bodyMedium?.copyWith(
                    color: Colors.white.withOpacity(0.8),
                    height: 1.4,
                  ),
                ),
                const SizedBox(height: 24),
                // Benefits List
                _buildPremiumBenefit(LucideIcons.bookOpen, "Accès illimité aux 20+ Codes ivoiriens"),
                const SizedBox(height: 12),
                _buildPremiumBenefit(LucideIcons.zap, "Analyses d'experts et conseils pratiques"),
                const SizedBox(height: 12),
                _buildPremiumBenefit(LucideIcons.fileCheck, "Bibliothèque de modèles de contrats"),
                const SizedBox(height: 28),
                // CTA Button
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton(
                    onPressed: () {
                       // Navigate to subscription screen or show modal
                       ScaffoldMessenger.of(context).showSnackBar(
                         const SnackBar(content: Text("Redirection vers les offres d'abonnement..."))
                       );
                    },
                    style: ElevatedButton.styleFrom(
                      backgroundColor: Colors.white,
                      foregroundColor: colors.primary,
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(16),
                      ),
                      elevation: 0,
                    ),
                    child: Text(
                      "DÉCOUVRIR LES OFFRES",
                      style: textTheme.titleSmall?.copyWith(
                        fontWeight: FontWeight.w800,
                        letterSpacing: 0.5,
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    ).animate().fadeIn(delay: 400.ms).scale(begin: const Offset(0.95, 0.95), duration: 500.ms, curve: Curves.easeOutBack);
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
