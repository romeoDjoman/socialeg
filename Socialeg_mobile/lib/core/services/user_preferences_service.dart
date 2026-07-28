import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

class UserPreferencesService extends ChangeNotifier {
  SharedPreferences? _prefs;

  // Reading Options
  double _fontSize = 16.0;
  double _lineHeight = 1.6;
  String _fontFamily = 'Lexend Deca';
  bool _isDarkMode = false;
  String _readerThemeMode = 'light'; // 'light', 'sepia', 'dark'
  String _language = 'fr';
  bool _pushNotificationsEnabled = true;
  bool _emailNotificationsEnabled = true;
  double _columnWidthFactor = 0.95; // 1.0 = full width

  // Bookmarks (Set of article IDs)
  Set<int> _bookmarkedArticleIds = {};

  // Highlights: articleId -> List of { text, colorIndex }
  Map<int, List<Map<String, dynamic>>> _highlights = {};

  // Notes: articleId -> NoteContent
  Map<int, String> _notes = {};

  // Reading Positions: documentId -> articleIndex
  final Map<int, int> _readingPositions = {};

  // Reading History: List of Map { documentId, title, timestamp }
  List<Map<String, dynamic>> _history = [];

  // User Profiling
  String _userRole = 'Particulier';
  int _successfulConsultations = 0;

  double get fontSize => _fontSize;
  double get lineHeight => _lineHeight;
  String get fontFamily => _fontFamily;
  bool get isDarkMode => _isDarkMode;
  String get readerThemeMode => _readerThemeMode;
  String get language => _language;
  bool get pushNotificationsEnabled => _pushNotificationsEnabled;
  bool get emailNotificationsEnabled => _emailNotificationsEnabled;
  double get columnWidthFactor => _columnWidthFactor;
  Set<int> get bookmarkedArticleIds => _bookmarkedArticleIds;
  List<Map<String, dynamic>> get history => _history;
  String get userRole => _userRole;
  int get successfulConsultations => _successfulConsultations;

  Future<void> init() async {
    _prefs = await SharedPreferences.getInstance();
    _loadPreferences();
  }

  void _loadPreferences() {
    if (_prefs == null) return;

    _fontSize = _prefs!.getDouble('reader_font_size') ?? 16.0;
    _lineHeight = _prefs!.getDouble('reader_line_height') ?? 1.6;
    _fontFamily = _prefs!.getString('reader_font_family') ?? 'Lexend Deca';
    _isDarkMode = _prefs!.getBool('reader_dark_mode') ?? false;
    _readerThemeMode = _prefs!.getString('reader_theme_mode') ?? 'light';
    _language = _prefs!.getString('app_language') ?? 'fr';
    _pushNotificationsEnabled = _prefs!.getBool('push_notifications') ?? true;
    _emailNotificationsEnabled = _prefs!.getBool('email_notifications') ?? true;
    _columnWidthFactor = _prefs!.getDouble('reader_column_width') ?? 0.95;

    final bookmarksList = _prefs!.getStringList('bookmarked_articles') ?? [];
    _bookmarkedArticleIds = bookmarksList
        .map((e) => int.tryParse(e) ?? 0)
        .where((e) => e != 0)
        .toSet();

    final historyStr = _prefs!.getString('reading_history') ?? '[]';
    final List<dynamic> decodedHistory = jsonDecode(historyStr);
    _history = decodedHistory.map((e) => Map<String, dynamic>.from(e as Map)).toList();

    final notesStr = _prefs!.getString('reader_notes') ?? '{}';
    final Map<dynamic, dynamic> decodedNotes = jsonDecode(notesStr);
    _notes = decodedNotes.map((k, v) => MapEntry(int.parse(k.toString()), v.toString()));

    final highlightsStr = _prefs!.getString('reader_highlights') ?? '{}';
    final Map<dynamic, dynamic> decodedHighlights = jsonDecode(highlightsStr);
    _highlights = decodedHighlights.map((k, v) =>
        MapEntry(int.parse(k.toString()), List<Map<String, dynamic>>.from((v as List).map((e) => Map<String, dynamic>.from(e as Map)))));

    _userRole = _prefs!.getString('user_role') ?? 'Particulier';
    _successfulConsultations = _prefs!.getInt('successful_consultations') ?? 0;

    notifyListeners();
  }

