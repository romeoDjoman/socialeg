import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'news_provider.dart';
import 'tools_provider.dart';
import 'legal_resource_provider.dart';
import 'analysis_provider.dart';

enum SearchResultType {
  news,
  tool,
  legalDocument,
  analysis,
}

class SearchResultItem {
  final String title;
  final String subtitle;
  final SearchResultType type;
  final dynamic originalObject;
  final String? url;

  SearchResultItem({
    required this.title,
    required this.subtitle,
    required this.type,
    required this.originalObject,
    this.url,
  });
}

class GlobalSearchProvider extends ChangeNotifier {
  List<SearchResultItem> _results = [];
  bool _isLoading = false;
  String _currentQuery = '';

  List<SearchResultItem> get results => _results;
  bool get isLoading => _isLoading;
  String get currentQuery => _currentQuery;

  void clearSearch() {
    _results = [];
    _currentQuery = '';
    notifyListeners();
  }

  Future<void> search(BuildContext context, String query) async {
    if (query.trim().isEmpty) {
      clearSearch();
      return;
    }

    _currentQuery = query;
    _isLoading = true;
    notifyListeners();

    List<SearchResultItem> newResults = [];

    try {
      final String q = query.trim();
      
      // 1. Search Legal Articles via API (The most important)
      final legalProv = context.read<LegalResourceProvider>();
      final articles = await legalProv.searchArticles(q);
      
      for (var a in articles) {
        newResults.add(SearchResultItem(
          title: a.title,
          subtitle: 'Article / ${a.reference ?? ""}',
          type: SearchResultType.legalDocument,
          originalObject: a,
        ));
      }

      // 2. Search News (Local + potential API if needed)
      final newsProv = context.read<NewsProvider>();
      final newsList = newsProv.newsList.where((n) {
        final title = (n['title'] ?? n['titre'] ?? '').toString().toLowerCase();
        return title.contains(q.toLowerCase());
      }).toList();

      for (var n in newsList) {
        newResults.add(SearchResultItem(
          title: (n['title'] ?? n['titre'] ?? 'Sans titre').toString(),
          subtitle: 'Actualités',
          type: SearchResultType.news,
          originalObject: n,
        ));
      }

      // 3. Search Tools
      final toolsProv = context.read<ToolsProvider>();
      final toolsList = toolsProv.tools.where((t) {
        return t.title.toLowerCase().contains(q.toLowerCase());
      }).toList();

      for (var t in toolsList) {
        newResults.add(SearchResultItem(
          title: t.title,
          subtitle: 'Outil / ${t.category}',
          type: SearchResultType.tool,
          originalObject: t,
        ));
      }

    } catch (e) {
      debugPrint('Global search error: $e');
    }

    // Only update if it's still the same query
    if (_currentQuery == query) {
      _results = newResults;
      _isLoading = false;
      notifyListeners();
    }
  }
}
