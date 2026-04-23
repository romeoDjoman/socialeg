import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import '../core/api_constants.dart';

class ResourceProvider extends ChangeNotifier {
  bool _isLoading = false;
  String? _error;

  List<dynamic> _domains = [];
  
  String? _selectedLegalDomainId;

  bool get isLoading => _isLoading;
  String? get error => _error;
  List<dynamic> get domains => _domains;
  String? get selectedLegalDomainId => _selectedLegalDomainId;

  void setSelectedLegalDomain(String? domainId) {
    _selectedLegalDomainId = domainId;
    notifyListeners();
  }

  ResourceProvider() {
    fetchDomains();
  }

  Future<void> fetchDomains() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await http.get(
        Uri.parse('${ApiConstants.domainsEndpoint}?populate=*'),
        headers: {'Content-Type': 'application/json'},
      );
      if (response.statusCode == 200) {
        final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
        _domains = body['data'] ?? [];
      } else {
        _error = 'Erreur serveur: ${response.statusCode}';
        debugPrint('Domains fetch error: ${response.statusCode} - ${response.body}');
      }
    } catch (e) {
      _error = 'Erreur de connexion au serveur';
      debugPrint('Error fetching domains: $e');
    }

    _isLoading = false;
    notifyListeners();
  }
}
