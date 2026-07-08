import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter_stripe/flutter_stripe.dart' hide PaymentMethod;
import 'package:cinetpay/cinetpay.dart';
import '../core/api_constants.dart';
import '../core/services/api_client.dart';
import '../contexts/auth_provider.dart';
import '../presentation/components/payment_method_selector.dart';

class SubscriptionProvider extends ChangeNotifier {
  bool _isLoading = false;
  String? _error;
  final ApiClient _apiClient = ApiClient();

  bool get isLoading => _isLoading;
  String? get error => _error;

  SubscriptionProvider();

  Future<bool> startPayment(
    BuildContext context, {
    required String planType,
    required double amount,
    required PaymentMethod method,
    required Map<String, dynamic> userData,
    required AuthStateProvider authProvider,
  }) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final endpoint = method == PaymentMethod.cardStripe
          ? ApiConstants.subscribeEndpoint
          : ApiConstants.initiatePaymentEndpoint;

      // 1. Ask backend to create the PaymentIntent / subscription
      final response = await _apiClient.post(
        Uri.parse(endpoint),
        body: {
          'planType': planType,
          'plan': planType,
          'amount': amount,
          'provider': method == PaymentMethod.cardStripe ? 'stripe' : 'cinetpay',
        },
      );

      if (response.statusCode != 200) {
        final body = jsonDecode(response.body);
        throw body['error']?['message'] ?? 'Erreur lors de l\'initialisation du paiement';
      }

      final data = jsonDecode(response.body);

      if (method == PaymentMethod.cardStripe) {
        return await _handleStripePayment(data, authProvider);
      } else {
        return await _handleCinetPayPayment(context, data, amount, userData, method);
      }
    } catch (e) {
      _error = e.toString();
      debugPrint('Payment error: $e');
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<bool> _handleStripePayment(
    Map<String, dynamic> data,
    AuthStateProvider authProvider,
  ) async {
    final clientSecret = data['clientSecret'] as String?;
    final publishableKey = data['publishableKey'] as String?;

    if (clientSecret == null) throw 'Réponse Stripe invalide (pas de clientSecret)';

    // Extract paymentIntentId from the client secret (format: pi_xxx_secret_yyy)
    final paymentIntentId = clientSecret.split('_secret_').first;
    debugPrint('🎯 PaymentIntent ID: $paymentIntentId');

    if (publishableKey != null) {
      Stripe.publishableKey = publishableKey;
      await Stripe.instance.applySettings();
    }

    // 2. Init + present the payment sheet
    await Stripe.instance.initPaymentSheet(
      paymentSheetParameters: SetupPaymentSheetParameters(
        paymentIntentClientSecret: clientSecret,
        merchantDisplayName: 'Socialeg',
        style: ThemeMode.light,
      ),
    );

    // This throws StripeException if user cancels or payment fails
    await Stripe.instance.presentPaymentSheet();

    // ─── Payment confirmed by Stripe SDK ───────────────────────────────────
    debugPrint('✅ Stripe PaymentSheet succeeded for $paymentIntentId');

    // 3. SYNCHRONOUS VERIFICATION: ask our backend to confirm with Stripe
    //    and immediately update subscriptionStatus in the DB
    final verifyResponse = await _apiClient.post(
      Uri.parse(ApiConstants.verifyPaymentEndpoint),
      body: {'paymentIntentId': paymentIntentId},
    );

    debugPrint('🔍 verify-payment → HTTP ${verifyResponse.statusCode}');

    if (verifyResponse.statusCode == 200) {
      final verifyData = jsonDecode(verifyResponse.body);
      final updatedUser = verifyData['user'] as Map<String, dynamic>?;

      if (updatedUser != null) {
        // 4. Directly inject the confirmed user into AuthStateProvider
        //    → notifyListeners() triggers UI rebuild → Paywall disappears
        await authProvider.updateUserFromPayment(updatedUser);
        debugPrint('🎉 subscriptionStatus=${updatedUser['subscriptionStatus']}');
      }
    } else {
      // Backend verification failed — still return true since Stripe confirmed
      // The webhook will eventually sync the status
      debugPrint('⚠️ verify-payment failed (HTTP ${verifyResponse.statusCode}): ${verifyResponse.body}');
    }

    _isLoading = false;
    notifyListeners();
    return true;
  }

  Future<bool> _handleCinetPayPayment(
    BuildContext context,
    Map<String, dynamic> data,
    double amount,
    Map<String, dynamic> userData,
    PaymentMethod method,
  ) async {
    final transactionId = data['transactionId'];
    final apikey = data['apikey'];
    final siteId = data['site_id'];
    final notifyUrl = data['notify_url'];

    bool success = false;

    await Navigator.push(
      context,
      MaterialPageRoute(
        builder: (context) => CinetPayCheckout(
          title: 'Socialeg+ Paiement',
          configData: <String, dynamic>{
            'apikey': apikey,
            'site_id': siteId,
            'notify_url': notifyUrl,
          },
          paymentData: <String, dynamic>{
            'transaction_id': transactionId,
            'amount': amount.toInt(),
            'currency': 'XOF',
            'description': 'Abonnement Socialeg+',
            'customer_name': userData['firstName'] ?? 'Client',
            'customer_surname': userData['lastName'] ?? 'Socialeg',
            'customer_email': userData['email'] ?? '',
            'customer_phone_number': userData['phoneNumber'] ?? '',
            'customer_address': 'Abidjan',
            'customer_city': 'Abidjan',
            'customer_country': 'CI',
            'customer_state': 'CI',
            'customer_zip_code': '00225',
          },
          waitResponse: (response) {
            debugPrint('CinetPay Response: $response');
            if (response['status'] == 'ACCEPTED') success = true;
            Navigator.pop(context);
          },
          onError: (error) {
            debugPrint('CinetPay Error: $error');
            Navigator.pop(context);
          },
        ),
      ),
    );

    _isLoading = false;
    notifyListeners();
    return success;
  }
}
