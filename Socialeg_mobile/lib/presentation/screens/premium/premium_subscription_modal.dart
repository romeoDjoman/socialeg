import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lucide_icons/lucide_icons.dart';

enum SubscriptionPlan { monthly, annual }

enum PaymentMethod { mobileMoney, card }

enum PaymentStep { plan, paymentMethod, paymentDetails, processing, success }

class PremiumSubscriptionModal extends StatefulWidget {
  final VoidCallback onSuccess;

  const PremiumSubscriptionModal({super.key, required this.onSuccess});

  @override
  State<PremiumSubscriptionModal> createState() =>
      _PremiumSubscriptionModalState();
}

class _PremiumSubscriptionModalState extends State<PremiumSubscriptionModal> {
  PaymentStep _currentStep = PaymentStep.plan;
  SubscriptionPlan _selectedPlan = SubscriptionPlan.monthly;
  PaymentMethod _paymentMethod = PaymentMethod.mobileMoney;

  final _phoneController = TextEditingController();
  final _cardNumberController = TextEditingController();
  final _cardExpiryController = TextEditingController();
  final _cardCvvController = TextEditingController();

  final Map<SubscriptionPlan, Map<String, dynamic>> _plans = {
    SubscriptionPlan.monthly: {
      'name': 'Mensuel',
      'price': '5 000',
      'period': '/mois',
      'savings': null,
      'features': [
        'Accès illimité à tous les textes',
        'Mises à jour automatiques',
        'Téléchargement hors ligne',
        'Favoris et annotations',
        'Support prioritaire',
      ],
    },
    SubscriptionPlan.annual: {
      'name': 'Annuel',
      'price': '50 000',
      'period': '/an',
      'savings': 'Économisez 10 000 CFA',
      'features': [
        'Tous les avantages mensuels',
        '2 mois offerts',
        'Accès aux nouvelles fonctionnalités',
        'Support premium 24/7',
        'Formation juridique en ligne',
      ],
    },
  };

  @override
  void dispose() {
    _phoneController.dispose();
    _cardNumberController.dispose();
    _cardExpiryController.dispose();
    _cardCvvController.dispose();
    super.dispose();
  }

  void _handleContinueFromPlan() {
    setState(() {
      _currentStep = PaymentStep.paymentMethod;
    });
  }

  void _handleContinueFromPaymentMethod() {
    setState(() {
      _currentStep = PaymentStep.paymentDetails;
    });
  }

  void _handlePayment() async {
    setState(() {
      _currentStep = PaymentStep.processing;
    });

    // Simulate payment processing
    await Future.delayed(const Duration(milliseconds: 2500));

    if (mounted) {
      setState(() {
        _currentStep = PaymentStep.success;
      });

      // Wait a bit before calling success callback
      await Future.delayed(const Duration(seconds: 2));
      if (mounted) {
        widget.onSuccess();
        Navigator.pop(context);
      }
    }
  }

  void _handleBack() {
    if (_currentStep == PaymentStep.paymentMethod) {
      setState(() => _currentStep = PaymentStep.plan);
    } else if (_currentStep == PaymentStep.paymentDetails) {
      setState(() => _currentStep = PaymentStep.paymentMethod);
    }
  }

  bool _isPhoneNumberValid() =>
      _phoneController.text.replaceAll(RegExp(r'\D'), '').length >= 10;
  bool _isCardValid() =>
      _cardNumberController.text.replaceAll(RegExp(r'\D'), '').length >= 16 &&
      _cardExpiryController.text.length >= 5 &&
      _cardCvvController.text.replaceAll(RegExp(r'\D'), '').length >= 3;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    Widget content;
    switch (_currentStep) {
      case PaymentStep.plan:
        content = _buildPlanStep(theme);
        break;
      case PaymentStep.paymentMethod:
        content = _buildPaymentMethodStep(theme);
        break;
      case PaymentStep.paymentDetails:
        content = _buildPaymentDetailsStep(theme);
        break;
      case PaymentStep.processing:
        content = _buildProcessingStep(theme);
        break;
      case PaymentStep.success:
        content = _buildSuccessStep(theme);
        break;
    }

