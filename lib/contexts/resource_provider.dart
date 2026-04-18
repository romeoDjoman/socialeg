import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import '../core/api_constants.dart';

class ResourceProvider extends ChangeNotifier {
  bool _isLoading = false;
  String? _error;

  List<dynamic> _domains = [];
  final Map<String, List<dynamic>> _categoriesByDomain = {};
  final Map<String, List<dynamic>> _resourcesByCategory = {};
  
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
      final response = await http.get(Uri.parse(ApiConstants.domainsEndpoint));
      if (response.statusCode == 200) {
        final List<dynamic> data = jsonDecode(utf8.decode(response.bodyBytes));
        _domains = data;
      } else {
        _error = 'Failed to load domains';
      }
    } catch (e) {
      _error = e.toString();
    }

    _isLoading = false;
    notifyListeners();
  }

  Future<List<dynamic>> getCategories(String domainId) async {
    if (_categoriesByDomain.containsKey(domainId)) {
      return _categoriesByDomain[domainId]!;
    }
    try {
      final response = await http.get(
          Uri.parse('${ApiConstants.domainsEndpoint}/$domainId/categories'));
      if (response.statusCode == 200) {
        final List<dynamic> data = jsonDecode(utf8.decode(response.bodyBytes));
        _categoriesByDomain[domainId] = data;
        notifyListeners();
        return data;
      }
    } catch (e) {
      debugPrint('Error fetching categories for $domainId: $e');
    }
    return [];
  }

  Future<List<dynamic>> getResourcesForDomain(String domainId) async {
    try {
      final response = await http.get(
          Uri.parse('${ApiConstants.domainsEndpoint}/$domainId/resources'));
      if (response.statusCode == 200) {
        final List<dynamic> data = jsonDecode(utf8.decode(response.bodyBytes));
        return data;
      }
    } catch (e) {
      debugPrint('Error fetching resources for domain $domainId: $e');
    }
    return [];
  }

  Future<List<dynamic>> getResourcesForCategory(String categoryId) async {
    if (_resourcesByCategory.containsKey(categoryId)) {
      return _resourcesByCategory[categoryId]!;
    }
    try {
      final response = await http.get(Uri.parse(
          '${ApiConstants.categoriesEndpoint}/$categoryId/resources'));
      if (response.statusCode == 200) {
        final List<dynamic> data = jsonDecode(utf8.decode(response.bodyBytes));
        _resourcesByCategory[categoryId] = data;
        notifyListeners();
        return data;
      }
    } catch (e) {
      debugPrint('Error fetching resources for $categoryId: $e');
    }
    return [];
  }
}
