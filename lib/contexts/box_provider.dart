import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';

class BoxStateProvider extends ChangeNotifier {
  bool _isLoading = false;
  Map<String, List<dynamic>> _categories = {
    'news': [],
    'resources': [],
    'analyses': [],
    'tools': [],
  };

  static const int maxItemsPerCategory = 10;

  bool get isLoading => _isLoading;
  Map<String, List<dynamic>> get categories => _categories;
  
  List<dynamic> get newsItems => _categories['news']!;
  List<dynamic> get resourceItems => _categories['resources']!;
  List<dynamic> get analysisItems => _categories['analyses']!;
  List<dynamic> get toolItems => _categories['tools']!;

  int get totalItems => _categories.values.fold(0, (sum, list) => sum + list.length);

  BoxStateProvider() {
    _loadFromLocal();
  }

  Future<void> _loadFromLocal() async {
    _isLoading = true;
    notifyListeners();

    try {
      final prefs = await SharedPreferences.getInstance();
      final stored = prefs.getString('box_categories');
      if (stored != null) {
        final decoded = jsonDecode(stored) as Map<String, dynamic>;
        _categories = decoded.map((key, value) => MapEntry(key, List<dynamic>.from(value)));
      } else {
        // Migration from old single list if it exists
        final oldStored = prefs.getString('box_items');
        if (oldStored != null) {
           final oldItems = List<dynamic>.from(jsonDecode(oldStored));
           // Try to guess categories or just put them in resources
           _categories['resources'] = oldItems.take(maxItemsPerCategory).toList();
           _saveToLocal();
        }
      }
    } catch (e) {
      debugPrint('Error loading box items: $e');
    }

    _isLoading = false;
    notifyListeners();
  }

  Future<void> _saveToLocal() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('box_categories', jsonEncode(_categories));
  }

  bool isInBox(dynamic id, String category) {
    if (!_categories.containsKey(category)) return false;
    return _categories[category]!.any((item) => item['id'] == id);
  }

  String addItem(Map<String, dynamic> item, String category) {
    if (!_categories.containsKey(category)) return "Catégorie invalide";
    
    if (_categories[category]!.any((i) => i['id'] == item['id'])) {
      return "Déjà dans la boîte";
    }

    if (_categories[category]!.length >= maxItemsPerCategory) {
      return "Limite de 10 éléments atteinte pour cette catégorie";
    }

    _categories[category]!.add({
      ...item,
      'addedAt': DateTime.now().toIso8601String(),
    });
    
    _saveToLocal();
    notifyListeners();
    return "Ajouté à la boîte";
  }

  void removeItem(dynamic id, String category) {
    if (!_categories.containsKey(category)) return;
    _categories[category]!.removeWhere((item) => item['id'] == id);
    _saveToLocal();
    notifyListeners();
  }

  void toggleItem(Map<String, dynamic> item, String category) {
    if (isInBox(item['id'], category)) {
      removeItem(item['id'], category);
    } else {
      addItem(item, category);
    }
  }
}
