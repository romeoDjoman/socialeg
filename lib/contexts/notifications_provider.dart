import 'package:flutter/material.dart';

class NotificationsStateProvider extends ChangeNotifier {
  int _unreadCount = 0;
  final List<Map<String, dynamic>> _items = [];

  int get unreadCount => _unreadCount;
  List<Map<String, dynamic>> get items => _items;

  void addNotification(String title, String message, {String type = 'info'}) {
    _items.insert(0, {
      'id': DateTime.now().millisecondsSinceEpoch.toString(),
      'title': title,
      'message': message,
      'type': type,
      'timestamp': DateTime.now().toIso8601String(),
      'isRead': false,
    });
    _unreadCount++;
    notifyListeners();
  }

  void markAsRead(String id) {
    final index = _items.indexWhere((i) => i['id'] == id);
    if (index != -1 && _items[index]['isRead'] == false) {
      _items[index]['isRead'] = true;
      if (_unreadCount > 0) _unreadCount--;
      notifyListeners();
    }
  }

  void markAllAsRead() {
    for (var i = 0; i < _items.length; i++) {
      _items[i]['isRead'] = true;
    }
    _unreadCount = 0;
    notifyListeners();
  }
  
  void clearNotifications() {
    _unreadCount = 0;
    _items.clear();
    notifyListeners();
  }
}
