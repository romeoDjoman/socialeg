class ResourceModel {
  final int id;
  final String documentId;
  final String title;
  final String? description;
  final String type; // code, textes, decrets, modeles, publications, mediatheque
  final String accessType; // free, subscription, one-time
  final double? price;
  final int? pages;
  final String? author;
  final int downloads;
  final double rating;
  final String? content;
  final DateTime? publishDate;
  final int? categoryId;
  final int? readerDocumentId;
  final bool isPremium;

  ResourceModel({
    required this.id,
    required this.documentId,
    required this.title,
    this.description,
    required this.type,
    required this.accessType,
    this.price,
    this.pages,
    this.author,
    this.downloads = 0,
    this.rating = 0.0,
    this.content,
    this.publishDate,
    this.categoryId,
    this.readerDocumentId,
    this.isPremium = false,
  });

  factory ResourceModel.fromJson(Map<String, dynamic> json) {
    return ResourceModel(
      id: json['id'],
      documentId: json['documentId'] ?? json['id'].toString(),
      title: json['title'] ?? '',
      description: json['description'],
      type: json['type'] ?? 'code',
      accessType: json['accessType'] ?? 'free',
      price: json['price'] != null ? (json['price'] as num).toDouble() : null,
      pages: json['pages'],
      author: json['author'],
      downloads: json['downloads'] ?? 0,
      rating: json['rating'] != null ? (json['rating'] as num).toDouble() : 0.0,
      content: json['content'],
      publishDate: json['publishDate'] != null ? DateTime.parse(json['publishDate']) : null,
      categoryId: json['category']?['id'],
      readerDocumentId: json['reader_document']?['id'],
      isPremium: json['isPremium'] ?? (json['accessType'] == 'subscription'),
    );
  }
}
