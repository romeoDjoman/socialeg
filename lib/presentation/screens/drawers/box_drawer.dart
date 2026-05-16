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
import '../../../core/services/user_preferences_service.dart';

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
    _tabController = TabController(length: 6, vsync: this);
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
                document: LegalDocument.fromJson(item))));
        break;
      case 'tools':
        Navigator.of(context).push(MaterialPageRoute(
            builder: (ctx) => ToolDetailScreen(
                tool: Tool.fromJson(item))));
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
    final prefs = context.watch<UserPreferencesService>();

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
                    offset: Offset(-4, 0),
                  ),
                ],
              ),
              child: Material(
                color: Colors.transparent,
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
                                shape: BoxShape.circle,
                              ),
                              child: Icon(LucideIcons.archive, size: 20, color: colors.primary),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    'Ma Boîte',
                                    style: theme.textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.w600),
                                  ),
                                  Consumer<BoxStateProvider>(
                                    builder: (context, box, _) => Text(
                                      '${box.totalItems + prefs.bookmarkedArticleIds.length} éléments sauvegardés',
                                      style: theme.textTheme.bodyMedium?.copyWith(color: colors.onSurface.withOpacity(0.6)),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            IconButton(
                              onPressed: _closeDrawer,
                              icon: const Icon(LucideIcons.x),
                              style: IconButton.styleFrom(backgroundColor: colors.onSurface.withOpacity(0.05)),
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
                          Tab(text: 'Dossiers'),
                          Tab(text: 'Historique'),
                          Tab(text: 'Favoris'),
                          Tab(text: 'Ressources'),
                          Tab(text: 'Actualités'),
                          Tab(text: 'Analyses'),
                        ],
                      ),

                      Expanded(
                        child: TabBarView(
                          controller: _tabController,
                          children: [
                            _buildFoldersList(),
                            _buildHistoryList(prefs),
                            _buildBookmarksList(prefs),
                            _buildCategoryList('resources', LucideIcons.scale),
                            _buildCategoryList('news', LucideIcons.newspaper),
                            _buildCategoryList('analyses', LucideIcons.feather),
                          ],
                        ),
                      ),
                    ],
                  ),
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

  Widget _buildHistoryList(UserPreferencesService prefs) {
    final history = prefs.history;
    if (history.isEmpty) return _buildEmptyState('history', LucideIcons.history);

    return ListView.separated(
      padding: const EdgeInsets.all(24),
      itemCount: history.length,
      separatorBuilder: (context, index) => const SizedBox(height: 12),
      itemBuilder: (context, index) {
        final item = history[index];
        final DateTime date = DateTime.parse(item['timestamp']);
        return _buildHistoryCard(item, date);
      },
    );
  }

  Widget _buildBookmarksList(UserPreferencesService prefs) {
    final bookmarkIds = prefs.bookmarkedArticleIds.toList();
    if (bookmarkIds.isEmpty) return _buildEmptyState('bookmarks', LucideIcons.bookmark);

    return ListView.separated(
      padding: const EdgeInsets.all(24),
      itemCount: bookmarkIds.length,
      separatorBuilder: (context, index) => const SizedBox(height: 12),
      itemBuilder: (context, index) {
        final id = bookmarkIds[index];
        // Note: For now we only have the ID. In a real app we'd fetch the article info.
        // I'll show a placeholder card that links to the article.
        return _buildBookmarkCard(id, prefs);
      },
    );
  }

  Widget _buildHistoryCard(Map<String, dynamic> item, DateTime date) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    return InkWell(
      onTap: () {
        // Find the document and navigate
        // Since we only have ID and Title, we might need to fetch the full doc or just use the ID
        _closeDrawer();
        // TODO: Proper navigation to document by ID
      },
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: theme.cardColor,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: colors.onSurface.withOpacity(0.05)),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(item['title'] ?? 'Document sans titre', style: const TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            Text(
              'Consulté le ${date.day}/${date.month} à ${date.hour}:${date.minute.toString().padLeft(2, '0')}',
              style: TextStyle(fontSize: 11, color: colors.onSurface.withOpacity(0.5)),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildBookmarkCard(int id, UserPreferencesService prefs) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: theme.cardColor,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: colors.onSurface.withOpacity(0.05)),
      ),
      child: Row(
        children: [
          Icon(LucideIcons.bookmark, size: 18, color: colors.primary),
          const SizedBox(width: 12),
          Expanded(child: Text('Article #$id', style: const TextStyle(fontWeight: FontWeight.bold))),
          IconButton(
            onPressed: () => prefs.toggleBookmark(id),
            icon: const Icon(LucideIcons.trash2, size: 16, color: Colors.red),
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
    if (category == 'folders') label = "Aucun dossier";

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

  Widget _buildFoldersList() {
    return Consumer<BoxStateProvider>(
      builder: (context, box, _) {
        return Column(
          children: [
            Padding(
              padding: const EdgeInsets.all(24.0),
              child: ElevatedButton.icon(
                onPressed: () => _showCreateFolderDialog(box),
                icon: const Icon(LucideIcons.folderPlus),
                label: const Text('Nouveau Dossier'),
                style: ElevatedButton.styleFrom(
                  minimumSize: const Size(double.infinity, 50),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                ),
              ),
            ),
            Expanded(
              child: box.folders.isEmpty
                ? _buildEmptyState('folders', LucideIcons.folder)
                : ListView.separated(
                    padding: const EdgeInsets.symmetric(horizontal: 24),
                    itemCount: box.folders.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 12),
                    itemBuilder: (context, index) {
                      final folder = box.folders[index];
                      return _buildFolderCard(folder, box);
                    },
                  ),
            ),
          ],
        );
      },
    );
  }

  Widget _buildFolderCard(Map<String, dynamic> folder, BoxStateProvider box) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final items = folder['items'] as List;

    return Container(
      decoration: BoxDecoration(
        color: theme.cardColor,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: colors.onSurface.withOpacity(0.05)),
      ),
      child: ExpansionTile(
        leading: Icon(LucideIcons.folder, color: colors.primary),
        title: Text(folder['name'], style: const TextStyle(fontWeight: FontWeight.bold)),
        subtitle: Text('${items.length} éléments'),
        trailing: IconButton(
          icon: const Icon(LucideIcons.trash2, size: 18, color: Colors.red),
          onPressed: () => box.deleteFolder(folder['id']),
        ),
        children: [
          if (items.isEmpty)
            const Padding(
              padding: EdgeInsets.all(16.0),
              child: Text('Dossier vide', style: TextStyle(fontStyle: FontStyle.italic, fontSize: 12)),
            )
          else
            ...items.map((item) => ListTile(
              title: Text(item['title'], style: const TextStyle(fontSize: 13)),
              trailing: IconButton(
                icon: const Icon(LucideIcons.minusCircle, size: 16),
                onPressed: () => box.removeItemFromFolder(folder['id'], item['id']),
              ),
              onTap: () => _navigateToItem(item, 'resources'), // Defaulting to resources for now
            )),
        ],
      ),
    );
  }

  void _showCreateFolderDialog(BoxStateProvider box) {
    final controller = TextEditingController();
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Créer un dossier'),
        content: TextField(
          controller: controller,
          autofocus: true,
          decoration: const InputDecoration(hintText: 'Nom du dossier (ex: Immobilier)'),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context), child: const Text('Annuler')),
          ElevatedButton(
            onPressed: () {
              if (controller.text.isNotEmpty) {
                box.createFolder(controller.text);
                Navigator.pop(context);
              }
            },
            child: const Text('Créer'),
          ),
        ],
      ),
    );
  }
}
