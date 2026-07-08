import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:intl/intl.dart';
import '../../contexts/box_provider.dart';
import '../../core/models/bookmark_item.dart';
import '../../core/services/user_preferences_service.dart';
import '../../contexts/legal_resource_provider.dart';
import '../../contexts/news_provider.dart';
import '../../contexts/analysis_provider.dart';
import '../../contexts/tools_provider.dart';
import 'legal/interactive_document_reader_screen.dart';
import 'details/news_detail_screen.dart';
import 'analyses/analysis_reader_screen.dart';
import 'tools/tool_detail_screen.dart';

class BoxScreen extends StatefulWidget {
  const BoxScreen({super.key});

  @override
  State<BoxScreen> createState() => _BoxScreenState();
}

class _BoxScreenState extends State<BoxScreen> with SingleTickerProviderStateMixin {
  late TabController _tabController;
  final List<BookmarkType?> _tabs = [
    null,
    BookmarkType.article,
    BookmarkType.document,
    BookmarkType.news,
    BookmarkType.analysis,
    BookmarkType.magazine,
    BookmarkType.tool
  ];

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: _tabs.length, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  String _getTabLabel(BookmarkType? type) {
    if (type == null) return "Tout";
    switch (type) {
      case BookmarkType.article: return "Articles";
      case BookmarkType.document: return "Documents";
      case BookmarkType.news: return "Actualités";
      case BookmarkType.analysis: return "Analyses";
      case BookmarkType.magazine: return "Revues";
      case BookmarkType.tool: return "Outils";
    }
  }

  IconData _getIconForType(BookmarkType type) {
    switch (type) {
      case BookmarkType.article: return LucideIcons.fileText;
      case BookmarkType.document: return LucideIcons.bookOpen;
      case BookmarkType.news: return LucideIcons.newspaper;
      case BookmarkType.analysis: return LucideIcons.barChart2;
      case BookmarkType.magazine: return LucideIcons.feather;
      case BookmarkType.tool: return LucideIcons.briefcase;
    }
  }

  Color _getColorForType(BookmarkType type, BuildContext context) {
    final isDark = context.read<UserPreferencesService>().isDarkMode;
    switch (type) {
      case BookmarkType.article: return isDark ? Colors.blue.shade300 : Colors.blue.shade700;
      case BookmarkType.document: return isDark ? Colors.indigo.shade300 : Colors.indigo.shade700;
      case BookmarkType.news: return isDark ? Colors.green.shade300 : Colors.green.shade700;
      case BookmarkType.analysis: return isDark ? Colors.purple.shade300 : Colors.purple.shade700;
      case BookmarkType.magazine: return isDark ? Colors.pink.shade300 : Colors.pink.shade700;
      case BookmarkType.tool: return isDark ? Colors.orange.shade300 : Colors.orange.shade700;
    }
  }

