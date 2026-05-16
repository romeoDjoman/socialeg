import 'dart:convert';
import '../api_constants.dart';
import '../models/analysis_model.dart';
import 'api_client.dart';

class AnalysisService {
  final String baseUrl = ApiConstants.baseUrl;
  final ApiClient _apiClient = ApiClient();

  Future<List<Analysis>> getAnalyses() async {
    // Optimization: Only fetch fields needed for the list (exclude content if possible, but Strapi 5 handling of fields with populate is specific)
    // For now, we fetch everything but we could use ?fields[0]=title&fields[1]=excerpt...
    final response = await _apiClient.get(Uri.parse('$baseUrl/analyses?populate=*&sort=publishedAt:desc'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      return data.map((json) => Analysis.fromJson(json)).toList();
    }
    throw Exception('Failed to load analyses from backend');
  }

  Future<Analysis?> getAnalysisById(int id) async {
    final response = await _apiClient.get(Uri.parse('$baseUrl/analyses/$id?populate=*'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
      return Analysis.fromJson(body['data']);
    }
    return null;
  }
}
