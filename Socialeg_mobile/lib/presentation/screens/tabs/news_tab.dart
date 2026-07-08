import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../../contexts/news_provider.dart';
import '../../../core/api_constants.dart';
import '../../../core/models/bookmark_item.dart';
import '../../components/bookmark_button.dart';
import '../details/news_detail_screen.dart';
import '../../components/ui_states.dart';
import '../../components/skeletons.dart';

class NewsTab extends StatelessWidget {
  const NewsTab({super.key});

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
    final newsProvider = context.watch<NewsProvider>();
    final actualites = newsProvider.newsList;

    return RefreshIndicator(
      onRefresh: () => newsProvider.fetchNews(),
      color: colors.primary,
      backgroundColor: colors.surface,
      child: CustomScrollView(
        physics: const BouncingScrollPhysics(parent: AlwaysScrollableScrollPhysics()),
        slivers: [
            // Header Modern
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(24.0, 24.0, 24.0, 16.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Actualités',
                      style: textTheme.displayMedium?.copyWith(
                        fontWeight: FontWeight.w900,
                        letterSpacing: -0.5,
                      ),
                    )
                        .animate()
                        .fadeIn(duration: 400.ms)
                        .slideX(begin: -0.1, end: 0),
                    const SizedBox(height: 8),
                    Text(
                      'Retrouvez les dernières informations juridiques du moment.',
                      style: textTheme.bodyLarge?.copyWith(
                        color: Colors.grey[800],
                        height: 1.4,
                      ),
                    ).animate().fadeIn(delay: 100.ms).slideX(begin: -0.1, end: 0),
                  ],
                ),
              ),
            ),
  
            if (newsProvider.isLoading)
              SliverPadding(
                padding: const EdgeInsets.all(24),
                sliver: SliverList(
                  delegate: SliverChildBuilderDelegate(
                    (context, index) => const Padding(
                      padding: EdgeInsets.only(bottom: 24),
                      child: NewsCardSkeleton(),
                    ),
                    childCount: 3,
                  ),
                ),
              )
            else if (actualites.isEmpty)
              SliverFillRemaining(
                child: SocialegEmptyState(
                  title: "Aucune actualité",
                  message: "Restez connecté pour ne rien manquer de l'actualité juridique en Côte d'Ivoire.",
                  icon: LucideIcons.newspaper,
                  actionLabel: "Actualiser",
                  onAction: () => newsProvider.fetchNews(),
                ),
              )
            else
              SliverPadding(
                padding:
                    const EdgeInsets.symmetric(horizontal: 24.0, vertical: 8.0),
                sliver: SliverList(
                  delegate: SliverChildBuilderDelegate(
                    (context, index) {
                      final actu = actualites[index];
                      final isFirst = index == 0;
  
                      if (isFirst) {
                        return _buildFeaturedNewsCard(context, actu)
                            .animate()
                            .fadeIn(delay: const Duration(milliseconds: 150))
                            .slideY(begin: 0.1, end: 0);
                      }
                      return Padding(
                        padding: const EdgeInsets.only(top: 24.0),
                        child: _buildStandardNewsCard(context, actu)
                            .animate()
                            .fadeIn(
                                delay: Duration(milliseconds: 150 + (index * 50)))
                            .slideY(begin: 0.1, end: 0),
                      );
                    },
                    childCount: actualites.length,
                  ),
                ),
              ),
  
            const SliverPadding(padding: EdgeInsets.only(bottom: 40)),
          ],
        ),
    );
  }

  // Carte principale "A la une"
  Widget _buildFeaturedNewsCard(
      BuildContext context, Map<String, dynamic> news) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final heroTag = 'news_image_${news['id']}';

    return GestureDetector(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(builder: (context) => NewsDetailScreen(news: news)),
        );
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
            Hero(
              tag: heroTag,
              child: Material(
                color: Colors.transparent,
                child: AspectRatio(
                  aspectRatio: 16 / 10,
                  child: news['imageUrl'] != null
                      ? Image.network(
                          ApiConstants.getFullUrl(news['imageUrl']),
                          fit: BoxFit.cover,
                          errorBuilder: (ctx, err, stack) =>
                              _buildPlaceholderImage(colors),
                        )
                      : _buildPlaceholderImage(colors),
                ),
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
                      Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 10, vertical: 4),
                        decoration: BoxDecoration(
                          color: colors.primary.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: Text(
                          (news['category'] ?? 'À la une').toUpperCase(),
                          style: textTheme.labelSmall?.copyWith(
                            color: colors.primary,
                            fontWeight: FontWeight.w800,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ),
                      Row(
                        children: [
                          Text(
                            _formatDate(news['publishDate']),
                            style: textTheme.labelSmall?.copyWith(
                              color: Colors.grey[800],
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                          const SizedBox(width: 8),
                          BookmarkButton(
                            itemId: news['id'],
                            type: BookmarkType.news,
                            title: news['title'] ?? '',
                            subtitle: news['category'] ?? 'Actualité',
                            size: 20,
                          ),
                        ],
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Text(
                    news['title'] ?? '',
                    style: textTheme.headlineSmall?.copyWith(
                      fontWeight: FontWeight.w800,
                      height: 1.2,
                    ),
                    maxLines: 3,
                    overflow: TextOverflow.ellipsis,
                  ),
                  const SizedBox(height: 12),
                  Text(
                    news['excerpt'] ?? news['content'] ?? '',
                    style: textTheme.bodyMedium?.copyWith(
                      color: Colors.grey[800],
                      height: 1.5,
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
    );
  }

  // Cartes standards
  Widget _buildStandardNewsCard(
      BuildContext context, Map<String, dynamic> news) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final heroTag = 'news_image_${news['id']}';

    return GestureDetector(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(builder: (context) => NewsDetailScreen(news: news)),
        );
      },
      behavior: HitTestBehavior.opaque,
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Hero(
            tag: heroTag,
            child: Container(
              width: 100,
              height: 100,
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(16),
                color: colors.onSurface.withOpacity(0.05),
              ),
              clipBehavior: Clip.antiAlias,
              child: news['imageUrl'] != null
                  ? Image.network(
                      ApiConstants.getFullUrl(news['imageUrl']),
                      fit: BoxFit.cover,
                      errorBuilder: (ctx, err, stack) => Icon(LucideIcons.image,
                          color: colors.onSurface.withOpacity(0.2)),
                    )
                  : Icon(LucideIcons.image,
                      color: colors.onSurface.withOpacity(0.2)),
            ),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      (news['category'] ?? 'Actualité').toUpperCase(),
                      style: textTheme.labelSmall?.copyWith(
                        color: colors.primary,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 0.2,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  news['title'] ?? '',
                  style: textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.w700,
                    height: 1.2,
                  ),
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
                if (news['excerpt'] != null || news['content'] != null) ...[
                  const SizedBox(height: 6),
                  Text(
                    news['excerpt'] ?? news['content'] ?? '',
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
                    Text(
                      _formatDate(news['publishDate']),
                      style: textTheme.labelSmall?.copyWith(
                        color: Colors.grey[800],
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                    BookmarkButton(
                      itemId: news['id'],
                      type: BookmarkType.news,
                      title: news['title'] ?? '',
                      subtitle: news['category'] ?? 'Actualité',
                      size: 18,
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

  Widget _buildPlaceholderImage(ColorScheme colors) {
    return Container(
      color: colors.onSurface.withOpacity(0.05),
      child: Center(
        child: Icon(LucideIcons.newspaper,
            size: 48, color: colors.onSurface.withOpacity(0.2)),
      ),
    );
  }
}
