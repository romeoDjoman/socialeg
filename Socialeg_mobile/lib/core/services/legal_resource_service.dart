import 'dart:convert';
import '../api_constants.dart';
import 'api_client.dart';
import '../models/legal_models.dart';
import '../models/resource_model.dart';
import 'package:path_provider/path_provider.dart';
import 'dart:io';

class LegalResourceService {
  final String baseUrl = ApiConstants.baseUrl;
  final ApiClient _apiClient = ApiClient();

  Future<List<ResourceModel>> getResources(
      {int? categoryId, String? domainSlug, int? documentId}) async {
    String url = '$baseUrl/resources?dummy=1';
    if (documentId != null) {
      url += '&documentId=$documentId';
    } else if (categoryId != null) {
      url += '&categoryId=$categoryId';
    } else if (domainSlug != null) {
      url += '&domainSlug=$domainSlug';
    }

    final response = await _apiClient.get(Uri.parse(url));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body =
          jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      return data.map((json) => ResourceModel.fromJson(json)).toList();
    }
    throw Exception('Failed to load resources');
  }

  Future<List<LegalDocument>> getDocuments({String? domainSlug}) async {
    String url = '$baseUrl/legal-documents?dummy=1';
    if (domainSlug != null) {
      url += '&domainSlug=$domainSlug';
    }

    final response = await _apiClient.get(Uri.parse(url));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body =
          jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      return data.map((json) => LegalDocument.fromJson(json)).toList();
    }
    throw Exception('Failed to load documents');
  }

  Future<LegalDocument?> getDocumentById(int id) async {
    final response = await _apiClient
        .get(Uri.parse('$baseUrl/legal-documents/$id'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body =
          jsonDecode(utf8.decode(response.bodyBytes));
      return LegalDocument.fromJson(body['data']);
    }
    return null;
  }

  Future<List<DocumentNode>> getTableOfContents(int documentId) async {
    // Strapi 5 Filter: find nodes where legal_document.id == documentId
    final response = await _apiClient.get(Uri.parse(
        '$baseUrl/document-nodes?documentId=$documentId'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body =
          jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];

      // Map and inject documentId manually as the model expects it flat
      return data.map((json) {
        final Map<String, dynamic> mapped = Map.from(json);
        mapped['documentId'] = documentId;
        // Handle parent relation if present
        if (json['parent'] != null) {
          mapped['parentNodeId'] = json['parent']['id'];
        }
        return DocumentNode.fromJson(mapped);
      }).toList();
    }
    throw Exception('Failed to load TOC from Strapi');
  }

  Future<List<DocumentNode>> getInteractiveDocumentTree(int documentId) async {
    final response = await _apiClient.get(Uri.parse(
        '$baseUrl/document-nodes?documentId=$documentId'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body =
          jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];

      return data.map((json) {
        final Map<String, dynamic> mapped = Map.from(json);
        mapped['documentId'] = documentId;
        if (json['parent'] != null) {
          mapped['parentNodeId'] = json['parent']['id'];
        }
        return DocumentNode.fromJson(mapped);
      }).toList();
    }
    throw Exception('Failed to load interactive tree from Strapi');
  }

  Future<List<LegalArticle>> getArticlesInNode(int nodeId) async {
    // Strapi 5 Filter: find articles where document_node.id == nodeId
    final response = await _apiClient.get(Uri.parse(
        '$baseUrl/legal-articles?nodeId=$nodeId'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body =
          jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];

      return data.map((json) {
        final Map<String, dynamic> mapped = Map.from(json);
        // Inject IDs for flat model compatibility
        if (json['legal_document'] != null) {
          mapped['documentId'] = json['legal_document']['id'];
        }
        mapped['nodeId'] = nodeId;
        return LegalArticle.fromJson(mapped);
      }).toList();
    }
    throw Exception('Failed to load articles from Strapi');
  }

  Future<List<LegalArticle>> getArticlesForDocument(int documentId,
      {int page = 1, int size = 20}) async {
    final response = await _apiClient.get(Uri.parse(
        '$baseUrl/legal-articles?documentId=$documentId&page=$page&size=$size'));

    if (response.statusCode == 200) {
      final Map<String, dynamic> body =
          jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];

      return data.map((json) {
        final Map<String, dynamic> mapped = Map.from(json);
        mapped['documentId'] = documentId;
        if (json['document_node'] != null) {
          mapped['nodeId'] = json['document_node']['id'];
        }
        return LegalArticle.fromJson(mapped);
      }).toList();
    }
    throw Exception('Failed to load articles for document from Strapi');
  }

  Future<List<LegalArticle>> searchArticles(String query) async {
    final response = await _apiClient.get(Uri.parse('$baseUrl/legal-articles?'
        'query=${Uri.encodeComponent(query)}'));

    if (response.statusCode == 200) {
      final Map<String, dynamic> body =
          jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      return data.map((json) => LegalArticle.fromJson(json)).toList();
    }
    throw Exception('Search failed on Strapi');
  }

  Future<String> exportDocument(int documentId, String format) async {
    final response = await _apiClient.get(
        Uri.parse('$baseUrl/legal-documents/$documentId/export/$format'));

    if (response.statusCode == 200) {
      final dir = await getApplicationDocumentsDirectory();
      final file = File('${dir.path}/document_$documentId.$format');
      await file.writeAsBytes(response.bodyBytes);
      return file.path;
    }
    throw Exception('Failed to export document');
  }
}
