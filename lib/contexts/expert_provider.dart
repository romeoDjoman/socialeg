import 'package:flutter/material.dart';
import '../core/models/analysis_model.dart';
import '../core/services/expert_service.dart';

class ExpertProvider extends ChangeNotifier {
  final ExpertService _service = ExpertService();

  List<Expert> _experts = [];
  bool _isLoading = false;
  String? _error;

  List<Expert> get experts => _experts;
  bool get isLoading => _isLoading;
  String? get error => _error;

  ExpertProvider() {
    loadExperts();
  }

  Future<void> loadExperts() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _experts = await _service.getExperts();
    } catch (e) {
      _error = e.toString();
      print("ExpertProvider error: $e");
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }
}