    return Container(
      decoration: BoxDecoration(
        color: theme.scaffoldBackgroundColor,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(24)),
      ),
      child: content,
    );
  }

  Widget _buildStepWrapper({required Widget child, bool showHandle = true}) {
    return SafeArea(
      child: Padding(
        padding: EdgeInsets.only(
          bottom: MediaQuery.of(context).viewInsets.bottom,
        ),
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              if (showHandle)
                Center(
                  child: Container(
                    width: 48,
                    height: 4,
                    margin: const EdgeInsets.only(bottom: 24),
                    decoration: BoxDecoration(
                      color: Theme.of(context).dividerColor,
                      borderRadius: BorderRadius.circular(2),
                    ),
                  ),
                ),
              child,
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildPlanStep(ThemeData theme) {
    return _buildStepWrapper(
      child: Column(
        children: [
          // Header
          Container(
            width: 64,
            height: 64,
            margin: const EdgeInsets.only(bottom: 16),
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: [Colors.amber.shade400, Colors.amber.shade600],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(16),
            ),
            child: const Icon(LucideIcons.crown, color: Colors.white, size: 32),
          ),
          Text('Socialeg Premium',
              style: theme.textTheme.headlineSmall
                  ?.copyWith(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Text(
            'Choisissez votre formule d\'abonnement',
            style: theme.textTheme.bodyMedium?.copyWith(color: const Color(0xFF424242)),
          ),
          const SizedBox(height: 24),

          // Plan Cards
          ...SubscriptionPlan.values.map((plan) {
            final planData = _plans[plan]!;
            final isSelected = _selectedPlan == plan;

            return GestureDetector(
              onTap: () => setState(() => _selectedPlan = plan),
              child: Container(
                margin: const EdgeInsets.only(bottom: 16),
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: isSelected
                      ? Colors.amber.withOpacity(0.05)
                      : theme.cardColor,
                  border: Border.all(
                    color: isSelected ? Colors.amber : theme.dividerColor,
                    width: 2,
                  ),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Stack(
                  children: [
                    if (planData['savings'] != null)
                      Positioned(
                        top: -4,
                        right: -4,
                        child: Container(
                          padding: const EdgeInsets.symmetric(
                              horizontal: 8, vertical: 4),
                          decoration: BoxDecoration(
                            color: Colors.amber,
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Text(
                            planData['savings'],
                            style: const TextStyle(
                                color: Colors.white,
                                fontSize: 10,
                                fontWeight: FontWeight.bold),
                          ),
                        ),
                      ),
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Container(
                          width: 24,
                          height: 24,
                          margin: const EdgeInsets.only(top: 4, right: 16),
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            border: Border.all(
                              color: isSelected
                                  ? Colors.amber
                                  : theme.dividerColor,
                              width: 2,
                            ),
                            color:
                                isSelected ? Colors.amber : Colors.transparent,
                          ),
                          alignment: Alignment.center,
                          child: isSelected
                              ? const Icon(Icons.circle,
                                  size: 10, color: Colors.white)
                              : null,
                        ),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                crossAxisAlignment: CrossAxisAlignment.baseline,
                                textBaseline: TextBaseline.alphabetic,
                                children: [
                                  Text(planData['name'],
                                      style: const TextStyle(
                                          fontWeight: FontWeight.bold,
                                          fontSize: 18)),
                                  const SizedBox(width: 8),
                                  Text(planData['price'],
                                      style: const TextStyle(
                                          color: Colors.amber,
                                          fontWeight: FontWeight.bold,
                                          fontSize: 24)),
                                  Text(' CFA${planData['period']}',
                                      style: const TextStyle(
                                          color: const Color(0xFF424242), fontSize: 14)),
                                ],
                              ),
                              const SizedBox(height: 12),
                              ...(planData['features'] as List<String>)
                                  .map((feature) => Padding(
                                        padding:
                                            const EdgeInsets.only(bottom: 4),
                                        child: Row(
                                          children: [
                                            const Icon(LucideIcons.check,
                                                size: 16, color: Colors.amber),
                                            const SizedBox(width: 8),
                                            Expanded(
                                                child: Text(feature,
                                                    style: const TextStyle(
                                                        color: const Color(0xFF424242),
                                                        fontSize: 14))),
                                          ],
                                        ),
                                      )),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            );
          }),

          // CTA
          const SizedBox(height: 8),
          ElevatedButton(
            onPressed: _handleContinueFromPlan,
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.amber,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 16),
              shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16)),
              minimumSize: const Size(double.infinity, 56),
            ),
            child: const Text('Continuer',
                style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          ),
          const SizedBox(height: 8),
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Annuler', style: TextStyle(color: const Color(0xFF424242))),
          ),
        ],
      ),
    );
  }

  Widget _buildPaymentMethodStep(ThemeData theme) {
    return _buildStepWrapper(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          IconButton(
            icon: const Icon(LucideIcons.arrowLeft),
            onPressed: _handleBack,
            padding: EdgeInsets.zero,
            alignment: Alignment.centerLeft,
          ),
          const SizedBox(height: 8),
          Text('Méthode de paiement',
              style: theme.textTheme.headlineSmall
                  ?.copyWith(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Text('Choisissez comment vous souhaitez payer',
              style: theme.textTheme.bodyMedium?.copyWith(color: const Color(0xFF424242))),
          const SizedBox(height: 24),

          // Mobile Money
          GestureDetector(
            onTap: () =>
                setState(() => _paymentMethod = PaymentMethod.mobileMoney),
            child: Container(
              margin: const EdgeInsets.only(bottom: 12),
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: _paymentMethod == PaymentMethod.mobileMoney
                    ? Colors.amber.withOpacity(0.05)
                    : theme.cardColor,
                border: Border.all(
                  color: _paymentMethod == PaymentMethod.mobileMoney
                      ? Colors.amber
                      : theme.dividerColor,
                  width: 2,
                ),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Row(
                children: [
                  Container(
                    width: 48,
                    height: 48,
                    decoration: BoxDecoration(
                      color: Colors.orange.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: const Icon(LucideIcons.smartphone,
                        color: Colors.orange),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text('Mobile Money',
                            style: TextStyle(
                                fontWeight: FontWeight.bold, fontSize: 16)),
                        Text('Orange Money, MTN, Moov',
                            style: TextStyle(
                                color: const Color(0xFF424242), fontSize: 14)),
                      ],
                    ),
                  ),
                  Container(
                    width: 24,
                    height: 24,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      border: Border.all(
                        color: _paymentMethod == PaymentMethod.mobileMoney
                            ? Colors.amber
                            : theme.dividerColor,
                        width: 2,
                      ),
                      color: _paymentMethod == PaymentMethod.mobileMoney
                          ? Colors.amber
                          : Colors.transparent,
                    ),
                    alignment: Alignment.center,
                    child: _paymentMethod == PaymentMethod.mobileMoney
                        ? const Icon(Icons.circle,
                            size: 10, color: Colors.white)
                        : null,
                  ),
                ],
              ),
            ),
          ),

          // Card
          GestureDetector(
            onTap: () => setState(() => _paymentMethod = PaymentMethod.card),
            child: Container(
              margin: const EdgeInsets.only(bottom: 24),
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: _paymentMethod == PaymentMethod.card
                    ? Colors.amber.withOpacity(0.05)
                    : theme.cardColor,
                border: Border.all(
                  color: _paymentMethod == PaymentMethod.card
                      ? Colors.amber
                      : theme.dividerColor,
                  width: 2,
                ),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Row(
                children: [
                  Container(
                    width: 48,
                    height: 48,
                    decoration: BoxDecoration(
                      color: theme.colorScheme.primary.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Icon(LucideIcons.creditCard,
                        color: theme.colorScheme.primary),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text('Carte bancaire',
                            style: TextStyle(
                                fontWeight: FontWeight.bold, fontSize: 16)),
                        Text('Visa, Mastercard',
                            style: TextStyle(
                                color: const Color(0xFF424242), fontSize: 14)),
                      ],
                    ),
                  ),
                  Container(
                    width: 24,
                    height: 24,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      border: Border.all(
                        color: _paymentMethod == PaymentMethod.card
                            ? Colors.amber
                            : theme.dividerColor,
                        width: 2,
                      ),
                      color: _paymentMethod == PaymentMethod.card
                          ? Colors.amber
                          : Colors.transparent,
                    ),
                    alignment: Alignment.center,
                    child: _paymentMethod == PaymentMethod.card
                        ? const Icon(Icons.circle,
                            size: 10, color: Colors.white)
                        : null,
                  ),
                ],
              ),
            ),
          ),

          // Summary
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: theme.colorScheme.onSurface.withOpacity(0.05),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('Total à payer',
                    style: TextStyle(color: const Color(0xFF424242), fontSize: 16)),
                Text('${_plans[_selectedPlan]!['price']} CFA',
                    style: const TextStyle(
                        color: Colors.amber,
                        fontWeight: FontWeight.bold,
                        fontSize: 24)),
              ],
            ),
          ),
          const SizedBox(height: 24),

          // CTA
          ElevatedButton(
            onPressed: _handleContinueFromPaymentMethod,
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.amber,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 16),
              shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16)),
              minimumSize: const Size(double.infinity, 56),
            ),
            child: const Text('Continuer',
                style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          ),
          const SizedBox(height: 8),
          Center(
            child: TextButton(
              onPressed: () => Navigator.pop(context),
              child:
                  const Text('Annuler', style: TextStyle(color: const Color(0xFF424242))),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildPaymentDetailsStep(ThemeData theme) {
    return _buildStepWrapper(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          IconButton(
            icon: const Icon(LucideIcons.arrowLeft),
            onPressed: _handleBack,
            padding: EdgeInsets.zero,
            alignment: Alignment.centerLeft,
          ),
          const SizedBox(height: 8),
          Text('Informations de paiement',
              style: theme.textTheme.headlineSmall
                  ?.copyWith(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Text(
            _paymentMethod == PaymentMethod.mobileMoney
                ? 'Entrez votre numéro de téléphone'
                : 'Entrez vos informations de carte',
            style: theme.textTheme.bodyMedium?.copyWith(color: const Color(0xFF424242)),
          ),
          const SizedBox(height: 24),

          if (_paymentMethod == PaymentMethod.mobileMoney) ...[
            const Text('Numéro de téléphone',
                style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            TextFormField(
              controller: _phoneController,
              keyboardType: TextInputType.phone,
              decoration: InputDecoration(
                hintText: '+225 07 00 00 00 00',
                filled: true,
                fillColor: theme.colorScheme.onSurface.withOpacity(0.05),
                border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide: BorderSide.none),
                focusedBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide:
                        const BorderSide(color: Colors.amber, width: 2)),
              ),
              onChanged: (v) => setState(() {}),
            ),
            const SizedBox(height: 8),
            const Text('Vous recevrez une notification de paiement',
                style: TextStyle(color: const Color(0xFF424242), fontSize: 12)),
          ] else ...[
            const Text('Numéro de carte',
                style: TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            TextFormField(
              controller: _cardNumberController,
              keyboardType: TextInputType.number,
              decoration: InputDecoration(
                hintText: '1234 5678 9012 3456',
                filled: true,
                fillColor: theme.colorScheme.onSurface.withOpacity(0.05),
                border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide: BorderSide.none),
                focusedBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide:
                        const BorderSide(color: Colors.amber, width: 2)),
              ),
              onChanged: (v) => setState(() {}),
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Date d\'expiration',
                          style: TextStyle(fontWeight: FontWeight.bold)),
                      const SizedBox(height: 8),
                      TextFormField(
                        controller: _cardExpiryController,
                        keyboardType: TextInputType.number,
                        decoration: InputDecoration(
                          hintText: 'MM/YY',
                          filled: true,
                          fillColor:
                              theme.colorScheme.onSurface.withOpacity(0.05),
                          border: OutlineInputBorder(
                              borderRadius: BorderRadius.circular(12),
                              borderSide: BorderSide.none),
                          focusedBorder: OutlineInputBorder(
                              borderRadius: BorderRadius.circular(12),
                              borderSide: const BorderSide(
                                  color: Colors.amber, width: 2)),
                        ),
                        onChanged: (value) {
                          String val = value.replaceAll(RegExp(r'\D'), '');
                          if (val.length >= 2) {
                            val =
                                '${val.substring(0, 2)}/${val.substring(2, val.length > 4 ? 4 : val.length)}';
                          }
                          if (val != _cardExpiryController.text) {
                            _cardExpiryController.value = TextEditingValue(
                              text: val,
                              selection:
                                  TextSelection.collapsed(offset: val.length),
                            );
                          }
                          setState(() {});
                        },
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('CVV',
                          style: TextStyle(fontWeight: FontWeight.bold)),
                      const SizedBox(height: 8),
                      TextFormField(
                        controller: _cardCvvController,
                        keyboardType: TextInputType.number,
                        maxLength: 4,
                        decoration: InputDecoration(
                          counterText: '',
                          hintText: '123',
                          filled: true,
                          fillColor:
                              theme.colorScheme.onSurface.withOpacity(0.05),
                          border: OutlineInputBorder(
                              borderRadius: BorderRadius.circular(12),
                              borderSide: BorderSide.none),
                          focusedBorder: OutlineInputBorder(
                              borderRadius: BorderRadius.circular(12),
                              borderSide: const BorderSide(
                                  color: Colors.amber, width: 2)),
                        ),
                        onChanged: (v) => setState(() {}),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ],
          const SizedBox(height: 24),

          // Summary
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: theme.colorScheme.onSurface.withOpacity(0.05),
              borderRadius: BorderRadius.circular(16),
            ),
            child: Column(
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text('Formule ${_plans[_selectedPlan]!['name']}',
                        style: const TextStyle(color: const Color(0xFF424242))),
                    Text('${_plans[_selectedPlan]!['price']} CFA',
                        style: const TextStyle(fontWeight: FontWeight.bold)),
                  ],
                ),
                const Padding(
                  padding: EdgeInsets.symmetric(vertical: 12),
                  child: Divider(height: 1),
                ),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text('Total',
                        style: TextStyle(
                            fontWeight: FontWeight.bold, fontSize: 16)),
                    Text('${_plans[_selectedPlan]!['price']} CFA',
                        style: const TextStyle(
                            color: Colors.amber,
                            fontWeight: FontWeight.bold,
                            fontSize: 24)),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),

          // CTA
          ElevatedButton(
            onPressed: (_paymentMethod == PaymentMethod.mobileMoney
                    ? _isPhoneNumberValid()
                    : _isCardValid())
                ? _handlePayment
                : null,
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.amber,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 16),
              shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16)),
              minimumSize: const Size(double.infinity, 56),
              disabledBackgroundColor: Colors.amber.withOpacity(0.5),
            ),
            child: const Text('Confirmer le paiement',
                style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          ),
          const SizedBox(height: 8),
          Center(
            child: TextButton(
              onPressed: () => Navigator.pop(context),
              child:
                  const Text('Annuler', style: TextStyle(color: const Color(0xFF424242))),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildProcessingStep(ThemeData theme) {
    return _buildStepWrapper(
      showHandle: false,
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 32),
        alignment: Alignment.center,
        child: Column(
          children: [
            Container(
              width: 80,
              height: 80,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: LinearGradient(
                  colors: [Colors.amber.shade400, Colors.amber.shade600],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
              ),
              child: const Center(
                  child: SizedBox(
                width: 40,
                height: 40,
                child: CircularProgressIndicator(
                    color: Colors.white, strokeWidth: 3),
              )),
            ),
            const SizedBox(height: 24),
            Text('Traitement en cours...',
                style: theme.textTheme.headlineSmall
                    ?.copyWith(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            Text(
              'Veuillez patienter pendant que nous traitons votre paiement',
              textAlign: TextAlign.center,
              style: theme.textTheme.bodyMedium?.copyWith(color: const Color(0xFF424242)),
            ),
            if (_paymentMethod == PaymentMethod.mobileMoney) ...[
              const SizedBox(height: 24),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: Colors.orange.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: const Text(
                  'Vérifiez votre téléphone et confirmez le paiement',
                  textAlign: TextAlign.center,
                  style: TextStyle(color: Colors.orange),
                ),
              ),
            ]
          ],
        ),
      ),
    );
  }

  Widget _buildSuccessStep(ThemeData theme) {
    return _buildStepWrapper(
      showHandle: false,
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 32),
        alignment: Alignment.center,
        child: Column(
          children: [
            Container(
              width: 80,
              height: 80,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                gradient: LinearGradient(
                  colors: [Colors.green.shade400, Colors.green.shade600],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
              ),
              child: const Icon(LucideIcons.checkCircle2,
                  color: Colors.white, size: 40),
            ).animate().scale(duration: 400.ms, curve: Curves.easeOutBack),
            const SizedBox(height: 24),
            Text('Paiement réussi !',
                style: theme.textTheme.headlineSmall
                    ?.copyWith(fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            Text(
              'Votre abonnement Premium est maintenant actif',
              textAlign: TextAlign.center,
              style: theme.textTheme.bodyMedium?.copyWith(color: const Color(0xFF424242)),
            ),
            const SizedBox(height: 24),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.amber.withOpacity(0.1),
                borderRadius: BorderRadius.circular(16),
              ),
              child: const Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(LucideIcons.crown, color: Colors.amber, size: 20),
                      SizedBox(width: 8),
                      Text('Socialeg Premium',
                          style: TextStyle(
                              color: Colors.amber,
                              fontWeight: FontWeight.bold,
                              fontSize: 16)),
                    ],
                  ),
                  SizedBox(height: 4),
                  Text('Accès illimité à tous les textes juridiques',
                      style: TextStyle(color: const Color(0xFF424242), fontSize: 14)),
                ],
              ),
            ),
            const SizedBox(height: 24),
            const Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(LucideIcons.checkCircle2, color: Colors.green, size: 20),
                SizedBox(width: 8),
                Text('Vous allez être redirigé...',
                    style: TextStyle(
                        color: Colors.green, fontWeight: FontWeight.bold)),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
