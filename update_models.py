with open('/Users/romy/Documents/work/projects/socialeg-flutter/lib/core/models/legal_models.dart', 'r') as f:
    content = f.read()

replacement = """class DocumentNode {
  final int id;
  final int documentId;
  final int? parentNodeId;
  final String levelType; // LIVRE, TITRE, CHAPITRE, SECTION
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
      documentId: json['documentId'] ?? 0,
      parentNodeId: json['parentNodeId'] ?? (json['parent'] != null ? json['parent']['id'] : null),
      levelType: json['levelType'] ?? 'CHAPITRE',
      title: json['title'] ?? '',
      slug: json['slug'],
      orderIndex: json['orderIndex'] ?? 0,
      parent: json['parent'] != null && json['parent']['id'] != null ? DocumentNode.fromJson(json['parent']) : null,
      children: (json['children'] as List<dynamic>?)
          ?.map((e) => DocumentNode.fromJson(e as Map<String, dynamic>))
          .toList() ?? [],
    );
  }
}

typedef StructureDocumentModel = DocumentNode;
typedef ArticleJuridiqueModel = LegalArticle;
"""

import re
content = re.sub(r'class DocumentNode \{.*?\n\}', replacement, content, flags=re.DOTALL)

with open('/Users/romy/Documents/work/projects/socialeg-flutter/lib/core/models/legal_models.dart', 'w') as f:
    f.write(content)

print("Updated models")
