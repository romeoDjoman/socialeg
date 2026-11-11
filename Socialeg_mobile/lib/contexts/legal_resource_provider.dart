import 'package:flutter/material.dart';
import '../core/models/legal_models.dart';
import '../core/models/resource_model.dart';
import '../core/services/legal_resource_service.dart';
import '../core/services/offline_service.dart';

class LegalResourceProvider extends ChangeNotifier {
  final LegalResourceService _service = LegalResourceService();

  List<LegalDocument> _documents = [];
  List<ResourceModel> _resources = [];
  final Map<int, List<LegalArticle>> _documentArticles = {};
  final Map<int, List<DocumentNode>> _documentNodes = {};
  bool _isLoading = false;
  String? _error;

  // New states for interactive reader
  List<StructureDocumentModel> _interactiveTree = [];
  List<dynamic> _flattenedDocument =
      []; // Contains both StructureDocumentModel and ArticleJuridiqueModel
  List<LegalArticle> _unattachedArticles = [];
  int? _selectedNodeId;

  Set<int> _cachedDocIds = {};
  Set<int> get cachedDocIds => _cachedDocIds;

  bool isDocumentCached(int id) => _cachedDocIds.contains(id);

  LegalResourceProvider() {
    checkCachedDocuments();
  }

  Future<void> checkCachedDocuments() async {
    try {
      final cached = await OfflineService.getAllCachedDocuments();
      _cachedDocIds = cached.map((e) => e['id'] as int).toSet();
      notifyListeners();
    } catch (_) {}
  }

  Future<void> cacheDocumentOffline(LegalDocument document) async {
    try {
      final nodes = await _service.getInteractiveDocumentTree(document.id);
      final allArticles =
          await _service.getArticlesForDocument(document.id, size: 5000);
      await OfflineService.cacheDocument(document, {
        'nodes': nodes.map((n) => n.toJson()).toList(),
        'articles': allArticles.map((a) => a.toJson()).toList(),
      });
      _cachedDocIds.add(document.id);
      notifyListeners();
    } catch (e) {
      debugPrint("Error caching document: $e");
    }
  }

  Future<void> removeDocumentFromCache(int id) async {
    try {
      await OfflineService.removeCachedDocument(id);
      _cachedDocIds.remove(id);
      notifyListeners();
    } catch (e) {
      debugPrint("Error removing cached document: $e");
    }
  }

  List<LegalDocument> get documents => _documents;
  List<ResourceModel> get resources => _resources;

  LegalDocument? getDocumentById(int id) {
    return _documents.where((d) => d.id == id).firstOrNull;
  }
  bool get isLoading => _isLoading;
  String? get error => _error;
  List<StructureDocumentModel> get interactiveTree => _interactiveTree;
  List<dynamic> get flattenedDocument => _flattenedDocument;
  List<LegalArticle> get unattachedArticles => _unattachedArticles;
  int? get selectedNodeId => _selectedNodeId;

  Future<void> loadInteractiveDocument(LegalDocument document) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final nodes = await _service.getInteractiveDocumentTree(document.id);
      final allArticles =
          await _service.getArticlesForDocument(document.id, size: 5000);

      // Cache the raw data for offline use
      await OfflineService.cacheDocument(document, {
        'nodes': nodes.map((n) => n.toJson()).toList(),
        'articles': allArticles.map((a) => a.toJson()).toList(),
      });

      _applyInteractiveData(nodes, allArticles);
    } catch (e) {
      debugPrint("Network error, trying offline cache: $e");
      final cached = await OfflineService.getCachedDocument(document.id);
      if (cached != null) {
        final List<StructureDocumentModel> nodes =
            (cached['structure']['nodes'] as List)
                .map((n) => StructureDocumentModel.fromJson(n))
                .toList();
        final List<LegalArticle> allArticles =
            (cached['structure']['articles'] as List)
                .map((a) => LegalArticle.fromJson(a))
                .toList();

        _applyInteractiveData(nodes, allArticles);
        _error = "Affichage du mode hors-ligne (mise à jour impossible)";
      } else {
        _error = e.toString();
      }
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  void _applyInteractiveData(
      List<StructureDocumentModel> nodes, List<LegalArticle> allArticles) {
    final nodeMap = {for (var n in nodes) n.id: n};
    final List<StructureDocumentModel> tree = [];

    final Map<int, List<LegalArticle>> articlesByNode = {};
    final List<LegalArticle> unattachedArticles = [];

    for (var article in allArticles) {
      if (article.nodeId != 0) {
        articlesByNode.putIfAbsent(article.nodeId, () => []).add(article);
      } else {
        unattachedArticles.add(article);
      }
    }

    for (var node in nodes) {
      if (node.parentNodeId != null && nodeMap.containsKey(node.parentNodeId)) {
        final parent = nodeMap[node.parentNodeId]!;
        // Avoid duplicates if already added (safety)
        if (!parent.children.any((c) => c.id == node.id)) {
          parent.children.add(node);
        }
      } else {
        tree.add(node);
      }
      
      // Assign articles to this node
      if (articlesByNode.containsKey(node.id)) {
        node.articles.clear();
        node.articles.addAll(articlesByNode[node.id]!);
      }
    }

    void sortNode(StructureDocumentModel node) {
      node.children.sort((a, b) => a.orderIndex.compareTo(b.orderIndex));
      for (var child in node.children) {
        sortNode(child);
      }
    }

    tree.sort((a, b) => a.orderIndex.compareTo(b.orderIndex));
    for (var root in tree) {
      sortNode(root);
    }

    final List<dynamic> flatList = [];
    flatList.addAll(unattachedArticles);

    void traverse(StructureDocumentModel node) {
      flatList.add(node);
      flatList.addAll(node.articles);
      for (var child in node.children) {
        traverse(child);
      }
    }

    for (var root in tree) {
      traverse(root);
    }

    _interactiveTree = tree;
    _flattenedDocument = flatList;
    _unattachedArticles = unattachedArticles;
    _selectedNodeId = null;
  }

  void selectNode(int nodeId) {
    _selectedNodeId = nodeId;
    notifyListeners();
  }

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

  Future<void> loadResources(
      {int? categoryId, String? domainSlug, int? documentId}) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _resources = await _service.getResources(
          categoryId: categoryId,
          domainSlug: domainSlug,
          documentId: documentId);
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

  Future<List<LegalArticle>> loadMoreArticles(int documentId,
      {int page = 0}) async {
    try {
      final newArticles =
          await _service.getArticlesForDocument(documentId, page: page);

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

  Future<List<LegalArticle>> searchArticles(String query) async {
    return await _service.searchArticles(query);
  }
}
