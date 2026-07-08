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
  final String? contentHtml;
  final String? author;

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
    this.contentHtml,
    this.author,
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
      contentHtml: _parseStrapiBlocks(json['content']),
      author: json['author'],
    );
  }

  static String? _parseStrapiBlocks(dynamic contentObj) {
    if (contentObj == null) return null;
    // If it's already a string (fallback), just return it (or parse basic markdown)
    if (contentObj is String) {
      if (!contentObj.contains('<p>') && !contentObj.contains('<br>') && !contentObj.contains('<h1>')) {
        return _convertMarkdownToHtml(contentObj);
      }
      return contentObj;
    }
    if (contentObj is! List) return null;

    StringBuffer html = StringBuffer();
    for (var block in contentObj) {
      if (block['type'] == 'paragraph') {
        html.write('<p>');
        for (var child in block['children'] ?? []) {
          if (child['type'] == 'text') {
            html.write(_parseTextNode(child));
          }
        }
        html.write('</p>');
      } else if (block['type'] == 'list') {
        String tag = block['format'] == 'ordered' ? 'ol' : 'ul';
        html.write('<$tag>');
        for (var listItem in block['children'] ?? []) {
          if (listItem['type'] == 'list-item') {
            html.write('<li>');
            for (var child in listItem['children'] ?? []) {
              if (child['type'] == 'text') {
                html.write(_parseTextNode(child));
              }
            }
            html.write('</li>');
          }
        }
        html.write('</$tag>');
      } else if (block['type'] == 'heading') {
        String tag = 'h${block['level'] ?? 2}';
        html.write('<$tag>');
        for (var child in block['children'] ?? []) {
          if (child['type'] == 'text') {
            html.write(_parseTextNode(child));
          }
        }
        html.write('</$tag>');
      }
    }
    return html.toString();
  }

  static String _parseTextNode(Map<String, dynamic> child) {
    String text = child['text'] ?? '';
    text = _escapeHtml(text);
    // Handle inline markdown **bold**
    text = text.replaceAllMapped(RegExp(r'\*\*(.*?)\*\*'), (match) => '<b>${match[1]}</b>');
    
    if (child['bold'] == true) {
      text = '<b>$text</b>';
    }
    if (child['italic'] == true) {
      text = '<i>$text</i>';
    }
    if (child['underline'] == true) {
      text = '<u>$text</u>';
    }
    return text;
  }

  static String _convertMarkdownToHtml(String text) {
    String html = text.replaceAll('\r\n', '\n');
    
    html = html.replaceAllMapped(RegExp(r'\*\*(.*?)\*\*'), (match) => '<strong>${match[1]}</strong>');
    
    html = html.replaceAllMapped(RegExp(r'^### (.*?)$', multiLine: true), (match) => '<h3>${match[1]}</h3>');
    html = html.replaceAllMapped(RegExp(r'^## (.*?)$', multiLine: true), (match) => '<h2>${match[1]}</h2>');
    html = html.replaceAllMapped(RegExp(r'^# (.*?)$', multiLine: true), (match) => '<h1>${match[1]}</h1>');
    
    html = html.replaceAllMapped(RegExp(r'^- (.*?)$', multiLine: true), (match) => '<li>${match[1]}</li>');
    
    html = html.replaceAll('\n', '<br/>');
    
    return html;
  }

  static String _escapeHtml(String text) {
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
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
      'author': author,
    };
  }
}
