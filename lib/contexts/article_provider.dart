import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import '../core/api_constants.dart';

class ArticleProvider extends ChangeNotifier {
  bool _isLoading = false;
  String? _error;
  List<Map<String, dynamic>> _articles = [];

  bool get isLoading => _isLoading;
  String? get error => _error;
  List<Map<String, dynamic>> get articles => _articles;

  ArticleProvider() {
    fetchArticles();
  }

  Future<void> fetchArticles() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await http.get(
        Uri.parse('${ApiConstants.baseUrl}/articles'),
      );
      if (response.statusCode == 200) {
        final List<dynamic> data = jsonDecode(utf8.decode(response.bodyBytes));
        _articles = data.map((e) => Map<String, dynamic>.from(e)).toList();
      } else {
        _error = 'Erreur lors du chargement des ressources';
      }
    } catch (e) {
      _error = e.toString();
    }

    _isLoading = false;
    notifyListeners();
  }

  Map<String, dynamic>? getArticleById(String id) {
    try {
      return _articles.firstWhere(
        (a) => a['id'].toString() == id,
      );
    } catch (_) {
      return null;
    }
  }
}
