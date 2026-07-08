import '../utils/strapi_blocks_converter.dart';

class LegalDocument {
  final int id;
  final String type;
  final String title;
  final String status;
  final String? officialSource;
  final DateTime? promulgationDate;
  final DateTime? lastRevisionDate;
  final String? description;

  final bool isPremium;

  LegalDocument({
    required this.id,
    required this.type,
    required this.title,
    required this.status,
    this.officialSource,
    this.promulgationDate,
    this.lastRevisionDate,
    this.description,
    this.isPremium = true,
  });

  factory LegalDocument.fromJson(Map<String, dynamic> json) {
    return LegalDocument(
      id: json['id'] ?? 0,
      type: json['type'] ?? '',
      title: json['title'] ?? 'Sans titre',
      status: json['status'] ?? '',
      officialSource: json['officialSource'] ?? json['source'],
      promulgationDate: json['promulgationDate'] != null 
          ? DateTime.tryParse(json['promulgationDate']) 
          : null,
      lastRevisionDate: json['lastRevisionDate'] != null 
          ? DateTime.tryParse(json['lastRevisionDate']) 
          : null,
      description: json['description'],
      isPremium: json['isPremium'] ?? true,
    );
  }
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'type': type,
      'title': title,
      'status': status,
      'officialSource': officialSource,
      'promulgationDate': promulgationDate?.toIso8601String(),
      'lastRevisionDate': lastRevisionDate?.toIso8601String(),
      'description': description,
      'isPremium': isPremium,
    };
  }
}

class DocumentNode {
  final int id;
  final int documentId;
  final int? parentNodeId;
  final String levelType; // LIVRE, TITRE, CHAPITRE, SECTION
  final String title;
  final String? slug;
  final int orderIndex;
  final DocumentNode? parent;
  final List<DocumentNode> children;
  final List<LegalArticle> articles;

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
    this.articles = const [],
  });

  factory DocumentNode.fromJson(Map<String, dynamic> json) {
    return DocumentNode(
      id: json['id'] ?? 0,
      documentId: json['documentId'] is int ? json['documentId'] as int : 0,
      parentNodeId: json['parentNodeId'] ?? (json['parent'] != null ? json['parent']['id'] : null),
      levelType: json['levelType']?.toString() ?? 'CHAPITRE',
      title: json['title']?.toString() ?? '',
      slug: json['slug']?.toString(),
      orderIndex: json['orderIndex'] ?? 0,
      parent: json['parent'] != null && json['parent']['id'] != null ? DocumentNode.fromJson(json['parent']) : null,
      children: (json['children'] as List<dynamic>?)
          ?.map((e) => DocumentNode.fromJson(e as Map<String, dynamic>))
          .toList() ?? [],
      articles: (json['articles'] as List<dynamic>?)
          ?.map((e) => LegalArticle.fromJson(e as Map<String, dynamic>))
          .toList() ?? [],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'documentId': documentId,
      'parentNodeId': parentNodeId,
      'levelType': levelType,
      'title': title,
      'slug': slug,
      'orderIndex': orderIndex,
      'children': children.map((e) => e.toJson()).toList(),
      'articles': articles.map((e) => e.toJson()).toList(),
    };
  }
}

typedef StructureDocumentModel = DocumentNode;
typedef ArticleJuridiqueModel = LegalArticle;


class LegalArticleRevision {
  final int id;
  final String content;
  final String label;
  final DateTime? validFrom;
  final DateTime? validTo;
  final String? changeReason;
  final String? author;

  LegalArticleRevision({
    required this.id,
    required this.content,
    required this.label,
    this.validFrom,
    this.validTo,
    this.changeReason,
    this.author,
  });

  factory LegalArticleRevision.fromJson(Map<String, dynamic> json) {
    return LegalArticleRevision(
      id: json['id'],
      content: json['content'],
      label: json['label'],
      validFrom: json['validFrom'] != null ? DateTime.parse(json['validFrom']) : null,
      validTo: json['validTo'] != null ? DateTime.parse(json['validTo']) : null,
      changeReason: json['changeReason'],
      author: json['author'],
    );
  }
}

class LegalArticle {
  final int id;
  final int documentId;
  final int nodeId;
  final String number;
  final String title;
  final String? excerpt;
  final String content;
  final DateTime? effectiveDate;
  final List<String> tags;
  final String status;
  final List<LegalArticleRevision> revisions;
  final bool isPremium;

  LegalArticle({
    required this.id,
    required this.documentId,
    required this.nodeId,
    required this.number,
    required this.title,
    this.excerpt,
    required this.content,
    this.effectiveDate,
    required this.tags,
    required this.status,
    this.revisions = const [],
    this.isPremium = false,
  });

  factory LegalArticle.fromJson(Map<String, dynamic> json) {
    return LegalArticle(
      id: json['id'] ?? 0,
      documentId: json['documentId'] is int ? json['documentId'] as int : 0,
      nodeId: json['nodeId'] is int ? json['nodeId'] as int : 0,
      number: json['number']?.toString() ?? '',
      title: json['title']?.toString() ?? '',
      excerpt: json['excerpt']?.toString(),
      content: StrapiBlocksConverter.convert(json['content']),
      effectiveDate: json['effectiveDate'] != null 
          ? DateTime.tryParse(json['effectiveDate'].toString()) 
          : null,
      tags: List<String>.from(json['tags'] ?? []),
      status: json['status']?.toString() ?? 'PUBLISHED',
      revisions: (json['revisions'] as List? ?? [])
          .map((r) => LegalArticleRevision.fromJson(r))
          .toList(),
      isPremium: json['isPremium'] ?? false,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'documentId': documentId,
      'nodeId': nodeId,
      'number': number,
      'title': title,
      'excerpt': excerpt,
      'content': content,
      'effectiveDate': effectiveDate?.toIso8601String(),
      'tags': tags,
      'status': status,
      'isPremium': isPremium,
    };
  }
}
