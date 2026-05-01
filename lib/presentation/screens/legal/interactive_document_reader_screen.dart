import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'package:flutter_html/flutter_html.dart';
import 'package:share_plus/share_plus.dart';
import 'package:flutter/services.dart';
import 'package:scrollable_positioned_list/scrollable_positioned_list.dart';

import '../../../contexts/legal_resource_provider.dart';
import '../../../core/models/legal_models.dart';
import '../../../core/services/user_preferences_service.dart';

class InteractiveDocumentReaderScreen extends StatefulWidget {
  final LegalDocument document;

  const InteractiveDocumentReaderScreen({super.key, required this.document});

  @override
  State<InteractiveDocumentReaderScreen> createState() => _InteractiveDocumentReaderScreenState();
}

class _InteractiveDocumentReaderScreenState extends State<InteractiveDocumentReaderScreen> {
  final GlobalKey<ScaffoldState> _scaffoldKey = GlobalKey<ScaffoldState>();
  final ItemScrollController _itemScrollController = ItemScrollController();
  final ItemPositionsListener _itemPositionsListener = ItemPositionsListener.create();

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<LegalResourceProvider>().loadInteractiveDocument(widget.document.id);
    });
  }

  void _onNodeSelected(StructureDocumentModel node) {
    final provider = context.read<LegalResourceProvider>();
    provider.selectNode(node.id);
    
    final index = provider.flattenedDocument.indexOf(node);
    if (index != -1 && _itemScrollController.isAttached) {
      _itemScrollController.scrollTo(
        index: index,
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeInOut,
      );
    }
    
    if (MediaQuery.of(context).size.width < 800 && _scaffoldKey.currentState?.isDrawerOpen == true) {
      Navigator.of(context).pop(); // Close drawer on mobile
    }
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<LegalResourceProvider>();
    final prefs = context.watch<UserPreferencesService>();
    final isDesktop = MediaQuery.of(context).size.width >= 800;

    final bgColor = prefs.isDarkMode ? const Color(0xFF111827) : const Color(0xFFFAFAFA);
    final textColor = prefs.isDarkMode ? Colors.white : const Color(0xFF111827);

    return Scaffold(
      key: _scaffoldKey,
      backgroundColor: bgColor,
      appBar: AppBar(
        backgroundColor: bgColor,
        iconTheme: IconThemeData(color: textColor),
        elevation: 0,
        title: Text(
          widget.document.title,
          style: TextStyle(color: textColor, fontSize: 16, fontWeight: FontWeight.bold),
        ),
        actions: [
          IconButton(
            icon: const Icon(LucideIcons.settings),
            onPressed: () => _showSettingsSheet(context, prefs),
          ),
        ],
      ),
      drawer: isDesktop ? null : Drawer(child: _buildTableOfContents(provider, textColor, bgColor)),
      body: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (isDesktop) ...[
            SizedBox(
              width: 320,
              child: _buildTableOfContents(provider, textColor, bgColor),
            ),
            VerticalDivider(width: 1, color: textColor.withOpacity(0.1)),
          ],
          Expanded(
            child: _buildReadingPane(provider, textColor, bgColor, prefs),
          ),
        ],
      ),
    );
  }

  Widget _buildTableOfContents(LegalResourceProvider provider, Color textColor, Color bgColor) {
    if (provider.isLoading && provider.interactiveTree.isEmpty) {
      return const Center(child: CircularProgressIndicator());
    }
    
    if (provider.interactiveTree.isEmpty) {
      return Center(
        child: Text("Aucun sommaire disponible.", style: TextStyle(color: textColor.withOpacity(0.5))),
      );
    }

    return Container(
      color: bgColor,
      child: Column(
        children: [
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: Theme.of(context).primaryColor.withOpacity(0.1),
            ),
            child: Row(
              children: [
                Icon(LucideIcons.listTree, color: Theme.of(context).primaryColor),
                const SizedBox(width: 12),
                Text(
                  "Sommaire Interactif",
                  style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Theme.of(context).primaryColor),
                ),
              ],
            ),
          ),
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.symmetric(vertical: 8),
              itemCount: provider.interactiveTree.length,
              itemBuilder: (context, index) {
                return _buildNodeTile(provider.interactiveTree[index], provider, textColor);
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildNodeTile(StructureDocumentModel node, LegalResourceProvider provider, Color textColor) {
    final bool isSelected = provider.selectedNodeId == node.id;
    final primaryColor = Theme.of(context).primaryColor;

    if (node.children.isEmpty) {
      return ListTile(
        contentPadding: const EdgeInsets.symmetric(horizontal: 24),
        dense: true,
        selected: isSelected,
        selectedTileColor: primaryColor.withOpacity(0.1),
        title: Text(
          node.title,
          style: TextStyle(
            fontSize: node.levelType == 'LIVRE' ? 14 : 13,
            fontWeight: isSelected ? FontWeight.bold : FontWeight.w500,
            color: isSelected ? primaryColor : textColor,
          ),
        ),
        onTap: () => _onNodeSelected(node),
      );
    }

    return ExpansionTile(
      title: Text(
        node.title,
        style: TextStyle(
          fontSize: node.levelType == 'LIVRE' ? 14 : 13,
          fontWeight: node.levelType == 'LIVRE' ? FontWeight.bold : FontWeight.w600,
          color: textColor,
        ),
      ),
      iconColor: primaryColor,
      collapsedIconColor: textColor.withOpacity(0.5),
      childrenPadding: const EdgeInsets.only(left: 16),
      children: [
        ListTile(
          contentPadding: const EdgeInsets.symmetric(horizontal: 24),
          dense: true,
          selected: isSelected,
          selectedTileColor: primaryColor.withOpacity(0.1),
          title: Text(
             "Lire ce chapitre",
             style: TextStyle(fontSize: 13, fontStyle: FontStyle.italic, color: isSelected ? primaryColor : textColor.withOpacity(0.7)),
          ),
          onTap: () => _onNodeSelected(node),
        ),
        ...node.children.map((child) => _buildNodeTile(child, provider, textColor)),
      ],
    );
  }

  Widget _buildReadingPane(LegalResourceProvider provider, Color textColor, Color bgColor, UserPreferencesService prefs) {
    if (provider.error != null) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Text(
            "Erreur: \${provider.error}",
            style: const TextStyle(color: Colors.red, fontSize: 16),
            textAlign: TextAlign.center,
          ),
        ),
      );
    }

    if (provider.isLoading && provider.flattenedDocument.isEmpty) {
      return const Center(child: CircularProgressIndicator());
    }

    final documentItems = provider.flattenedDocument;

    if (documentItems.isEmpty) {
      return Center(
        child: Text("Aucun contenu disponible pour ce document.", style: TextStyle(color: textColor.withOpacity(0.5))),
      );
    }

    return ScrollablePositionedList.builder(
      itemCount: documentItems.length,
      itemScrollController: _itemScrollController,
      itemPositionsListener: _itemPositionsListener,
      padding: const EdgeInsets.only(top: 24, bottom: 80),
      itemBuilder: (context, index) {
        final item = documentItems[index];
        if (item is StructureDocumentModel) {
          return _buildNodeHeaderItem(item, textColor);
        } else if (item is ArticleJuridiqueModel) {
          return _buildArticleItem(item, textColor, prefs);
        }
        return const SizedBox.shrink();
      },
    );
  }

  Widget _buildNodeHeaderItem(StructureDocumentModel node, Color textColor) {
    return Padding(
      padding: const EdgeInsets.only(left: 32, right: 32, top: 40, bottom: 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (node.levelType == 'LIVRE' || node.levelType == 'TITRE')
            Divider(color: textColor.withOpacity(0.1), thickness: 1),
          const SizedBox(height: 8),
          Text(
            node.title,
            style: TextStyle(
              fontSize: node.levelType == 'LIVRE' ? 24 : (node.levelType == 'TITRE' ? 20 : 18),
              fontWeight: FontWeight.bold,
              color: node.levelType == 'LIVRE' ? Theme.of(context).primaryColor : textColor,
              letterSpacing: node.levelType == 'LIVRE' ? 1.2 : 0.5,
            ),
          ),
          if (node.levelType == 'LIVRE' || node.levelType == 'TITRE') ...[
            const SizedBox(height: 8),
            Container(width: 40, height: 4, color: Theme.of(context).primaryColor),
          ]
        ],
      ),
    );
  }

  Widget _buildArticleItem(ArticleJuridiqueModel article, Color textColor, UserPreferencesService prefs) {
    final bool isBookmarked = prefs.isBookmarked(article.id);
    
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 24),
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
                      color: textColor.withOpacity(0.8),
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
              child: Text(
                article.excerpt!,
                style: TextStyle(
                  fontSize: prefs.fontSize * 0.9,
                  fontStyle: FontStyle.italic,
                  color: textColor.withOpacity(0.6),
                )
              ),
            ),
          ],
          const SizedBox(height: 16),
          Html(
            data: article.content,
            style: {
              "body": Style(
                fontFamily: 'Georgia',
                fontSize: FontSize(prefs.fontSize),
                lineHeight: LineHeight(1.8),
                color: textColor,
                margin: Margins.zero,
                padding: HtmlPaddings.zero,
              ),
              "p": Style(margin: Margins.only(bottom: 16), color: textColor),
              "strong": Style(fontWeight: FontWeight.bold, color: textColor),
              "em": Style(fontStyle: FontStyle.italic),
            },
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
                    _buildThemeChoice(const Color(0xFF111827), Colors.white, "Sombre", prefs.isDarkMode, () {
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
