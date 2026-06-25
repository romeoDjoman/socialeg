import 'dart:convert';
import '../api_constants.dart';
import '../models/analysis_model.dart';
import 'api_client.dart';

class ExpertService {
  final String baseUrl = ApiConstants.baseUrl;
  final ApiClient _apiClient = ApiClient();

  Future<List<Expert>> getExperts() async {
    final response = await _apiClient.get(Uri.parse('${ApiConstants.expertsEndpoint}?populate=*'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      return data.map((json) => Expert.fromJson(json)).toList();
    }
    throw Exception('Failed to load experts from backend');
  }
}
