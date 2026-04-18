import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/tool_model.dart';
import '../api_constants.dart';

class ToolApiService {
  final String _baseUrl = '${ApiConstants.baseUrl}/v1/tools';

  Future<List<Tool>> getTools({String? category}) async {
    try {
      final uri = category != null 
          ? Uri.parse('$_baseUrl?category=${Uri.encodeComponent(category)}') 
          : Uri.parse(_baseUrl);

      final response = await http.get(uri);

      if (response.statusCode == 200) {
        final List<dynamic> data = json.decode(utf8.decode(response.bodyBytes));
        return data.map((json) => Tool.fromJson(json)).toList();
      } else {
        throw Exception('Failed to load tools: ${response.statusCode}');
      }
    } catch (e) {
      throw Exception('Network error: $e');
    }
  }

  Future<void> incrementDownload(int id) async {
    try {
      final uri = Uri.parse('$_baseUrl/$id/download');
      await http.post(uri);
    } catch (e) {
      print('Failed to increment download count: $e');
    }
  }
}
