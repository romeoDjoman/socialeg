import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:share_plus/share_plus.dart';
import 'package:scrollable_positioned_list/scrollable_positioned_list.dart';
import '../../../contexts/legal_resource_provider.dart';
import '../../../core/models/legal_models.dart';
import '../../../core/services/user_preferences_service.dart';
import '../../../core/services/analytics_service.dart';
import '../../../contexts/box_provider.dart';
import '../../../core/models/bookmark_item.dart';

String removeDiacritics(String text) {
  const withDia = 'ÀÁÂÃÄÅàáâãäåÒÓÔÕÕÖØòóôõöøÈÉÊËèéêëðÇçÐÌÍÎÏìíîïÙÚÛÜùúûüÑñŠšŸÿýŽž';
  const withoutDia = 'AAAAAAaaaaaaOOOOOOOooooooEEEEeeeeeCcDIIIIiiiiUUUUuuuuNnSsYyyZz';
  for (int i = 0; i < withDia.length; i++) {
    text = text.replaceAll(withDia[i], withoutDia[i]);
  }
  return text;
}

class LegalDocumentReaderScreen extends StatefulWidget {
  final LegalDocument document;
  final String? initialArticleNumber;
  const LegalDocumentReaderScreen({super.key, required this.document, this.initialArticleNumber});

  @override
  State<LegalDocumentReaderScreen> createState() => _LegalDocumentReaderScreenState();
}

class _LegalDocumentReaderScreenState extends State<LegalDocumentReaderScreen> {
  final ItemScrollController _itemScrollController = ItemScrollController();
  final ItemPositionsListener _itemPositionsListener = ItemPositionsListener.create();

  int _currentPage = 0;
  bool _isLoadingMore = false;
  bool _hasMore = true;

  String _searchQuery = '';

  @override
  void initState() {
    super.initState();
    _loadInitialContent();
    _itemPositionsListener.itemPositions.addListener(_onScrollPositionChanged);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
  }

  void _loadInitialContent() async {
    final provider = context.read<LegalResourceProvider>();
    await provider.getTableOfContents(widget.document.id);
    await provider.loadMoreArticles(widget.document.id, page: 0);

    final prefs = context.read<UserPreferencesService>();
    int savedPos = prefs.getReadingPosition(widget.document.id);
    if (savedPos > 0) {
      Future.delayed(const Duration(milliseconds: 500), () {
        if (_itemScrollController.isAttached) {
          _itemScrollController.jumpTo(index: savedPos);
        }
      });
    }

    // Audit 4.4: Increment consultations for App Review prompt
    prefs.incrementConsultations();

    // Audit 4.5: Log Analytics event
    AnalyticsService().logDocumentConsultation(widget.document.id, widget.document.title);

    if (widget.initialArticleNumber != null) {
      _jumpToArticle(widget.initialArticleNumber!);
    }
  }

  void _jumpToArticle(String targetArticleId) {
     final provider = context.read<LegalResourceProvider>();
     final articles = provider.getArticlesForDocument(widget.document.id);
     for (int i = 0; i < articles.length; i++) {
        if (articles[i].id.toString() == targetArticleId) {
           Future.delayed(const Duration(milliseconds: 500), () {
             if (_itemScrollController.isAttached) {
               _itemScrollController.scrollTo(index: i + 1, duration: const Duration(milliseconds: 500), curve: Curves.easeInOut);
             }
           });
           return;
        }
     }
  }

  void _onScrollPositionChanged() {
    final positions = _itemPositionsListener.itemPositions.value;
    if (positions.isEmpty) return;
    
    int minIndex = positions.where((p) => p.itemTrailingEdge > 0).map((p) => p.index).reduce((a, b) => a < b ? a : b);
    context.read<UserPreferencesService>().saveReadingPosition(widget.document.id, minIndex);

    if (positions.any((p) => p.index >= context.read<LegalResourceProvider>().getArticlesForDocument(widget.document.id).length - 2) && !_isLoadingMore && _hasMore) {
      _loadNextPage();
    }
  }

