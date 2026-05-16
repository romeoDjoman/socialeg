class Tool {
  final int? id;
  final String title;
  final String? description;
  final String category;
  final String? fileUrl;
  final String? fileFormat;
  final String? fileSize;
  final DateTime? publishedAt;
  final int downloadCount;
  final bool isPremium;

  Tool({
    this.id,
    required this.title,
    this.description,
    required this.category,
    this.fileUrl,
    this.fileFormat,
    this.fileSize,
    this.publishedAt,
    this.downloadCount = 0,
    this.isPremium = false,
  });

  factory Tool.fromJson(Map<String, dynamic> json) {
    return Tool(
      id: json['id'],
      title: json['title'] ?? '',
      description: json['description'],
      category: json['type'] ?? json['category'] ?? '',
      fileUrl: json['fileUrl'],
      fileFormat: json['fileFormat'],
      fileSize: json['fileSize'],
      publishedAt: json['publishedAt'] != null ? DateTime.parse(json['publishedAt']) : null,
      downloadCount: json['downloadCount'] ?? 0,
      isPremium: json['isPremium'] ?? false,
    );
  }
  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'description': description,
      'category': category,
      'fileUrl': fileUrl,
      'fileFormat': fileFormat,
      'fileSize': fileSize,
      'publishedAt': publishedAt?.toIso8601String(),
      'downloadCount': downloadCount,
      'isPremium': isPremium,
    };
  }
}
