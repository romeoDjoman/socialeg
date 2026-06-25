import 'dart:convert';
import 'package:flutter/material.dart';
import '../core/api_constants.dart';
import '../core/services/api_client.dart';

class NotificationsStateProvider extends ChangeNotifier {
  int _unreadCount = 0;
  List<Map<String, dynamic>> _items = [];
  bool _isLoading = false;
  final ApiClient _apiClient = ApiClient();

  int get unreadCount => _unreadCount;
  List<Map<String, dynamic>> get items => _items;
  bool get isLoading => _isLoading;

  Future<void> fetchNotifications() async {
    _isLoading = true;
    notifyListeners();

    try {
      final response = await _apiClient.get(
        Uri.parse('${ApiConstants.notificationsEndpoint}?sort=createdAt:desc'),
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        final List<dynamic> fetchedItems = data['data'];

        _items = fetchedItems.map((item) {
          return {
            'id': item['id'].toString(),
            'documentId': item['documentId'],
            'title': item['title'],
            'message': item['message'],
            'type': item['type'],
            'isRead': item['isRead'] ?? false,
            'link': item['link'],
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

  Future<void> markAsRead(String id, String documentId) async {
    // Local update for immediate feedback
    final index = _items.indexWhere((i) => i['id'] == id);
    if (index != -1 && _items[index]['isRead'] == false) {
      _items[index]['isRead'] = true;
      if (_unreadCount > 0) _unreadCount--;
      notifyListeners();

      try {
        // In Strapi 5, we use documentId for updates
        await _apiClient.put(
          Uri.parse('${ApiConstants.notificationsEndpoint}/$documentId'),
          body: {
            'data': {'isRead': true}
          },
        );
      } catch (e) {
        debugPrint('Error marking notification as read: $e');
      }
    }
  }

  Future<void> markAllAsRead() async {
    // Simplification : mark locally and then update each on server
    // For a production app, a dedicated custom endpoint would be better
    for (var item in _items) {
      if (!item['isRead']) {
        await markAsRead(item['id'], item['documentId']);
      }
    }
  }

  void clearNotifications() {
    _unreadCount = 0;
    _items.clear();
    notifyListeners();
  }
}
