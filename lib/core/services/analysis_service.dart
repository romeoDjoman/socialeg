import 'dart:convert';
import 'package:http/http.dart' as http;
import '../api_constants.dart';
import '../models/analysis_model.dart';

class AnalysisService {
  final String baseUrl = ApiConstants.baseUrl;

  Future<List<Analysis>> getAnalyses() async {
    final response = await http.get(Uri.parse('$baseUrl/analyses?populate=*'));
    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      return data.map((json) => Analysis.fromJson(json)).toList();
    }
    print("ANALYSES SERVICE ERROR: ${response.statusCode} - ${response.body}");
    throw Exception('Failed to load analyses from backend');
  }
}
