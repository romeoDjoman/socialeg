import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

class UserPreferencesService extends ChangeNotifier {
  SharedPreferences? _prefs;

  // Reading Options
  double _fontSize = 16.0;
  bool _isDarkMode = false;
  
  // Bookmarks (Set of article IDs)
  Set<int> _bookmarkedArticleIds = {};
  
  // Reading Positions: documentId -> articleIndex
  Map<int, int> _readingPositions = {};

  double get fontSize => _fontSize;
  bool get isDarkMode => _isDarkMode;
  Set<int> get bookmarkedArticleIds => _bookmarkedArticleIds;

  Future<void> init() async {
    _prefs = await SharedPreferences.getInstance();
    _loadPreferences();
  }

  void _loadPreferences() {
    if (_prefs == null) return;
    
    _fontSize = _prefs!.getDouble('reader_font_size') ?? 16.0;
    _isDarkMode = _prefs!.getBool('reader_dark_mode') ?? false;
    
    final bookmarksList = _prefs!.getStringList('bookmarked_articles') ?? [];
    _bookmarkedArticleIds = bookmarksList.map((e) => int.tryParse(e) ?? 0).where((e) => e != 0).toSet();
    
    notifyListeners();
  }

  // --- Theme & Font ---
  void setFontSize(double size) {
    _fontSize = size.clamp(12.0, 32.0);
    _prefs?.setDouble('reader_font_size', _fontSize);
    notifyListeners();
  }

  void toggleDarkMode() {
    _isDarkMode = !_isDarkMode;
    _prefs?.setBool('reader_dark_mode', _isDarkMode);
    notifyListeners();
  }

  // --- Bookmarks ---
  bool isBookmarked(int articleId) => _bookmarkedArticleIds.contains(articleId);

  void toggleBookmark(int articleId) {
    if (_bookmarkedArticleIds.contains(articleId)) {
      _bookmarkedArticleIds.remove(articleId);
    } else {
      _bookmarkedArticleIds.add(articleId);
    }
    _prefs?.setStringList('bookmarked_articles', _bookmarkedArticleIds.map((e) => e.toString()).toList());
    notifyListeners();
  }

  // --- Reading Position ---
  Future<void> saveReadingPosition(int documentId, int articleIndex) async {
    _readingPositions[documentId] = articleIndex;
    await _prefs?.setInt('reading_pos_$documentId', articleIndex);
  }

  int getReadingPosition(int documentId) {
    if (_readingPositions.containsKey(documentId)) {
      return _readingPositions[documentId]!;
    }
    final saved = _prefs?.getInt('reading_pos_$documentId');
    if (saved != null) {
      _readingPositions[documentId] = saved;
      return saved;
    }
    return 0; // Default to top
  }
}
