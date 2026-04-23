import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../contexts/subscription_provider.dart';

class SubscriptionScreen extends StatelessWidget {
  const SubscriptionScreen({super.key});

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
      body: SingleChildScrollView(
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
              onSubscribe: () => subscription.subscribe('starter_plan'),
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
              onSubscribe: () => subscription.subscribe('pro_plan'),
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
              onSubscribe: () => subscription.subscribe('business_plan'),
            ),
            
            const SizedBox(height: 48),
            Center(
              child: Text(
                'Paiement sécurisé via Stripe\nBientôt disponible via Mobile Money',
                textAlign: TextAlign.center,
                style: textTheme.labelLarge?.copyWith(
                  color: colors.onSurface.withOpacity(0.4),
                ),
              ),
            ),
          ],
        ),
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
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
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
                  color: isPopular ? Colors.white.withOpacity(0.8) : colors.onSurface.withOpacity(0.6),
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
}
