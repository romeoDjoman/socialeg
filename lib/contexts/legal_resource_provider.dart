import 'package:flutter/material.dart';
import '../core/models/legal_models.dart';
import '../core/models/resource_model.dart';
import '../core/services/legal_resource_service.dart';

class LegalResourceProvider extends ChangeNotifier {
  final LegalResourceService _service = LegalResourceService();

  List<LegalDocument> _documents = [];
  List<ResourceModel> _resources = [];
  Map<int, List<LegalArticle>> _documentArticles = {};
  Map<int, List<DocumentNode>> _documentNodes = {};
  bool _isLoading = false;
  String? _error;

  List<LegalDocument> get documents => _documents;
  List<ResourceModel> get resources => _resources;
  bool get isLoading => _isLoading;
  String? get error => _error;

  List<LegalArticle> getArticlesForDocument(int documentId) {
    return _documentArticles[documentId] ?? [];
  }

  Future<void> loadDocuments({String? domainSlug}) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _documents = await _service.getDocuments(domainSlug: domainSlug);
    } catch (e) {
      _error = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> loadResources({int? categoryId, String? domainSlug, int? documentId}) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _resources = await _service.getResources(categoryId: categoryId, domainSlug: domainSlug, documentId: documentId);
    } catch (e) {
      _error = e.toString();
      debugPrint("Error loading resources: $e");
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<List<DocumentNode>> getTableOfContents(int documentId) async {
    if (_documentNodes.containsKey(documentId)) {
      return _documentNodes[documentId]!;
    }
    try {
      final nodes = await _service.getTableOfContents(documentId);
      _documentNodes[documentId] = nodes;
      notifyListeners();
      return nodes;
    } catch (e) {
      debugPrint("Error loading TOC: $e");
      return [];
    }
  }

  /// Returns the path of nodes from Root down to the given [nodeId]
  List<DocumentNode> getNodePath(int documentId, int nodeId) {
    final nodes = _documentNodes[documentId];
    if (nodes == null || nodes.isEmpty) return [];

    final Map<int, DocumentNode> nodeMap = {for (var n in nodes) n.id: n};
    final List<DocumentNode> path = [];

    int? currentId = nodeId;
    while (currentId != null && nodeMap.containsKey(currentId)) {
      final node = nodeMap[currentId]!;
      path.insert(0, node); // prepend
      currentId = node.parentNodeId;
    }
    return path;
  }

  Future<List<LegalArticle>> loadMoreArticles(int documentId, {int page = 0}) async {
    try {
      final newArticles = await _service.getArticlesForDocument(documentId, page: page);
      
      final currentArticles = _documentArticles[documentId] ?? [];
      if (page == 0) {
        _documentArticles[documentId] = newArticles;
      } else {
        _documentArticles[documentId] = [...currentArticles, ...newArticles];
      }
      
      notifyListeners();
      return newArticles;
    } catch (e) {
      debugPrint("Error loading more articles: $e");
      return [];
    }
  }

  Future<List<LegalArticle>> getArticles(int nodeId) async {
    return await _service.getArticlesInNode(nodeId);
  }
}
