import 'dart:async';

enum PaymentMethod {
  orangeMoney,
  mtnMoMo,
  wave,
  visaCard,
  mastercard,
}

abstract class PaymentGateway {
  Future<PaymentResponse> initiatePayment({
    required double amount,
    required String currency,
    required String customerEmail,
    required PaymentMethod method,
  });

  Future<PaymentStatus> checkStatus(String transactionId);
}

class PaymentResponse {
  final String transactionId;
  final String? redirectUrl;
  final bool success;
  final String? message;

  PaymentResponse({
    required this.transactionId,
    this.redirectUrl,
    required this.success,
    this.message,
  });
}

enum PaymentStatus { pending, success, failed, expired }

class MockPaymentService implements PaymentGateway {
  @override
  Future<PaymentResponse> initiatePayment({
    required double amount,
    required String currency,
    required String customerEmail,
    required PaymentMethod method,
  }) async {
    // Simulate API call delay
    await Future.delayed(const Duration(seconds: 2));
    
    return PaymentResponse(
      transactionId: 'MOCK_${DateTime.now().millisecondsSinceEpoch}',
      success: true,
      message: "Redirection vers l'opérateur ${method.name}...",
      redirectUrl: 'https://mock-payment-gateway.ci/pay',
    );
  }

  @override
  Future<PaymentStatus> checkStatus(String transactionId) async {
    await Future.delayed(const Duration(seconds: 1));
    return PaymentStatus.success;
  }
}
