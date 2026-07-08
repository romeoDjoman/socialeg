class Magazine {
  final int id;
  final String title;
  final String? description;
  final String? issueNumber;
  final String? publishedDate;
  final String? coverImageUrl;
  final String? pdfFileUrl;
  final bool isPremium;

  Magazine({
    required this.id,
    required this.title,
    this.description,
    this.issueNumber,
    this.publishedDate,
    this.coverImageUrl,
    this.pdfFileUrl,
    required this.isPremium,
  });

  factory Magazine.fromJson(Map<String, dynamic> json) {
    return Magazine(
      id: json['id'],
      title: json['title'] ?? '',
      description: json['description'],
      issueNumber: json['issueNumber'],
      publishedDate: json['publishedDate'],
      coverImageUrl: json['coverImageUrl'],
      pdfFileUrl: json['pdfFileUrl'],
      isPremium: json['isPremium'] ?? false,
    );
  }
}
