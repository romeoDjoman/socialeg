import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../core/api_constants.dart';

class CartStateProvider extends ChangeNotifier {
  final List<Map<String, dynamic>> _items = [];
  bool _isProcessing = false;

  List<Map<String, dynamic>> get items => _items;
  int get totalItems => _items.length;
  bool get isProcessing => _isProcessing;
  
  double get totalPrice {
    return _items.fold(0, (sum, item) => sum + (item['price'] ?? 0));
  }

  void addItem(Map<String, dynamic> resource) {
    if (!_items.any((item) => item['id'] == resource['id'])) {
      _items.add(resource);
      notifyListeners();
    }
  }

  void removeItem(int id) {
    _items.removeWhere((item) => item['id'] == id);
    notifyListeners();
  }

  void clearCart() {
    _items.clear();
    notifyListeners();
  }

  Future<bool> checkout(String paymentMethod) async {
    if (_items.isEmpty) return false;

    _isProcessing = true;
    notifyListeners();

    try {
      final prefs = await SharedPreferences.getInstance();
      final token = prefs.getString('jwt_token');

      if (token != null) {
        final resourceIds = _items.map((e) => e['id'] as int).toList();
        
        final response = await http.post(
          Uri.parse(ApiConstants.checkoutEndpoint),
          headers: {
            'Authorization': 'Bearer $token',
            'Content-Type': 'application/json',
          },
          body: jsonEncode({
            'paymentMethod': paymentMethod,
            'resourceIds': resourceIds,
          }),
        );

        if (response.statusCode == 200) {
          clearCart();
          _isProcessing = false;
          notifyListeners();
          return true;
        }
      }
    } catch (e) {
      debugPrint('Checkout error: $e');
    }

    _isProcessing = false;
    notifyListeners();
    return false;
  }
}
