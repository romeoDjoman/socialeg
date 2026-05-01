class AnalysisCategory {
  final int id;
  final String name;
  final String slug;
  final String colorCode;

  AnalysisCategory({
    required this.id,
    required this.name,
    required this.slug,
    required this.colorCode,
  });

  factory AnalysisCategory.fromJson(Map<String, dynamic> json) {
    return AnalysisCategory(
      id: json['id'],
      name: json['name'] ?? '',
      slug: json['slug'] ?? '',
      colorCode: json['colorCode'] ?? '#000000',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'slug': slug,
      'colorCode': colorCode,
    };
  }
}

class Expert {
  final int id;
  final String fullName;
  final String titleRole;
  final String bio;
  final String avatarUrl;

  Expert({
    required this.id,
    required this.fullName,
    required this.titleRole,
    required this.bio,
    required this.avatarUrl,
  });

  factory Expert.fromJson(Map<String, dynamic> json) {
    return Expert(
      id: json['id'],
      fullName: json['fullName'] ?? '',
      titleRole: json['titleRole'] ?? '',
      bio: json['bio'] ?? '',
      avatarUrl: json['avatarUrl'] ?? '',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'fullName': fullName,
      'titleRole': titleRole,
      'bio': bio,
      'avatarUrl': avatarUrl,
    };
  }
}

class Analysis {
  final int id;
  final String title;
  final String slug;
  final String excerpt;
  final String content;
  final String status;
  final DateTime publishedAt;
  final int viewCount;
  final int readingTimeMinutes;
  final Expert? expert;
  final AnalysisCategory? category;
  final bool isPremium;

  Analysis({
    required this.id,
    required this.title,
    required this.slug,
    required this.excerpt,
    required this.content,
    required this.status,
    required this.publishedAt,
    required this.viewCount,
    required this.readingTimeMinutes,
    this.expert,
    this.category,
    this.isPremium = false,
  });

  factory Analysis.fromJson(Map<String, dynamic> json) {
    return Analysis(
      id: json['id'],
      title: json['title'] ?? '',
      slug: json['slug'] ?? '',
      excerpt: json['excerpt'] ?? '',
      content: json['content'] ?? '',
      status: json['status'] ?? 'DRAFT',
      publishedAt: json['publishedAt'] != null
          ? DateTime.parse(json['publishedAt'])
          : DateTime.now(),
      viewCount: json['viewCount'] ?? 0,
      readingTimeMinutes: json['readingTimeMinutes'] ?? 0,
      expert: json['expert'] != null ? Expert.fromJson(json['expert']) : null,
      category: json['category'] != null
          ? AnalysisCategory.fromJson(json['category'])
          : null,
      isPremium: json['isPremium'] ?? false,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'slug': slug,
      'excerpt': excerpt,
      'content': content,
      'status': status,
      'publishedAt': publishedAt.toIso8601String(),
      'viewCount': viewCount,
      'readingTimeMinutes': readingTimeMinutes,
      'expert': expert?.toJson(),
      'category': category?.toJson(),
      'isPremium': isPremium,
    };
  }
}
