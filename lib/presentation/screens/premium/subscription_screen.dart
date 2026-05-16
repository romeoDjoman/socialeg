import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../contexts/subscription_provider.dart';
import '../../../contexts/auth_provider.dart';
import '../../components/payment_method_selector.dart';
import '../../components/payment_success_dialog.dart';

class SubscriptionScreen extends StatefulWidget {
  const SubscriptionScreen({super.key});

  @override
  State<SubscriptionScreen> createState() => _SubscriptionScreenState();
}

class _SubscriptionScreenState extends State<SubscriptionScreen> {
  bool _isProcessingPayment = false;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final subscription = context.watch<SubscriptionProvider>();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Mon Abonnement'),
        elevation: 0,
        backgroundColor: Colors.transparent,
        foregroundColor: colors.onSurface,
      ),
      body: Stack(
        children: [
          SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Passez au niveau supérieur',
                  style: textTheme.displayMedium?.copyWith(
                    color: colors.primary,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  'Accédez à l\'intégralité des ressources et outils juridiques pour sécuriser votre futur.',
                  style: textTheme.bodyLarge?.copyWith(
                    color: colors.onSurface.withOpacity(0.6),
                  ),
                ),
                const SizedBox(height: 32),

                // Plans
                _buildPlanCard(
                  context,
                  title: 'Starter',
                  price: '5.000 FCFA',
                  period: 'par mois',
                  features: [
                    'Accès à toutes les ressources',
                    'Analyses d\'experts hebdomadaires',
                    'Support basique',
                  ],
                  isPopular: false,
                  onSubscribe: () => _showPaymentSelection(context, 'starter'),
                ),
                const SizedBox(height: 24),
                _buildPlanCard(
                  context,
                  title: 'Professionnel',
                  price: '15.000 FCFA',
                  period: 'par trimestre',
                  benefits: 'Économisez 15%',
                  features: [
                    'Tout le contenu Starter',
                    'Outils de rédaction de contrats',
                    'Webinars mensuels',
                    'Support prioritaire',
                  ],
                  isPopular: true,
                  onSubscribe: () => _showPaymentSelection(context, 'pro'),
                ),
                const SizedBox(height: 24),
                _buildPlanCard(
                  context,
                  title: 'Business',
                  price: '50.000 FCFA',
                  period: 'par an',
                  benefits: 'Économisez 20%',
                  features: [
                    'Accès illimité pour 3 utilisateurs',
                    'Consultations thématiques',
                    'Veille juridique personnalisée',
                    'Support dédié 24/7',
                  ],
                  isPopular: false,
                  onSubscribe: () => _showPaymentSelection(context, 'business'),
                ),

                const SizedBox(height: 48),
                Center(
                  child: Column(
                    children: [
                      Text(
                        'Paiement 100% sécurisé via agrégateurs locaux',
                        textAlign: TextAlign.center,
                        style: textTheme.labelLarge?.copyWith(
                          color: colors.onSurface.withOpacity(0.5),
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      const SizedBox(height: 16),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          _buildPaymentLogo('OM', Colors.orange),
                          const SizedBox(width: 12),
                          _buildPaymentLogo('MTN', Colors.yellow.shade700),
                          const SizedBox(width: 12),
                          _buildPaymentLogo('WAVE', Colors.blue),
                          const SizedBox(width: 12),
                          _buildPaymentLogo('VISA', Colors.indigo),
                        ],
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
          // Loading overlay when processing payment
          if (_isProcessingPayment || subscription.isLoading)
            Container(
              color: Colors.black.withOpacity(0.3),
              child: const Center(
                child: CircularProgressIndicator(),
              ),
            ),
        ],
      ),
    );
  }

  Widget _buildPlanCard(
    BuildContext context, {
    required String title,
    required String price,
    required String period,
    String? benefits,
    required List<String> features,
    bool isPopular = false,
    required VoidCallback onSubscribe,
  }) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Container(
      decoration: BoxDecoration(
        color: isPopular ? colors.primary : colors.surface,
        borderRadius: BorderRadius.circular(24),
        border: Border.all(
          color: isPopular ? colors.primary : colors.onSurface.withOpacity(0.1),
          width: 2,
        ),
        boxShadow: isPopular
            ? [
                BoxShadow(
                  color: colors.primary.withOpacity(0.3),
                  blurRadius: 20,
                  offset: const Offset(0, 10),
                )
              ]
            : [],
      ),
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                title,
                style: textTheme.titleLarge?.copyWith(
                  color: isPopular ? Colors.white : colors.onSurface,
                  fontWeight: FontWeight.bold,
                ),
              ),
              if (isPopular)
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                  decoration: BoxDecoration(
                    color: Colors.white.withOpacity(0.2),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: const Text(
                    'RECOMMANDÉ',
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 10,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                ),
            ],
          ),
          const SizedBox(height: 16),
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              Text(
                price,
                style: textTheme.displaySmall?.copyWith(
                  color: isPopular ? Colors.white : colors.primary,
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(width: 4),
              Text(
                period,
                style: textTheme.bodyMedium?.copyWith(
                  color: isPopular
                      ? Colors.white.withOpacity(0.8)
                      : colors.onSurface.withOpacity(0.6),
                ),
              ),
            ],
          ),
          if (benefits != null) ...[
            const SizedBox(height: 4),
            Text(
              benefits,
              style: TextStyle(
                color: isPopular ? Colors.white : colors.primary,
                fontSize: 12,
                fontWeight: FontWeight.w600,
              ),
            ),
          ],
          const SizedBox(height: 24),
          const Divider(),
          const SizedBox(height: 24),
          ...features.map((feature) => Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Row(
                  children: [
                    Icon(
                      LucideIcons.checkCircle2,
                      size: 20,
                      color: isPopular ? Colors.white : colors.primary,
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Text(
                        feature,
                        style: textTheme.bodyMedium?.copyWith(
                          color: isPopular ? Colors.white : colors.onSurface,
                        ),
                      ),
                    ),
                  ],
                ),
              )),
          const SizedBox(height: 32),
          SizedBox(
            width: double.infinity,
            height: 56,
            child: ElevatedButton(
              onPressed: onSubscribe,
              style: ElevatedButton.styleFrom(
                backgroundColor: isPopular ? Colors.white : colors.primary,
                foregroundColor: isPopular ? colors.primary : Colors.white,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                ),
                elevation: 0,
              ),
              child: const Text(
                'S\'abonner',
                style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
              ),
            ),
          ),
        ],
      ),
    ).animate().fadeIn(duration: 400.ms).slideY(begin: 0.1, end: 0);
  }

  Widget _buildPaymentLogo(String label, Color color) {
    return Container(
      width: 40,
      height: 25,
      decoration: BoxDecoration(
        color: color.withOpacity(0.1),
        borderRadius: BorderRadius.circular(4),
        border: Border.all(color: color.withOpacity(0.3)),
      ),
      alignment: Alignment.center,
      child: Text(
        label,
        style: TextStyle(
          color: color,
          fontSize: 8,
          fontWeight: FontWeight.w900,
        ),
      ),
    );
  }

  void _showPaymentSelection(BuildContext context, String planId) {
    double amount = 5000;
    if (planId == 'pro') amount = 15000;
    if (planId == 'business') amount = 50000;

    // Save the screen's context BEFORE opening the bottom sheet
    final screenContext = context;

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (sheetContext) => PaymentMethodSelector(
        onSelected: (method) {
          // 1. Close the BottomSheet first
          Navigator.pop(sheetContext);
          // 2. Use the SCREEN context (not the sheet context) to process payment
          _processPayment(screenContext, planId, amount, method);
        },
      ),
    );
  }

  Future<void> _processPayment(BuildContext context, String planId,
      double amount, PaymentMethod method) async {
    if (!mounted) return;

    setState(() => _isProcessingPayment = true);

    final subscription = context.read<SubscriptionProvider>();
    final auth = context.read<AuthStateProvider>();

    final success = await subscription.startPayment(
      context,
      planType: planId,
      amount: amount,
      method: method,
      userData: auth.currentUser ?? {},
      authProvider: auth, // ← enables synchronous DB update
    );

    if (!mounted) return;
    setState(() => _isProcessingPayment = false);

    if (success) {
      // auth.isSubscribed is already true here (set by updateUserFromPayment)
      // Show the success dialog, then close this screen
      showDialog(
        context: context,
        useRootNavigator: true,
        barrierDismissible: false,
        builder: (_) => const PaymentSuccessDialog(),
      ).then((_) {
        // After user taps "Découvrir mes avantages", pop subscription screen
        if (mounted && Navigator.canPop(context)) {
          Navigator.pop(context);
        }
      });
    } else if (subscription.error != null) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(subscription.error!),
            backgroundColor: Colors.red,
          ),
        );
      }
    }
  }
}
