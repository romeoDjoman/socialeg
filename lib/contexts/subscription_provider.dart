import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import 'package:flutter_stripe/flutter_stripe.dart';
import '../core/api_constants.dart';

class SubscriptionProvider extends ChangeNotifier {
  bool _isLoading = false;
  String? _error;

  bool get isLoading => _isLoading;
  String? get error => _error;

  SubscriptionProvider() {
    _initStripe();
  }

  Future<void> _initStripe() async {
    // TODO: Set your actual Stripe publishable key
    Stripe.publishableKey = "pk_test_placeholder";
    await Stripe.instance.applySettings();
  }

  Future<bool> subscribe(String planId) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final prefs = await SharedPreferences.getInstance();
      final token = prefs.getString('jwt_token');

      if (token == null) {
        _error = "Vous devez être connecté pour vous abonner.";
        _isLoading = false;
        notifyListeners();
        return false;
      }

      // 1. Create Subscription on backend and get clientSecret
      final response = await http.post(
        Uri.parse('${ApiConstants.baseUrl}/subscriptions/subscribe'),
        headers: {
          'Authorization': 'Bearer $token',
          'Content-Type': 'application/json',
        },
        body: jsonEncode({'planId': planId}),
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        final clientSecret = data['clientSecret'];
        
        // 2. Initialize Payment Sheet
        await Stripe.instance.initPaymentSheet(
          paymentSheetParameters: SetupPaymentSheetParameters(
            paymentIntentClientSecret: clientSecret,
            merchantDisplayName: 'Socialeg',
            style: ThemeMode.light, // Or dynamic
          ),
        );

        // 3. Present Payment Sheet
        await Stripe.instance.presentPaymentSheet();
        
        _isLoading = false;
        notifyListeners();
        return true;
      } else {
        final errorData = jsonDecode(response.body);
        _error = errorData['error']?['message'] ?? "Erreur lors de la préparation du paiement.";
      }
    } catch (e) {
      if (e is StripeException) {
        _error = "Paiement annulé ou échoué : ${e.error.localizedMessage}";
      } else {
        _error = "Une erreur est survenue : $e";
      }
      debugPrint('Subscription error: $e');
    }

    _isLoading = false;
    notifyListeners();
    return false;
  }

}
