import 'dart:convert';
import 'package:flutter/material.dart';
import '../core/api_constants.dart';
import '../core/services/api_client.dart';

class ResourceProvider extends ChangeNotifier {
  final ApiClient _apiClient = ApiClient();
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
      final response = await _apiClient.get(
        Uri.parse('${ApiConstants.domainsEndpoint}?populate=*'),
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
