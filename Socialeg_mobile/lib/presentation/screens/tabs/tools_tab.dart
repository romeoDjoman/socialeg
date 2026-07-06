import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../../contexts/tools_provider.dart';
import '../../../core/models/tool_model.dart';
import '../../../core/models/bookmark_item.dart';
import '../../components/bookmark_button.dart';
import '../tools/tools_category_screen.dart';
import '../tools/tool_detail_screen.dart';
import '../../../contexts/auth_provider.dart';
import '../../components/premium_paywall.dart';

class ToolsTab extends StatefulWidget {
  const ToolsTab({super.key});

  @override
  State<ToolsTab> createState() => _ToolsTabState();
}

class _ToolsTabState extends State<ToolsTab> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _checkRequestedCategory();
    });
  }

  void _checkRequestedCategory() {
    final provider = context.read<ToolsProvider>();
    final requestedName = provider.requestedCategoryName;

    if (requestedName != null) {
      final categories = provider.categories.map((c) => _getCategoryData(context, c)).toList();
      final category = categories.firstWhere(
        (c) => c['title'] == requestedName,
        orElse: () => {},
      );

      if (category.isNotEmpty) {
        provider.clearRequestedCategory();
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (context) => ToolsCategoryScreen(
              categoryName: category['title'] as String,
              categoryIcon: category['icon'] as IconData,
            ),
          ),
        );
      }
    }
  }

  Map<String, dynamic> _getCategoryData(BuildContext context, String category) {
    final primary = Theme.of(context).primaryColor;
    final normalized = category.toLowerCase().trim();
    
    if (normalized == 'contrats') {
      return {
        'title': 'Contrats',
        'description': 'Modèles de contrats de travail (CDI, CDD, Intérim...)',
        'icon': LucideIcons.fileSignature,
        'color': primary,
      };
    } else if (normalized == 'modèles' || normalized == 'modeles') {
      return {
        'title': 'Modèles',
        'description': 'Lettres de licenciement, convocations, attestations...',
        'icon': LucideIcons.fileOutput,
        'color': primary,
      };
    } else if (normalized.contains('guide')) {
      return {
        'title': category,
        'description': 'Procédures CNPS, fiches de calcul, inspection du travail...',
        'icon': LucideIcons.library,
        'color': primary,
      };
    }
    
    return {
      'title': category,
      'description': 'Ressources et documents de type $category.',
      'icon': LucideIcons.fileStack,
      'color': primary,
    };
  }

  List<Tool> _getRecentTools() {
    final provider = context.watch<ToolsProvider>();
    if (provider.tools.isEmpty) return [];
    
    final sortedTools = List<Tool>.from(provider.tools)
      ..sort((a, b) {
        if (a.publishedAt != null && b.publishedAt != null) {
          return b.publishedAt!.compareTo(a.publishedAt!);
        }
        return (b.id ?? 0).compareTo(a.id ?? 0);
      });
      
    return sortedTools.take(5).toList();
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final provider = context.watch<ToolsProvider>();
    final toolsCategories = provider.categories.map((c) => _getCategoryData(context, c)).toList();
    final recentTools = _getRecentTools();

    return CustomScrollView(
      physics: const BouncingScrollPhysics(),
      slivers: [
          // Header Modern
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(24.0, 24.0, 24.0, 0.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Outils',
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
                    'Votre bibliothèque de documents, RH et procédures.',
                    style: textTheme.bodyLarge?.copyWith(
                      color: Colors.grey[800],
                      height: 1.4,
                    ),
                  ).animate().fadeIn(delay: 100.ms).slideX(begin: -0.1, end: 0),
                ],
              ),
            ),
          ),

          // Categories Section Header
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(24.0, 32.0, 24.0, 12.0),
              child: Text(
                'Parcourir par catégorie',
                style: textTheme.titleMedium?.copyWith(
                  fontWeight: FontWeight.w800,
                ),
              ).animate().fadeIn(delay: 150.ms),
            ),
          ),

          // Categories Grid/List
          SliverPadding(
            padding: const EdgeInsets.symmetric(horizontal: 24.0),
            sliver: SliverList(
              delegate: SliverChildBuilderDelegate(
                (context, index) {
                  final tool = toolsCategories[index];
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 12.0),
                    child: _buildCategoryCard(context, tool, index),
                  );
                },
                childCount: toolsCategories.length,
              ),
            ),
          ),

          // Recent Tools Section Header
          if (provider.isLoading)
            const SliverToBoxAdapter(
              child: Padding(
                padding: EdgeInsets.all(48.0),
                child: Center(child: CircularProgressIndicator()),
              ),
            )
          else if (recentTools.isNotEmpty)
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(24.0, 32.0, 24.0, 12.0),
                child: Text(
                  'Récemment ajoutés',
                  style: textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.w800,
                  ),
                ).animate().fadeIn(delay: 200.ms),
              ),
            ),

          if (recentTools.isNotEmpty)
            SliverPadding(
              padding: const EdgeInsets.symmetric(horizontal: 24.0),
              sliver: SliverList(
                delegate: SliverChildBuilderDelegate(
                  (context, index) {
                    final tool = recentTools[index];
                    return Padding(
                      padding: const EdgeInsets.only(bottom: 12.0),
                      child: _buildRecentToolCard(context, tool, index),
                    );
                  },
                  childCount: recentTools.length,
                ),
              ),
            ),

          const SliverPadding(padding: EdgeInsets.only(bottom: 40)),
        ],
      );
  }

  Widget _buildCategoryCard(BuildContext context, Map<String, dynamic> tool, int index) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return GestureDetector(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (context) => ToolsCategoryScreen(
              categoryName: tool['title'] as String,
              categoryIcon: tool['icon'] as IconData,
            ),
          ),
        );
      },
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
        padding: const EdgeInsets.all(20),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Container(
              width: 56,
              height: 56,
              decoration: BoxDecoration(
                color: (tool['color'] as Color).withOpacity(0.1),
                borderRadius: BorderRadius.circular(16),
              ),
              alignment: Alignment.center,
              child: Icon(tool['icon'] as IconData, size: 26, color: tool['color'] as Color),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tool['title'] as String,
                    style: textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    tool['description'] as String,
                    style: textTheme.bodySmall?.copyWith(
                      color: Colors.grey[800],
                      height: 1.3,
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                ],
              ),
            ),
            const SizedBox(width: 8),
            Icon(LucideIcons.chevronRight, color: colors.onSurface.withOpacity(0.2)),
          ],
        ),
      ),
    ).animate()
     .fadeIn(delay: Duration(milliseconds: 150 + (index * 50)))
     .slideY(begin: 0.1, end: 0);
  }

  Widget _buildRecentToolCard(BuildContext context, Tool tool, int index) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final auth = context.read<AuthStateProvider>();
    final isLocked = tool.isPremium && !auth.isSubscribed;

    final categoryColor = colors.primary;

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
                borderRadius: const BorderRadius.vertical(top: Radius.circular(32)),
              ),
              child: const PremiumPaywall(),
            ),
          );
        } else {
          Navigator.push(
            context,
            MaterialPageRoute(builder: (context) => ToolDetailScreen(tool: tool)),
          );
        }
      },
      behavior: HitTestBehavior.opaque,
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: BorderRadius.circular(16),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.04),
              blurRadius: 15,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                color: isLocked ? colors.onSurface.withOpacity(0.05) : categoryColor.withOpacity(0.1),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(
                isLocked ? LucideIcons.lock : LucideIcons.fileText, 
                color: isLocked ? colors.onSurface.withOpacity(0.3) : categoryColor,
                size: 24,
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
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                        decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.05),
                          borderRadius: BorderRadius.circular(4),
                        ),
                        child: Text(
                          tool.category.toUpperCase(),
                          style: textTheme.labelSmall?.copyWith(
                            color: Colors.grey[800],
                            fontWeight: FontWeight.w800,
                            letterSpacing: 0.5,
                            fontSize: 9,
                          ),
                        ),
                      ),
                      if (tool.isPremium)
                        Icon(LucideIcons.crown, size: 14, color: colors.primary),
                    ],
                  ),
                  const SizedBox(height: 6),
                  Text(
                    tool.title,
                    style: textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w700,
                      height: 1.2,
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                  const SizedBox(height: 8),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Row(
                        children: [
                          if (tool.fileFormat != null) ...[
                            Text(
                              tool.fileFormat!.toUpperCase(),
                              style: textTheme.labelSmall?.copyWith(
                                color: Colors.grey[800],
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                            Text(
                              ' • ${tool.fileSize ?? ""}',
                              style: textTheme.labelSmall?.copyWith(
                                color: Colors.grey[800],
                              ),
                            ),
                          ],
                        ],
                      ),
                      BookmarkButton(
                        itemId: tool.id ?? 0,
                        type: BookmarkType.tool,
                        title: tool.title,
                        subtitle: tool.category,
                        size: 18,
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    ).animate().fadeIn(delay: Duration(milliseconds: 200 + (index * 50))).slideY(begin: 0.1, end: 0);
  }
}
