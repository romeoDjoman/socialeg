
class LegalDocument {
  final int id;
  final String type;
  final String title;
  final String status;
  final String? officialSource;
  final DateTime? promulgationDate;
  final DateTime? lastRevisionDate;

  LegalDocument({
    required this.id,
    required this.type,
    required this.title,
    required this.status,
    this.officialSource,
    this.promulgationDate,
    this.lastRevisionDate,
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
    );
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

  DocumentNode({
    required this.id,
    required this.documentId,
    required this.parentNodeId,
    required this.levelType,
    required this.title,
    this.slug,
    required this.orderIndex,
  });

  factory DocumentNode.fromJson(Map<String, dynamic> json) {
    return DocumentNode(
      id: json['id'],
      documentId: json['documentId'],
      parentNodeId: json['parentNodeId'],
      levelType: json['levelType'],
      title: json['title'],
      slug: json['slug'],
      orderIndex: json['orderIndex'],
    );
  }
}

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
      id: json['id'],
      documentId: json['documentId'],
      nodeId: json['nodeId'],
      number: json['number'],
      title: json['title'] ?? '',
      excerpt: json['excerpt'],
      content: json['content'],
      effectiveDate: json['effectiveDate'] != null 
          ? DateTime.parse(json['effectiveDate']) 
          : null,
      tags: List<String>.from(json['tags'] ?? []),
      status: json['status'],
      revisions: (json['revisions'] as List? ?? [])
          .map((r) => LegalArticleRevision.fromJson(r))
          .toList(),
      isPremium: json['isPremium'] ?? false,
    );
  }
}
