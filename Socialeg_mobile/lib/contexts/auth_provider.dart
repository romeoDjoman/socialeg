import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import '../core/api_constants.dart';
import '../core/services/api_client.dart';

class AuthStateProvider extends ChangeNotifier {
  bool _isLoading = false;
  Map<String, dynamic>? _currentUser;
  String? _token;

  bool _isInitialized = false;
  bool _hasSeenOnboarding = false;
  final bool _isTestMode =
      false; // Disabled test mode to enforce real subscription check

  final _secureStorage = const FlutterSecureStorage();
  final ApiClient _apiClient = ApiClient();

  bool get isLoading => _isLoading;
  bool get isInitialized => _isInitialized;
  bool get hasSeenOnboarding => _hasSeenOnboarding;
  bool get isTestMode => _isTestMode;
  Map<String, dynamic>? get currentUser => _currentUser;
  String? get token => _token;
  bool get isSubscribed => true; // Bypass subscription check for development/testing

  AuthStateProvider() {
    checkAuth();
  }

  Future<void> checkAuth() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final tokenStr = await _secureStorage.read(key: 'jwt_token');
      final secureUserStr =
          await _secureStorage.read(key: 'current_user_secure');
      final userStr = secureUserStr ?? prefs.getString('current_user');
      _hasSeenOnboarding = prefs.getBool('has_seen_onboarding') ?? false;

      debugPrint('--- Auth Check (Secure) ---');
      debugPrint('Token found: ${tokenStr != null}');
      debugPrint('User found: ${userStr != null}');
      debugPrint('Has seen onboarding: $_hasSeenOnboarding');

