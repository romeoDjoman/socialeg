import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';

class SubscriptionSettingsScreen extends StatefulWidget {
  const SubscriptionSettingsScreen({super.key});

  @override
  State<SubscriptionSettingsScreen> createState() => _SubscriptionSettingsScreenState();
}

class _SubscriptionSettingsScreenState extends State<SubscriptionSettingsScreen> {
  // Using a map to simulate subscription data from React
  Map<String, dynamic>? _subscription;
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _loadSubscription();
  }

  Future<void> _loadSubscription() async {
    // Simulate loading from SharedPreferences/Backend
    await Future.delayed(const Duration(seconds: 1));
    
    // Simulate active subscription for demonstration
    // In a real app, you'd check storage or provider
    bool hasActiveSubscription = true; // Change to false to see the other state

    if (hasActiveSubscription && mounted) {
      setState(() {
        _subscription = {
          'plan': 'monthly',
          'status': 'active',
          'startDate': DateTime.now().subtract(const Duration(days: 10)).toIso8601String(),
          'endDate': DateTime.now().add(const Duration(days: 20)).toIso8601String(),
          'price': '2 500 FCFA / mois',
        };
        _isLoading = false;
      });
    } else if (mounted) {
      setState(() {
        _subscription = null;
        _isLoading = false;
      });
    }
  }

  void _handleCancelSubscription() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Annuler l\'abonnement'),
        content: const Text('Êtes-vous sûr de vouloir annuler votre abonnement ?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: const Text('Non'),
          ),
          TextButton(
            onPressed: () {
              Navigator.pop(ctx);
              setState(() {
                _subscription = null;
              });
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Votre abonnement a été annulé avec succès.'), backgroundColor: Colors.green),
              );
            },
            style: TextButton.styleFrom(foregroundColor: Colors.red),
            child: const Text('Oui, annuler'),
          ),
        ],
      ),
    );
  }

  String _formatDate(String dateString) {
    final date = DateTime.parse(dateString);
    // Simple formatting since we don't have intl initialized here
    final months = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    return '${date.day} ${months[date.month - 1]} ${date.year}';
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Abonnement', style: TextStyle(fontWeight: FontWeight.bold)),
        centerTitle: true,
      ),
      body: _isLoading
          ? const Center(child: CircularProgressIndicator())
          : SingleChildScrollView(
              padding: const EdgeInsets.all(24.0),
              child: _subscription != null ? _buildActiveSubscription(theme) : _buildNoSubscription(theme),
            ),
    );
  }

  Widget _buildActiveSubscription(ThemeData theme) {
    String planName = 'Mensuel';
    if (_subscription?['plan'] == 'quarterly') planName = 'Trimestriel';
    if (_subscription?['plan'] == 'yearly') planName = 'Annuel';

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // Status Card
        Container(
          padding: const EdgeInsets.all(24),
          decoration: BoxDecoration(
            gradient: LinearGradient(
              colors: [Colors.amber.withOpacity(0.1), Colors.orange.withOpacity(0.1)],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            border: Border.all(color: Colors.amber.withOpacity(0.3), width: 2),
            borderRadius: BorderRadius.circular(24),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    width: 48,
                    height: 48,
                    decoration: const BoxDecoration(
                      gradient: LinearGradient(colors: [Colors.amber, Colors.orange]),
                      shape: BoxShape.circle,
                    ),
                    child: const Icon(LucideIcons.crown, color: Colors.white),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Abonnement Premium Actif', style: theme.textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold)),
                        const SizedBox(height: 4),
                        Text(planName, style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurface.withOpacity(0.6))),
                      ],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              _buildDetailRow(theme, LucideIcons.calendar, 'Date de début', _formatDate(_subscription!['startDate'])),
              _buildDetailRow(theme, LucideIcons.calendar, 'Renouvellement', _formatDate(_subscription!['endDate'])),
              _buildDetailRow(theme, LucideIcons.creditCard, 'Prix', _subscription!['price'], isLast: true),
            ],
          ),
        ),

        const SizedBox(height: 32),
        // Benefits
        Text('Avantages inclus', style: theme.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.bold)),
        const SizedBox(height: 16),
         _buildBenefitRow(theme, 'Accès illimité à tous les articles Premium'),
         _buildBenefitRow(theme, 'Téléchargement de contenus juridiques'),
         _buildBenefitRow(theme, 'Mode lecture immersive avancé'),
         _buildBenefitRow(theme, 'Notifications en temps réel'),
         _buildBenefitRow(theme, 'Support prioritaire'),

        const SizedBox(height: 32),
        // Cancel button
        SizedBox(
          width: double.infinity,
          child: ElevatedButton(
            onPressed: _handleCancelSubscription,
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.red.withOpacity(0.1),
              foregroundColor: Colors.red,
              padding: const EdgeInsets.symmetric(vertical: 16),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
              elevation: 0,
              side: BorderSide(color: Colors.red.withOpacity(0.2)),
            ),
            child: const Text('Annuler l\'abonnement', style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16)),
          ),
        ),
      ],
    );
  }

  Widget _buildDetailRow(ThemeData theme, IconData icon, String label, String value, {bool isLast = false}) {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 12),
      decoration: BoxDecoration(
        border: isLast ? null : Border(bottom: BorderSide(color: Colors.amber.withOpacity(0.1))),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            children: [
              Icon(icon, size: 16, color: theme.colorScheme.onSurface.withOpacity(0.5)),
              const SizedBox(width: 8),
              Text(label, style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurface.withOpacity(0.6))),
            ],
          ),
          Text(value, style: const TextStyle(fontWeight: FontWeight.w600)),
        ],
      ),
    );
  }

  Widget _buildBenefitRow(ThemeData theme, String benefit) {
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: theme.cardColor,
        border: Border.all(color: theme.dividerColor.withOpacity(0.5)),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        children: [
          Container(
            width: 24,
            height: 24,
            decoration: BoxDecoration(
              color: theme.colorScheme.primary.withOpacity(0.1),
              shape: BoxShape.circle,
            ),
            child: Icon(LucideIcons.check, size: 12, color: theme.colorScheme.primary),
          ),
          const SizedBox(width: 12),
          Expanded(child: Text(benefit, style: theme.textTheme.bodyMedium)),
        ],
      ),
    );
  }

  Widget _buildNoSubscription(ThemeData theme) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        const SizedBox(height: 24),
        Container(
          width: 80,
          height: 80,
          decoration: BoxDecoration(
            color: theme.colorScheme.onSurface.withOpacity(0.05),
            shape: BoxShape.circle,
          ),
          child: Icon(LucideIcons.crown, size: 40, color: theme.colorScheme.onSurface.withOpacity(0.3)),
        ),
        const SizedBox(height: 24),
        Text('Aucun abonnement actif', textAlign: TextAlign.center, style: theme.textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold)),
        const SizedBox(height: 8),
        Text(
          'Découvrez nos offres Premium pour accéder à tous les contenus exclusifs',
          textAlign: TextAlign.center,
          style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurface.withOpacity(0.6)),
        ),
        const SizedBox(height: 32),

        // Plans
        _buildPlanCard(theme, name: 'Mensuel', price: '2 500 FCFA', duration: '/mois'),
        _buildPlanCard(theme, name: 'Trimestriel', price: '6 000 FCFA', duration: '/3 mois', badge: 'Économisez 20%'),
        _buildPlanCard(theme, name: 'Annuel', price: '20 000 FCFA', duration: '/an', badge: 'Meilleure offre'),

        const SizedBox(height: 32),
        Text(
          'Pour souscrire à un abonnement, consultez un article Premium et suivez les instructions',
          textAlign: TextAlign.center,
          style: theme.textTheme.bodySmall?.copyWith(color: theme.colorScheme.onSurface.withOpacity(0.5)),
        ),
      ],
    );
  }

  Widget _buildPlanCard(ThemeData theme, {required String name, required String price, required String duration, String? badge}) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      decoration: BoxDecoration(
        color: theme.cardColor,
        border: Border.all(color: theme.dividerColor),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Stack(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(name, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 16)),
                const SizedBox(height: 4),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.baseline,
                  textBaseline: TextBaseline.alphabetic,
                  children: [
                    Text(price, style: TextStyle(color: theme.colorScheme.primary, fontWeight: FontWeight.bold, fontSize: 24)),
                    const SizedBox(width: 4),
                    Text(duration, style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurface.withOpacity(0.6))),
                  ],
                ),
              ],
            ),
          ),
          if (badge != null)
            Positioned(
              top: 12,
              right: 12,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                decoration: BoxDecoration(
                  color: theme.colorScheme.primary.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Text(badge, style: TextStyle(color: theme.colorScheme.primary, fontSize: 10, fontWeight: FontWeight.bold)),
              ),
            ),
        ],
      ),
    );
  }
}
