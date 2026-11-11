import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../core/api_constants.dart';
import '../core/services/api_client.dart';
import '../core/models/legal_models.dart';
import '../core/services/offline_service.dart';
import 'news_provider.dart';
import 'tools_provider.dart';
import 'legal_resource_provider.dart';

enum SearchResultType {
  article,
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

  Future<void> performGlobalSearch(String query) async {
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

      // 0. Perform instant local SQLite FTS5 search (<15ms execution)
      try {
        final ftsResults = await OfflineService.searchFTS(q);
        for (var fts in ftsResults) {
          newResults.add(SearchResultItem(
            title: 'Art. ${fts['article_number'] ?? ''} - ${fts['document_title'] ?? ''}',
            subtitle: 'Résultat Local (SQLite FTS5)',
            type: SearchResultType.article,
            originalObject: fts,
            excerpt: fts['snippet']?.toString().replaceAll(RegExp(r'<[^>]*>'), ''),
          ));
        }
      } catch (ftsError) {
        debugPrint('Local FTS search warning: $ftsError');
      }

      final encodedQ = Uri.encodeComponent(q);

      final articlesUrl = Uri.parse('${ApiConstants.searchArticlesEndpoint}?query=$encodedQ');
      final docsUrl = Uri.parse('${ApiConstants.searchDocumentsEndpoint}?query=$encodedQ');
      final newsUrl = Uri.parse('${ApiConstants.searchNewsEndpoint}?query=$encodedQ');
      final anaUrl = Uri.parse('${ApiConstants.searchAnalysesEndpoint}?query=$encodedQ');
      final toolsUrl = Uri.parse('${ApiConstants.toolsEndpoint}?query=$encodedQ');

      final responses = await Future.wait([
        _apiClient.get(articlesUrl),
        _apiClient.get(docsUrl),
        _apiClient.get(newsUrl),
        _apiClient.get(anaUrl),
        _apiClient.get(toolsUrl),
      ]).timeout(const Duration(seconds: 4), onTimeout: () => []);

      if (responses.isNotEmpty) {
        // 1. Articles
        if (responses[0].statusCode == 200) {
          final body = jsonDecode(utf8.decode(responses[0].bodyBytes));
          final List<dynamic> data = body['data'] ?? [];
          for (var item in data) {
            final content = _extractTextFromBlocks(item['content']);
            final legalDoc = item['legal_document'];
            String subtitle = 'Article de Loi';
            if (legalDoc != null) {
              final docType = _mapDocumentType(legalDoc['type']?.toString());
              final docTitle = legalDoc['title']?.toString() ?? '';
              subtitle = docTitle.isNotEmpty ? '$docType - $docTitle' : docType;
            }

            newResults.add(SearchResultItem(
              title: item['number']?.toString() ?? 'Article',
              subtitle: subtitle,
              type: SearchResultType.article,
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
            final desc = _extractTextFromBlocks(item['description']);
            final docType = _mapDocumentType(item['type']?.toString());
            final docTitle = item['title']?.toString() ?? '';

            newResults.add(SearchResultItem(
              title: docTitle.isNotEmpty ? docTitle : 'Texte Juridique',
              subtitle: docType,
              type: SearchResultType.legalDocument,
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
            final content = _extractTextFromBlocks(item['content']);
            final categoryStr = _extractCategoryName(item['category']);
            final subtitle = categoryStr.isNotEmpty ? 'Actualité - $categoryStr' : 'Actualité';

            newResults.add(SearchResultItem(
              title: (item['title'] ?? item['titre'] ?? 'Actualité').toString(),
              subtitle: subtitle,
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
            final content = _extractTextFromBlocks(item['content']);
            
            String themeStr = _extractCategoryName(item['theme']);
            if (themeStr.isEmpty) {
              themeStr = _extractCategoryName(item['category']);
            }

            final subtitle = themeStr.isNotEmpty ? 'Analyse - $themeStr' : 'Analyse & Expertise';
            newResults.add(SearchResultItem(
              title: item['title']?.toString() ?? 'Analyse',
              subtitle: subtitle,
              type: SearchResultType.analysis,
              originalObject: item,
              excerpt: _getExcerpt(content, q),
            ));
          }
        }

        // 5. Tools
        if (responses[4].statusCode == 200) {
          final body = jsonDecode(utf8.decode(responses[4].bodyBytes));
          final List<dynamic> data = body['data'] ?? [];
          for (var item in data) {
            final desc = _extractTextFromBlocks(item['description']);
            final categoryStr = _extractCategoryName(item['category']);
            final subtitle = categoryStr.isNotEmpty ? 'Outil - $categoryStr' : 'Outils & Ressources';
            newResults.add(SearchResultItem(
              title: item['title']?.toString() ?? 'Outil',
              subtitle: subtitle,
              type: SearchResultType.tool,
              originalObject: item,
              excerpt: _getExcerpt(desc, q),
            ));
          }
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

  String _mapDocumentType(String? type) {
    switch (type?.toUpperCase()) {
      case 'DECREE':
        return 'Décret';
      case 'LAW':
        return 'Loi';
      case 'CODE':
        return 'Code';
      case 'ORDER':
        return 'Arrêté';
      case 'CONVENTION':
        return 'Convention Collective';
      default:
        return 'Texte de Référence';
    }
  }

  String _extractTextFromBlocks(dynamic contentData) {
    if (contentData == null) return '';
    if (contentData is String) {
      try {
        final decoded = jsonDecode(contentData);
        if (decoded is List) {
          return _parseBlocks(decoded);
        }
      } catch (_) {
        return contentData;
      }
      return contentData;
    }
    if (contentData is List) {
      return _parseBlocks(contentData);
    }
    return contentData.toString();
  }

  String _parseBlocks(List blocks) {
    final buffer = StringBuffer();
    for (var block in blocks) {
      if (block is Map<String, dynamic>) {
        if (block['type'] == 'paragraph' || block['type'] == 'heading') {
          final children = block['children'] as List?;
          if (children != null) {
            for (var child in children) {
              if (child is Map<String, dynamic> && child['text'] != null) {
                buffer.write(child['text']);
              }
            }
          }
          buffer.write(' ');
        }
      }
    }
    return buffer.toString().trim();
  }

  String _extractCategoryName(dynamic categoryData) {
    if (categoryData == null) return '';
    if (categoryData is String) return categoryData;
    if (categoryData is Map && categoryData.containsKey('name')) {
      return categoryData['name']?.toString() ?? '';
    }
    return '';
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
