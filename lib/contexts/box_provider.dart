import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';

/// Local-only "Favoris" box provider.
/// Items are persisted in SharedPreferences until Strapi favorites relation is implemented.
class BoxStateProvider extends ChangeNotifier {
  bool _isLoading = false;
  List<dynamic> _items = [];

  bool get isLoading => _isLoading;
  List<dynamic> get items => _items;
  int get totalItems => _items.length;

  BoxStateProvider() {
    _loadFromLocal();
  }

  Future<void> _loadFromLocal() async {
    _isLoading = true;
    notifyListeners();

    try {
      final prefs = await SharedPreferences.getInstance();
      final stored = prefs.getString('box_items');
      if (stored != null) {
        _items = List<dynamic>.from(jsonDecode(stored));
      }
    } catch (e) {
      debugPrint('Error loading box items: $e');
    }

    _isLoading = false;
    notifyListeners();
  }

  Future<void> _saveToLocal() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('box_items', jsonEncode(_items));
  }

  Future<void> fetchBoxItems() async {
    await _loadFromLocal();
  }

  void addItem(Map<String, dynamic> resource) {
    if (!_items.any((item) => item['id'] == resource['id'])) {
      _items.add(resource);
      _saveToLocal();
      notifyListeners();
    }
  }

  void removeItem(dynamic id) {
    _items.removeWhere((item) => item['id'] == id);
    _saveToLocal();
    notifyListeners();
  }
}
