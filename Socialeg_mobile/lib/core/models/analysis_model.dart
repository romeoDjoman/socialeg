import '../utils/strapi_blocks_converter.dart';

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
      id: json['id'] ?? 0,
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
      id: json['id'] ?? 0,
      fullName: json['fullName'] ?? json['name'] ?? '',
      titleRole: json['titleRole'] ?? json['profession'] ?? '',
      bio: json['bio'] ?? '',
      avatarUrl: json['avatarUrl'] ?? 
                 (json['profilePicture'] is Map ? json['profilePicture']['url'] : json['profilePicture']?.toString()) ?? 
                 '',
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
  final String? imageUrl;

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
    this.imageUrl,
  });

  factory Analysis.fromJson(Map<String, dynamic> json) {
    // Handle relation that might be a list or object
    dynamic expertData = json['expert'];
    if (expertData is List && expertData.isNotEmpty) {
      expertData = expertData[0];
    } else if (expertData is List) {
      expertData = null;
    }

    dynamic categoryData = json['category'];
    if (categoryData is List && categoryData.isNotEmpty) {
      categoryData = categoryData[0];
    } else if (categoryData is List) {
      categoryData = null;
    }

    return Analysis(
      id: json['id'] ?? 0,
      title: json['title'] ?? '',
      slug: json['slug'] ?? '',
      excerpt: json['excerpt'] ?? '',
      content: StrapiBlocksConverter.convert(json['content']),
      status: json['status'] ?? 'DRAFT',
      publishedAt: json['publishedAt'] != null
          ? DateTime.parse(json['publishedAt'])
          : DateTime.now(),
      viewCount: json['viewCount'] ?? 0,
      readingTimeMinutes: json['readingTimeMinutes'] ?? 0,
      expert: (expertData != null && expertData is Map<String, dynamic>) 
          ? Expert.fromJson(expertData) 
          : null,
      category: (categoryData != null && categoryData is Map<String, dynamic>) 
          ? AnalysisCategory.fromJson(categoryData) 
          : null,
      isPremium: json['isPremium'] ?? false,
      imageUrl: json['imageUrl'],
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
      'imageUrl': imageUrl,
    };
  }
}
