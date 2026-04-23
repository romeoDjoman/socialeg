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

    // Give a slight fake delay to act like a real async federated engine
    await Future.delayed(const Duration(milliseconds: 300));

    final String q = query.toLowerCase();
    List<SearchResultItem> newResults = [];

    // 1. Search News
    final newsProv = context.read<NewsProvider>();
    final newsList = newsProv.newsList.where((n) {
      final title = n['title'] ?? n['titre'] ?? '';
      final excerpt = n['excerpt'] ?? n['resume'] ?? '';
      return (title.toString().toLowerCase().contains(q) || excerpt.toString().toLowerCase().contains(q));
    }).toList();

    for (var n in newsList) {
      final title = n['title'] ?? n['titre'] ?? 'Sans titre';
      newResults.add(SearchResultItem(
        title: title.toString(),
        subtitle: 'Actualités',
        type: SearchResultType.news,
        originalObject: n,
      ));
    }

    // 2. Search Tools
    final toolsProv = context.read<ToolsProvider>();
    final toolsList = toolsProv.tools.where((t) {
      return (t.title.toLowerCase().contains(q) || t.category.toLowerCase().contains(q));
    }).toList();

    for (var t in toolsList) {
      newResults.add(SearchResultItem(
        title: t.title,
        subtitle: 'Outil / ${t.category}',
        type: SearchResultType.tool,
        originalObject: t,
        url: t.fileUrl,
      ));
    }

    // 3. Search Legal Resources
    final legalProv = context.read<LegalResourceProvider>();
    final docsList = legalProv.documents.where((d) {
      return (d.title.toLowerCase().contains(q));
    }).toList();

    for (var d in docsList) {
      newResults.add(SearchResultItem(
        title: d.title,
        subtitle: 'Législation / ${d.type}',
        type: SearchResultType.legalDocument,
        originalObject: d,
      ));
    }

    // 4. Search Analyses
    final anProv = context.read<AnalysisProvider>();
    final anList = anProv.analyses.where((a) {
      return (a.title.toLowerCase().contains(q) || (a.content.toLowerCase().contains(q) ?? false));
    }).toList();

    for (var a in anList) {
      newResults.add(SearchResultItem(
        title: a.title,
        subtitle: 'Analyse / ${a.category?.name ?? "Juridique"}',
        type: SearchResultType.analysis,
        originalObject: a,
      ));
    }

    // Only update if it's the latest query
    if (_currentQuery == query) {
      _results = newResults;
      _isLoading = false;
      notifyListeners();
    }
  }
}
