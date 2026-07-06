import 'package:flutter/material.dart';
import '../core/models/tool_model.dart';
import '../core/services/tool_api_service.dart';

class ToolsProvider extends ChangeNotifier {
  final ToolApiService _apiService = ToolApiService();

  List<Tool> _tools = [];
  bool _isLoading = false;
  String? _error;
  String? _requestedCategoryName;

  List<Tool> get tools => _tools;
  bool get isLoading => _isLoading;
  String? get error => _error;
  String? get requestedCategoryName => _requestedCategoryName;

  Tool? getToolById(int id) {
    return _tools.where((t) => t.id == id).firstOrNull;
  }
  
  set requestedCategoryName(String? value) {
    _requestedCategoryName = value;
    notifyListeners();
  }

  List<String> get categories {
    final cats = _tools.map((t) => t.category).toSet().toList();
    cats.sort();
    return cats;
  }

  void clearRequestedCategory() {
    _requestedCategoryName = null;
    notifyListeners();
  }

  ToolsProvider() {
    loadTools();
  }

  Future<void> loadTools() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _tools = await _apiService.getTools();
    } catch (e) {
      _error = e.toString();
      print('ToolsProvider error: $e');
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  List<Tool> getToolsByCategory(String category) {
    return _tools.where((t) => t.category == category).toList();
  }

  Future<void> downloadTool(int toolId) async {
    await _apiService.incrementDownload(toolId);
    // Reload partially or locally increment
    final index = _tools.indexWhere((t) => t.id == toolId);
    if (index != -1) {
      final t = _tools[index];
      _tools[index] = Tool(
        id: t.id,
        title: t.title,
        description: t.description,
        category: t.category,
        fileUrl: t.fileUrl,
        fileFormat: t.fileFormat,
        fileSize: t.fileSize,
        publishedAt: t.publishedAt,
        downloadCount: t.downloadCount + 1,
      );
      notifyListeners();
    }
  }
}
