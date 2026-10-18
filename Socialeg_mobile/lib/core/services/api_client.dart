import 'dart:async';
import 'dart:io';
import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:flutter/foundation.dart';

class ApiClient {
  final http.Client _client = http.Client();
  final _secureStorage = const FlutterSecureStorage();

  Future<Map<String, String>> _getHeaders() async {
    final token = await _secureStorage.read(key: 'jwt_token');
    return {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'ngrok-skip-browser-warning': 'true',
      if (token != null) 'Authorization': 'Bearer $token',
    };
  }

  Future<http.Response> get(Uri url) async {
    try {
      final headers = await _getHeaders();
      final response = await _client.get(url, headers: headers).timeout(
        const Duration(seconds: 35),
      );
      _handleResponse(response);
      return response;
    } on TimeoutException {
      throw Exception('Le serveur backend est en cours de réveil ou met trop de temps à répondre. Veuillez patienter quelques secondes puis réessayer.');
    } on SocketException {
      throw Exception('Aucune connexion Internet.');
    }
  }

  Future<http.Response> post(Uri url, {dynamic body}) async {
    try {
      final headers = await _getHeaders();
      final response = await _client.post(
        url,
        headers: headers,
        body: body != null ? jsonEncode(body) : null,
      ).timeout(const Duration(seconds: 35));
      _handleResponse(response);
      return response;
    } on TimeoutException {
      throw Exception('Le serveur backend est en cours de réveil ou met trop de temps à répondre. Veuillez patienter quelques secondes puis réessayer.');
    } on SocketException {
      throw Exception('Aucune connexion Internet.');
    }
  }

  Future<http.Response> put(Uri url, {dynamic body}) async {
    try {
      final headers = await _getHeaders();
      final response = await _client.put(
        url,
        headers: headers,
        body: body != null ? jsonEncode(body) : null,
      ).timeout(const Duration(seconds: 35));
      _handleResponse(response);
      return response;
    } on TimeoutException {
      throw Exception('Le serveur backend est en cours de réveil ou met trop de temps à répondre. Veuillez patienter quelques secondes puis réessayer.');
    } on SocketException {
      throw Exception('Aucune connexion Internet.');
    }
  }

  void _handleResponse(http.Response response) {
    if (response.statusCode == 401) {
      debugPrint('Unauthorized access - potential token expiration');
      // Here we could trigger a logout or a token refresh
    }
  }

  void dispose() {
    _client.close();
  }
}