  void _navigateToItem(BuildContext context, BookmarkItem item) {
    switch (item.type) {
      case BookmarkType.article:
      case BookmarkType.document:
        final doc = context.read<LegalResourceProvider>().getDocumentById(item.itemId);
        if (doc != null) {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (_) => InteractiveDocumentReaderScreen(document: doc),
            ),
          );
        } else {
          ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Document introuvable')));
        }
        break;
      case BookmarkType.news:
        final newsItem = context.read<NewsProvider>().getNewsById(item.itemId);
        if (newsItem != null) {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (_) => NewsDetailScreen(news: newsItem),
            ),
          );
        } else {
          ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Actualité introuvable')));
        }
        break;
      case BookmarkType.analysis:
        final analysis = context.read<AnalysisProvider>().getAnalysisById(item.itemId);
        if (analysis != null) {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (_) => AnalysisReaderScreen(analysis: analysis),
            ),
          );
        } else {
          ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Analyse introuvable')));
        }
        break;
      case BookmarkType.magazine:
        // Assuming Magazine Provider can fetch it, or it will be opened as PDF
        // Need to import magazine_provider maybe? Wait, where is MagazineProvider?
        // Wait, for now we will just show a snackbar if we don't have the screen
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Ouverture de la revue bientôt disponible')));
        break;
      case BookmarkType.tool:
        final tool = context.read<ToolsProvider>().getToolById(item.itemId);
        if (tool != null) {
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (_) => ToolDetailScreen(tool: tool),
            ),
          );
        } else {
          ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Outil introuvable')));
        }
        break;
    }
  }

  @override
  Widget build(BuildContext context) {
    final prefs = context.watch<UserPreferencesService>();
    final bgColor = prefs.isDarkMode ? const Color(0xFF0F172A) : Colors.grey[50]!;
    final textColor = prefs.isDarkMode ? const Color(0xFFF1F5F9) : const Color(0xFF1E293B);
    final accentColor = Theme.of(context).primaryColor;

    return Scaffold(
      backgroundColor: bgColor,
      appBar: AppBar(
        backgroundColor: bgColor,
        elevation: 0,
        title: Text(
          "Ma Boîte",
          style: GoogleFonts.outfit(
            color: textColor,
            fontSize: 24,
            fontWeight: FontWeight.bold,
          ),
        ),
        bottom: TabBar(
          controller: _tabController,
          isScrollable: true,
          labelColor: accentColor,
          unselectedLabelColor: textColor.withOpacity(0.5),
          indicatorColor: accentColor,
          dividerColor: Colors.transparent,
          tabs: _tabs.map((t) => Tab(text: _getTabLabel(t))).toList(),
        ),
      ),
      body: Consumer<BoxStateProvider>(
        builder: (context, boxState, child) {
          if (boxState.isLoading) {
            return const Center(child: CircularProgressIndicator());
          }

          final bookmarks = boxState.bookmarks;

          if (bookmarks.isEmpty) {
            return Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(LucideIcons.packageOpen, size: 80, color: textColor.withOpacity(0.2)),
                  const SizedBox(height: 24),
                  Text(
                    "Votre boîte est vide",
                    style: TextStyle(color: textColor, fontSize: 20, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    "Sauvegardez vos ressources\npour les retrouver ici.",
                    textAlign: TextAlign.center,
                    style: TextStyle(color: textColor.withOpacity(0.6), fontSize: 16),
                  ),
                ],
              ),
            );
          }

          return TabBarView(
            controller: _tabController,
            children: _tabs.map((type) {
              final filtered = type == null
                  ? bookmarks
                  : bookmarks.where((b) => b.type == type).toList();

              if (filtered.isEmpty) {
                return Center(
                  child: Text(
                    "Aucun élément dans cette catégorie",
                    style: TextStyle(color: textColor.withOpacity(0.5)),
                  ),
                );
              }

              return ListView.builder(
                padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 16),
                itemCount: filtered.length,
                itemBuilder: (context, index) {
                  final item = filtered[index];
                  final itemColor = _getColorForType(item.type, context);

                  return Container(
                    margin: const EdgeInsets.only(bottom: 12),
                    decoration: BoxDecoration(
                      color: prefs.isDarkMode ? const Color(0xFF1E293B) : Colors.white,
                      borderRadius: BorderRadius.circular(16),
                      boxShadow: [
                        BoxShadow(
                          color: Colors.black.withOpacity(0.02),
                          blurRadius: 10,
                          offset: const Offset(0, 4),
                        ),
                      ],
                    ),
                    child: Material(
                      color: Colors.transparent,
                      borderRadius: BorderRadius.circular(16),
                      child: InkWell(
                        borderRadius: BorderRadius.circular(16),
                        onTap: () => _navigateToItem(context, item),
                        child: Padding(
                          padding: const EdgeInsets.all(16.0),
                          child: Row(
                            children: [
                              Container(
                                padding: const EdgeInsets.all(12),
                                decoration: BoxDecoration(
                                  color: itemColor.withOpacity(0.1),
                                  borderRadius: BorderRadius.circular(12),
                                ),
                                child: Icon(_getIconForType(item.type), color: itemColor),
                              ),
                              const SizedBox(width: 16),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      item.title,
                                      style: TextStyle(
                                        color: textColor,
                                        fontWeight: FontWeight.bold,
                                        fontSize: 16,
                                      ),
                                      maxLines: 2,
                                      overflow: TextOverflow.ellipsis,
                                    ),
                                    const SizedBox(height: 4),
                                    Row(
                                      children: [
                                        Expanded(
                                          child: Text(
                                            item.subtitle,
                                            style: TextStyle(
                                              color: textColor.withOpacity(0.6),
                                              fontSize: 12,
                                            ),
                                            maxLines: 1,
                                            overflow: TextOverflow.ellipsis,
                                          ),
                                        ),
                                        const SizedBox(width: 8),
                                        Text(
                                          DateFormat('dd/MM/yyyy').format(item.dateAdded),
                                          style: TextStyle(
                                            color: textColor.withOpacity(0.4),
                                            fontSize: 10,
                                          ),
                                        ),
                                      ],
                                    ),
                                  ],
                                ),
                              ),
                              const SizedBox(width: 8),
                              IconButton(
                                icon: Icon(LucideIcons.x, color: textColor.withOpacity(0.3)),
                                onPressed: () {
                                  boxState.removeBookmark(item.id);
                                  ScaffoldMessenger.of(context).showSnackBar(
                                    const SnackBar(content: Text('Retiré de Ma Boîte')),
                                  );
                                },
                              ),
                            ],
                          ),
                        ),
                      ),
                    ),
                  );
                },
              );
            }).toList(),
          );
        },
      ),
    );
  }
}
