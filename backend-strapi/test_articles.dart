import 'dart:convert';
import 'dart:io';

class LegalArticle {
  final int id;
  final int documentId;
  final int nodeId;
  final String number;
  final String title;
  final String? excerpt;
  final String? content;
  final DateTime? effectiveDate;
  final List<String> tags;
  final String? status;
  final bool isPremium;

  LegalArticle({
    required this.id,
    required this.documentId,
    required this.nodeId,
    required this.number,
    required this.title,
    this.excerpt,
    this.content,
    this.effectiveDate,
    this.tags = const [],
    this.status,
    this.isPremium = false,
  });

  factory LegalArticle.fromJson(Map<String, dynamic> json) {
    return LegalArticle(
      id: json['id'],
      documentId: json['documentId'] is int ? json['documentId'] as int : 0,
      nodeId: json['nodeId'] is int ? json['nodeId'] as int : 0,
      number: json['number'],
      title: json['title'] ?? '',
      excerpt: json['excerpt'],
      content: json['content'],
      effectiveDate: json['effectiveDate'] != null
          ? DateTime.parse(json['effectiveDate'])
          : null,
      tags: List<String>.from(json['tags'] ?? []),
      status: json['status'],
      isPremium: json['isPremium'] ?? false,
    );
  }
}

void main() async {
  const url =
      'http://127.0.0.1:1338/api/legal-articles?filters[legal_document][id][\$eq]=196&pagination[page]=1&pagination[pageSize]=5000&populate=*';
  final req = await HttpClient().getUrl(Uri.parse(url));
  final res = await req.close();
  final bodyStr = await res.transform(utf8.decoder).join();
  final body = jsonDecode(bodyStr);
  final data = body['data'] as List<dynamic>;

  try {
    final articles = data.map((json) {
      final mapped = Map<String, dynamic>.from(json);
      mapped['documentId'] = 196;
      if (json['document_node'] != null) {
        mapped['nodeId'] = json['document_node']['id'];
      }
      return LegalArticle.fromJson(mapped);
    }).toList();
    print("SUCCESS: \${articles.length} articles");
  } catch (e) {
    print("ERROR: \$e\\n\$stack");
  }
  exit(0);
}
