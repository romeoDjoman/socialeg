import 'dart:convert';
import 'package:http/http.dart' as http;
import '../api_constants.dart';
import '../models/analysis_model.dart';

class ExpertService {
  final String baseUrl = ApiConstants.baseUrl;

  Future<List<Expert>> getExperts() async {
    final response = await http.get(Uri.parse('${ApiConstants.expertsEndpoint}?populate=*'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      return data.map((json) => Expert.fromJson(json)).toList();
    }
    print("EXPERTS SERVICE ERROR: ${response.statusCode} - ${response.body}");
    throw Exception('Failed to load experts from backend');
  }
}
