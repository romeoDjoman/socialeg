import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'package:go_router/go_router.dart';
import '../../../core/models/analysis_model.dart';
import '../../../core/models/bookmark_item.dart';
import '../../../contexts/analysis_provider.dart';
import '../../../contexts/magazine_provider.dart';
import '../../../contexts/auth_provider.dart';
import '../../components/premium_paywall.dart';
import '../../components/bookmark_button.dart';
import '../../components/ui_states.dart';

class AnalysesTab extends StatefulWidget {
  const AnalysesTab({super.key});

  @override
  State<AnalysesTab> createState() => _AnalysesTabState();
}

class _AnalysesTabState extends State<AnalysesTab> {
  String _selectedCategory = 'TOUT';
  String _searchQuery = '';

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<AnalysisProvider>().loadAnalyses();
      context.read<MagazineProvider>().fetchMagazines();
    });
  }

  String _formatDate(DateTime date) {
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
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final provider = context.watch<AnalysisProvider>();
    final magazineProvider = context.watch<MagazineProvider>();

    return DefaultTabController(
      length: 2,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header Modern
          Padding(
            padding: const EdgeInsets.fromLTRB(24.0, 24.0, 24.0, 16.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Revues',
                  style: textTheme.displayMedium?.copyWith(
                    fontWeight: FontWeight.w900,
                    letterSpacing: -0.5,
                    fontFamily: 'serif',
                  ),
                )
                    .animate()
                    .fadeIn(duration: 400.ms)
                    .slideX(begin: -0.1, end: 0),
                const SizedBox(height: 8),
                Text(
                  'Décryptages, doctrine et analyses d\'experts juridiques.',
                  style: textTheme.bodyLarge?.copyWith(
                    color: Colors.grey[800],
                    height: 1.4,
                  ),
                ).animate().fadeIn(delay: 100.ms).slideX(begin: -0.1, end: 0),
              ],
            ),
          ),

          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24.0),
            child: TabBar(
              labelColor: colors.primary,
              unselectedLabelColor: colors.onSurface.withOpacity(0.5),
              indicatorColor: colors.primary,
              indicatorWeight: 2.0,
              indicatorSize: TabBarIndicatorSize.label,
              dividerColor: Colors.transparent,
              labelStyle: const TextStyle(fontWeight: FontWeight.bold),
              tabs: const [
                Tab(text: 'Analyses'),
                Tab(text: 'Revues'),
              ],
            ),
          ),

          Expanded(
            child: TabBarView(
              children: [
                _buildAnalysesView(context, provider),
                _buildMagazinesView(context, magazineProvider),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildAnalysesView(BuildContext context, AnalysisProvider provider) {
    final colors = Theme.of(context).colorScheme;
    var analyses = provider.analyses;

    if (_selectedCategory != 'TOUT') {
      analyses = analyses
          .where((a) => a.category?.name.toUpperCase() == _selectedCategory)
          .toList();
    }

    if (_searchQuery.isNotEmpty) {
      final q = _searchQuery.toLowerCase();
      analyses = analyses
          .where((a) =>
              a.title.toLowerCase().contains(q) ||
              (a.excerpt.toLowerCase().contains(q) ?? false))
          .toList();
    }

    return CustomScrollView(
      physics: const BouncingScrollPhysics(),
      slivers: [
        const SliverToBoxAdapter(child: SizedBox(height: 16)),

        // Search Bar
        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24, 0, 24, 16),
            child: Container(
              decoration: BoxDecoration(
                color: colors.onSurface.withValues(alpha: 0.04),
                borderRadius: BorderRadius.circular(16),
                border: Border.all(
                    color: colors.onSurface.withValues(alpha: 0.08),
                    width: 1.5),
              ),
              child: TextField(
                onChanged: (val) {
                  setState(() {
                    _searchQuery = val;
                  });
                },
                decoration: InputDecoration(
                  hintText: 'Rechercher une analyse...',
                  hintStyle: Theme.of(context).textTheme.bodyLarge?.copyWith(
                        color: colors.onSurface.withValues(alpha: 0.5),
                        fontSize: 14.5,
                        fontWeight: FontWeight.w500,
                      ),
                  prefixIcon: Icon(LucideIcons.search,
                      color: colors.onSurface.withValues(alpha: 0.4), size: 20),
                  border: InputBorder.none,
                  contentPadding:
                      const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                ),
              ),
            ),
          ),
        ),

        // Categories / Type de Contenu
        SliverToBoxAdapter(
          child: SizedBox(
            height: 48,
            child: ListView(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              scrollDirection: Axis.horizontal,
              children: [
                _buildCategoryTag(context, 'TOUT',
                    isSelected: _selectedCategory == 'TOUT'),
                _buildCategoryTag(context, 'DOCTRINE',
                    isSelected: _selectedCategory == 'DOCTRINE'),
                _buildCategoryTag(context, 'JURISPRUDENCE',
                    isSelected: _selectedCategory == 'JURISPRUDENCE'),
                _buildCategoryTag(context, 'CONSEILS',
                    isSelected: _selectedCategory == 'CONSEILS'),
              ],
            ),
          ),
        ),
        const SliverToBoxAdapter(child: SizedBox(height: 24)),

        if (provider.isLoading && provider.analyses.isEmpty)
          const SliverFillRemaining(
            child: SocialegLoading(message: "Chargement des analyses..."),
          )
        else if (provider.error != null && analyses.isEmpty)
          SliverFillRemaining(
            child: Center(child: Text("Erreur: ${provider.error}")),
          )
        else if (analyses.isEmpty)
          SliverFillRemaining(
            child: SocialegEmptyState(
              title: "Aucune analyse",
              message:
                  "Nos experts préparent de nouveaux décryptages juridiques pour vous.",
              icon: LucideIcons.feather,
              actionLabel: "Actualiser",
              onAction: () => provider.loadAnalyses(),
            ),
          )
        else
          SliverPadding(
            padding:
                const EdgeInsets.symmetric(horizontal: 24.0, vertical: 8.0),
            sliver: SliverList(
              delegate: SliverChildBuilderDelegate(
                (context, index) {
                  final analysis = analyses[index];
                  final isFirst = index == 0;

                  if (isFirst) {
                    return _buildFeaturedAnalysisCard(context, analysis)
                        .animate()
                        .fadeIn(delay: const Duration(milliseconds: 150))
                        .slideY(begin: 0.1, end: 0);
                  }
                  return Padding(
                    padding: const EdgeInsets.only(top: 24.0),
                    child: _buildStandardAnalysisCard(context, analysis)
                        .animate()
                        .fadeIn(
                            delay: Duration(milliseconds: 150 + (index * 50)))
                        .slideY(begin: 0.1, end: 0),
                  );
                },
                childCount: analyses.length,
              ),
            ),
          ),

        const SliverPadding(padding: EdgeInsets.only(bottom: 40)),
      ],
    );
  }

  Widget _buildMagazinesView(BuildContext context, MagazineProvider provider) {
    final magazines = provider.magazines;

    if (provider.isLoading && magazines.isEmpty) {
      return const Center(
          child: SocialegLoading(message: "Chargement des revues..."));
    }

    if (provider.error != null && magazines.isEmpty) {
      return Center(child: Text("Erreur: ${provider.error}"));
    }

    if (magazines.isEmpty) {
      return Center(
        child: SocialegEmptyState(
          title: "Aucune revue",
          message: "Découvrez bientôt notre collection de revues juridiques.",
          icon: LucideIcons.bookOpen,
          actionLabel: "Actualiser",
          onAction: () => provider.fetchMagazines(),
        ),
      );
    }

    return GridView.builder(
      padding: const EdgeInsets.all(24.0),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        childAspectRatio: 0.7,
        crossAxisSpacing: 16.0,
        mainAxisSpacing: 24.0,
      ),
      physics: const BouncingScrollPhysics(),
      itemCount: magazines.length,
      itemBuilder: (context, index) {
        final magazine = magazines[index];
        final textTheme = Theme.of(context).textTheme;
        final isLocked = magazine.isPremium &&
            !context.read<AuthStateProvider>().isSubscribed;

        return GestureDetector(
          onTap: () {
            if (isLocked) {
              showModalBottomSheet(
                context: context,
                isScrollControlled: true,
                backgroundColor: Colors.transparent,
                builder: (context) => Container(
                  height: MediaQuery.of(context).size.height * 0.7,
                  decoration: BoxDecoration(
                    color: Theme.of(context).scaffoldBackgroundColor,
                    borderRadius:
                        const BorderRadius.vertical(top: Radius.circular(32)),
                  ),
                  child: const PremiumPaywall(),
                ),
              );
            } else {
              // Open Magazine PDF viewer or details
            }
          },
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Container(
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(12),
                    color: Theme.of(context)
                        .colorScheme
                        .secondaryContainer
                        .withOpacity(0.3),
                    image: magazine.coverImageUrl != null
                        ? DecorationImage(
                            image: NetworkImage(magazine.coverImageUrl!),
                            fit: BoxFit.cover,
                          )
                        : null,
                    boxShadow: [
                      BoxShadow(
                        color: Colors.black.withOpacity(0.05),
                        blurRadius: 10,
                        offset: const Offset(0, 5),
                      ),
                    ],
                  ),
                  child: magazine.coverImageUrl == null
                      ? Center(
                          child: Icon(LucideIcons.bookOpen,
                              size: 40,
                              color: Theme.of(context)
                                  .colorScheme
                                  .primary
                                  .withOpacity(0.5)))
                      : null,
                ),
              ),
              const SizedBox(height: 12),
              Text(
                magazine.title,
                style: textTheme.titleSmall?.copyWith(
                  fontWeight: FontWeight.bold,
                  fontFamily: 'serif',
                ),
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
              ),
              const SizedBox(height: 4),
              Row(
                children: [
                  Text(
                    magazine.issueNumber ?? '',
                    style: textTheme.bodySmall?.copyWith(
                      color: Colors.grey[600],
                    ),
                  ),
                  const Spacer(),
                  if (magazine.isPremium) ...[
                    Icon(LucideIcons.crown,
                        size: 14, color: Theme.of(context).colorScheme.primary),
                    const SizedBox(width: 8),
                  ],
                  BookmarkButton(
                    itemId: magazine.id ?? 0,
                    type: BookmarkType.magazine,
                    title: magazine.title,
                    subtitle: 'Revue',
                    size: 16,
                  ),
                ],
              )
            ],
          )
              .animate()
              .fadeIn(delay: Duration(milliseconds: 100 + (index * 50)))
              .slideY(begin: 0.1, end: 0),
        );
      },
    );
  }

  // Carte principale "A la une"
  Widget _buildFeaturedAnalysisCard(BuildContext context, Analysis analysis) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final auth = context.read<AuthStateProvider>();
    final isLocked = analysis.isPremium && !auth.isSubscribed;

    return GestureDetector(
      onTap: () {
        if (isLocked) {
          showModalBottomSheet(
            context: context,
            isScrollControlled: true,
            backgroundColor: Colors.transparent,
            builder: (context) => Container(
              height: MediaQuery.of(context).size.height * 0.7,
              decoration: BoxDecoration(
                color: Theme.of(context).scaffoldBackgroundColor,
                borderRadius:
                    const BorderRadius.vertical(top: Radius.circular(32)),
              ),
              child: const PremiumPaywall(),
            ),
          );
        } else {
          context.push('/analyses/${analysis.id}', extra: analysis);
        }
      },
      child: Container(
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(24),
          color: Theme.of(context).cardColor,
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
            AspectRatio(
              aspectRatio: 16 / 10,
              child: Stack(
                children: [
                  Container(
                    decoration: BoxDecoration(
                      color: colors.primaryContainer.withOpacity(0.3),
                      image: analysis.imageUrl != null
                          ? DecorationImage(
                              image: NetworkImage(analysis.imageUrl!),
                              fit: BoxFit.cover,
                            )
                          : null,
                    ),
                    child: analysis.imageUrl == null
                        ? Center(
                            child: Icon(LucideIcons.bookOpen,
                                size: 64,
                                color: colors.primary.withOpacity(0.5)),
                          )
                        : null,
                  ),
                  if (isLocked)
                    Container(
                      color: Colors.black.withOpacity(0.4),
                      child: Center(
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            const Icon(LucideIcons.lock,
                                color: Colors.white, size: 40),
                            const SizedBox(height: 8),
                            Text(
                              'CONTENU PREMIUM',
                              style: textTheme.labelLarge?.copyWith(
                                  color: Colors.white,
                                  fontWeight: FontWeight.bold),
                            ),
                          ],
                        ),
                      ),
                    ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(20.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(
                                horizontal: 10, vertical: 4),
                            decoration: BoxDecoration(
                              color: colors.primary.withOpacity(0.1),
                              borderRadius: BorderRadius.circular(6),
                            ),
                            child: Text(
                              (analysis.category?.name ?? 'ÉDITORIAL')
                                  .toUpperCase(),
                              style: textTheme.labelSmall?.copyWith(
                                color: colors.primary,
                                fontWeight: FontWeight.w800,
                                letterSpacing: 0.5,
                              ),
                            ),
                          ),
                          if (analysis.isPremium) ...[
                            const SizedBox(width: 8),
                            Icon(LucideIcons.crown,
                                size: 16, color: colors.primary),
                          ],
                        ],
                      ),
                      Row(
                        children: [
                          Text(
                            _formatDate(analysis.publishedAt),
                            style: textTheme.labelSmall?.copyWith(
                              color: Colors.grey[800],
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                          const SizedBox(width: 8),
                          BookmarkButton(
                            itemId: analysis.id,
                            type: BookmarkType.analysis,
                            title: analysis.title,
                            subtitle: analysis.category?.name ?? 'Analyse',
                            size: 20,
                          ),
                        ],
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Text(
                    analysis.title,
                    style: textTheme.headlineSmall?.copyWith(
                      fontWeight: FontWeight.w800,
                      fontFamily: 'serif',
                      height: 1.2,
                    ),
                    maxLines: 3,
                    overflow: TextOverflow.ellipsis,
                  ),
                  const SizedBox(height: 12),
                  Text(
                    analysis.excerpt,
                    style: textTheme.bodyMedium?.copyWith(
                      color: Colors.grey[800],
                      height: 1.5,
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      CircleAvatar(
                        radius: 12,
                        backgroundColor: colors.surfaceContainerHighest,
                        backgroundImage:
                            analysis.expert?.avatarUrl.isNotEmpty == true
                                ? NetworkImage(analysis.expert!.avatarUrl)
                                : null,
                        child: analysis.expert?.avatarUrl.isNotEmpty != true
                            ? Icon(LucideIcons.user,
                                size: 14, color: colors.onSurfaceVariant)
                            : null,
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          analysis.expert?.fullName ?? "Auteur Anonyme",
                          style: textTheme.labelMedium?.copyWith(
                            fontWeight: FontWeight.w600,
                            color: colors.onSurface,
                          ),
                        ),
                      ),
                    ],
                  )
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  // Cartes standards
  Widget _buildStandardAnalysisCard(BuildContext context, Analysis analysis) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final auth = context.read<AuthStateProvider>();
    final isLocked = analysis.isPremium && !auth.isSubscribed;

    return GestureDetector(
      onTap: () {
        if (isLocked) {
          showModalBottomSheet(
            context: context,
            isScrollControlled: true,
            backgroundColor: Colors.transparent,
            builder: (context) => Container(
              height: MediaQuery.of(context).size.height * 0.7,
              decoration: BoxDecoration(
                color: Theme.of(context).scaffoldBackgroundColor,
                borderRadius:
                    const BorderRadius.vertical(top: Radius.circular(32)),
              ),
              child: const PremiumPaywall(),
            ),
          );
        } else {
          context.push('/analyses/${analysis.id}', extra: analysis);
        }
      },
      behavior: HitTestBehavior.opaque,
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 100,
            height: 100,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(16),
              color: colors.secondaryContainer.withOpacity(0.3),
              image: analysis.imageUrl != null
                  ? DecorationImage(
                      image: NetworkImage(analysis.imageUrl!),
                      fit: BoxFit.cover,
                    )
                  : null,
            ),
            clipBehavior: Clip.antiAlias,
            child: analysis.imageUrl == null
                ? Center(
                    child: Icon(
                        isLocked ? LucideIcons.lock : LucideIcons.fileText,
                        size: 32,
                        color: isLocked
                            ? colors.error.withOpacity(0.7)
                            : colors.secondary.withOpacity(0.5)),
                  )
                : null,
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Row(
                      children: [
                        Text(
                          (analysis.category?.name ?? 'ANALYSE').toUpperCase(),
                          style: textTheme.labelSmall?.copyWith(
                            color: colors.secondary,
                            fontWeight: FontWeight.w800,
                            letterSpacing: 0.2,
                          ),
                        ),
                        if (analysis.isPremium) ...[
                          const SizedBox(width: 8),
                          Icon(LucideIcons.crown,
                              size: 14, color: colors.secondary),
                        ],
                      ],
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  analysis.title,
                  style: textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.w700,
                    fontFamily: 'serif',
                    height: 1.2,
                    color: isLocked
                        ? colors.onSurface.withOpacity(0.5)
                        : colors.onSurface,
                  ),
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
                if (analysis.excerpt.isNotEmpty) ...[
                  const SizedBox(height: 6),
                  Text(
                    analysis.excerpt,
                    style: textTheme.bodySmall?.copyWith(
                      color: Colors.grey[800],
                      height: 1.4,
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                ],
                const SizedBox(height: 12),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Text(
                        analysis.expert?.fullName ?? "Auteur Anonyme",
                        style: textTheme.labelSmall?.copyWith(
                          color: Colors.grey[800],
                          fontWeight: FontWeight.w600,
                        ),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    Row(
                      children: [
                        Text(
                          _formatDate(analysis.publishedAt),
                          style: textTheme.labelSmall?.copyWith(
                            color: Colors.grey[800],
                            fontWeight: FontWeight.w500,
                          ),
                        ),
                        const SizedBox(width: 4),
                        BookmarkButton(
                          itemId: analysis.id,
                          type: BookmarkType.analysis,
                          title: analysis.title,
                          subtitle: analysis.category?.name ?? 'Analyse',
                          size: 18,
                        ),
                      ],
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildCategoryTag(BuildContext context, String label,
      {bool isSelected = false}) {
    final colors = Theme.of(context).colorScheme;
    return GestureDetector(
      onTap: () {
        setState(() {
          _selectedCategory = label;
        });
      },
      child: Container(
        margin: const EdgeInsets.only(right: 8),
        padding: const EdgeInsets.symmetric(horizontal: 16),
        decoration: BoxDecoration(
          color: isSelected
              ? colors.secondary
              : colors.surfaceContainerHighest.withOpacity(0.5),
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color: isSelected ? colors.secondary : colors.outlineVariant,
          ),
        ),
        alignment: Alignment.center,
        child: Text(
          label,
          style: TextStyle(
            color: isSelected ? colors.onSecondary : colors.onSurfaceVariant,
            fontWeight: isSelected ? FontWeight.bold : FontWeight.w500,
            fontSize: 12,
          ),
        ),
      ),
    );
  }
}
