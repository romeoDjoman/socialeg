import 'package:flutter/material.dart';
import '../core/models/analysis_model.dart';
import '../core/services/analysis_service.dart';

class AnalysisProvider extends ChangeNotifier {
  final AnalysisService _service = AnalysisService();

  List<Analysis> _analyses = [];
  bool _isLoading = false;
  String? _error;

  List<Analysis> get analyses => _analyses;
  bool get isLoading => _isLoading;
  String? get error => _error;

  Analysis? getAnalysisById(int id) {
    return _analyses.where((a) => a.id == id).firstOrNull;
  }

  Future<void> loadAnalyses() async {
    _isLoading = true;
    _error = null;
    // Postpone the notifyListeners to avoid setState during build
    Future.microtask(() => notifyListeners());

    try {
      _analyses = await _service.getAnalyses();
    } catch (e) {
      _error = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }
}