  Future<void> _loadNextPage() async {
    setState(() => _isLoadingMore = true);
    final provider = context.read<LegalResourceProvider>();
    final newArticles = await provider.loadMoreArticles(widget.document.id, page: _currentPage + 1);
    
    if (newArticles.isEmpty) {
      _hasMore = false;
    } else {
      _currentPage++;
    }
    setState(() => _isLoadingMore = false);
  }

  void _jumpToNode(DocumentNode targetNode) {
     final provider = context.read<LegalResourceProvider>();
     final articles = provider.getArticlesForDocument(widget.document.id);
     for (int i = 0; i < articles.length; i++) {
        final path = provider.getNodePath(widget.document.id, articles[i].nodeId);
        if (path.any((n) => n.id == targetNode.id)) {
           Navigator.pop(context); // Close drawer
           _itemScrollController.scrollTo(index: i + 1, duration: const Duration(milliseconds: 500), curve: Curves.easeInOut);
           return;
        }
     }
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<LegalResourceProvider>();
    final prefs = context.watch<UserPreferencesService>();
    final articles = provider.getArticlesForDocument(widget.document.id);

    final bgColor = Theme.of(context).scaffoldBackgroundColor;
    final textColor = Theme.of(context).colorScheme.onSurface;

    return Scaffold(
      backgroundColor: bgColor,
      drawer: _buildTOCDrawer(context, provider),
      appBar: AppBar(
        backgroundColor: bgColor,
        iconTheme: IconThemeData(color: textColor),
        elevation: 0,
        title: Text(
          widget.document.title,
          style: TextStyle(color: textColor, fontSize: 16, fontWeight: FontWeight.bold),
        ),
        actions: [
           if (_searchQuery.isNotEmpty)
             IconButton(
               icon: const Icon(LucideIcons.xCircle),
               tooltip: "Effacer la recherche actuelle",
               onPressed: () => setState(() => _searchQuery = ''),
             ),
           IconButton(
             icon: const Icon(LucideIcons.search),
             tooltip: "Rechercher",
             onPressed: () async {
               final result = await showSearch<Map<String, dynamic>?>(
                 context: context,
                 delegate: LegalSearchDelegate(
                   articles: articles,
                   provider: provider,
                   documentId: widget.document.id,
                   textColor: textColor,
                   bgColor: bgColor,
                 ),
               );
               if (result != null) {
                 setState(() {
                   _searchQuery = result['query'];
                 });
                 // Petit délai pour assurer que le clavier se referme et UI se prépare
                 Future.delayed(const Duration(milliseconds: 100), () {
                    _itemScrollController.scrollTo(
                      index: result['index'] + 1, 
                      duration: const Duration(milliseconds: 500), 
                      curve: Curves.easeInOut
                    );
                 });
               }
             },
           ),
           Consumer<BoxStateProvider>(
             builder: (context, boxProvider, child) {
               final isBookmarked = boxProvider.isBookmarked(
                 widget.document.id,
                 BookmarkType.document,
               );
               return IconButton(
                 icon: Icon(
                   isBookmarked ? LucideIcons.bookmarkCheck : LucideIcons.bookmark,
                   color: isBookmarked ? Theme.of(context).primaryColor : textColor,
                 ),
                 onPressed: () {
                   HapticFeedback.lightImpact();
                   boxProvider.toggleBookmark(
                     BookmarkItem(
                       itemId: widget.document.id,
                       type: BookmarkType.document,
                       title: widget.document.title,
                       subtitle: widget.document.officialSource ?? "Texte Juridique",
                     ),
                   );
                   ScaffoldMessenger.of(context).showSnackBar(
                     SnackBar(
                       content: Text(isBookmarked
                           ? "Retiré de Ma Boîte"
                           : "Ajouté à Ma Boîte"),
                       behavior: SnackBarBehavior.floating,
                       duration: const Duration(seconds: 2),
                     ),
                   );
                 },
               );
             },
           ),
           IconButton(
             icon: const Icon(LucideIcons.settings),
             onPressed: () => _showSettingsSheet(context, prefs),
           ),
        ],
      ),
      body: articles.isEmpty && provider.isLoading
          ? const Center(child: CircularProgressIndicator())
          : articles.isEmpty
              ? Center(child: Text("Aucun article trouvé.", style: TextStyle(color: Colors.grey[800])))
              : ScrollablePositionedList.builder(
                  itemScrollController: _itemScrollController,
                  itemPositionsListener: _itemPositionsListener,
                  itemCount: articles.length + 2,
                  itemBuilder: (context, index) {
                    if (index == 0) {
                      return Padding(
                        padding: const EdgeInsets.only(top: 32, bottom: 64, left: 24, right: 24),
                        child: Text(
                          widget.document.title,
                          textAlign: TextAlign.center,
                          style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold, color: textColor),
                        ),
                      );
                    }
                    int articleIndex = index - 1;
                    if (articleIndex == articles.length) {
                      return _isLoadingMore
                          ? const Padding(padding: EdgeInsets.all(32.0), child: Center(child: CircularProgressIndicator()))
                          : _buildLegalFooter(textColor);
                    }

                    final article = articles[articleIndex];
                    final previousPath = articleIndex > 0 
                        ? provider.getNodePath(widget.document.id, articles[articleIndex - 1].nodeId) 
                        : <DocumentNode>[];
                    final currentPath = provider.getNodePath(widget.document.id, article.nodeId);
                    
                    final headers = _buildHierarchyDiff(previousPath, currentPath, textColor);

                    return Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        if (headers.isNotEmpty) ...headers,
                        _buildArticleItem(article, textColor, prefs),
                      ],
                    );
                  },
                ),
    );
  }

  List<Widget> _buildHierarchyDiff(List<DocumentNode> previousPath, List<DocumentNode> currentPath, Color textColor) {
    final List<Widget> headers = [];
    for (int i = 0; i < currentPath.length; i++) {
      final currentNode = currentPath[i];
      final bool isDifferent = i >= previousPath.length || previousPath[i].id != currentNode.id;
      if (isDifferent) {
        headers.add(_buildHierarchyHeader(currentNode, textColor));
      }
    }
    return headers;
  }

  Widget _buildHierarchyHeader(DocumentNode node, Color textColor) {
    final isLivre = node.levelType == 'LIVRE';
    final isTitre = node.levelType == 'TITRE';

    return Container(
      padding: EdgeInsets.only(
        top: isLivre ? 64 : (isTitre ? 48 : 32),
        bottom: isLivre ? 32 : 16,
        left: 24,
        right: 24,
      ),
      alignment: isLivre || isTitre ? Alignment.center : Alignment.centerLeft,
      child: Column(
        children: [
          if (isLivre) ...[
            Divider(color: textColor.withOpacity(0.2), thickness: 1),
            const SizedBox(height: 24),
          ],
          Text(
            node.title.toUpperCase(),
            textAlign: isLivre || isTitre ? TextAlign.center : TextAlign.left,
            style: TextStyle(
              color: textColor,
              fontSize: isLivre ? 24 : (isTitre ? 20 : 18),
              fontWeight: FontWeight.bold,
              letterSpacing: isLivre ? 2 : 1.2,
            ),
          ),
          if (isLivre) ...[
            const SizedBox(height: 24),
            Divider(color: textColor.withOpacity(0.2), thickness: 1),
          ],
        ],
      ).animate().fadeIn(),
    );
  }

  Widget _buildHighlightedText(String text, TextStyle baseStyle) {
    if (_searchQuery.isEmpty) {
      return Text(text, style: baseStyle);
    }
    
    final String lowerQuery = removeDiacritics(_searchQuery).toLowerCase().trim();
    final String lowerText = removeDiacritics(text).toLowerCase();
    
    if (lowerQuery.isEmpty) return Text(text, style: baseStyle);

    List<TextSpan> spans = [];
    int start = 0;
    
    while(true) {
      final int index = lowerText.indexOf(lowerQuery, start);
      if (index < 0) {
        spans.add(TextSpan(text: text.substring(start), style: baseStyle));
        break;
      }
      if (index > start) {
        spans.add(TextSpan(text: text.substring(start, index), style: baseStyle));
      }
      spans.add(TextSpan(
        text: text.substring(index, index + lowerQuery.length),
        style: baseStyle.copyWith(backgroundColor: Colors.yellow.withOpacity(0.5), color: Colors.black),
      ));
      start = index + lowerQuery.length;
    }
    
    return SelectableText.rich(TextSpan(children: spans));
  }

  Widget _buildArticleItem(LegalArticle article, Color textColor, UserPreferencesService prefs) {
    final bool isBookmarked = prefs.isBookmarked(article.id);
    
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 24),
      decoration: isBookmarked ? BoxDecoration(
        color: Theme.of(context).primaryColor.withOpacity(0.05),
        border: Border(left: BorderSide(color: Theme.of(context).primaryColor, width: 4))
      ) : null,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              if (isBookmarked) ...[
                Icon(LucideIcons.bookmark, size: 16, color: Theme.of(context).primaryColor),
                const SizedBox(width: 8),
              ],
              Text(
                article.number,
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.bold,
                  color: Theme.of(context).primaryColor,
                ),
              ),
              if (article.title.isNotEmpty) ...[
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    "— ${article.title}",
                    style: TextStyle(
                      fontSize: 16,
                      fontStyle: FontStyle.italic,
                      color: Colors.grey[800],
                    ),
                  ),
                ),
              ],
            ],
          ),
          if (article.excerpt != null && article.excerpt!.isNotEmpty) ...[
            const SizedBox(height: 12),
            Container(
              padding: const EdgeInsets.only(left: 12),
              decoration: BoxDecoration(
                border: Border(left: BorderSide(color: Theme.of(context).primaryColor, width: 3)),
              ),
              child: _buildHighlightedText(
                article.excerpt!,
                TextStyle(
                  fontSize: prefs.fontSize * 0.9,
                  fontStyle: FontStyle.italic,
                  color: Colors.grey[800],
                )
              ),
            ),
          ],
          const SizedBox(height: 16),
          _buildHighlightedText(
            article.content,
            TextStyle(
              fontSize: prefs.fontSize,
              height: 1.8,
              color: textColor,
              fontFamily: 'Lora',
            ),
          ),
          const SizedBox(height: 16),
          Align(
            alignment: Alignment.centerRight,
            child: PopupMenuButton<String>(
              icon: Icon(LucideIcons.moreHorizontal, color: textColor.withOpacity(0.4), size: 20),
              onSelected: (value) async {
                if (value == 'bookmark') {
                  prefs.toggleBookmark(article.id);
                } else if (value == 'copy') {
                  final textToCopy = "${article.number} ${article.title.isNotEmpty ? '- ${article.title}' : ''}\n\n${article.content}\n\nSource: ${widget.document.title}, Application Socialeg";
                  await Clipboard.setData(ClipboardData(text: textToCopy));
                  if (mounted) {
                    ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Article copié dans le presse-papier.")));
                  }
                } else if (value == 'share') {
                  Share.share("${article.number} ${article.title.isNotEmpty ? '- ${article.title}' : ''}\n\n${article.content}\n\nSource: ${widget.document.title}, Application Socialeg");
                }
              },
              itemBuilder: (context) => [
                PopupMenuItem(value: 'bookmark', child: Text(isBookmarked ? 'Retirer le signet' : 'Mémoriser')),
                const PopupMenuItem(value: 'copy', child: Text('Copier le texte')),
                const PopupMenuItem(value: 'share', child: Text('Partager')),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildLegalFooter(Color textColor) {
    return Container(
      padding: const EdgeInsets.fromLTRB(24, 64, 24, 80),
      child: Column(
        children: [
          const Divider(),
          const SizedBox(height: 32),
          Text(
            "Source : Journal Officiel de la République de Côte d'Ivoire",
            textAlign: TextAlign.center,
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.bold,
              color: Colors.grey[800],
            ),
          ),
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: textColor.withOpacity(0.03),
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: textColor.withOpacity(0.05)),
            ),
            child: Text(
              "AVERTISSEMENT : Les informations contenues dans cette application sont fournies à titre indicatif et documentaire. Socialeg ne remplace en aucun cas le conseil personnalisé d'un avocat ou d'un professionnel du droit.",
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 11,
                fontStyle: FontStyle.italic,
                height: 1.5,
                color: Colors.grey[800],
              ),
            ),
          ),
          const SizedBox(height: 32),
          Text(
            "Dernière mise à jour : Récemment",
            style: TextStyle(fontSize: 10, color: Colors.grey[800]),
          ),
        ],
      ),
    );
  }

  Widget _buildTOCDrawer(BuildContext context, LegalResourceProvider provider) {
    return Drawer(
      child: Column(
        children: [
          DrawerHeader(
            decoration: BoxDecoration(
              color: Theme.of(context).primaryColor.withOpacity(0.1),
            ),
            child: Row(
              children: [
                Icon(LucideIcons.list, color: Theme.of(context).primaryColor),
                const SizedBox(width: 12),
                const Text(
                  "Table des matières",
                  style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                ),
              ],
            ),
          ),
          Expanded(
            child: FutureBuilder<List<DocumentNode>>(
              future: provider.getTableOfContents(widget.document.id),
              builder: (context, snapshot) {
                if (snapshot.connectionState == ConnectionState.waiting) {
                  return const Center(child: CircularProgressIndicator());
                }
                final flatNodes = snapshot.data ?? [];
                
                // Construire l'arbre à partir de la liste plate
                final Map<int, DocumentNode> nodeMap = {for (var n in flatNodes) n.id: n};
                final List<DocumentNode> tree = [];
                
                // Nettoyer les enfants pour éviter les doublons en cas de re-rendu
                for (var node in flatNodes) {
                  if (node.children.isNotEmpty) {
                    node.children.clear();
                  }
                }

                for (var node in flatNodes) {
                  if (node.parentNodeId != null && nodeMap.containsKey(node.parentNodeId)) {
                    nodeMap[node.parentNodeId]!.children.add(node);
                  } else {
                    tree.add(node);
                  }
                }

                return ListView.builder(
                  itemCount: tree.length,
                  itemBuilder: (context, index) {
                    return _buildNodeTile(context, tree[index], 0);
                  },
                );
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildNodeTile(BuildContext context, DocumentNode node, int depth) {
    final hasChildren = node.children.isNotEmpty;
    // L'indentation augmente avec la profondeur
    final indent = depth * 16.0;
    
    final isTopLevel = node.levelType == 'LIVRE' || node.levelType == 'TITRE';
    
    final titleWidget = Text(
      node.title,
      style: TextStyle(
        fontSize: isTopLevel ? 14 : 13,
        fontWeight: isTopLevel ? FontWeight.bold : (node.levelType == 'CHAPITRE' ? FontWeight.w600 : FontWeight.normal),
        color: isTopLevel ? Theme.of(context).primaryColor : null,
      ),
    );

    if (hasChildren) {
      return Padding(
        padding: EdgeInsets.only(left: indent),
        child: ExpansionTile(
          tilePadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 0),
          title: titleWidget,
          children: node.children.map((child) => _buildNodeTile(context, child, depth + 1)).toList(),
        ),
      );
    } else {
      return Padding(
        padding: EdgeInsets.only(left: indent),
        child: ListTile(
          dense: true,
          contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 0),
          title: titleWidget,
          onTap: () => _jumpToNode(node),
        ),
      );
    }
  }

  void _showSettingsSheet(BuildContext context, UserPreferencesService prefs) {
    showModalBottomSheet(
      context: context,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(32)),
      ),
      builder: (context) {
        return StatefulBuilder(builder: (context, setModalState) {
          return Container(
            padding: const EdgeInsets.all(32),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text("Confort de lecture",
                    style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
                const SizedBox(height: 24),
                const Text("Taille du texte", style: TextStyle(fontWeight: FontWeight.w500)),
                Slider(
                  value: prefs.fontSize,
                  min: 14,
                  max: 30,
                  onChanged: (val) {
                    prefs.setFontSize(val);
                    setModalState(() {});
                  },
                ),
                const SizedBox(height: 16),
                const Text("Thème", style: TextStyle(fontWeight: FontWeight.w500)),
                const SizedBox(height: 12),
                Row(
                  children: [
                    _buildThemeChoice(Colors.white, const Color(0xFF111827), "Clair", !prefs.isDarkMode, () {
                      if (prefs.isDarkMode) prefs.toggleDarkMode();
                      setModalState(() {});
                    }),
                    const SizedBox(width: 16),
                    _buildThemeChoice(const Color(0xFF18181B), Colors.white, "Sombre", prefs.isDarkMode, () {
                      if (!prefs.isDarkMode) prefs.toggleDarkMode();
                      setModalState(() {});
                    }),
                  ],
                ),
              ],
            ),
          );
        });
      },
    );
  }

  Widget _buildThemeChoice(Color bg, Color text, String label, bool isSelected, VoidCallback onTap) {
    return GestureDetector(
      onTap: onTap,
      child: Column(
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: bg,
              shape: BoxShape.circle,
              border: Border.all(color: isSelected ? Theme.of(context).primaryColor : Colors.grey.withOpacity(0.3), width: isSelected ? 3 : 1),
            ),
          ),
          const SizedBox(height: 8),
          Text(label, style: const TextStyle(fontSize: 12)),
        ],
      ),
    );
  }
}

