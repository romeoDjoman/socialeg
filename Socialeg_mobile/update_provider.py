with open('/Users/romy/Documents/work/projects/socialeg-flutter/lib/contexts/legal_resource_provider.dart', 'r') as f:
    content = f.read()

replacement = """class LegalResourceProvider extends ChangeNotifier {
  final LegalResourceService _service = LegalResourceService();

  List<LegalDocument> _documents = [];
  List<ResourceModel> _resources = [];
  Map<int, List<LegalArticle>> _documentArticles = {};
  Map<int, List<DocumentNode>> _documentNodes = {};
  bool _isLoading = false;
  String? _error;

  // New states for interactive reader
  List<StructureDocumentModel> _interactiveTree = [];
  int? _selectedNodeId;
  List<ArticleJuridiqueModel> _selectedNodeArticles = [];

  List<LegalDocument> get documents => _documents;
  List<ResourceModel> get resources => _resources;
  bool get isLoading => _isLoading;
  String? get error => _error;
  List<StructureDocumentModel> get interactiveTree => _interactiveTree;
  int? get selectedNodeId => _selectedNodeId;
  List<ArticleJuridiqueModel> get selectedNodeArticles => _selectedNodeArticles;

  Future<void> loadInteractiveDocument(int documentId) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final nodes = await _service.getInteractiveDocumentTree(documentId);
      
      // Build the tree
      final nodeMap = {for (var n in nodes) n.id: n};
      final List<StructureDocumentModel> tree = [];
      
      for (var node in nodes) {
        if (node.parentNodeId != null && nodeMap.containsKey(node.parentNodeId)) {
          nodeMap[node.parentNodeId]!.children.add(node);
        } else {
          tree.add(node);
        }
      }
      
      _interactiveTree = tree;
      _selectedNodeId = null;
      _selectedNodeArticles = [];
    } catch (e) {
      _error = e.toString();
      debugPrint("Error loading interactive tree: $e");
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> selectNode(int nodeId) async {
    _selectedNodeId = nodeId;
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _selectedNodeArticles = await _service.getArticlesInNode(nodeId);
    } catch (e) {
      _error = e.toString();
      debugPrint("Error loading articles for node: $e");
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  List<LegalArticle> getArticlesForDocument(int documentId) {"""

import re
content = re.sub(r'class LegalResourceProvider extends ChangeNotifier \{.*?List<LegalArticle> getArticlesForDocument\(int documentId\) \{', replacement, content, flags=re.DOTALL)

with open('/Users/romy/Documents/work/projects/socialeg-flutter/lib/contexts/legal_resource_provider.dart', 'w') as f:
    f.write(content)

print("Updated provider")
