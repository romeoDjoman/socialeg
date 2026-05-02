import 'dart:convert';
import 'package:http/http.dart' as http;

class DocumentNode {
  final int id;
  final int? parentNodeId;
  final List<DocumentNode> children;

  DocumentNode({required this.id, this.parentNodeId, this.children = const []});

  factory DocumentNode.fromJson(Map<String, dynamic> json) {
    return DocumentNode(
      id: json['id'],
      parentNodeId: json['parentNodeId'] ?? (json['parent'] != null ? json['parent']['id'] : null),
      children: (json['children'] as List<dynamic>?)
          ?.map((e) => DocumentNode.fromJson(e as Map<String, dynamic>))
          .toList() ?? [],
    );
  }
}

class LegalArticle {
  final int id;
  final int nodeId;

  LegalArticle({required this.id, required this.nodeId});

  factory LegalArticle.fromJson(Map<String, dynamic> json) {
    return LegalArticle(
      id: json['id'],
      nodeId: json['nodeId'] is int ? json['nodeId'] as int : 0,
    );
  }
}

void main() async {
  try {
    int documentId = 198;
    print("Fetching nodes...");
    final nodeRes = await http.get(Uri.parse('http://127.0.0.1:1338/api/document-nodes?filters[legal_document][id][\$eq]=$documentId&sort=orderIndex:asc&populate=*'));
    final nodeData = jsonDecode(utf8.decode(nodeRes.bodyBytes))['data'] as List<dynamic>;
    
    final nodes = nodeData.map((json) {
      final mapped = Map<String, dynamic>.from(json);
      if (json['parent'] != null) {
        mapped['parentNodeId'] = json['parent']['id'];
      }
      return DocumentNode.fromJson(mapped);
    }).toList();
    
    print("Fetched " + nodes.length.toString() + " nodes");

    print("Fetching articles...");
    final artRes = await http.get(Uri.parse('http://127.0.0.1:1338/api/legal-articles?filters[legal_document][id][\$eq]=$documentId&pagination[page]=1&pagination[pageSize]=5000&populate=*'));
    final artData = jsonDecode(utf8.decode(artRes.bodyBytes))['data'] as List<dynamic>;
    
    final allArticles = artData.map((json) {
      final mapped = Map<String, dynamic>.from(json);
      if (json['document_node'] != null) mapped['nodeId'] = json['document_node']['id'];
      return LegalArticle.fromJson(mapped);
    }).toList();
    
    print("Fetched " + allArticles.length.toString() + " articles");

    final nodeMap = {for (var n in nodes) n.id: n};
    final List<DocumentNode> tree = [];
    
    final Map<int, List<LegalArticle>> articlesByNode = {};
    for (var article in allArticles) {
      if (article.nodeId != 0) {
        articlesByNode.putIfAbsent(article.nodeId, () => []).add(article);
      }
    }
    
    for (var node in nodes) {
      if (node.parentNodeId != null && nodeMap.containsKey(node.parentNodeId)) {
        final parent = nodeMap[node.parentNodeId]!;
        parent.children.removeWhere((c) => c.id == node.id);
        parent.children.add(node);
      } else {
        tree.add(node);
      }
    }
    
    final List<dynamic> flatList = [];
    void traverse(DocumentNode node) {
      flatList.add(node);
      if (articlesByNode.containsKey(node.id)) {
         flatList.addAll(articlesByNode[node.id]!);
      }
      for (var child in node.children) {
        traverse(child);
      }
    }
    
    for (var root in tree) {
      traverse(root);
    }
    
    print("SUCCESS: tree size " + tree.length.toString() + ", flatList size " + flatList.length.toString());
  } catch (e, stack) {
    print("ERROR: " + e.toString() + "\n" + stack.toString());
  }
}