class LegalSearchDelegate extends SearchDelegate<Map<String, dynamic>?> {
  final List<LegalArticle> articles;
  final LegalResourceProvider provider;
  final int documentId;
  final Color textColor;
  final Color bgColor;

  LegalSearchDelegate({
    required this.articles,
    required this.provider,
    required this.documentId,
    required this.textColor,
    required this.bgColor,
  }) : super(
          searchFieldLabel: "Ex: Art 14, travail, contrat...",
        );

  @override
  ThemeData appBarTheme(BuildContext context) {
    final ThemeData theme = Theme.of(context);
    return theme.copyWith(
      appBarTheme: theme.appBarTheme.copyWith(
        backgroundColor: bgColor,
        iconTheme: IconThemeData(color: textColor),
        elevation: 0,
      ),
      inputDecorationTheme: const InputDecorationTheme(
        border: InputBorder.none,
      ),
      textTheme: theme.textTheme.copyWith(
        titleLarge: TextStyle(color: textColor, fontSize: 16),
      ),
    );
  }

  @override
  List<Widget> buildActions(BuildContext context) {
    return [
      if (query.isNotEmpty)
        IconButton(
          icon: Icon(LucideIcons.x, color: textColor),
          onPressed: () {
            query = '';
          },
        )
    ];
  }

