import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../core/api_constants.dart';

class BoxStateProvider extends ChangeNotifier {
  bool _isLoading = false;
  List<dynamic> _items = [];

  bool get isLoading => _isLoading;
  List<dynamic> get items => _items;
  int get totalItems => _items.length;

  BoxStateProvider() {
    fetchBoxItems();
  }

  Future<void> fetchBoxItems() async {
    _isLoading = true;
    notifyListeners();

    try {
      final prefs = await SharedPreferences.getInstance();
      final token = prefs.getString('jwt_token');

      if (token != null) {
        final response = await http.get(
          Uri.parse(ApiConstants.userBoxEndpoint),
          headers: {
            'Authorization': 'Bearer $token',
            'Content-Type': 'application/json',
          },
        );

        if (response.statusCode == 200) {
          _items = jsonDecode(response.body);
        }
      }
    } catch (e) {
      debugPrint('Error fetching box items: $e');
    }

    _isLoading = false;
    notifyListeners();
  }

  void addItem(Map<String, dynamic> resource) {
    if (!_items.any((item) => item['id'] == resource['id'])) {
      _items.add(resource);
      notifyListeners();
    }
  }

  void removeItem(dynamic id) {
    _items.removeWhere((item) => item['id'] == id);
    notifyListeners();
  }
}
