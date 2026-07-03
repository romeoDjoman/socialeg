import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'dart:async';

import '../../../contexts/global_search_provider.dart';
import '../details/news_detail_screen.dart';
import '../tools/tool_detail_screen.dart';
import '../legal/interactive_document_reader_screen.dart';
import '../analyses/analysis_reader_screen.dart';
import '../../../core/models/legal_models.dart';

class GlobalSearchScreen extends StatefulWidget {
  const GlobalSearchScreen({super.key});

  @override
  State<GlobalSearchScreen> createState() => _GlobalSearchScreenState();
}

class _GlobalSearchScreenState extends State<GlobalSearchScreen> {
  final TextEditingController _searchController = TextEditingController();
  final FocusNode _focusNode = FocusNode();
  Timer? _debounce;

  @override
  void initState() {
    super.initState();
    // Auto focus the search field on open
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _focusNode.requestFocus();
    });
  }

  @override
  void dispose() {
    _searchController.dispose();
    _focusNode.dispose();
    _debounce?.cancel();
    super.dispose();
  }

  void _onSearchChanged(String query) {
    if (_debounce?.isActive ?? false) _debounce!.cancel();
    _debounce = Timer(const Duration(milliseconds: 500), () {
      if (mounted) {
        context.read<GlobalSearchProvider>().search(query);
      }
    });
  }

  // Highlight helper for Text matching
  List<TextSpan> _getHighlightedSpans(
      String text, String query, BuildContext context) {
    if (query.isEmpty) {
      return [
        TextSpan(
            text: text,
            style: TextStyle(color: Theme.of(context).colorScheme.onSurface))
      ];
    }

    final String lowerText = text.toLowerCase();
    final String lowerQuery = query.toLowerCase();
    int start = 0;
    int indexOfMatch = lowerText.indexOf(lowerQuery, start);

    if (indexOfMatch == -1) {
      return [
        TextSpan(
            text: text,
            style: TextStyle(color: Theme.of(context).colorScheme.onSurface))
      ];
    }

    final List<TextSpan> spans = [];
    final primaryColor = Theme.of(context).primaryColor;

    while (indexOfMatch != -1) {
      if (indexOfMatch > start) {
        spans.add(TextSpan(
            text: text.substring(start, indexOfMatch),
            style: TextStyle(color: Theme.of(context).colorScheme.onSurface)));
      }

      spans.add(TextSpan(
        text: text.substring(indexOfMatch, indexOfMatch + lowerQuery.length),
        style: TextStyle(
            color: primaryColor,
            fontWeight: FontWeight.bold,
            backgroundColor: primaryColor.withOpacity(0.1)),
      ));

      start = indexOfMatch + lowerQuery.length;
      indexOfMatch = lowerText.indexOf(lowerQuery, start);
    }

    if (start < text.length) {
      spans.add(TextSpan(
          text: text.substring(start),
          style: TextStyle(color: Theme.of(context).colorScheme.onSurface)));
    }

    return spans;
  }

  void _navigateToDetail(SearchResultItem item) {
    switch (item.type) {
      case SearchResultType.news:
        Navigator.push(
            context,
            MaterialPageRoute(
                builder: (_) => NewsDetailScreen(news: item.originalObject)));
        break;
      case SearchResultType.tool:
        Navigator.push(
            context,
            MaterialPageRoute(
                builder: (_) => ToolDetailScreen(tool: item.originalObject)));
        break;
      case SearchResultType.legalDocument:
        // Parse the document object to pass to the reader
        // If it's an article, it might have a related legal_document inside
        dynamic rawDoc = item.originalObject;
        String? targetArticleId;
        if (rawDoc['legal_document'] != null) {
          // This is an article, we should extract the parent document and the article ID
          targetArticleId = rawDoc['id'].toString();
          rawDoc = rawDoc['legal_document']; 
        }

        // Convert the dynamic map into a LegalDocument model
        final LegalDocument doc = LegalDocument.fromJson(rawDoc);
        
        Navigator.push(
            context,
            MaterialPageRoute(
                builder: (_) =>
                    InteractiveDocumentReaderScreen(
                      document: doc, 
                      initialArticleNumber: targetArticleId,
                    )));
        break;
      case SearchResultType.analysis:
        Navigator.push(
            context,
            MaterialPageRoute(
                builder: (_) =>
                    AnalysisReaderScreen(analysis: item.originalObject)));
        break;
    }
  }

  IconData _getIconForType(SearchResultType type) {
    switch (type) {
      case SearchResultType.news:
        return LucideIcons.newspaper;
      case SearchResultType.tool:
        return LucideIcons.briefcase;
      case SearchResultType.legalDocument:
        return LucideIcons.bookOpen;
      case SearchResultType.analysis:
        return LucideIcons.lineChart;
    }
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      appBar: AppBar(
        backgroundColor: Theme.of(context).scaffoldBackgroundColor,
        elevation: 0,
        leading: const BackButton(),
        titleSpacing: 0,
        title: Padding(
          padding: const EdgeInsets.only(right: 16.0),
          child: TextField(
            controller: _searchController,
            focusNode: _focusNode,
            onChanged: _onSearchChanged,
            decoration: InputDecoration(
              hintText: 'Rechercher dans toute l\'application...',
              hintStyle: TextStyle(color: Colors.grey[800]),
              border: InputBorder.none,
              suffixIcon: IconButton(
                icon: const Icon(LucideIcons.x, size: 20),
                onPressed: () {
                  _searchController.clear();
                  context.read<GlobalSearchProvider>().clearSearch();
                  _focusNode.requestFocus();
                },
              ),
            ),
          ),
        ),
      ),
      body: Consumer<GlobalSearchProvider>(
        builder: (context, searchProvider, child) {
          if (searchProvider.isLoading) {
            return const Center(child: CircularProgressIndicator());
          }

          if (searchProvider.currentQuery.isEmpty) {
            return _buildEmptyState(context);
          }

          if (searchProvider.results.isEmpty) {
            return Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(LucideIcons.searchX,
                      size: 64, color: colors.onSurface.withOpacity(0.2)),
                  const SizedBox(height: 16),
                  Text("Aucun résultat trouvé", style: textTheme.titleMedium),
                  const SizedBox(height: 8),
                  Text("Essayez d'autres mots-clés ou vérifiez l'orthographe",
                      style: textTheme.bodyMedium
                          ?.copyWith(color: Colors.grey[800])),
                ],
              ),
            );
          }

          // Group results by type
          final Map<SearchResultType, List<SearchResultItem>> groupedResults =
              {};
          for (var item in searchProvider.results) {
            groupedResults.putIfAbsent(item.type, () => []).add(item);
          }

          return ListView.builder(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            itemCount: groupedResults.length,
            itemBuilder: (context, index) {
              final type = groupedResults.keys.elementAt(index);
              final items = groupedResults[type]!;
              final title = items.first.subtitle
                  .split(' / ')
                  .first; // Extract category name

              return Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Padding(
                    padding: const EdgeInsets.symmetric(vertical: 16),
                    child: Text(
                      "$title (${items.length})".toUpperCase(),
                      style: textTheme.labelSmall?.copyWith(
                        color: colors.primary,
                        fontWeight: FontWeight.bold,
                        letterSpacing: 1.2,
                      ),
                    ),
                  ),
                  ...items.map((item) => Card(
                        elevation: 0,
                        margin: const EdgeInsets.only(bottom: 8),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                          side: BorderSide(
                              color: colors.outlineVariant.withOpacity(0.3)),
                        ),
                        child: ListTile(
                          contentPadding: const EdgeInsets.symmetric(
                              horizontal: 16, vertical: 8),
                          leading: Container(
                            padding: const EdgeInsets.all(10),
                            decoration: BoxDecoration(
                              color: colors.primary.withOpacity(0.1),
                              borderRadius: BorderRadius.circular(10),
                            ),
                            child: Icon(_getIconForType(item.type),
                                color: colors.primary, size: 20),
                          ),
                          title: RichText(
                            text: TextSpan(
                              children: _getHighlightedSpans(item.title,
                                  searchProvider.currentQuery, context),
                            ),
                          ),
                          subtitle: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(item.subtitle,
                                  style: textTheme.bodySmall?.copyWith(
                                      color: colors.primary)),
                              if (item.excerpt != null && item.excerpt!.isNotEmpty)
                                Padding(
                                  padding: const EdgeInsets.only(top: 4.0),
                                  child: RichText(
                                    maxLines: 2,
                                    overflow: TextOverflow.ellipsis,
                                    text: TextSpan(
                                      style: textTheme.bodySmall?.copyWith(color: Colors.grey[700]),
                                      children: _getHighlightedSpans(
                                        item.excerpt!,
                                        searchProvider.currentQuery,
                                        context,
                                      ),
                                    ),
                                  ),
                                ),
                            ],
                          ),
                          onTap: () => _navigateToDetail(item),
                        ),
                      )),
                  const SizedBox(height: 16),
                ],
              );
            },
          );
        },
      ),
    );
  }

  Widget _buildEmptyState(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Padding(
      padding: const EdgeInsets.all(24.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(LucideIcons.history,
                  size: 18, color: colors.onSurface.withOpacity(0.5)),
              const SizedBox(width: 8),
              Text('RECHERCHES POPULAIRES',
                  style: textTheme.labelMedium?.copyWith(
                      color: Colors.grey[800],
                      fontWeight: FontWeight.bold)),
            ],
          ),
          const SizedBox(height: 16),
          Wrap(
            spacing: 8,
            runSpacing: 12,
            children: [
              'Code du Travail',
              'Licenciement',
              'Congés payés',
              'Convention Collective',
              'Contrat CDD',
              'CNPS'
            ].map((tag) {
              return ActionChip(
                label: Text(tag),
                onPressed: () {
                  _searchController.text = tag;
                  _onSearchChanged(tag);
                },
                backgroundColor:
                    colors.surfaceContainerHighest.withOpacity(0.5),
                shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(20),
                    side: BorderSide.none),
              );
            }).toList(),
          )
        ],
      ),
    );
  }
}
