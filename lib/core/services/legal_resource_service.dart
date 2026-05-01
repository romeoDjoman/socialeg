import 'dart:convert';
import 'package:http/http.dart' as http;
import '../api_constants.dart';
import '../models/legal_models.dart';
import '../models/resource_model.dart';

class LegalResourceService {
  final String baseUrl = ApiConstants.baseUrl;

  Future<List<ResourceModel>> getResources({int? categoryId, String? domainSlug, int? documentId}) async {
    String url = '$baseUrl/resources?populate=*&sort=id:asc';
    if (documentId != null) {
      url += '&filters[reader_document][id][\$eq]=$documentId';
    } else if (categoryId != null) {
      url += '&filters[category][id][\$eq]=$categoryId';
    } else if (domainSlug != null) {
      url += '&filters[category][domain][slugId][\$eq]=$domainSlug';
    }
    
    final response = await http.get(Uri.parse(url));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      return data.map((json) => ResourceModel.fromJson(json)).toList();
    }
    throw Exception('Failed to load resources');
  }

  Future<List<LegalDocument>> getDocuments({String? domainSlug}) async {
    String url = '$baseUrl/legal-documents?populate=*&sort=id:asc';
    if (domainSlug != null) {
      url += '&filters[domain][slugId][\$eq]=$domainSlug';
    }
    
    final response = await http.get(Uri.parse(url));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      return data.map((json) => LegalDocument.fromJson(json)).toList();
    }
    throw Exception('Failed to load documents');
  }

  Future<List<DocumentNode>> getTableOfContents(int documentId) async {
    // Strapi 5 Filter: find nodes where legal_document.id == documentId
    final response = await http.get(Uri.parse('$baseUrl/document-nodes?filters[legal_document][id][\$eq]=$documentId&sort=orderIndex:asc&populate=*'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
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
    final response = await http.get(Uri.parse('$baseUrl/document-nodes?filters[legal_document][id][\$eq]=$documentId&sort=orderIndex:asc&populate=*'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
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
    final response = await http.get(Uri.parse('$baseUrl/legal-articles?filters[document_node][id][\$eq]=$nodeId&populate=*'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      
      return data.map((json) {
        final Map<String, dynamic> mapped = Map.from(json);
        // Inject IDs for flat model compatibility
        if (json['legal_document'] != null) mapped['documentId'] = json['legal_document']['id'];
        mapped['nodeId'] = nodeId;
        return LegalArticle.fromJson(mapped);
      }).toList();
    }
    throw Exception('Failed to load articles from Strapi');
  }

  Future<List<LegalArticle>> getArticlesForDocument(int documentId, {int page = 0, int size = 20}) async {
    // Strapi 5 uses 1-based paging
    final int strapiPage = page + 1;
    final response = await http.get(Uri.parse('$baseUrl/legal-articles?filters[legal_document][id][\$eq]=$documentId&pagination[page]=$strapiPage&pagination[pageSize]=$size&populate=*'));
    
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      
      return data.map((json) {
        final Map<String, dynamic> mapped = Map.from(json);
        mapped['documentId'] = documentId;
        if (json['document_node'] != null) mapped['nodeId'] = json['document_node']['id'];
        return LegalArticle.fromJson(mapped);
      }).toList();
    }
    throw Exception('Failed to load articles for document from Strapi');
  }

  Future<List<LegalArticle>> searchArticles(String query) async {
    final response = await http.get(Uri.parse('$baseUrl/legal-articles?_q=$query&populate=*'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      return data.map((json) => LegalArticle.fromJson(json)).toList();
    }
    throw Exception('Search failed on Strapi');
  }
}
