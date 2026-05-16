import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../../contexts/box_provider.dart';
import '../../../core/api_constants.dart';

class NewsDetailScreen extends StatelessWidget {
  final Map<String, dynamic> news;

  const NewsDetailScreen({super.key, required this.news});

  String _formatDate(String? isoDate) {
    if (isoDate == null) return '';
    try {
      final date = DateTime.parse(isoDate);
      return '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}/${date.year}';
    } catch (_) {
      return isoDate;
    }
  }

  Widget _buildPlaceholderImage(ColorScheme colors) {
    return Container(
      color: colors.onSurface.withOpacity(0.05),
      child: Center(
        child: Icon(LucideIcons.newspaper, size: 64, color: colors.onSurface.withOpacity(0.2)),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final heroTag = 'news_image_${news['id']}';
    
    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      body: CustomScrollView(
        physics: const BouncingScrollPhysics(),
        slivers: [
          SliverAppBar(
            expandedHeight: 320,
            pinned: true,
            stretch: true,
            backgroundColor: Theme.of(context).scaffoldBackgroundColor,
            elevation: 0,
            leading: Padding(
              padding: const EdgeInsets.all(8.0),
              child: CircleAvatar(
                backgroundColor: Theme.of(context).scaffoldBackgroundColor.withOpacity(0.85),
                child: IconButton(
                  icon: Icon(LucideIcons.arrowLeft, color: colors.onSurface, size: 20),
                  onPressed: () => Navigator.pop(context),
                ),
              ),
            ),
            actions: [
              Consumer<BoxStateProvider>(
                builder: (context, box, _) {
                  final isInBox = box.isInBox(news['id'], 'news');
                  return Padding(
                    padding: const EdgeInsets.all(8.0),
                    child: CircleAvatar(
                      backgroundColor: Theme.of(context).scaffoldBackgroundColor.withOpacity(0.85),
                      child: IconButton(
                        icon: Icon(
                          isInBox ? LucideIcons.archive : LucideIcons.archive, 
                          color: isInBox ? colors.primary : colors.onSurface, 
                          size: 20
                        ),
                        onPressed: () {
                          final msg = box.addItem(news, 'news');
                          if (msg == "Déjà dans la boîte") {
                            box.removeItem(news['id'], 'news');
                            ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Retiré de la boîte')));
                          } else {
                            ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(msg)));
                          }
                        },
                      ),
                    ),
                  );
                },
              ),
              const SizedBox(width: 8),
            ],
            flexibleSpace: FlexibleSpaceBar(
              stretchModes: const [StretchMode.zoomBackground],
              background: Stack(
                fit: StackFit.expand,
                children: [
                  Hero(
                    tag: heroTag,
                    child: Material(
                      color: Colors.transparent,
                      child: news['imageUrl'] != null
                        ? Image.network(
                            ApiConstants.getFullUrl(news['imageUrl']),
                            fit: BoxFit.cover,
                            errorBuilder: (ctx, err, stack) => _buildPlaceholderImage(colors),
                          )
                        : _buildPlaceholderImage(colors),
                    ),
                  ),
                  // Gradient for elegant bottom fading
                  Positioned(
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 100,
                    child: Container(
                      decoration: BoxDecoration(
                        gradient: LinearGradient(
                          begin: Alignment.topCenter,
                          end: Alignment.bottomCenter,
                          colors: [
                            Colors.transparent,
                            Theme.of(context).scaffoldBackgroundColor.withOpacity(0.8),
                            Theme.of(context).scaffoldBackgroundColor,
                          ],
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
          
          SliverToBoxAdapter(
            child: Container(
              color: Theme.of(context).scaffoldBackgroundColor,
              padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 24.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Category Tag and Date
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(
                          color: colors.primary.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: Text(
                          (news['category'] ?? 'Actualité').toUpperCase(),
                          style: textTheme.labelSmall?.copyWith(
                            color: colors.primary,
                            fontWeight: FontWeight.w800,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ).animate().slideX(begin: -0.2, end: 0, duration: 400.ms).fadeIn(),
                      
                      Row(
                        children: [
                          Icon(LucideIcons.clock, size: 14, color: colors.onSurface.withOpacity(0.5)),
                          const SizedBox(width: 6),
                          Text(
                            _formatDate(news['publishDate']),
                            style: textTheme.labelMedium?.copyWith(
                              color: colors.onSurface.withOpacity(0.5),
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ],
                      ).animate().fadeIn(delay: 200.ms),
                    ],
                  ),
                  
                  const SizedBox(height: 24),
                  
                  // Title
                  Text(
                    news['title'] ?? '',
                    style: textTheme.headlineMedium?.copyWith(
                      fontWeight: FontWeight.w900,
                      height: 1.2,
                      letterSpacing: -0.5,
                      color: colors.onSurface,
                    ),
                  ).animate().slideY(begin: 0.1, end: 0, duration: 400.ms).fadeIn(delay: 100.ms),
                  
                  const SizedBox(height: 16),
                  
                  // Divider
                  Divider(color: colors.onSurface.withOpacity(0.1), thickness: 1),
                  const SizedBox(height: 16),

                  // Reading Time / Author pseudo-info
                  Row(
                    children: [
                      CircleAvatar(
                        radius: 16,
                        backgroundColor: colors.primary.withOpacity(0.1),
                        child: Icon(LucideIcons.penTool, size: 16, color: colors.primary),
                      ),
                      const SizedBox(width: 12),
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Par Socialeg',
                            style: textTheme.labelLarge?.copyWith(fontWeight: FontWeight.w600),
                          ),
                          Text(
                            'Temps de lecture: 3 min',
                            style: textTheme.labelSmall?.copyWith(color: colors.onSurface.withOpacity(0.5)),
                          ),
                        ],
                      ),
                    ],
                  ).animate().fadeIn(delay: 200.ms),
                  
                  const SizedBox(height: 32),
                  
                  // Excerpt if any
                  if (news['excerpt'] != null && news['excerpt'].toString().isNotEmpty && news['excerpt'] != news['content']) ...[
                    Text(
                      news['excerpt'],
                      style: textTheme.titleMedium?.copyWith(
                        fontStyle: FontStyle.italic,
                        height: 1.6,
                        color: colors.onSurface.withOpacity(0.7),
                      ),
                    ).animate().slideY(begin: 0.1, end: 0, duration: 500.ms).fadeIn(delay: 250.ms),
                    const SizedBox(height: 24),
                  ],

                  // Drop cap + First Paragraph (Editorial style)
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      if (news['content'] != null && news['content'].toString().isNotEmpty)
                        Padding(
                          padding: const EdgeInsets.only(right: 12.0, top: 4.0),
                          child: Text(
                            news['content'].toString()[0],
                            style: textTheme.displayLarge?.copyWith(
                              fontWeight: FontWeight.w900,
                              color: colors.primary,
                              height: 1,
                            ),
                          ),
                        ),
                      Expanded(
                        child: Text(
                          news['content'] != null && news['content'].toString().isNotEmpty
                              ? news['content'].toString().substring(1)
                              : news['excerpt'] ?? '',
                          style: textTheme.bodyLarge?.copyWith(
                            height: 1.8,
                            fontSize: 17,
                            color: colors.onSurface.withOpacity(0.85),
                          ),
                        ),
                      ),
                    ],
                  ).animate().slideY(begin: 0.1, end: 0, duration: 500.ms).fadeIn(delay: 300.ms),
                  
                  const SizedBox(height: 80),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
