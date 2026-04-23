import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import '../core/api_constants.dart';

class NewsProvider extends ChangeNotifier {
  List<Map<String, dynamic>> _newsList = [];
  bool _isLoading = false;
  String? _error;

  List<Map<String, dynamic>> get newsList => _newsList;
  bool get isLoading => _isLoading;
  String? get error => _error;

  NewsProvider() {
    fetchNews();
  }

  Future<void> fetchNews() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await http.get(
        Uri.parse('${ApiConstants.newsEndpoint}?populate=*'),
        headers: {'Content-Type': 'application/json'},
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
