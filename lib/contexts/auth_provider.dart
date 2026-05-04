import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../core/api_constants.dart';

class AuthStateProvider extends ChangeNotifier {
  bool _isLoading = false;
  Map<String, dynamic>? _currentUser;
  String? _token;

  bool _isInitialized = false;
  bool _hasSeenOnboarding = false;
  bool _isTestMode = true; // Temporary test mode for premium access

  bool get isLoading => _isLoading;
  bool get isInitialized => _isInitialized;
  bool get hasSeenOnboarding => _hasSeenOnboarding;
  bool get isTestMode => _isTestMode;
  Map<String, dynamic>? get currentUser => _currentUser;
  String? get token => _token;
  bool get isSubscribed => _isTestMode || (_currentUser != null && _currentUser!['subscriptionStatus'] == 'active');

  AuthStateProvider() {
    checkAuth();
  }

  Future<void> checkAuth() async {
    final prefs = await SharedPreferences.getInstance();
    final tokenStr = prefs.getString('jwt_token');
    final userStr = prefs.getString('current_user');
    _hasSeenOnboarding = prefs.getBool('has_seen_onboarding') ?? false;
    
    if (tokenStr != null && userStr != null) {
      _token = tokenStr;
      _currentUser = jsonDecode(userStr);
    }
    _isInitialized = true;
    notifyListeners();
  }

  Future<void> completeOnboarding() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('has_seen_onboarding', true);
    _hasSeenOnboarding = true;
    notifyListeners();
  }

  Future<bool> login(String email, String password) async {
    _isLoading = true;
    notifyListeners();
    try {
      final response = await http.post(
        Uri.parse(ApiConstants.loginEndpoint),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'identifier': email, 'password': password}),
      );
      
      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        _token = data['jwt'];
        _currentUser = data['user'];
        
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('jwt_token', _token!);
        await prefs.setString('current_user', jsonEncode(_currentUser));
        
        _isLoading = false;
        notifyListeners();
        return true;
      } else if (response.statusCode == 400) {
        final message = data['error']['message'];
        if (message == 'Your account email is not confirmed') {
          _isLoading = false;
          notifyListeners();
          throw 'Veuillez confirmer votre compte par email avant de vous connecter.';
        }
      }
    } catch (e) {
      debugPrint('Login error: $e');
      _isLoading = false;
      notifyListeners();
      rethrow;
    }
    
    _isLoading = false;
    notifyListeners();
    return false;
  }

  Future<bool> register(String firstName, String lastName, String email, String password, String profileType, [Map<String, dynamic>? extraData]) async {
    _isLoading = true;
    notifyListeners();
    try {
      final Map<String, dynamic> body = {
        'username': email,
        'email': email,
        'password': password,
        'firstName': firstName,
        'lastName': lastName,
        'profileType': profileType,
      };

      if (extraData != null) {
        body.addAll(extraData);
      }

      final response = await http.post(
        Uri.parse(ApiConstants.registerEndpoint),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode(body),
      );
      
      if (response.statusCode == 200) {
        // With email confirmation, auto-login will fail.
        // We catch the specific error to tell the UI registration worked but confirmation is needed.
        try {
          return await login(email, password);
        } catch (e) {
          if (e.toString().contains('confirmer')) {
            _isLoading = false;
            notifyListeners();
            return true; // Consider registration success even if login fails due to confirmation
          }
          rethrow;
        }
      }
    } catch (e) {
      debugPrint('Register error: $e');
    }
    
    _isLoading = false;
    notifyListeners();
    return false;
  }

  Future<bool> resendConfirmationEmail(String email) async {
    _isLoading = true;
    notifyListeners();
    try {
      final response = await http.post(
        Uri.parse('${ApiConstants.baseUrl}/auth/send-email-confirmation'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'email': email}),
      );
      
      _isLoading = false;
      notifyListeners();
      return response.statusCode == 200;
    } catch (e) {
      debugPrint('Resend email error: $e');
    }
    _isLoading = false;
    notifyListeners();
    return false;
  }

  Future<void> logout() async {
    _currentUser = null;
    _token = null;
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('jwt_token');
    await prefs.remove('current_user');
    notifyListeners();
  }

  Future<bool> updateProfile(Map<String, dynamic> data) async {
    if (_token == null) return false;
    
    _isLoading = true;
    notifyListeners();
    
    try {
      final response = await http.put(
        Uri.parse(ApiConstants.updateMeEndpoint),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $_token',
        },
        body: jsonEncode(data),
      );
      
      if (response.statusCode == 200) {
        final updatedUser = jsonDecode(response.body);
        _currentUser = updatedUser;
        
        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('current_user', jsonEncode(_currentUser));
        
        _isLoading = false;
        notifyListeners();
        return true;
      }
    } catch (e) {
      debugPrint('Update profile error: $e');
    }
    
    _isLoading = false;
    notifyListeners();
    return false;
  }
}
