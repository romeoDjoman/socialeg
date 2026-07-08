import 'dart:convert';
import '../api_constants.dart';
import '../models/lexicon_model.dart';
import 'api_client.dart';

class LexiconService {
  final ApiClient _apiClient = ApiClient();
  final String baseUrl = ApiConstants.baseUrl;

  Future<List<LexiconTerm>> getLexicon({String? query}) async {
    String url = '$baseUrl/lexicons?populate=*&sort=term:asc';
    if (query != null && query.isNotEmpty) {
      url += '&filters[term][\$containsi]=$query';
    }

    final response = await _apiClient.get(Uri.parse(url));

    if (response.statusCode == 200) {
      final Map<String, dynamic> body = jsonDecode(utf8.decode(response.bodyBytes));
      final List<dynamic> data = body['data'] ?? [];
      return data.map((json) => LexiconTerm.fromJson(json)).toList();
    }
    return [];
  }
}
