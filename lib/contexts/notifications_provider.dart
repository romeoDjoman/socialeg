import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import '../core/api_constants.dart';

class NotificationsStateProvider extends ChangeNotifier {
  int _unreadCount = 0;
  List<Map<String, dynamic>> _items = [];
  bool _isLoading = false;

  int get unreadCount => _unreadCount;
  List<Map<String, dynamic>> get items => _items;
  bool get isLoading => _isLoading;

  Future<void> fetchNotifications(String? token) async {
    if (token == null) return;

    _isLoading = true;
    notifyListeners();

    try {
      final response = await http.get(
        Uri.parse('${ApiConstants.notificationsEndpoint}?sort=createdAt:desc'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $token',
        },
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        final List<dynamic> fetchedItems = data['data'];

        _items = fetchedItems.map((item) {
          final attrs = item['attributes'];
          return {
            'id': item['id'].toString(),
            'documentId': item['documentId'], // Strapi 5
            'title': attrs['title'],
            'message': attrs['message'],
            'type': attrs['type'],
            'isRead': attrs['isRead'],
            'link': attrs['link'],
            'timestamp': item['createdAt'],
          };
        }).toList();

        _unreadCount = _items.where((i) => i['isRead'] == false).length;
      }
    } catch (e) {
      debugPrint('Error fetching notifications: $e');
    }

    _isLoading = false;
    notifyListeners();
  }

  Future<void> markAsRead(String? token, String id, String documentId) async {
    if (token == null) return;

    // Local update for immediate feedback
    final index = _items.indexWhere((i) => i['id'] == id);
    if (index != -1 && _items[index]['isRead'] == false) {
      _items[index]['isRead'] = true;
      if (_unreadCount > 0) _unreadCount--;
      notifyListeners();

      try {
        // In Strapi 5, we use documentId for updates
        await http.put(
          Uri.parse('${ApiConstants.notificationsEndpoint}/$documentId'),
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer $token',
          },
          body: jsonEncode({
            'data': {'isRead': true}
          }),
        );
      } catch (e) {
        debugPrint('Error marking notification as read: $e');
      }
    }
  }

  Future<void> markAllAsRead(String? token) async {
    if (token == null) return;
    
    // Simplification : mark locally and then update each on server
    // For a production app, a dedicated custom endpoint would be better
    for (var item in _items) {
      if (!item['isRead']) {
        await markAsRead(token, item['id'], item['documentId']);
      }
    }
  }

  void clearNotifications() {
    _unreadCount = 0;
    _items.clear();
    notifyListeners();
  }
}
