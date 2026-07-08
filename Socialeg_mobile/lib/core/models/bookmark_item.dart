import 'dart:convert';
import 'package:uuid/uuid.dart';

enum BookmarkType {
  article,
  document,
  news,
  analysis,
  tool,
  magazine
}

class BookmarkItem {
  final String id;
  final int itemId;
  final BookmarkType type;
  final String title;
  final String subtitle;
  final DateTime dateAdded;

  BookmarkItem({
    String? id,
    required this.itemId,
    required this.type,
    required this.title,
    required this.subtitle,
    DateTime? dateAdded,
  })  : id = id ?? const Uuid().v4(),
        dateAdded = dateAdded ?? DateTime.now();

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'itemId': itemId,
      'type': type.name,
      'title': title,
      'subtitle': subtitle,
      'dateAdded': dateAdded.toIso8601String(),
    };
  }

  factory BookmarkItem.fromJson(Map<String, dynamic> json) {
    return BookmarkItem(
      id: json['id'],
      itemId: json['itemId'],
      type: BookmarkType.values.firstWhere(
        (e) => e.name == json['type'],
        orElse: () => BookmarkType.article,
      ),
      title: json['title'] ?? '',
      subtitle: json['subtitle'] ?? '',
      dateAdded: json['dateAdded'] != null 
          ? DateTime.tryParse(json['dateAdded']) ?? DateTime.now()
          : DateTime.now(),
    );
  }
}
