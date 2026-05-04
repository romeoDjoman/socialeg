import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:go_router/go_router.dart';

import '../../../contexts/box_provider.dart';
import '../details/news_detail_screen.dart';
import '../legal/legal_document_details_screen.dart';
import '../tools/tool_detail_screen.dart';
import '../../../core/models/legal_models.dart';
import '../../../core/models/tool_model.dart';
import '../../../core/models/analysis_model.dart';

class BoxDrawer extends StatefulWidget {
  final VoidCallback onClose;

  const BoxDrawer({super.key, required this.onClose});

  @override
  State<BoxDrawer> createState() => _BoxDrawerState();
}

class _BoxDrawerState extends State<BoxDrawer> with TickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<Offset> _offsetAnimation;
  late TabController _tabController;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      duration: const Duration(milliseconds: 300),
      vsync: this,
    );
    _offsetAnimation = Tween<Offset>(
      begin: const Offset(1.0, 0.0),
      end: Offset.zero,
    ).animate(CurvedAnimation(
      parent: _controller,
      curve: Curves.easeOut,
    ));
    _tabController = TabController(length: 4, vsync: this);
    _controller.forward();
  }

  @override
  void dispose() {
    _controller.dispose();
    _tabController.dispose();
    super.dispose();
  }

  Future<void> _closeDrawer() async {
    await _controller.reverse();
    widget.onClose();
  }

  void _navigateToItem(Map<String, dynamic> item, String category) {
    _closeDrawer();
    switch (category) {
      case 'news':
        Navigator.of(context).push(
            MaterialPageRoute(builder: (ctx) => NewsDetailScreen(news: item)));
        break;
      case 'resources':
        Navigator.of(context).push(MaterialPageRoute(
            builder: (ctx) => LegalDocumentDetailsScreen(
                document: LegalDocument.fromJson(item), color: Colors.blue)));
        break;
      case 'tools':
        Navigator.of(context).push(MaterialPageRoute(
            builder: (ctx) => ToolDetailScreen(
                tool: Tool.fromJson(item), color: Colors.blue)));
        break;
      case 'analyses':
        context.push('/analyses/${item['id']}', extra: Analysis.fromJson(item));
        break;
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;

    return Stack(
      children: [
        GestureDetector(
          onTap: _closeDrawer,
          child: Container(color: Colors.black54),
        ),
        Align(
          alignment: Alignment.centerRight,
          child: SlideTransition(
            position: _offsetAnimation,
            child: Container(
              width: MediaQuery.of(context).size.width * 0.9,
              constraints: const BoxConstraints(maxWidth: 400),
              decoration: BoxDecoration(
                color: theme.scaffoldBackgroundColor,
                boxShadow: const [
                  BoxShadow(
                      color: Colors.black12,
                      blurRadius: 24,
                      offset: Offset(-4, 0)),
                ],
              ),
              child: SafeArea(
                child: Column(
                  children: [
                    // Header
                    Padding(
                      padding: const EdgeInsets.all(24.0),
                      child: Row(
                        children: [
                          Container(
                            width: 40,
                            height: 40,
                            decoration: BoxDecoration(
                                color: colors.primary.withOpacity(0.1),
                                shape: BoxShape.circle),
                            child: Icon(LucideIcons.archive,
                                size: 20, color: colors.primary),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text('Ma Boîte',
                                    style: theme.textTheme.headlineSmall
                                        ?.copyWith(
                                            fontWeight: FontWeight.w600)),
                                Consumer<BoxStateProvider>(
                                  builder: (context, box, _) => Text(
                                    '${box.totalItems} éléments sauvegardés',
                                    style: theme.textTheme.bodyMedium?.copyWith(
                                        color:
                                            colors.onSurface.withOpacity(0.6)),
                                  ),
                                ),
                              ],
                            ),
                          ),
                          IconButton(
                            onPressed: _closeDrawer,
                            icon: const Icon(LucideIcons.x),
                            style: IconButton.styleFrom(
                                backgroundColor:
                                    colors.onSurface.withOpacity(0.05)),
                          ),
                        ],
                      ),
                    ),

                    TabBar(
                      controller: _tabController,
                      isScrollable: true,
                      labelColor: colors.primary,
                      unselectedLabelColor: colors.onSurface.withOpacity(0.5),
                      indicatorColor: colors.primary,
                      tabs: const [
                        Tab(text: 'Actualités'),
                        Tab(text: 'Ressources'),
                        Tab(text: 'Analyses'),
                        Tab(text: 'Outils'),
                      ],
                    ),

                    Expanded(
                      child: TabBarView(
                        controller: _tabController,
                        children: [
                          _buildCategoryList('news', LucideIcons.newspaper),
                          _buildCategoryList('resources', LucideIcons.scale),
                          _buildCategoryList('analyses', LucideIcons.feather),
                          _buildCategoryList('tools', LucideIcons.briefcase),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildCategoryList(String category, IconData icon) {
    return Consumer<BoxStateProvider>(
      builder: (context, box, _) {
        final items = box.categories[category] ?? [];

        if (items.isEmpty) {
          return _buildEmptyState(category, icon);
        }

        return ListView.separated(
          padding: const EdgeInsets.all(24),
          itemCount: items.length,
          separatorBuilder: (context, index) => const SizedBox(height: 12),
          itemBuilder: (context, index) {
            final item = items[index];
            return _buildItemCard(item, category, box);
          },
        );
      },
    );
  }

  Widget _buildItemCard(
      Map<String, dynamic> item, String category, BoxStateProvider box) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;

    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: theme.cardColor,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: colors.onSurface.withOpacity(0.05)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  item['title'] ?? 'Sans titre',
                  style: theme.textTheme.titleSmall
                      ?.copyWith(fontWeight: FontWeight.w700),
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              IconButton(
                onPressed: () => box.removeItem(item['id'], category),
                icon: const Icon(LucideIcons.trash2, size: 18),
                color: colors.error,
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              if (item['isPremium'] == true)
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                  decoration: BoxDecoration(
                      color: colors.primary.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(4)),
                  child: Row(
                    children: [
                      Icon(LucideIcons.crown, size: 10, color: colors.primary),
                      const SizedBox(width: 4),
                      Text('PREMIUM',
                          style: theme.textTheme.labelSmall?.copyWith(
                              color: colors.primary,
                              fontWeight: FontWeight.bold)),
                    ],
                  ),
                )
              else
                Text('Gratuit',
                    style: theme.textTheme.labelSmall?.copyWith(
                        color: Colors.green, fontWeight: FontWeight.bold)),
              TextButton(
                onPressed: () => _navigateToItem(item, category),
                child: const Row(
                  children: [
                    Text('Consulter'),
                    SizedBox(width: 4),
                    Icon(LucideIcons.arrowRight, size: 14),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildEmptyState(String category, IconData icon) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;

    String label = "Aucun élément";
    if (category == 'news') label = "Aucune actualité";
    if (category == 'resources') label = "Aucune ressource";
    if (category == 'analyses') label = "Aucune analyse";
    if (category == 'tools') label = "Aucun outil";

    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(icon, size: 48, color: colors.onSurface.withOpacity(0.1)),
          const SizedBox(height: 16),
          Text(label,
              style: theme.textTheme.bodyMedium
                  ?.copyWith(color: colors.onSurface.withOpacity(0.4))),
        ],
      ),
    );
  }
}
