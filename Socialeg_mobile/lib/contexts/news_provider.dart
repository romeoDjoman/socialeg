import 'dart:convert';
import 'package:flutter/material.dart';
import '../core/api_constants.dart';
import '../core/services/api_client.dart';

class NewsProvider extends ChangeNotifier {
  final ApiClient _apiClient = ApiClient();
  List<Map<String, dynamic>> _newsList = [];
  bool _isLoading = false;
  String? _error;

  List<Map<String, dynamic>> get newsList => _newsList;
  bool get isLoading => _isLoading;
  String? get error => _error;

  Map<String, dynamic>? getNewsById(int id) {
    return _newsList.where((n) => n['id'] == id).firstOrNull;
  }

  NewsProvider() {
    fetchNews();
  }

  Future<void> fetchNews() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await _apiClient.get(
        Uri.parse('${ApiConstants.newsEndpoint}?populate=*'),
      );

      if (response.statusCode == 200) {
        final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
        final List<dynamic> data = body['data'] ?? [];
        _newsList = List<Map<String, dynamic>>.from(data);
      } else {
        _error = 'Erreur serveur: ${response.statusCode}';
      }
    } catch (e) {
      _error = 'Erreur de connexion : impossible de joindre le serveur';
      debugPrint('Error fetching news: $e');
    }

    _isLoading = false;
    notifyListeners();
  }
}
