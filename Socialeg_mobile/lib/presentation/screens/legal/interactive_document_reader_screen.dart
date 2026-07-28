import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'package:flutter_html/flutter_html.dart';
import 'package:share_plus/share_plus.dart';
import 'package:flutter/services.dart';
import 'package:scrollable_positioned_list/scrollable_positioned_list.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:flutter_animate/flutter_animate.dart';

import '../../../contexts/legal_resource_provider.dart';
import '../../../core/models/legal_models.dart';
import '../../../core/services/user_preferences_service.dart';
import '../../../core/services/analytics_service.dart';
import '../../../core/services/legal_resource_service.dart';
import '../../../contexts/box_provider.dart';
import '../../../core/models/bookmark_item.dart';
import '../../components/reader_settings_sheet.dart';
import '../../components/offline_download_button.dart';

class InteractiveDocumentReaderScreen extends StatefulWidget {
  final LegalDocument document;
  final String? initialArticleNumber;

  const InteractiveDocumentReaderScreen({
    super.key,
    required this.document,
    this.initialArticleNumber,
  });

  @override
  State<InteractiveDocumentReaderScreen> createState() =>
      _InteractiveDocumentReaderScreenState();
}

class _InteractiveDocumentReaderScreenState
    extends State<InteractiveDocumentReaderScreen> {
  final GlobalKey<ScaffoldState> _scaffoldKey = GlobalKey<ScaffoldState>();
  final ItemScrollController _itemScrollController = ItemScrollController();
  final ItemPositionsListener _itemPositionsListener =
      ItemPositionsListener.create();

  final TextEditingController _searchController = TextEditingController();
  bool _isSearching = false;
  List<int> _searchResults = [];
  int _currentSearchIndex = -1;

  // Search Filters
  bool _filterArticles = true;
  bool _filterTitles = true;
  bool _filterSections = true;

  StructureDocumentModel? _currentNode;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      final provider = context.read<LegalResourceProvider>();
      await provider.loadInteractiveDocument(widget.document);
      context
          .read<UserPreferencesService>()
          .addToHistory(widget.document.id, widget.document.title);

      if (widget.initialArticleNumber != null) {
        _jumpToArticle(widget.initialArticleNumber!);
      }

      // Audit 4.4 & 4.5: Analytics and Review Prompt logic
      context.read<UserPreferencesService>().incrementConsultations();
      AnalyticsService()
          .logDocumentConsultation(widget.document.id, widget.document.title);
    });

    _itemPositionsListener.itemPositions.addListener(_onScroll);
  }

  @override
  void dispose() {
    _itemPositionsListener.itemPositions.removeListener(_onScroll);
    _searchController.dispose();
    super.dispose();
  }

  void _onScroll() {
    final positions = _itemPositionsListener.itemPositions.value;
    if (positions.isEmpty) return;

    final firstVisibleIndex = positions
        .where((pos) => pos.itemLeadingEdge >= 0)
        .map((pos) => pos.index)
        .fold<int>(9999, (prev, curr) => curr < prev ? curr : prev);

    if (firstVisibleIndex == 9999) return;

    final provider = context.read<LegalResourceProvider>();
    if (firstVisibleIndex > 0 && firstVisibleIndex <= provider.flattenedDocument.length) {
      final item = provider.flattenedDocument[firstVisibleIndex - 1];
      if (item is StructureDocumentModel) {
        if (_currentNode?.id != item.id) {
          setState(() => _currentNode = item);
        }
      } else if (item is ArticleJuridiqueModel) {
        // Find parent node if possible
        // (This logic depends on how flattenedDocument is structured)
      }
    }
  }

  void _onNodeSelected(StructureDocumentModel node) {
    final provider = context.read<LegalResourceProvider>();
    provider.selectNode(node.id);

    final index = provider.flattenedDocument.indexOf(node);
    if (index != -1 && _itemScrollController.isAttached) {
      _itemScrollController.scrollTo(
        index: index + 1,
        duration: const Duration(milliseconds: 400),
        curve: Curves.fastOutSlowIn,
      );
    }

    if (MediaQuery.of(context).size.width < 1000 &&
        _scaffoldKey.currentState?.isDrawerOpen == true) {
      Navigator.of(context).pop();
    }
  }

  void _handleSearch(String query, {bool shouldScroll = false}) {
    if (query.isEmpty) {
      setState(() {
        _searchResults = [];
        _currentSearchIndex = -1;
      });
      return;
    }

    final provider = context.read<LegalResourceProvider>();
    final List<int> results = [];

    for (int i = 0; i < provider.flattenedDocument.length; i++) {
      final item = provider.flattenedDocument[i];
      bool matches = false;

      if (item is ArticleJuridiqueModel && _filterArticles) {
        if (item.number.toLowerCase().contains(query.toLowerCase()) ||
            item.content.toLowerCase().contains(query.toLowerCase()) ||
            (_filterTitles &&
                item.title.toLowerCase().contains(query.toLowerCase()))) {
          matches = true;
        }
      } else if (item is StructureDocumentModel && _filterSections) {
        if (item.title.toLowerCase().contains(query.toLowerCase())) {
          matches = true;
        }
      }

      if (matches) results.add(i);
    }

    setState(() {
      _searchResults = results;
      _currentSearchIndex = results.isNotEmpty ? 0 : -1;
    });

    if (shouldScroll && results.isNotEmpty) {
      _jumpToSearchResult(0);
    }
  }

  Future<void> _exportDocument(String format) async {
    final scaffoldMessenger = ScaffoldMessenger.of(context);
    scaffoldMessenger.showSnackBar(
      SnackBar(
        content: Text("Génération du ${format.toUpperCase()} en cours..."),
        duration: const Duration(seconds: 3),
      ),
    );

    try {
      final service = LegalResourceService();
      final filePath = await service.exportDocument(widget.document.id, format);
      
      scaffoldMessenger.showSnackBar(
        SnackBar(
          content: Text("${format.toUpperCase()} généré avec succès !"),
          backgroundColor: Colors.green,
          duration: const Duration(seconds: 2),
        ),
      );
      
      await Share.shareXFiles([XFile(filePath)], text: "Voici le document ${widget.document.title}");
    } catch (e) {
      scaffoldMessenger.showSnackBar(
        SnackBar(
          content: Text("Erreur lors de l'exportation: ${e.toString()}"),
          backgroundColor: Colors.red,
        ),
      );
    }
  }

  void _jumpToArticle(String number) {
    final provider = context.read<LegalResourceProvider>();
    final index = provider.flattenedDocument.indexWhere((item) {
      if (item is ArticleJuridiqueModel) {
        return item.number.replaceAll(' ', '').toLowerCase() ==
            number.replaceAll(' ', '').toLowerCase();
      }
      return false;
    });

    if (index != -1 && _itemScrollController.isAttached) {
      _itemScrollController.scrollTo(
        index: index + 1,
        duration: const Duration(seconds: 1),
        curve: Curves.fastOutSlowIn,
      );
    }
  }

  void _jumpToSearchResult(int index) {
    if (index < 0 || index >= _searchResults.length) return;
    _itemScrollController.scrollTo(
      index: _searchResults[index] + 1,
      duration: const Duration(milliseconds: 300),
      curve: Curves.easeInOut,
    );
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<LegalResourceProvider>();
    final prefs = context.watch<UserPreferencesService>();
    final isLargeScreen = MediaQuery.of(context).size.width >= 1000;

    final bgColor = prefs.readerThemeMode == 'sepia'
        ? const Color(0xFFFBF0D9)
        : (prefs.isDarkMode ? const Color(0xFF0F172A) : Colors.white);
    final textColor = prefs.readerThemeMode == 'sepia'
        ? const Color(0xFF5F4B32)
        : (prefs.isDarkMode ? const Color(0xFFF1F5F9) : const Color(0xFF1E293B));
    final accentColor = Theme.of(context).primaryColor;

    return Scaffold(
      key: _scaffoldKey,
      backgroundColor: bgColor,
      appBar: _buildAppBar(
          context, provider, prefs, textColor, bgColor, accentColor),
      drawer: isLargeScreen
          ? null
          : Drawer(
              child: _buildSidebar(
                  provider, prefs, textColor, bgColor, accentColor)),
      body: Stack(
        children: [
          Row(
            children: [
              if (isLargeScreen) ...[
                Container(
                  width: 320,
                  decoration: BoxDecoration(
                    border: Border(
                        right: BorderSide(color: textColor.withOpacity(0.05))),
                  ),
                  child: _buildSidebar(
                      provider, prefs, textColor, bgColor, accentColor),
                ),
              ],
              Expanded(
                child: Column(
                  children: [
                    _buildBreadcrumbs(textColor, accentColor),
                    Expanded(
                      child: Center(
                        child: Container(
                          constraints: BoxConstraints(
                              maxWidth: 900 * prefs.columnWidthFactor),
                          child: _buildReadingPane(
                              provider, textColor, bgColor, prefs, accentColor),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
          if (_isSearching && _searchResults.isNotEmpty)
            _buildSearchOverlay(accentColor, textColor),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        mini: true,
        backgroundColor: accentColor,
        child: const Icon(LucideIcons.list, color: Colors.white),
        onPressed: () => _scaffoldKey.currentState?.openDrawer(),
      ),
    );
  }

  PreferredSizeWidget _buildAppBar(
      BuildContext context,
      LegalResourceProvider provider,
      UserPreferencesService prefs,
      Color textColor,
      Color bgColor,
      Color accentColor) {
    return AppBar(
      backgroundColor: bgColor,
      elevation: 0,
      centerTitle: false,
      leading: _isSearching
          ? IconButton(
              icon: const Icon(LucideIcons.arrowLeft),
              onPressed: () {
                _searchController.clear();
                _handleSearch('', shouldScroll: false);
                setState(() => _isSearching = false);
              })
          : IconButton(
              icon: const Icon(LucideIcons.arrowLeft),
              onPressed: () => Navigator.of(context).pop(),
            ),
      title: _isSearching
          ? TextField(
              controller: _searchController,
              autofocus: true,
              style: TextStyle(color: textColor),
              decoration: const InputDecoration(
                  hintText: "Rechercher dans le document...",
                  border: InputBorder.none),
              onChanged: (val) => _handleSearch(val, shouldScroll: false),
              onSubmitted: (val) => _handleSearch(val, shouldScroll: true),
            )
          : Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(widget.document.title,
                    style: TextStyle(
                        color: textColor,
                        fontSize: 16,
                        fontWeight: FontWeight.bold)),
                Text(widget.document.officialSource ?? "Texte officiel",
                    style: TextStyle(
                        color: Colors.grey[600], fontSize: 11)),
              ],
            ),
      actions: [
        if (!_isSearching) ...[
          OfflineDownloadButton(document: widget.document),
          IconButton(
            icon: const Icon(LucideIcons.type),
            tooltip: 'Options de lecture',
            onPressed: () => ReaderSettingsSheet.show(context),
          ),
          IconButton(
              icon: const Icon(LucideIcons.search),
              onPressed: () {
                _searchController.clear();
                _handleSearch('', shouldScroll: false);
                setState(() => _isSearching = true);
              }),
        ],

        Consumer<BoxStateProvider>(
          builder: (context, boxProvider, child) {
            final isBookmarked = boxProvider.isBookmarked(
              widget.document.id,
              BookmarkType.document,
            );
            return IconButton(
              icon: Icon(
                isBookmarked ? LucideIcons.bookmark : LucideIcons.bookmark,
                color: isBookmarked ? accentColor : textColor,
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
        PopupMenuButton<String>(
          icon: const Icon(LucideIcons.fileOutput),
          tooltip: "Exporter le document",
          onSelected: _exportDocument,
          itemBuilder: (BuildContext context) => <PopupMenuEntry<String>>[
            const PopupMenuItem<String>(
              value: 'pdf',
              child: ListTile(
                leading: Icon(LucideIcons.fileText),
                title: Text('Exporter en PDF'),
                contentPadding: EdgeInsets.zero,
              ),
            ),
            const PopupMenuItem<String>(
              value: 'docx',
              child: ListTile(
                leading: Icon(LucideIcons.fileType2),
                title: Text('Exporter en DOCX'),
                contentPadding: EdgeInsets.zero,
              ),
            ),
          ],
        ),
        IconButton(
            icon: const Icon(LucideIcons.settings2),
            onPressed: () => _showAdvancedSettings(context, prefs)),
        IconButton(
            icon: const Icon(LucideIcons.share2),
            onPressed: () => Share.share(
                "Consultez ${widget.document.title} sur Socialeg.")),
      ],
      bottom: PreferredSize(
        preferredSize: Size.fromHeight(_isSearching ? 50 : 1),
        child: Column(
          children: [
            if (_isSearching)
              Container(
                height: 48,
                padding: const EdgeInsets.symmetric(horizontal: 16),
                child: ListView(
                  scrollDirection: Axis.horizontal,
                  children: [
                    FilterChip(
                      label: const Text("Articles",
                          style: TextStyle(fontSize: 12)),
                      selected: _filterArticles,
                      onSelected: (val) => setState(() {
                        _filterArticles = val;
                        _handleSearch(_searchController.text);
                      }),
                    ),
                    const SizedBox(width: 8),
                    FilterChip(
                      label:
                          const Text("Titres", style: TextStyle(fontSize: 12)),
                      selected: _filterTitles,
                      onSelected: (val) => setState(() {
                        _filterTitles = val;
                        _handleSearch(_searchController.text);
                      }),
                    ),
                    const SizedBox(width: 8),
                    FilterChip(
                      label: const Text("Sections",
                          style: TextStyle(fontSize: 12)),
                      selected: _filterSections,
                      onSelected: (val) => setState(() {
                        _filterSections = val;
                        _handleSearch(_searchController.text);
                      }),
                    ),
                  ],
                ),
              ),
            Divider(height: 1, color: textColor.withOpacity(0.05)),
          ],
        ),
      ),
    );
  }

  Widget _buildBreadcrumbs(Color textColor, Color accentColor) {
    if (_currentNode == null) return const SizedBox.shrink();
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
      color: textColor.withOpacity(0.02),
      child: Row(
        children: [
          Icon(LucideIcons.home, size: 14, color: textColor.withOpacity(0.4)),
          const SizedBox(width: 8),
          Icon(LucideIcons.chevronRight,
              size: 14, color: textColor.withOpacity(0.4)),
          const SizedBox(width: 8),
          Expanded(
            child: Text(
              _formatNodeTitle(_currentNode!.title),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                  fontSize: 12,
                  color: Colors.grey[800],
                  fontWeight: FontWeight.w500),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSidebar(
      LegalResourceProvider provider,
      UserPreferencesService prefs,
      Color textColor,
      Color bgColor,
      Color accentColor) {
    final bool isFlat = provider.interactiveTree.isEmpty;

    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.all(24.0),
          child: Row(
            children: [
              Container(
                padding: const EdgeInsets.all(8),
                decoration: BoxDecoration(
                    color: accentColor.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(8)),
                child: Icon(LucideIcons.bookOpen, color: accentColor, size: 20),
              ),
              const SizedBox(width: 12),
              const Text("Table des matières",
                  style: TextStyle(fontWeight: FontWeight.bold, fontSize: 18)),
            ],
          ),
        ),
        Expanded(
          child: provider.isLoading
              ? const Center(child: CircularProgressIndicator())
              : isFlat
                  ? ListView.builder(
                      padding: const EdgeInsets.symmetric(horizontal: 16),
                      itemCount: provider.unattachedArticles.length,
                      itemBuilder: (context, index) => _buildToCArticle(
                          provider.unattachedArticles[index],
                          textColor,
                          accentColor,
                          0),
                    )
                  : ListView.builder(
                      padding: const EdgeInsets.symmetric(horizontal: 16),
                      itemCount: provider.interactiveTree.length,
                      itemBuilder: (context, index) => _buildToCNode(
                          provider.interactiveTree[index],
                          provider,
                          textColor,
                          accentColor,
                          0),
                    ),
        ),
      ],
    );
  }

  String _formatNodeTitle(String title) {
    if (title.isEmpty) return title;
    final lower = title.toLowerCase();
    final parts = lower.split(' : ');
    if (parts.length > 1) {
      final prefix = parts[0];
      final content = parts.sublist(1).join(' : ');
      final capPrefix = prefix.isNotEmpty ? prefix[0].toUpperCase() + prefix.substring(1) : '';
      final capContent = content.isNotEmpty ? content[0].toUpperCase() + content.substring(1) : '';
      return '$capPrefix : $capContent';
    }
    return lower[0].toUpperCase() + lower.substring(1);
  }

  Widget _buildToCArticle(LegalArticle article, Color textColor,
      Color accentColor, int depth) {
    return ListTile(
      dense: true,
      contentPadding: EdgeInsets.only(left: 16.0 + (depth * 20), right: 12),
      leading:
          Icon(LucideIcons.fileText, size: 18, color: Colors.grey[400]),
      title: Text(article.number,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          style: TextStyle(
              color: Colors.grey[700],
              fontSize: 14,
              fontWeight: FontWeight.w500)),
      onTap: () {
        _jumpToArticle(article.number);
        if (MediaQuery.of(context).size.width < 1000) {
          Navigator.pop(context);
        }
      },
    );
  }

  Widget _buildToCNode(
      StructureDocumentModel node,
      LegalResourceProvider provider,
      Color textColor,
      Color accentColor,
      int depth) {
    final bool isCurrent = _currentNode?.id == node.id;
    final bool hasStructureChildren = node.children.isNotEmpty;
    final bool hasArticles = node.articles.isNotEmpty;

    final String displayTitle = _formatNodeTitle(node.title);

    if (!hasStructureChildren && !hasArticles) {
      return ListTile(
        dense: true,
        contentPadding: EdgeInsets.only(left: 16.0 + (depth * 20), right: 12),
        title: Text(displayTitle,
            style: TextStyle(
                color: Colors.grey[800],
                fontSize: 15,
                fontWeight: isCurrent ? FontWeight.bold : FontWeight.w600)),
        onTap: () => _onNodeSelected(node),
      );
    }

    return Theme(
      data: Theme.of(context).copyWith(dividerColor: Colors.transparent),
      child: ExpansionTile(
        tilePadding: EdgeInsets.only(left: 16.0 + (depth * 20), right: 12),
        initiallyExpanded: depth == 0 || isCurrent,
        iconColor: Colors.grey[600],
        collapsedIconColor: Colors.grey[400],
        title: GestureDetector(
          onTap: () => _onNodeSelected(node),
          child: Text(displayTitle,
              style: TextStyle(
                  color: Colors.grey[800],
                  fontSize: 15,
                  fontWeight: isCurrent ? FontWeight.bold : FontWeight.w600)),
        ),
        children: [
          ...node.children.map((child) => _buildToCNode(
              child, provider, textColor, accentColor, depth + 1)),
          ...node.articles.map((article) =>
              _buildToCArticle(article, textColor, accentColor, depth + 1)),
        ],
      ),
    );
  }

  Widget _buildReadingPane(LegalResourceProvider provider, Color textColor,
      Color bgColor, UserPreferencesService prefs, Color accentColor) {
    if (provider.error != null) {
      return Center(child: Text("Erreur: ${provider.error}"));
    }
    if (provider.isLoading && provider.flattenedDocument.isEmpty) {
      return const Center(child: CircularProgressIndicator());
    }

    final items = provider.flattenedDocument;
    return ScrollablePositionedList.builder(
      itemCount: items.length + 2,
      itemScrollController: _itemScrollController,
      itemPositionsListener: _itemPositionsListener,
      padding: const EdgeInsets.symmetric(vertical: 24, horizontal: 24),
      itemBuilder: (context, index) {
        if (index == 0) return _buildDocumentAboutHeader(context);
        if (index == items.length + 1) return _buildLegalFooter(textColor);
        final item = items[index - 1];
        if (item is StructureDocumentModel) {
          return _buildNodeHeader(item, textColor, accentColor, prefs.fontFamily);
        }
        if (item is ArticleJuridiqueModel) {
          return _buildArticle(item, textColor, accentColor, prefs);
        }
        return const SizedBox.shrink();
      },
    );
  }

  Widget _buildNodeHeader(
      StructureDocumentModel node, Color textColor, Color accentColor, String fontFamily) {
    double size = 16;
    double topPadding = 16;
    double bottomPadding = 6;
    FontWeight weight = FontWeight.w600;
    double letterSpacing = 0.0;

    if (node.levelType == 'LIVRE') {
      size = 20;
      topPadding = 32;
      bottomPadding = 12;
      weight = FontWeight.w900;
      letterSpacing = 1.0;
    } else if (node.levelType == 'TITRE') {
      size = 17;
      topPadding = 24;
      bottomPadding = 10;
      weight = FontWeight.w800;
      letterSpacing = 0.5;
    } else if (node.levelType == 'CHAPITRE') {
      size = 15;
      topPadding = 20;
      bottomPadding = 8;
      weight = FontWeight.w700;
      letterSpacing = 0.2;
    }

    return Padding(
      padding: EdgeInsets.only(top: topPadding, bottom: bottomPadding),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (node.levelType == 'LIVRE')
            Divider(
                height: 48, color: textColor.withOpacity(0.08), thickness: 1),
          Text(
            _formatNodeTitle(node.title),
            style: _getUnifiedStyle(
              fontFamily: fontFamily,
              fontSize: size,
              fontWeight: weight,
              color: Colors.grey[800],
              letterSpacing: letterSpacing,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildArticle(ArticleJuridiqueModel article, Color textColor,
      Color accentColor, UserPreferencesService prefs) {
    final bool isBookmarked = prefs.isBookmarked(article.id);
    final query = _searchController.text.trim();

    // Basic markdown to HTML list parsing
    String _markdownToHtml(String text) {
      final lines = text.split('\n');
      final htmlLines = <String>[];
      bool inList = false;

      for (var line in lines) {
        if (line.trim().startsWith('- ')) {
          if (!inList) {
            htmlLines.add('<ul>');
            inList = true;
          }
          htmlLines.add('<li>${line.replaceFirst('- ', '').trim()}</li>');
        } else {
          if (inList) {
            htmlLines.add('</ul>');
            inList = false;
          }
          if (line.trim().isNotEmpty) {
            // Replace bold syntax
            String parsedLine = line.trim().replaceAllMapped(
                RegExp(r'\*\*(.*?)\*\*'), (m) => '<strong>${m[1]}</strong>');
            htmlLines.add('<p>$parsedLine</p>');
          } else {
            htmlLines.add('<br>');
          }
        }
      }
      if (inList) {
        htmlLines.add('</ul>');
      }
      return htmlLines.join('\n');
    }

    String htmlContent = _markdownToHtml(article.content);

    // In-text highlighting logic
    if (query.isNotEmpty && (query.length > 2 || int.tryParse(query) != null)) {
      final escapedQuery = RegExp.escape(query);
      htmlContent = htmlContent.replaceAllMapped(
          RegExp(escapedQuery, caseSensitive: false),
          (match) =>
              '<span style="background-color: #FDE047; color: #000; padding: 2px 4px; border-radius: 4px;">${match.group(0)}</span>');
    }

    return Container(
      key: ValueKey("article_${article.id}"),
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 16),
      decoration: BoxDecoration(
        color: isBookmarked ? accentColor.withOpacity(0.04) : Colors.transparent,
        borderRadius: BorderRadius.circular(8),
        border: Border(
          left: BorderSide(
            color: isBookmarked ? accentColor : Colors.transparent,
            width: 3,
          ),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(
                article.number,
                style: _getUnifiedStyle(
                  fontFamily: prefs.fontFamily,
                  fontSize: 15,
                  fontWeight: FontWeight.w800,
                  color: accentColor,
                ),
              ),
              const Spacer(),
              IconButton(
                icon: Icon(
                    isBookmarked
                        ? LucideIcons.bookmark
                        : LucideIcons.bookmarkPlus,
                    size: 18,
                    color: isBookmarked
                        ? accentColor
                        : textColor.withOpacity(0.2)),
                onPressed: () => prefs.toggleBookmark(article.id),
                padding: EdgeInsets.zero,
                constraints: const BoxConstraints(),
              ),
            ],
          ),
          if (article.title.isNotEmpty) ...[
            const SizedBox(height: 4),
            Text(
              article.title,
              style: _getUnifiedStyle(
                fontFamily: prefs.fontFamily,
                fontSize: 14,
                fontWeight: FontWeight.w700,
                color: textColor.withOpacity(0.8),
                fontStyle: FontStyle.italic,
              ),
            ),
          ],
          const SizedBox(height: 12),
          SelectionArea(
            child: Html(
              data: htmlContent,
              style: {
                "body": Style(
                  fontFamily: prefs.fontFamily,
                  fontSize: FontSize(prefs.fontSize),
                  lineHeight: LineHeight(prefs.lineHeight),
                  color: textColor.withOpacity(0.9),
                  margin: Margins.zero,
                ),
                "ul": Style(
                  margin: Margins.only(top: 8, bottom: 8),
                  padding: HtmlPaddings.only(left: 20),
                ),
                "li": Style(
                  margin: Margins.only(bottom: 4),
                ),
                "strong": Style(
                  fontWeight: FontWeight.w700,
                )
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildArticleMenu(ArticleJuridiqueModel article,
      UserPreferencesService prefs, Color textColor, Color accentColor) {
    return PopupMenuButton<String>(
      icon: Icon(LucideIcons.moreVertical,
          size: 20, color: textColor.withOpacity(0.3)),
      itemBuilder: (context) => [
        const PopupMenuItem(
            value: 'note',
            child: Row(children: [
              Icon(LucideIcons.pencil, size: 16),
              SizedBox(width: 8),
              Text("Ajouter une note")
            ])),
        const PopupMenuItem(
            value: 'copy',
            child: Row(children: [
              Icon(LucideIcons.copy, size: 16),
              SizedBox(width: 8),
              Text("Copier avec réf.")
            ])),
        const PopupMenuItem(
            value: 'link',
            child: Row(children: [
              Icon(LucideIcons.link, size: 16),
              SizedBox(width: 8),
              Text("Copier le lien direct")
            ])),
        const PopupMenuItem(
            value: 'share',
            child: Row(children: [
              Icon(LucideIcons.share, size: 16),
              SizedBox(width: 8),
              Text("Partager l'article")
            ])),
      ],
      onSelected: (val) async {
        if (val == 'note') _showNoteDialog(article, prefs);

        final docTitle = widget.document.title;
        final articleRef = "${article.number} - $docTitle";
        final deepLink =
            "https://socialeg.ci/resources/${widget.document.id}?target=${article.number.replaceAll(' ', '')}";

        if (val == 'copy') {
          final plainText = article.content.replaceAll(RegExp(r'<[^>]*>'), '');
          await Clipboard.setData(ClipboardData(
              text: "$articleRef\n\n$plainText\n\nSource: Socialeg"));
          if (mounted) {
            ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text("Article et référence copiés !")));
          }
        }

        if (val == 'link') {
          await Clipboard.setData(ClipboardData(text: deepLink));
          if (mounted) {
            ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text("Lien direct copié !")));
          }
        }

        if (val == 'share') {
          Share.share(
              "$articleRef\n\nConsultez cet article sur Socialeg : $deepLink");
        }
      },
    );
  }

  void _showNoteDialog(
      ArticleJuridiqueModel article, UserPreferencesService prefs) {
    final controller = TextEditingController(text: prefs.getNote(article.id));
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: Text("Note sur ${article.number}"),
        content: TextField(
            controller: controller,
            maxLines: 5,
            decoration: const InputDecoration(
                hintText: "Votre analyse personnelle...")),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text("Annuler")),
          ElevatedButton(
              onPressed: () {
                prefs.setNote(article.id, controller.text);
                Navigator.pop(context);
              },
              child: const Text("Enregistrer")),
        ],
      ),
    );
  }

  void _showAdvancedSettings(
      BuildContext context, UserPreferencesService prefs) {
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (context) => Container(
        padding: const EdgeInsets.all(32),
        decoration: BoxDecoration(
          color: prefs.isDarkMode ? const Color(0xFF1E293B) : Colors.white,
          borderRadius: const BorderRadius.vertical(top: Radius.circular(32)),
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text("Réglages de lecture",
                style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
            const SizedBox(height: 24),
            _buildSettingRow(
                "Taille de police",
                Slider(
                    value: prefs.fontSize,
                    min: 12,
                    max: 28,
                    onChanged: prefs.setFontSize)),
            _buildSettingRow(
                "Interligne",
                Slider(
                    value: prefs.lineHeight,
                    min: 1.0,
                    max: 2.2,
                    onChanged: prefs.setLineHeight)),
            _buildSettingRow(
                "Largeur page",
                Slider(
                    value: prefs.columnWidthFactor,
                    min: 0.6,
                    max: 1.0,
                    onChanged: prefs.setColumnWidth)),
            const SizedBox(height: 16),
            const Text("Police de caractère",
                style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 12),
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: ['Lora', 'Roboto', 'Merriweather', 'Open Sans']
                    .map((font) => Padding(
                          padding: const EdgeInsets.only(right: 12.0),
                          child: ChoiceChip(
                            label: Text(font, style: GoogleFonts.getFont(font)),
                            selected: prefs.fontFamily == font,
                            onSelected: (_) => prefs.setFontFamily(font),
                          ),
                        ))
                    .toList(),
              ),
            ),
            const SizedBox(height: 24),
            ListTile(
              leading:
                  Icon(prefs.isDarkMode ? LucideIcons.moon : LucideIcons.sun),
              title: const Text("Mode Sombre"),
              trailing: Switch(
                  value: prefs.isDarkMode,
                  onChanged: (_) => prefs.toggleDarkMode()),
            ),
          ],
        ),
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

  Widget _buildSettingRow(String label, Widget widget) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 16.0),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(label, style: const TextStyle(fontWeight: FontWeight.w500)),
        widget
      ]),
    );
  }

  Widget _buildSearchOverlay(Color accentColor, Color textColor) {
    return Positioned(
      top: 0,
      right: 24,
      child: Card(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text("${_currentSearchIndex + 1} / ${_searchResults.length}",
                  style: const TextStyle(fontWeight: FontWeight.bold)),
              const SizedBox(width: 16),
              IconButton(
                  icon: const Icon(LucideIcons.chevronUp, size: 18),
                  onPressed: () {
                    setState(() => _currentSearchIndex =
                        (_currentSearchIndex - 1 + _searchResults.length) %
                            _searchResults.length);
                    _jumpToSearchResult(_currentSearchIndex);
                  }),
              IconButton(
                  icon: const Icon(LucideIcons.chevronDown, size: 18),
                  onPressed: () {
                    setState(() => _currentSearchIndex =
                        (_currentSearchIndex + 1) % _searchResults.length);
                    _jumpToSearchResult(_currentSearchIndex);
                  }),
            ],
          ),
        ),
      ),
    );
  }

  TextStyle _getUnifiedStyle({
    required String fontFamily,
    double? fontSize,
    FontWeight? fontWeight,
    Color? color,
    double? letterSpacing,
    double? height,
    FontStyle? fontStyle,
  }) {
    try {
      return GoogleFonts.getFont(
        fontFamily,
        fontSize: fontSize,
        fontWeight: fontWeight,
        color: color,
        letterSpacing: letterSpacing,
        height: height,
        fontStyle: fontStyle,
      );
    } catch (_) {
      return TextStyle(
        fontFamily: fontFamily,
        fontSize: fontSize,
        fontWeight: fontWeight,
        color: color,
        letterSpacing: letterSpacing,
        height: height,
        fontStyle: fontStyle,
      );
    }
  }

  Widget _buildDocumentAboutHeader(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final document = widget.document;
    final prefs = context.read<UserPreferencesService>();
    final String fontFamily = prefs.fontFamily;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          height: 180,
          width: double.infinity,
          decoration: BoxDecoration(
            color: Theme.of(context).primaryColor.withOpacity(0.05),
            borderRadius: BorderRadius.circular(16),
          ),
          child: Stack(
            fit: StackFit.expand,
            children: [
              ClipRRect(
                borderRadius: BorderRadius.circular(16),
                child: CustomPaint(
                  painter: _BackgroundDotsPainter(
                      color: Theme.of(context).primaryColor.withOpacity(0.08)),
                ),
              ),
              Center(
                child: _buildDocumentMockup(context).animate().scale(
                    delay: 100.ms,
                    duration: 400.ms,
                    curve: Curves.easeOutBack),
              ),
            ],
          ),
        ),
        const SizedBox(height: 20),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
          decoration: BoxDecoration(
            color: Theme.of(context).primaryColor.withOpacity(0.08),
            borderRadius: BorderRadius.circular(6),
          ),
          child: Text(
            document.type.toUpperCase(),
            style: _getUnifiedStyle(
              fontFamily: fontFamily,
              fontSize: 10,
              fontWeight: FontWeight.w800,
              color: Theme.of(context).primaryColor,
              letterSpacing: 0.5,
            ),
          ),
        ),
        const SizedBox(height: 12),
        Text(
          document.title,
          style: _getUnifiedStyle(
            fontFamily: fontFamily,
            fontSize: 22,
            fontWeight: FontWeight.w900,
            color: colors.onSurface,
            letterSpacing: -0.5,
            height: 1.2,
          ),
        ),
        if (document.officialSource != null) ...[
          const SizedBox(height: 8),
          Text(
            "Source : ${document.officialSource!}",
            style: _getUnifiedStyle(
              fontFamily: fontFamily,
              fontSize: 14,
              fontWeight: FontWeight.w600,
              color: colors.primary,
            ),
          ),
        ],
        const SizedBox(height: 20),
        Container(
          padding: const EdgeInsets.symmetric(vertical: 12),
          decoration: BoxDecoration(
            border: Border.symmetric(
              horizontal: BorderSide(
                  color: colors.onSurface.withOpacity(0.08)),
            ),
          ),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceEvenly,
            children: [
              _buildMetaItem(
                context,
                LucideIcons.calendar,
                'Promulgué',
                document.promulgationDate != null
                    ? "${document.promulgationDate!.day.toString().padLeft(2, '0')}/${document.promulgationDate!.month.toString().padLeft(2, '0')}/${document.promulgationDate!.year}"
                    : "-",
                fontFamily,
              ),
              Container(
                  width: 1,
                  height: 32,
                  color: colors.onSurface.withOpacity(0.08)),
              _buildMetaItem(
                context,
                LucideIcons.refreshCw,
                'Mise à jour',
                document.lastRevisionDate != null
                    ? "${document.lastRevisionDate!.day.toString().padLeft(2, '0')}/${document.lastRevisionDate!.month.toString().padLeft(2, '0')}/${document.lastRevisionDate!.year}"
                    : "-",
                fontFamily,
              ),
              Container(
                  width: 1,
                  height: 32,
                  color: colors.onSurface.withOpacity(0.08)),
              _buildMetaItem(
                context,
                LucideIcons.checkCircle,
                'Statut',
                document.status,
                fontFamily,
              ),
            ],
          ),
        ),
        const SizedBox(height: 24),
        Divider(color: colors.onSurface.withOpacity(0.08), thickness: 1),
        if (document.description != null && document.description!.isNotEmpty) ...[
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
            decoration: BoxDecoration(
              color: colors.primary.withOpacity(0.04),
              border: Border(
                left: BorderSide(
                  color: colors.primary.withOpacity(0.6),
                  width: 4,
                ),
              ),
              borderRadius: const BorderRadius.only(
                topRight: Radius.circular(8),
                bottomRight: Radius.circular(8),
              ),
            ),
            child: Text(
              document.description!,
              style: _getUnifiedStyle(
                fontFamily: fontFamily,
                fontSize: 14,
                fontWeight: FontWeight.w500,
                fontStyle: FontStyle.italic,
                color: colors.onSurface.withOpacity(0.85),
                height: 1.6,
              ),
            ),
          ),
          const SizedBox(height: 24),
          Divider(color: colors.onSurface.withOpacity(0.08), thickness: 1),
        ],
      ],
    );
  }

  Widget _buildMetaItem(
      BuildContext context, IconData icon, String label, String value, String fontFamily) {
    final colors = Theme.of(context).colorScheme;

    return Column(
      children: [
        Icon(icon, size: 18, color: colors.onSurface.withOpacity(0.4)),
        const SizedBox(height: 6),
        Text(
          value,
          style: _getUnifiedStyle(
            fontFamily: fontFamily,
            fontSize: 13,
            fontWeight: FontWeight.w700,
            color: colors.onSurface,
          ),
        ),
        const SizedBox(height: 2),
        Text(
          label,
          style: _getUnifiedStyle(
            fontFamily: fontFamily,
            fontSize: 10,
            fontWeight: FontWeight.w500,
            color: Colors.grey[600],
          ),
        ),
      ],
    );
  }

  Widget _buildDocumentMockup(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final document = widget.document;

    return Container(
      width: 110,
      height: 150,
      decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: BorderRadius.circular(10),
          border: Border.all(color: colors.outlineVariant.withOpacity(0.5)),
          boxShadow: [
            BoxShadow(
              color: colors.shadow.withOpacity(0.08),
              blurRadius: 15,
              offset: const Offset(0, 8),
            )
          ]),
      child: Stack(
        children: [
          Positioned(
              top: 24,
              left: 16,
              right: 16,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                      height: 6,
                      width: 70,
                      decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(3))),
                  const SizedBox(height: 12),
                  Container(
                      height: 4,
                      width: double.infinity,
                      decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.05),
                          borderRadius: BorderRadius.circular(2))),
                  const SizedBox(height: 6),
                  Container(
                      height: 4,
                      width: double.infinity,
                      decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.05),
                          borderRadius: BorderRadius.circular(2))),
                ],
              )),
          Align(
            alignment: Alignment.center,
            child: Container(
              width: 44,
              height: 44,
              decoration: BoxDecoration(
                color: Theme.of(context).primaryColor.withOpacity(0.1),
                shape: BoxShape.circle,
              ),
              child: Icon(
                document.type == 'CODE'
                    ? LucideIcons.bookOpen
                    : LucideIcons.scale,
                color: Theme.of(context).primaryColor,
                size: 22,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _BackgroundDotsPainter extends CustomPainter {
  final Color color;

  _BackgroundDotsPainter({required this.color});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;

    const spacing = 16.0;
    const radius = 1.2;

    for (double i = 0; i < size.width; i += spacing) {
      for (double j = 0; j < size.height; j += spacing) {
        canvas.drawCircle(Offset(i, j), radius, paint);
      }
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
