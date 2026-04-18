import 'dart:convert';
import 'package:http/http.dart' as http;
import '../api_constants.dart';
import '../models/legal_models.dart';

class LegalResourceService {
  final String baseUrl = ApiConstants.baseUrl;

  Future<List<LegalDocument>> getDocuments() async {
    final response = await http.get(Uri.parse('$baseUrl/legal/documents'));
    if (response.statusCode == 200) {
      final List<dynamic> data = jsonDecode(utf8.decode(response.bodyBytes));
      return data.map((json) => LegalDocument.fromJson(json)).toList();
    }
    throw Exception('Failed to load documents');
  }

  Future<List<DocumentNode>> getTableOfContents(int documentId) async {
    final response = await http.get(Uri.parse('$baseUrl/legal/documents/$documentId/toc'));
    if (response.statusCode == 200) {
      final List<dynamic> data = jsonDecode(utf8.decode(response.bodyBytes));
      return data.map((json) => DocumentNode.fromJson(json)).toList();
    }
    throw Exception('Failed to load TOC');
  }

  Future<List<LegalArticle>> getArticlesInNode(int nodeId) async {
    final response = await http.get(Uri.parse('$baseUrl/legal/nodes/$nodeId/articles'));
    if (response.statusCode == 200) {
      final List<dynamic> data = jsonDecode(utf8.decode(response.bodyBytes));
      return data.map((json) => LegalArticle.fromJson(json)).toList();
    }
    throw Exception('Failed to load articles');
  }

  Future<List<LegalArticle>> getArticlesForDocument(int documentId, {int page = 0, int size = 20}) async {
    final response = await http.get(Uri.parse('$baseUrl/legal/documents/$documentId/articles?page=$page&size=$size'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> data = jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> content = data['content'] ?? [];
      return content.map((json) => LegalArticle.fromJson(json)).toList();
    }
    throw Exception('Failed to load articles for document');
  }

  Future<List<LegalArticle>> searchArticles(String query) async {
    final response = await http.get(Uri.parse('$baseUrl/legal/search?q=$query'));
    if (response.statusCode == 200) {
      final List<dynamic> data = jsonDecode(utf8.decode(response.bodyBytes));
      return data.map((json) => LegalArticle.fromJson(json)).toList();
    }
    throw Exception('Search failed');
  }
}