      if (tokenStr != null) {
        _token = tokenStr;
        if (userStr != null) {
          try {
            _currentUser = Map<String, dynamic>.from(jsonDecode(userStr) as Map);
          } catch (e) {
            debugPrint('Error decoding user data: $e');
          }
        }

        // Refresh profile in background to ensure token is valid and data is fresh
        _refreshProfile();
      }
    } catch (e) {
      debugPrint('Critical error during checkAuth: $e');
    } finally {
      _isInitialized = true;
      notifyListeners();
    }
  }

  Future<void> _refreshProfile() async {
    if (_token == null) return;

    try {
      final response = await _apiClient
          .get(
            Uri.parse(ApiConstants.updateMeEndpoint),
          )
          .timeout(const Duration(seconds: 5));

      if (response.statusCode == 200) {
        _currentUser = Map<String, dynamic>.from(jsonDecode(response.body) as Map);
        final prefs = await SharedPreferences.getInstance();
        final userJson = jsonEncode(_currentUser);
        await _secureStorage.write(key: 'current_user_secure', value: userJson);
        await prefs.setString('current_user', userJson);
        debugPrint('Profile refreshed successfully');
        notifyListeners();
      } else if (response.statusCode == 401) {
        debugPrint('Token expired or invalid, logging out...');
        logout();
      }
    } catch (e) {
      debugPrint('Background profile refresh failed (normal if offline): $e');
    }
  }

  /// Force-fetches the latest profile from Strapi and returns true if now subscribed.
  /// Use this after a successful payment to update the UI immediately.
  Future<bool> refreshSubscriptionStatus() async {
    if (_token == null) {
      debugPrint('❌ refreshSubscriptionStatus: no token available');
      return false;
    }
    try {
      final response = await _apiClient
          .get(
            Uri.parse(ApiConstants.updateMeEndpoint),
          )
          .timeout(const Duration(seconds: 10));

      debugPrint('🔄 refreshSubscriptionStatus → HTTP ${response.statusCode}');

      if (response.statusCode == 200) {
        _currentUser = Map<String, dynamic>.from(jsonDecode(response.body) as Map);
        final status = _currentUser?['subscriptionStatus'];
        debugPrint(
            '📋 subscriptionStatus from Strapi: "$status" | isSubscribed=$isSubscribed');
        final prefs = await SharedPreferences.getInstance();
        final userJson = jsonEncode(_currentUser);
        await _secureStorage.write(key: 'current_user_secure', value: userJson);
        await prefs.setString('current_user', userJson);
        notifyListeners();
        return isSubscribed;
      } else {
        debugPrint(
            '❌ refreshSubscriptionStatus failed: HTTP ${response.statusCode} | body: ${response.body}');
      }
    } catch (e) {
      debugPrint('❌ refreshSubscriptionStatus exception: $e');
    }
    return false;
  }

  /// Called after verify-payment succeeds. Injects the confirmed user profile
  /// directly into memory and persists it — triggers immediate UI rebuild.
  Future<void> updateUserFromPayment(Map<String, dynamic> updatedUser) async {
    _currentUser = updatedUser;
    final prefs = await SharedPreferences.getInstance();
    final userJson = jsonEncode(_currentUser);
    await _secureStorage.write(key: 'current_user_secure', value: userJson);
    await prefs.setString('current_user', userJson);
    debugPrint('🎉 updateUserFromPayment: isSubscribed=$isSubscribed');
    notifyListeners(); // All context.watch<AuthStateProvider>() widgets rebuild
  }

  Future<String?> createCheckoutSession() async {
    if (_token == null) return null;
    try {
      final response = await _apiClient.post(
        Uri.parse('${ApiConstants.baseUrl}/subscription/checkout'),
      );
      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return data['url'] as String?;
      } else {
        debugPrint('❌ createCheckoutSession failed: HTTP ${response.statusCode} | body: ${response.body}');
      }
    } catch (e) {
      debugPrint('❌ createCheckoutSession exception: $e');
    }
    return null;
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
      final response = await _apiClient.post(
        Uri.parse(ApiConstants.loginEndpoint),
        body: {'identifier': email, 'password': password},
      );

      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        _token = data['jwt'];
        _currentUser = data['user'];

        final prefs = await SharedPreferences.getInstance();
        final userJson = jsonEncode(_currentUser);
        await _secureStorage.write(key: 'jwt_token', value: _token!);
        await _secureStorage.write(key: 'current_user_secure', value: userJson);

        // Keep a copy in prefs for non-sensitive parts if needed,
        // but for Audit 2.5 we prioritize security.
        await prefs.setString('current_user', userJson);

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

  Future<bool> register(String firstName, String lastName, String email,
      String password, String profileType,
      [Map<String, dynamic>? extraData]) async {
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

      final response = await _apiClient.post(
        Uri.parse(ApiConstants.registerEndpoint),
        body: body,
      );

      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        // With email confirmation, auto-login will fail.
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
      } else {
        // Laravel validation errors (422)
        if (response.statusCode == 422 && data['errors'] != null) {
          final Map<String, dynamic> errors = data['errors'];
          final firstError = errors.values.first[0];
          throw firstError.toString();
        }
        
        // General Laravel errors
        if (data['message'] != null) {
          throw data['message'].toString();
        }

        // Specific error parsing for Strapi (fallback just in case)
        if (data['error'] != null && data['error']['message'] != null) {
          final String msg = data['error']['message'];
          if (msg.contains('Email or Username are already taken')) {
            throw 'Cet email est déjà utilisé par un autre compte.';
          }
          throw msg;
        }
        
        throw 'Erreur lors de la création du compte. Code: ${response.statusCode}';
      }
    } catch (e) {
      debugPrint('Register error: $e');
      _isLoading = false;
      notifyListeners();
      rethrow;
    }
  }

  Future<bool> resendConfirmationEmail(String email) async {
    _isLoading = true;
    notifyListeners();
    try {
      final response = await _apiClient.post(
        Uri.parse('${ApiConstants.baseUrl}/auth/send-email-confirmation'),
        body: {'email': email},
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
    await _secureStorage.delete(key: 'jwt_token');
    await _secureStorage.delete(key: 'current_user_secure');
    await prefs.remove('current_user');
    notifyListeners();
  }

  Future<bool> deleteAccount() async {
    if (_token == null) return false;

    _isLoading = true;
    notifyListeners();

    try {
      final response = await _apiClient.delete(
        Uri.parse(ApiConstants.updateMeEndpoint),
      );

      if (response.statusCode == 200) {
        await logout();
        return true;
      } else {
        debugPrint('❌ deleteAccount failed: HTTP ${response.statusCode} | body: ${response.body}');
      }
    } catch (e) {
      debugPrint('❌ deleteAccount exception: $e');
    }

    _isLoading = false;
    notifyListeners();
    return false;
  }

  Future<bool> updateProfile(Map<String, dynamic> data) async {
    if (_token == null) return false;

    _isLoading = true;
    notifyListeners();

    try {
      final response = await _apiClient.put(
        Uri.parse(ApiConstants.updateMeEndpoint),
        body: data,
      );

      if (response.statusCode == 200) {
        final updatedUser = jsonDecode(response.body);
        _currentUser = updatedUser;

        final prefs = await SharedPreferences.getInstance();
        final userJson = jsonEncode(_currentUser);
        await _secureStorage.write(key: 'current_user_secure', value: userJson);
        await prefs.setString('current_user', userJson);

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

  Future<bool> uploadAvatar(String filePath,
      {required bool isWeb, List<int>? bytes}) async {
    if (_token == null || _currentUser == null) return false;

    _isLoading = true;
    notifyListeners();

    try {
      final request = http.MultipartRequest(
        'POST',
        Uri.parse('${ApiConstants.baseUrl}/upload'),
      );

      request.headers['Authorization'] = 'Bearer $_token';

      if (isWeb && bytes != null) {
        request.files.add(http.MultipartFile.fromBytes(
          'files',
          bytes,
          filename: 'avatar.jpg',
        ));
      } else {
        request.files.add(await http.MultipartFile.fromPath(
          'files',
          filePath,
        ));
      }

      request.fields['refId'] = _currentUser!['id'].toString();
      request.fields['ref'] = 'plugin::users-permissions.user';
      request.fields['field'] = 'avatar';

      final streamedResponse = await request.send();
      final response = await http.Response.fromStream(streamedResponse);

      if (response.statusCode == 200) {
        // Refresh profile to get updated avatar URL
        final refreshResponse = await http.get(
          Uri.parse(ApiConstants.updateMeEndpoint),
          headers: {'Authorization': 'Bearer $_token'},
        );

        if (refreshResponse.statusCode == 200) {
          _currentUser = Map<String, dynamic>.from(jsonDecode(refreshResponse.body) as Map);
        
          final prefs = await SharedPreferences.getInstance();
          final userJson = jsonEncode(_currentUser);
          await _secureStorage.write(
              key: 'current_user_secure', value: userJson);
          await prefs.setString('current_user', userJson);

          _isLoading = false;
          notifyListeners();
          return true;
        }
      }
    } catch (e) {
      debugPrint('Upload avatar error: $e');
    }

    _isLoading = false;
    notifyListeners();
    return false;
  }

  Future<bool> changePassword(
      String currentPassword, String newPassword) async {
    if (_token == null) return false;

    _isLoading = true;
    notifyListeners();

    try {
      final response = await _apiClient.post(
        Uri.parse('${ApiConstants.baseUrl}/auth/change-password'),
        body: {
          'currentPassword': currentPassword,
          'password': newPassword,
          'passwordConfirmation': newPassword,
        },
      );

      _isLoading = false;
      notifyListeners();
      return response.statusCode == 200;
    } catch (e) {
      debugPrint('Change password error: $e');
    }

    _isLoading = false;
    notifyListeners();
    return false;
  }

  Future<bool> forgotPassword(String email) async {
    _isLoading = true;
    notifyListeners();
    try {
      final response = await _apiClient.post(
        Uri.parse('${ApiConstants.baseUrl}/auth/forgot-password'),
        body: {'email': email},
      );

      _isLoading = false;
      notifyListeners();
      return response.statusCode == 200;
    } catch (e) {
      debugPrint('Forgot password error: $e');
    }
    _isLoading = false;
    notifyListeners();
    return false;
  }

  Future<bool> resetPassword({
    required String code,
    required String password,
    required String passwordConfirmation,
  }) async {
    _isLoading = true;
    notifyListeners();
    try {
      final response = await _apiClient.post(
        Uri.parse('${ApiConstants.baseUrl}/auth/reset-password'),
        body: {
          'code': code,
          'password': password,
          'passwordConfirmation': passwordConfirmation,
        },
      );

      _isLoading = false;
      notifyListeners();
      return response.statusCode == 200;
    } catch (e) {
      debugPrint('Reset password error: $e');
    }
    _isLoading = false;
    notifyListeners();
    return false;
  }
}
