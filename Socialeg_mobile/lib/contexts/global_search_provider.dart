import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../core/api_constants.dart';
import '../core/services/api_client.dart';
import '../core/models/legal_models.dart';
import 'news_provider.dart';
import 'tools_provider.dart';
import 'legal_resource_provider.dart';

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
  final String? excerpt;

  SearchResultItem({
    required this.title,
    required this.subtitle,
    required this.type,
    required this.originalObject,
    this.url,
    this.excerpt,
  });
}

class GlobalSearchProvider extends ChangeNotifier {
  List<SearchResultItem> _results = [];
  bool _isLoading = false;
  String _currentQuery = '';
  final ApiClient _apiClient = ApiClient();

  List<SearchResultItem> get results => _results;
  bool get isLoading => _isLoading;
  String get currentQuery => _currentQuery;

  void clearSearch() {
    _results = [];
    _currentQuery = '';
    notifyListeners();
  }

  Future<void> search(String query) async {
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
      final encodedQ = Uri.encodeComponent(q);

      final articlesUrl = Uri.parse(
          '${ApiConstants.searchArticlesEndpoint}?filters[\$or][0][content][\$containsi]=$encodedQ&filters[\$or][1][number][\$containsi]=$encodedQ&populate=*');
      final docsUrl = Uri.parse(
          '${ApiConstants.searchDocumentsEndpoint}?filters[\$or][0][title][\$containsi]=$encodedQ&filters[\$or][1][description][\$containsi]=$encodedQ&populate=*');
      final newsUrl = Uri.parse(
          '${ApiConstants.searchNewsEndpoint}?filters[\$or][0][title][\$containsi]=$encodedQ&filters[\$or][1][content][\$containsi]=$encodedQ&populate=*');
      final anaUrl = Uri.parse(
          '${ApiConstants.searchAnalysesEndpoint}?filters[\$or][0][title][\$containsi]=$encodedQ&populate=*');

      final responses = await Future.wait([
        _apiClient.get(articlesUrl),
        _apiClient.get(docsUrl),
        _apiClient.get(newsUrl),
        _apiClient.get(anaUrl),
      ]);

      // 1. Articles
      if (responses[0].statusCode == 200) {
        final body = jsonDecode(utf8.decode(responses[0].bodyBytes));
        final List<dynamic> data = body['data'] ?? [];
        for (var item in data) {
          final content = item['content']?.toString() ?? '';
          newResults.add(SearchResultItem(
            title: item['number']?.toString() ?? 'Article',
            subtitle: 'Article de Loi',
            type: SearchResultType.legalDocument,
            originalObject: item,
            excerpt: _getExcerpt(content, q),
          ));
        }
      }

      // 2. Documents (Textes de référence)
      if (responses[1].statusCode == 200) {
        final body = jsonDecode(utf8.decode(responses[1].bodyBytes));
        final List<dynamic> data = body['data'] ?? [];
        for (var item in data) {
          final desc = item['description']?.toString() ?? '';
          newResults.add(SearchResultItem(
            title: item['title']?.toString() ?? 'Texte Juridique',
            subtitle: 'Texte de Référence',
            type: SearchResultType.legalDocument, // Group with legal docs
            originalObject: item,
            excerpt: _getExcerpt(desc, q),
          ));
        }
      }

      // 3. News
      if (responses[2].statusCode == 200) {
        final body = jsonDecode(utf8.decode(responses[2].bodyBytes));
        final List<dynamic> data = body['data'] ?? [];
        for (var item in data) {
          final content = item['content']?.toString() ?? '';
          newResults.add(SearchResultItem(
            title: (item['title'] ?? item['titre'] ?? 'Actualité').toString(),
            subtitle: 'Actualités',
            type: SearchResultType.news,
            originalObject: item,
            excerpt: _getExcerpt(content, q),
          ));
        }
      }

      // 4. Analyses
      if (responses[3].statusCode == 200) {
        final body = jsonDecode(utf8.decode(responses[3].bodyBytes));
        final List<dynamic> data = body['data'] ?? [];
        for (var item in data) {
          // Assume content or description exists
          final content = item['content']?.toString() ?? '';
          newResults.add(SearchResultItem(
            title: item['title']?.toString() ?? 'Analyse',
            subtitle: 'Analyse & Expertise',
            type: SearchResultType.analysis,
            originalObject: item,
            excerpt: _getExcerpt(content, q),
          ));
        }
      }
    } catch (e) {
      debugPrint('Global search error: $e');
    }

    if (_currentQuery == query) {
      _results = newResults;
      _isLoading = false;
      notifyListeners();
    }
  }

  String _getExcerpt(String text, String query) {
    if (text.isEmpty) return '';
    final lowerText = text.toLowerCase();
    final lowerQuery = query.toLowerCase();
    final index = lowerText.indexOf(lowerQuery);

    if (index == -1) {
      return text.length > 100 ? '${text.substring(0, 100)}...' : text;
    }

    final start = (index - 40).clamp(0, text.length);
    final end = (index + query.length + 40).clamp(0, text.length);

    String excerpt = text.substring(start, end);
    if (start > 0) excerpt = '...$excerpt';
    if (end < text.length) excerpt = '$excerpt...';

    // Basic cleanup of markdown/html tags if present
    excerpt = excerpt.replaceAll(RegExp(r'<[^>]*>'), '');
    excerpt = excerpt.replaceAll(RegExp(r'\n+'), ' ');

    return excerpt;
  }
}
