import 'dart:convert';
import 'dart:io';

class DocumentNode {
  final int id;
  final int documentId;
  final int? parentNodeId;
  final String levelType;
  final String title;
  final String? slug;
  final int orderIndex;
  final DocumentNode? parent;
  final List<DocumentNode> children;

  DocumentNode({
    required this.id,
    required this.documentId,
    required this.parentNodeId,
    required this.levelType,
    required this.title,
    this.slug,
    required this.orderIndex,
    this.parent,
    this.children = const [],
  });

  factory DocumentNode.fromJson(Map<String, dynamic> json) {
    return DocumentNode(
      id: json['id'],
      documentId: json['documentId'] is int ? json['documentId'] as int : 0,
      parentNodeId: json['parentNodeId'] ??
          (json['parent'] != null ? json['parent']['id'] : null),
      levelType: json['levelType'] ?? 'CHAPITRE',
      title: json['title'] ?? '',
      slug: json['slug'],
      orderIndex: json['orderIndex'] ?? 0,
      parent: json['parent'] != null && json['parent']['id'] != null
          ? DocumentNode.fromJson(json['parent'])
          : null,
      children: (json['children'] as List<dynamic>?)
              ?.map((e) => DocumentNode.fromJson(e as Map<String, dynamic>))
              .toList() ??
          [],
    );
  }
}

void main() async {
  final file = File('payload.json');
  final body = jsonDecode(await file.readAsString());
  final data = body['data'] as List<dynamic>;

  try {
    final nodes = data.map((json) {
      final mapped = Map<String, dynamic>.from(json);
      mapped['documentId'] = 196;
      if (json['parent'] != null) {
        mapped['parentNodeId'] = json['parent']['id'];
      }
      return DocumentNode.fromJson(mapped);
    }).toList();

    final nodeMap = {for (var n in nodes) n.id: n};
    final tree = <DocumentNode>[];

    for (var node in nodes) {
      if (node.parentNodeId != null && nodeMap.containsKey(node.parentNodeId)) {
        if (!nodeMap[node.parentNodeId]!.children.any((c) => c.id == node.id)) {
          nodeMap[node.parentNodeId]!.children.add(node);
        }
      } else {
        tree.add(node);
      }
    }
    print("SUCCESS!");
  } catch (e) {
    print("ERROR: \$e");
  }
}
