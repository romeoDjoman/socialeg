import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';
import '../core/models/bookmark_item.dart';

class BoxStateProvider extends ChangeNotifier {
  bool _isLoading = false;
  List<BookmarkItem> _bookmarks = [];

  bool get isLoading => _isLoading;
  List<BookmarkItem> get bookmarks => _bookmarks;

  BoxStateProvider() {
    _loadFromLocal();
  }

  Future<void> _loadFromLocal() async {
    _isLoading = true;
    notifyListeners();

    try {
      final prefs = await SharedPreferences.getInstance();
      final stored = prefs.getString('box_bookmarks');
      if (stored != null) {
        final decoded = jsonDecode(stored) as List<dynamic>;
        _bookmarks = decoded.map((item) => BookmarkItem.fromJson(item)).toList();
      } else {
        // Migration of old categories if they exist
        final oldStored = prefs.getString('box_categories');
        if (oldStored != null) {
          final decoded = jsonDecode(oldStored) as Map<String, dynamic>;
          decoded.forEach((key, value) {
            final type = _mapOldCategoryToType(key);
            for (var item in value) {
              _bookmarks.add(BookmarkItem(
                itemId: item['id'] ?? 0,
                type: type,
                title: item['title'] ?? 'Sans titre',
                subtitle: item['description'] ?? '',
                dateAdded: item['addedAt'] != null ? DateTime.tryParse(item['addedAt']) : DateTime.now(),
              ));
            }
          });
          _saveToLocal(); // Save migrated data
        }
      }
    } catch (e) {
      debugPrint('Error loading box bookmarks: $e');
    }

    _isLoading = false;
    notifyListeners();
  }

  BookmarkType _mapOldCategoryToType(String category) {
    switch (category) {
      case 'news': return BookmarkType.news;
      case 'resources': return BookmarkType.document;
      case 'analyses': return BookmarkType.analysis;
      case 'tools': return BookmarkType.tool;
      default: return BookmarkType.article;
    }
  }

  Future<void> _saveToLocal() async {
    final prefs = await SharedPreferences.getInstance();
    final jsonList = _bookmarks.map((b) => b.toJson()).toList();
    await prefs.setString('box_bookmarks', jsonEncode(jsonList));
  }

  bool isBookmarked(int itemId, BookmarkType type) {
    return _bookmarks.any((b) => b.itemId == itemId && b.type == type);
  }

  void toggleBookmark(BookmarkItem item) {
    final index = _bookmarks.indexWhere((b) => b.itemId == item.itemId && b.type == item.type);
    
    if (index >= 0) {
      _bookmarks.removeAt(index);
    } else {
      _bookmarks.insert(0, item); // Add to the top
    }
    
    _saveToLocal();
    notifyListeners();
  }

  void removeBookmark(String id) {
    _bookmarks.removeWhere((b) => b.id == id);
    _saveToLocal();
    notifyListeners();
  }

  // Backward-compatibility accessors for drawer/legacy components
  int get totalItems => _bookmarks.length;

  Map<String, List<Map<String, dynamic>>> get categories {
    final Map<String, List<Map<String, dynamic>>> map = {
      'news': [],
      'resources': [],
      'analyses': [],
      'tools': [],
      'articles': [],
    };
    for (var b in _bookmarks) {
      final key = b.type == BookmarkType.news
          ? 'news'
          : b.type == BookmarkType.document
              ? 'resources'
              : b.type == BookmarkType.analysis
                  ? 'analyses'
                  : b.type == BookmarkType.tool
                      ? 'tools'
                      : 'articles';
      map.putIfAbsent(key, () => []).add({
        'id': b.itemId,
        'title': b.title,
        'description': b.subtitle,
        'date': b.dateAdded.toIso8601String(),
      });
    }
    return map;
  }

  void removeItem(dynamic id, String category) {
    _bookmarks.removeWhere((b) => b.itemId.toString() == id.toString());
    _saveToLocal();
    notifyListeners();
  }

  List<Map<String, dynamic>> get folders => [];
  void deleteFolder(dynamic folderId) {}
  void removeItemFromFolder(dynamic folderId, dynamic itemId) {}
  void createFolder(String name) {}
}
