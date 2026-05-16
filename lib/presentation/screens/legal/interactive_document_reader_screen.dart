import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'package:flutter_html/flutter_html.dart';
import 'package:share_plus/share_plus.dart';
import 'package:flutter/services.dart';
import 'package:scrollable_positioned_list/scrollable_positioned_list.dart';
import 'package:google_fonts/google_fonts.dart';

import '../../../contexts/legal_resource_provider.dart';
import '../../../core/models/legal_models.dart';
import '../../../core/services/user_preferences_service.dart';
import '../../../core/services/pdf_service.dart';
import '../../../core/services/analytics_service.dart';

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
      await provider.loadInteractiveDocument(widget.document.id);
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
    if (firstVisibleIndex < provider.flattenedDocument.length) {
      final item = provider.flattenedDocument[firstVisibleIndex];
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
        index: index,
        duration: const Duration(milliseconds: 400),
        curve: Curves.fastOutSlowIn,
      );
    }

    if (MediaQuery.of(context).size.width < 1000 &&
        _scaffoldKey.currentState?.isDrawerOpen == true) {
      Navigator.of(context).pop();
    }
  }

  void _handleSearch(String query) {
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

    if (results.isNotEmpty) {
      _jumpToSearchResult(0);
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
        index: index,
        duration: const Duration(seconds: 1),
        curve: Curves.fastOutSlowIn,
      );
    }
  }

  void _jumpToSearchResult(int index) {
    if (index < 0 || index >= _searchResults.length) return;
    _itemScrollController.scrollTo(
      index: _searchResults[index],
      duration: const Duration(milliseconds: 300),
      curve: Curves.easeInOut,
    );
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<LegalResourceProvider>();
    final prefs = context.watch<UserPreferencesService>();
    final isLargeScreen = MediaQuery.of(context).size.width >= 1000;

    final bgColor = prefs.isDarkMode ? const Color(0xFF0F172A) : Colors.white;
    final textColor =
        prefs.isDarkMode ? const Color(0xFFF1F5F9) : const Color(0xFF1E293B);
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
              onPressed: () => setState(() => _isSearching = false))
          : null,
      title: _isSearching
          ? TextField(
              controller: _searchController,
              autofocus: true,
              style: TextStyle(color: textColor),
              decoration: const InputDecoration(
                  hintText: "Rechercher dans le document...",
                  border: InputBorder.none),
              onSubmitted: _handleSearch,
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
                        color: textColor.withOpacity(0.5), fontSize: 11)),
              ],
            ),
      actions: [
        if (!_isSearching)
          IconButton(
              icon: const Icon(LucideIcons.search),
              onPressed: () => setState(() => _isSearching = true)),
        IconButton(
          icon: const Icon(LucideIcons.fileOutput),
          tooltip: "Exporter en PDF",
          onPressed: () => PdfService.generateAndShareDocument(
              widget.document.title, provider.flattenedDocument),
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
              _currentNode!.title,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                  fontSize: 12,
                  color: accentColor,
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

  Widget _buildToCArticle(LegalArticle article, Color textColor,
      Color accentColor, int depth) {
    return ListTile(
      dense: true,
      contentPadding: EdgeInsets.only(left: 12.0 + (depth * 20), right: 12),
      leading:
          Icon(LucideIcons.fileText, size: 14, color: textColor.withOpacity(0.3)),
      title: Text(article.number,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          style: TextStyle(
              color: textColor.withOpacity(0.8),
              fontSize: 12,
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

    if (!hasStructureChildren && !hasArticles) {
      return ListTile(
        dense: true,
        contentPadding: EdgeInsets.only(left: 12.0 + (depth * 16)),
        title: Text(node.title,
            style: TextStyle(
                color: isCurrent ? accentColor : textColor.withOpacity(0.8),
                fontSize: 13,
                fontWeight: isCurrent ? FontWeight.bold : FontWeight.normal)),
        onTap: () => _onNodeSelected(node),
      );
    }

    return Theme(
      data: Theme.of(context).copyWith(dividerColor: Colors.transparent),
      child: ExpansionTile(
        tilePadding: EdgeInsets.only(left: 12.0 + (depth * 16), right: 12),
        initiallyExpanded: depth == 0 || isCurrent,
        iconColor: accentColor,
        collapsedIconColor: textColor.withOpacity(0.3),
        title: GestureDetector(
          onTap: () => _onNodeSelected(node),
          child: Text(node.title,
              style: TextStyle(
                  color: isCurrent ? accentColor : textColor,
                  fontSize: 13 + (depth > 1 ? 0 : 1),
                  fontWeight: isCurrent || depth < 2
                      ? FontWeight.bold
                      : FontWeight.w600)),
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
      itemCount: items.length + 1,
      itemScrollController: _itemScrollController,
      itemPositionsListener: _itemPositionsListener,
      padding: const EdgeInsets.symmetric(vertical: 40, horizontal: 24),
      itemBuilder: (context, index) {
        if (index == items.length) return _buildLegalFooter(textColor);
        final item = items[index];
        if (item is StructureDocumentModel) {
          return _buildNodeHeader(item, textColor, accentColor);
        }
        if (item is ArticleJuridiqueModel) {
          return _buildArticle(item, textColor, accentColor, prefs);
        }
        return const SizedBox.shrink();
      },
    );
  }

  Widget _buildNodeHeader(
      StructureDocumentModel node, Color textColor, Color accentColor) {
    double size = 20;
    if (node.levelType == 'LIVRE') {
      size = 28;
    } else if (node.levelType == 'TITRE') size = 24;

    return Padding(
      padding: const EdgeInsets.only(top: 48, bottom: 24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (node.levelType == 'LIVRE')
            Divider(
                height: 80, color: textColor.withOpacity(0.1), thickness: 1),
          Text(
            node.title.toUpperCase(),
            style: TextStyle(
                fontSize: size,
                fontWeight: FontWeight.w900,
                color: node.levelType == 'LIVRE' ? accentColor : textColor,
                letterSpacing: 1.5),
          ),
          const SizedBox(height: 12),
          Container(
              width: 60,
              height: 4,
              decoration: BoxDecoration(
                  color: accentColor, borderRadius: BorderRadius.circular(2))),
        ],
      ),
    );
  }

  Widget _buildArticle(ArticleJuridiqueModel article, Color textColor,
      Color accentColor, UserPreferencesService prefs) {
    final note = prefs.getNote(article.id);
    final bool isBookmarked = prefs.isBookmarked(article.id);
    final query = _searchController.text.trim();

    // In-text highlighting logic
    String highlightedContent = article.content;
    if (query.isNotEmpty && (query.length > 2 || int.tryParse(query) != null)) {
      final escapedQuery = RegExp.escape(query);
      highlightedContent = article.content.replaceAllMapped(
          RegExp(escapedQuery, caseSensitive: false),
          (match) =>
              '<span style="background-color: #FDE047; color: #000; padding: 2px 4px; border-radius: 4px;">${match.group(0)}</span>');
    }

    return Container(
      key: ValueKey("article_${article.id}"),
      margin: const EdgeInsets.only(bottom: 32),
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: isBookmarked
            ? accentColor.withOpacity(0.03)
            : textColor.withOpacity(0.01),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
            color: isBookmarked
                ? accentColor.withOpacity(0.2)
                : Colors.transparent),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(article.number,
                  style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: accentColor)),
              const Spacer(),
              IconButton(
                icon: Icon(
                    isBookmarked
                        ? LucideIcons.bookmark
                        : LucideIcons.bookmarkPlus,
                    size: 20,
                    color: isBookmarked
                        ? accentColor
                        : textColor.withOpacity(0.3)),
                onPressed: () => prefs.toggleBookmark(article.id),
              ),
              _buildArticleMenu(article, prefs, textColor, accentColor),
            ],
          ),
          if (article.title.isNotEmpty) ...[
            const SizedBox(height: 8),
            Text(article.title,
                style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w600,
                    fontStyle: FontStyle.italic,
                    color: textColor.withOpacity(0.7))),
          ],
          const SizedBox(height: 20),
          SelectionArea(
            child: Html(
              data: highlightedContent,
              style: {
                "body": Style(
                  fontFamily: prefs.fontFamily,
                  fontSize: FontSize(prefs.fontSize),
                  lineHeight: LineHeight(prefs.lineHeight),
                  color: textColor,
                  margin: Margins.zero,
                ),
              },
            ),
          ),
          if (note.isNotEmpty) ...[
            const SizedBox(height: 16),
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                  color: Colors.amber.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(8),
                  border: Border.all(color: Colors.amber.withOpacity(0.3))),
              child: Row(
                children: [
                  const Icon(LucideIcons.stickyNote,
                      size: 16, color: Colors.amber),
                  const SizedBox(width: 8),
                  Expanded(
                      child: Text(note,
                          style: const TextStyle(
                              fontSize: 13, fontStyle: FontStyle.italic))),
                ],
              ),
            ),
          ],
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
              color: textColor.withOpacity(0.6),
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
                color: textColor.withOpacity(0.5),
              ),
            ),
          ),
          const SizedBox(height: 32),
          Text(
            "Dernière mise à jour : Récemment",
            style: TextStyle(fontSize: 10, color: textColor.withOpacity(0.3)),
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
}
