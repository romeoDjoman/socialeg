import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../../contexts/tools_provider.dart';
import '../../../core/models/tool_model.dart';
import '../../../core/models/bookmark_item.dart';
import '../../components/bookmark_button.dart';
import '../tools/tool_detail_screen.dart';

import '../../../contexts/auth_provider.dart';
import '../../components/premium_paywall.dart';

class ToolsTab extends StatefulWidget {
  const ToolsTab({super.key});

  @override
  State<ToolsTab> createState() => _ToolsTabState();
}

class _ToolsTabState extends State<ToolsTab> {
  String _selectedCategory = 'TOUT';
  final List<String> _categories = [
    'TOUT',
    'FICHE D\'EXPERT',
    'MODÈLES & CONTRATS',
    'SIMULATEURS'
  ];

  String _searchQuery = '';
  final TextEditingController _searchController = TextEditingController();
  final FocusNode _searchFocusNode = FocusNode();

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _checkRequestedCategory();
    });
  }

  @override
  void dispose() {
    _searchController.dispose();
    _searchFocusNode.dispose();
    super.dispose();
  }

  void _checkRequestedCategory() {
    final provider = context.read<ToolsProvider>();
    final requestedName = provider.requestedCategoryName;

    if (requestedName != null) {
      String normalized = requestedName.toUpperCase();
      if (normalized == 'CONTRATS' ||
          normalized == 'MODÈLES' ||
          normalized == 'MODELES') {
        normalized = 'MODÈLES & CONTRATS';
      }

      if (_categories.contains(normalized)) {
        setState(() {
          _selectedCategory = normalized;
        });
      }
      provider.clearRequestedCategory();
    }
  }

  String _normalizeType(String? type) {
    if (type == null) return 'AUTRE';
    switch (type.toUpperCase()) {
      case 'FICHE D\'EXPERT':
      case 'GUIDES PRATIQUES':
      case 'FICHE PRATIQUE':
      case 'GUIDE PRATIQUE':
        return 'FICHE D\'EXPERT';
      case 'MODÈLES & CONTRATS':
      case 'CONTRATS':
      case 'MODÈLES':
      case 'MODELES':
        return 'MODÈLES & CONTRATS';
      case 'SIMULATEURS':
        return 'SIMULATEURS';
      default:
        return type.toUpperCase();
    }
  }

  String _formatDate(DateTime? date) {
    if (date == null) return '-';
    return '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}/${date.year}';
  }

  List<Tool> _getFilteredTools(List<Tool> docs) {
    List<Tool> categoryFiltered;
    if (_selectedCategory == 'TOUT') {
      categoryFiltered = List<Tool>.from(docs);
    } else {
      categoryFiltered = docs
          .where((doc) => _normalizeType(doc.category) == _selectedCategory)
          .toList();
    }

    if (_searchQuery.isNotEmpty) {
      final query = _searchQuery.toLowerCase();
      categoryFiltered = categoryFiltered.where((doc) {
        final titleMatch = doc.title.toLowerCase().contains(query);
        final categoryMatch =
            doc.category.toLowerCase().contains(query) ?? false;
        final descriptionMatch =
            doc.description?.toLowerCase().contains(query) ?? false;
        return titleMatch || categoryMatch || descriptionMatch;
      }).toList();
    }

    return categoryFiltered
      ..sort((a, b) {
        if (a.publishedAt != null && b.publishedAt != null) {
          return b.publishedAt!.compareTo(a.publishedAt!);
        }
        return (b.id ?? 0).compareTo(a.id ?? 0);
      });
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final provider = context.watch<ToolsProvider>();
    final filteredTools = _getFilteredTools(provider.tools);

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
                  'Pratique',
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
                  'Votre bibliothèque de fiches, modèles et simulateurs.',
                  style: textTheme.bodyLarge?.copyWith(
                    color: Colors.grey[800],
                    height: 1.4,
                  ),
                ).animate().fadeIn(delay: 100.ms).slideX(begin: -0.1, end: 0),
                const SizedBox(height: 24),
                // Search Bar
                Container(
                  decoration: BoxDecoration(
                    color: colors.onSurface.withValues(alpha: 0.04),
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(
                        color: colors.onSurface.withValues(alpha: 0.08),
                        width: 1.5),
                  ),
                  child: TextField(
                    controller: _searchController,
                    focusNode: _searchFocusNode,
                    onChanged: (value) {
                      setState(() {
                        _searchQuery = value;
                      });
                    },
                    decoration: InputDecoration(
                      hintText: 'Rechercher un modèle ou une fiche...',
                      hintStyle: textTheme.bodyLarge?.copyWith(
                        color: colors.onSurface.withValues(alpha: 0.5),
                        fontSize: 14.5,
                        fontWeight: FontWeight.w500,
                      ),
                      prefixIcon: Icon(LucideIcons.search,
                          color: colors.onSurface.withValues(alpha: 0.4),
                          size: 20),
                      suffixIcon: _searchQuery.isNotEmpty
                          ? IconButton(
                              icon: Icon(LucideIcons.x,
                                  color:
                                      colors.onSurface.withValues(alpha: 0.5),
                                  size: 20),
                              onPressed: () {
                                _searchController.clear();
                                setState(() {
                                  _searchQuery = '';
                                });
                              },
                            )
                          : null,
                      border: InputBorder.none,
                      contentPadding: const EdgeInsets.symmetric(
                          horizontal: 16, vertical: 14),
                    ),
                  ),
                ).animate().fadeIn(delay: 150.ms).slideX(begin: -0.1, end: 0),
                const SizedBox(height: 24),
              ],
            ),
          ),
        ),

        // Categories / Type de Contenu
        SliverToBoxAdapter(
          child: SizedBox(
            height: 48,
            child: ListView.builder(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              scrollDirection: Axis.horizontal,
              itemCount: _categories.length,
              itemBuilder: (context, index) {
                final cat = _categories[index];
                return GestureDetector(
                  onTap: () {
                    setState(() {
                      _selectedCategory = cat;
                    });
                  },
                  child: _buildCategoryTag(
                    context,
                    cat,
                    isSelected: _selectedCategory == cat,
                  ),
                );
              },
            ),
          ),
        ),

        const SliverToBoxAdapter(child: SizedBox(height: 24)),

        if (provider.isLoading)
          const SliverToBoxAdapter(
            child: Padding(
              padding: EdgeInsets.all(48.0),
              child: Center(child: CircularProgressIndicator()),
            ),
          )
        else if (filteredTools.isEmpty)
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(48.0),
              child: Center(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(LucideIcons.folderOpen,
                        size: 64, color: colors.onSurface.withOpacity(0.2)),
                    const SizedBox(height: 16),
                    Text(
                      _selectedCategory == 'TOUT'
                          ? "Aucun élément trouvé"
                          : "Aucun élément pour cette catégorie",
                      style: textTheme.bodyLarge?.copyWith(
                        color: Colors.grey[800],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          )
        else
          SliverPadding(
            padding: const EdgeInsets.symmetric(horizontal: 24.0),
            sliver: SliverList(
              delegate: SliverChildBuilderDelegate(
                (context, index) {
                  final tool = filteredTools[index];
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 12.0),
                    child: _buildToolCard(context, tool, index),
                  );
                },
                childCount: filteredTools.length,
              ),
            ),
          ),

        const SliverPadding(padding: EdgeInsets.only(bottom: 40)),
      ],
    );
  }

  Widget _buildCategoryTag(BuildContext context, String label,
      {bool isSelected = false}) {
    final colors = Theme.of(context).colorScheme;
    return Container(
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
    );
  }

  Widget _buildToolCard(BuildContext context, Tool tool, int index) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final auth = context.read<AuthStateProvider>();
    final isLocked = tool.isPremium && !auth.isSubscribed;

    final normalizedType = _normalizeType(tool.category);
    final isFichePratique = normalizedType == 'FICHE D\'EXPERT';

    final categoryColor = colors.primary;
    const iconData = LucideIcons.fileText;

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
          Navigator.push(
            context,
            MaterialPageRoute(
                builder: (context) => ToolDetailScreen(tool: tool)),
          );
        }
      },
      behavior: HitTestBehavior.opaque,
      child: Container(
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: BorderRadius.circular(24),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.04),
              blurRadius: 15,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  width: 56,
                  height: 56,
                  decoration: BoxDecoration(
                    color: isLocked
                        ? colors.onSurface.withOpacity(0.05)
                        : categoryColor.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  alignment: Alignment.center,
                  child: Icon(
                    isLocked ? LucideIcons.lock : iconData,
                    color: isLocked
                        ? colors.onSurface.withOpacity(0.3)
                        : categoryColor,
                    size: 28,
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 8, vertical: 4),
                        decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.05),
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Text(
                              normalizedType,
                              style: textTheme.labelSmall?.copyWith(
                                color: colors.onSurface.withOpacity(0.6),
                                fontWeight: FontWeight.w800,
                                letterSpacing: 0.5,
                                fontSize: 9,
                              ),
                            ),
                            if (tool.isPremium) ...[
                              const SizedBox(width: 8),
                              Icon(LucideIcons.crown,
                                  size: 14, color: colors.primary),
                            ]
                          ],
                        ),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        tool.title,
                        style: textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.w800,
                          height: 1.2,
                        ),
                      ),
                      if (tool.description != null &&
                          tool.description!.isNotEmpty) ...[
                        const SizedBox(height: 6),
                        Text(
                          tool.description!,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: textTheme.bodySmall?.copyWith(
                            color: colors.onSurface.withOpacity(0.6),
                            height: 1.4,
                          ),
                        ),
                      ],
                    ],
                  ),
                ),
                const SizedBox(width: 8),
                Icon(LucideIcons.chevronRight,
                    color: colors.onSurface.withOpacity(0.2)),
              ],
            ),
            const SizedBox(height: 16),
            Container(
              padding: const EdgeInsets.only(top: 12),
              decoration: BoxDecoration(
                border: Border(
                    top: BorderSide(color: colors.onSurface.withOpacity(0.06))),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  if (isFichePratique && tool.author != null)
                    Row(
                      children: [
                        Icon(
                          LucideIcons.user,
                          size: 14,
                          color: colors.onSurface.withOpacity(0.5),
                        ),
                        const SizedBox(width: 6),
                        Expanded(
                          child: Text(
                            'Auteur : ${tool.author}',
                            style: textTheme.labelSmall?.copyWith(
                              color: colors.onSurface.withOpacity(0.7),
                              fontWeight: FontWeight.w600,
                              fontSize: 11,
                            ),
                          ),
                        ),
                      ],
                    ),
                  if (!isFichePratique && tool.fileFormat != null)
                    Row(
                      children: [
                        Icon(
                          tool.fileFormat?.toLowerCase() == 'pdf'
                              ? LucideIcons.fileText
                              : tool.fileFormat?.toLowerCase() == 'excel'
                                  ? LucideIcons.sheet
                                  : LucideIcons.fileEdit,
                          size: 14,
                          color: colors.onSurface.withOpacity(0.5),
                        ),
                        const SizedBox(width: 6),
                        Expanded(
                          child: Text(
                            'Format: ${tool.fileFormat!.toUpperCase()}  •  Taille: ${tool.fileSize ?? ""}',
                            style: textTheme.labelSmall?.copyWith(
                              color: colors.onSurface.withOpacity(0.7),
                              fontWeight: FontWeight.w600,
                              fontSize: 11,
                            ),
                          ),
                        ),
                      ],
                    ),
                  const SizedBox(height: 6),
                  Row(
                    children: [
                      Icon(LucideIcons.calendar,
                          size: 14, color: colors.onSurface.withOpacity(0.5)),
                      const SizedBox(width: 6),
                      Expanded(
                        child: Text(
                          isFichePratique
                              ? 'Publié le ${_formatDate(tool.publishedAt)}'
                              : 'Mis à jour le ${_formatDate(tool.publishedAt)}',
                          style: textTheme.labelSmall?.copyWith(
                            color: colors.onSurface.withOpacity(0.6),
                            fontSize: 11,
                          ),
                        ),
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
    )
        .animate()
        .fadeIn(delay: Duration(milliseconds: 100 + (index * 50)))
        .slideY(begin: 0.1, end: 0);
  }
}
