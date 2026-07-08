import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import '../core/api_constants.dart';
import '../core/models/magazine_model.dart';

class MagazineProvider extends ChangeNotifier {
  List<Magazine> _magazines = [];
  bool _isLoading = false;
  String? _error;

  List<Magazine> get magazines => _magazines;
  bool get isLoading => _isLoading;
  String? get error => _error;

  Future<void> fetchMagazines() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await http.get(
        Uri.parse('${ApiConstants.baseUrl}/magazines'),
        headers: ApiConstants.headers,
      );

      if (response.statusCode == 200) {
        final data = json.decode(response.body);
        if (data['data'] != null) {
          _magazines = (data['data'] as List)
              .map((json) => Magazine.fromJson(json))
              .toList();
        } else {
          _magazines = [];
        }
      } else {
        _error = 'Erreur lors du chargement des revues';
      }
    } catch (e) {
      _error = 'Impossible de se connecter au serveur';
      print('Erreur fetchMagazines: $e');
    }

    _isLoading = false;
    notifyListeners();
  }
}
