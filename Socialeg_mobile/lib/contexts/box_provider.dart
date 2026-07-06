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
}
