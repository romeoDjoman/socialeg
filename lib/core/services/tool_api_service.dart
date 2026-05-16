import 'dart:convert';
import '../models/tool_model.dart';
import '../api_constants.dart';
import 'api_client.dart';

class ToolApiService {
  final String _baseUrl = ApiConstants.toolsEndpoint;
  final ApiClient _apiClient = ApiClient();

  Future<List<Tool>> getTools({String? category}) async {
    try {
      final uri = (category != null && category.isNotEmpty)
          ? Uri.parse('$_baseUrl?filters[category][\$eq]=${Uri.encodeComponent(category)}&populate=*') 
          : Uri.parse('$_baseUrl?populate=*');

      final response = await _apiClient.get(uri);

      if (response.statusCode == 200) {
        final Map<String, dynamic> body = json.decode(utf8.decode(response.bodyBytes));
        final List<dynamic> data = body['data'] ?? [];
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
      // In Strapi, we might need a custom controller for this or just a PUT
      final uri = Uri.parse('$_baseUrl/$id');
      // Simple PUT to increment (if permissions allow, though usually we'd want a custom endpoint)
      // For now, we just log as it's a side feature
      // For now, we just log as it's a side feature
    } catch (e) {
    }
  }
}