  @override
  Widget buildLeading(BuildContext context) {
    return IconButton(
      icon: Icon(LucideIcons.arrowLeft, color: textColor),
      onPressed: () {
        close(context, null);
      },
    );
  }

  @override
  Widget buildResults(BuildContext context) => _buildSearchResults(context);

  @override
  Widget buildSuggestions(BuildContext context) => _buildSearchResults(context);

  Widget _buildSearchResults(BuildContext context) {
    if (query.trim().isEmpty) return Container(color: bgColor);

    final String normalizedQuery = removeDiacritics(query).toLowerCase().trim();
    final List<Map<String, dynamic>> results = [];

    for (int i = 0; i < articles.length; i++) {
       final article = articles[i];
       final String nTitle = removeDiacritics(article.title).toLowerCase();
       final String nNumber = removeDiacritics(article.number).toLowerCase();
       final String nContent = removeDiacritics(article.content).toLowerCase();

       if (nTitle.contains(normalizedQuery) || nNumber.contains(normalizedQuery) || nContent.contains(normalizedQuery)) {
          results.add({'index': i, 'article': article});
       }
    }

    if (results.isEmpty) {
      return Container(
        color: bgColor,
        child: Center(
          child: Text(
            "Aucun résultat trouvé pour « $query »",
            style: TextStyle(color: Colors.grey[800]),
          ),
        ),
      );
    }

    return Container(
      color: bgColor,
      child: ListView.separated(
        itemCount: results.length,
        separatorBuilder: (_, __) => Divider(color: textColor.withOpacity(0.1)),
        itemBuilder: (context, index) {
          final res = results[index];
          final article = res['article'] as LegalArticle;
          final actualIndex = res['index'] as int;

          final path = provider.getNodePath(documentId, article.nodeId);
          // Show the last two meaningful parents max
          final pathElements = path.map((n) => n.title).toList();
          final displayPath = pathElements.length > 2 
            ? "${pathElements[pathElements.length - 2]} > ${pathElements.last}" 
            : pathElements.join(" > ");
          
          String snippet = article.content;
          final String nContent = removeDiacritics(snippet).toLowerCase();
          int matchIdx = nContent.indexOf(normalizedQuery);
          if (matchIdx >= 0) {
             int start = (matchIdx - 40).clamp(0, snippet.length);
             int end = (matchIdx + normalizedQuery.length + 40).clamp(0, snippet.length);
             snippet = "${start > 0 ? '...' : ''}${snippet.substring(start, end)}${end < snippet.length ? '...' : ''}";
          } else {
             snippet = snippet.length > 80 ? "${snippet.substring(0, 80)}..." : snippet;
          }

          return ListTile(
            contentPadding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
            title: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (displayPath.isNotEmpty)
                   Text(
                     displayPath,
                     style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: Theme.of(context).primaryColor),
                   ),
                const SizedBox(height: 4),
                Text(
                  "${article.number} ${article.title.isNotEmpty ? '- ${article.title}' : ''}",
                  style: TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: textColor),
                ),
              ],
            ),
            subtitle: Padding(
              padding: const EdgeInsets.only(top: 6),
              child: _buildHighlightedSnippet(snippet, TextStyle(fontSize: 12, color: Colors.grey[800]), query),
            ),
            onTap: () {
              close(context, {'index': actualIndex, 'query': query});
            },
          );
        },
      ),
    );
  }

  Widget _buildHighlightedSnippet(String text, TextStyle baseStyle, String searchQuery) {
    final String lowerQuery = removeDiacritics(searchQuery).toLowerCase().trim();
    if (lowerQuery.isEmpty) return Text(text, style: baseStyle);
    
    final String lowerText = removeDiacritics(text).toLowerCase();
    
    List<TextSpan> spans = [];
    int start = 0;
    
    while(true) {
      final int index = lowerText.indexOf(lowerQuery, start);
      if (index < 0) {
        spans.add(TextSpan(text: text.substring(start), style: baseStyle));
        break;
      }
      if (index > start) {
        spans.add(TextSpan(text: text.substring(start, index), style: baseStyle));
      }
      spans.add(TextSpan(
        text: text.substring(index, index + lowerQuery.length),
        style: baseStyle.copyWith(backgroundColor: Colors.yellow.withOpacity(0.4), color: Colors.black, fontWeight: FontWeight.bold),
      ));
      start = index + lowerQuery.length;
    }
    
    return RichText(text: TextSpan(children: spans));
  }
}