  // --- Theme & Font ---
  void setFontSize(double size) {
    _fontSize = size.clamp(12.0, 32.0);
    _prefs?.setDouble('reader_font_size', _fontSize);
    notifyListeners();
  }

  void setLineHeight(double val) {
    _lineHeight = val.clamp(1.0, 2.5);
    _prefs?.setDouble('reader_line_height', _lineHeight);
    notifyListeners();
  }

  void setFontFamily(String font) {
    _fontFamily = font;
    _prefs?.setString('reader_font_family', font);
    notifyListeners();
  }

  void setColumnWidth(double val) {
    _columnWidthFactor = val.clamp(0.6, 1.0);
    _prefs?.setDouble('reader_column_width', _columnWidthFactor);
    notifyListeners();
  }

  void toggleDarkMode() {
    _isDarkMode = !_isDarkMode;
    _readerThemeMode = _isDarkMode ? 'dark' : 'light';
    _prefs?.setBool('reader_dark_mode', _isDarkMode);
    _prefs?.setString('reader_theme_mode', _readerThemeMode);
    notifyListeners();
  }

  void setReaderThemeMode(String mode) {
    _readerThemeMode = mode;
    _isDarkMode = (mode == 'dark');
    _prefs?.setString('reader_theme_mode', mode);
    _prefs?.setBool('reader_dark_mode', _isDarkMode);
    notifyListeners();
  }


  void setLanguage(String lang) {
    _language = lang;
    _prefs?.setString('app_language', lang);
    notifyListeners();
  }

  void setPushNotifications(bool val) {
    _pushNotificationsEnabled = val;
    _prefs?.setBool('push_notifications', val);
    notifyListeners();
  }

  void setEmailNotifications(bool val) {
    _emailNotificationsEnabled = val;
    _prefs?.setBool('email_notifications', val);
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
    _prefs?.setStringList('bookmarked_articles',
        _bookmarkedArticleIds.map((e) => e.toString()).toList());
    notifyListeners();
  }

  // --- Notes & Highlights ---
  String getNote(int articleId) => _notes[articleId] ?? '';

  void setNote(int articleId, String text) {
    if (text.isEmpty) {
      _notes.remove(articleId);
    } else {
      _notes[articleId] = text;
    }
    _prefs?.setString('reader_notes',
        jsonEncode(_notes.map((k, v) => MapEntry(k.toString(), v))));
    notifyListeners();
  }

  List<Map<String, dynamic>> getHighlights(int articleId) =>
      _highlights[articleId] ?? [];

  void addHighlight(int articleId, String text, int colorIndex) {
    _highlights
        .putIfAbsent(articleId, () => [])
        .add({'text': text, 'colorIndex': colorIndex});
    _prefs?.setString('reader_highlights',
        jsonEncode(_highlights.map((k, v) => MapEntry(k.toString(), v))));
    notifyListeners();
  }

  // --- History & Position ---
  void addToHistory(int documentId, String title) {
    _history.removeWhere((item) => item['documentId'] == documentId);
    _history.insert(0, {
      'documentId': documentId,
      'title': title,
      'timestamp': DateTime.now().toIso8601String(),
    });
    if (_history.length > 50) _history = _history.sublist(0, 50);
    _prefs?.setString('reading_history', jsonEncode(_history));
    notifyListeners();
  }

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
    return 0;
  }

  // --- User Profiling & Marketing ---
  void setUserRole(String role) {
    _userRole = role;
    _prefs?.setString('user_role', role);
    notifyListeners();
  }

  void incrementConsultations() {
    _successfulConsultations++;
    _prefs?.setInt('successful_consultations', _successfulConsultations);
    notifyListeners();
  }
}
