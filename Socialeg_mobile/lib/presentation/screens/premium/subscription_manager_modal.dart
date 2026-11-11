import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';

class SubscriptionManagerModal extends StatefulWidget {
  final VoidCallback? onSubscriptionCancelled;

  const SubscriptionManagerModal({super.key, this.onSubscriptionCancelled});

  @override
  State<SubscriptionManagerModal> createState() =>
      _SubscriptionManagerModalState();
}

class _SubscriptionManagerModalState extends State<SubscriptionManagerModal> {
  Map<String, dynamic>? _subscription;
  bool _showCancelConfirm = false;

  @override
  void initState() {
    super.initState();
    _loadSubscription();
  }

  void _loadSubscription() {
    // In a real app, load from SharedPreferences/Provider
    // Simulating an active subscription for this demo
    setState(() {
      _subscription = {
        'plan': 'monthly',
        'status': 'active',
        'startDate':
            DateTime.now().subtract(const Duration(days: 15)).toIso8601String(),
        'endDate':
            DateTime.now().add(const Duration(days: 15)).toIso8601String(),
      };
    });
  }

  void _handleCancelSubscription() {
    if (_subscription != null) {
      setState(() {
        _subscription = {
          ..._subscription!,
          'status': 'cancelled',
        };
        _showCancelConfirm = false;
      });

      if (widget.onSubscriptionCancelled != null) {
        widget.onSubscriptionCancelled!();
      }

      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
            content: Text(
                'Abonnement annulé. Vous gardez l\'accès jusqu\'à la fin de la période.'),
            backgroundColor: Colors.orange),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_subscription == null) return const SizedBox.shrink();

    final theme = Theme.of(context);
    final isCancelled = _subscription!['status'] == 'cancelled';

    final planNames = {
      'monthly': 'Mensuel',
      'annual': 'Annuel',
    };

    final planPrices = {
      'monthly': '5 000 CFA/mois',
      'annual': '50 000 CFA/an',
    };

    final endDate = DateTime.parse(_subscription!['endDate']);
    final daysRemaining = endDate.difference(DateTime.now()).inDays;

    // Simple date formatting
    final months = [
      'janvier',
      'février',
      'mars',
      'avril',
      'mai',
      'juin',
      'juillet',
      'août',
      'septembre',
      'octobre',
      'novembre',
      'décembre'
    ];
    final formattedEndDate =
        '${endDate.day} ${months[endDate.month - 1]} ${endDate.year}';

    return Container(
      decoration: BoxDecoration(
        color: theme.scaffoldBackgroundColor,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(24)),
      ),
      child: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              // Handle
              Center(
                child: Container(
                  width: 48,
                  height: 4,
                  margin: const EdgeInsets.only(bottom: 24),
                  decoration: BoxDecoration(
                    color: theme.dividerColor,
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ),

              // Header
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text('Mon abonnement',
                      style: theme.textTheme.headlineSmall
                          ?.copyWith(fontWeight: FontWeight.bold)),
                  IconButton(
                    onPressed: () => Navigator.pop(context),
                    icon: const Icon(LucideIcons.x),
                    style: IconButton.styleFrom(
                        backgroundColor:
                            theme.colorScheme.onSurface.withOpacity(0.05)),
                  ),
                ],
              ),
              const SizedBox(height: 24),

              // Premium Badge
              Container(
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    colors: [Colors.amber.shade400, Colors.amber.shade600],
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                  ),
                  borderRadius: BorderRadius.circular(24),
                ),
                child: Column(
                  children: [
                    Container(
                      width: 64,
                      height: 64,
                      decoration: BoxDecoration(
                        color: Colors.white.withOpacity(0.2),
                        shape: BoxShape.circle,
                      ),
                      child: const Icon(LucideIcons.crown,
                          color: Colors.white, size: 32),
                    ),
                    const SizedBox(height: 16),
                    const Text('Socialeg Premium',
                        style: TextStyle(
                            color: Colors.white,
                            fontWeight: FontWeight.bold,
                            fontSize: 20)),
                    const SizedBox(height: 8),
                    Text(planNames[_subscription!['plan']] ?? '',
                        style: TextStyle(
                            color: const Color(0xFF424242),
                            fontSize: 16)),
                  ],
                ),
              ),
              const SizedBox(height: 24),

              // Subscription Details
              Container(
                margin: const EdgeInsets.only(bottom: 16),
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: theme.cardColor,
                  border: Border.all(color: theme.dividerColor),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Row(
                  children: [
                    Container(
                      width: 40,
                      height: 40,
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
                          const Text('Formule',
                              style: TextStyle(
                                  fontWeight: FontWeight.bold, fontSize: 16)),
                          Text(
                              '${planNames[_subscription!['plan']]} - ${planPrices[_subscription!['plan']]}',
                              style: const TextStyle(color: const Color(0xFF424242))),
                        ],
                      ),
                    ),
                  ],
                ),
              ),

              Container(
                margin: const EdgeInsets.only(bottom: 16),
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: theme.cardColor,
                  border: Border.all(color: theme.dividerColor),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Row(
                  children: [
                    Container(
                      width: 40,
                      height: 40,
                      decoration: BoxDecoration(
                        color: Colors.blue.withOpacity(0.1),
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child:
                          const Icon(LucideIcons.calendar, color: Colors.blue),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(!isCancelled ? 'Renouvellement' : 'Expire le',
                              style: const TextStyle(
                                  fontWeight: FontWeight.bold, fontSize: 16)),
                          Text(formattedEndDate,
                              style: const TextStyle(color: const Color(0xFF424242))),
                          if (!isCancelled)
                            Text(
                                'Dans $daysRemaining jour${daysRemaining > 1 ? 's' : ''}',
                                style: const TextStyle(
                                    color: Colors.green, fontSize: 12)),
                        ],
                      ),
                    ),
                  ],
                ),
              ),

              if (isCancelled)
                Container(
                  margin: const EdgeInsets.only(bottom: 16),
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: Colors.red.withOpacity(0.1),
                    border: Border.all(color: Colors.red.withOpacity(0.2)),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Row(
                    children: [
                      Container(
                        width: 40,
                        height: 40,
                        decoration: BoxDecoration(
                          color: Colors.red.withOpacity(0.2),
                          borderRadius: BorderRadius.circular(12),
                        ),
                        child: const Icon(LucideIcons.alertCircle,
                            color: Colors.red),
                      ),
                      const SizedBox(width: 16),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('Abonnement annulé',
                                style: TextStyle(
                                    color: Colors.red,
                                    fontWeight: FontWeight.bold,
                                    fontSize: 16)),
                            Text(
                                'Vous gardez l\'accès Premium jusqu\'au $formattedEndDate',
                                style: TextStyle(
                                    color: const Color(0xFF424242),
                                    fontSize: 14)),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),

              // Benefits
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: theme.colorScheme.onSurface.withOpacity(0.05),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Avantages Premium',
                        style: TextStyle(
                            fontWeight: FontWeight.bold, fontSize: 16)),
                    const SizedBox(height: 12),
                    ...[
                      'Accès illimité à tous les textes juridiques',
                      'Téléchargement hors ligne',
                      'Mises à jour automatiques',
                      'Support prioritaire',
                    ].map((benefit) => Padding(
                          padding: const EdgeInsets.only(bottom: 8),
                          child: Row(
                            children: [
                              const Icon(LucideIcons.checkCircle2,
                                  color: Colors.green, size: 16),
                              const SizedBox(width: 8),
                              Expanded(
                                  child: Text(benefit,
                                      style: const TextStyle(
                                          color: const Color(0xFF424242), fontSize: 14))),
                            ],
                          ),
                        )),
                  ],
                ),
              ),
              const SizedBox(height: 24),

              // Actions
              if (!isCancelled)
                ElevatedButton(
                  onPressed: () {
                    showDialog(
                      context: context,
                      builder: (context) =>
                          _buildCancelConfirmationDialog(theme),
                    );
                  },
                  style: ElevatedButton.styleFrom(
                    backgroundColor:
                        theme.colorScheme.onSurface.withOpacity(0.05),
                    foregroundColor: Colors.red,
                    padding: const EdgeInsets.symmetric(vertical: 16),
                    shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(16)),
                    elevation: 0,
                  ),
                  child: const Text('Annuler l\'abonnement',
                      style:
                          TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                ),
              const SizedBox(height: 8),
              TextButton(
                onPressed: () => Navigator.pop(context),
                child:
                    const Text('Fermer', style: TextStyle(color: const Color(0xFF424242))),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildCancelConfirmationDialog(ThemeData theme) {
    return Dialog(
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
      child: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              width: 64,
              height: 64,
              decoration: BoxDecoration(
                color: Colors.red.withOpacity(0.1),
                borderRadius: BorderRadius.circular(16),
              ),
              child: const Icon(LucideIcons.alertCircle,
                  color: Colors.red, size: 32),
            ),
            const SizedBox(height: 16),
            const Text('Annuler l\'abonnement ?',
                style: TextStyle(fontWeight: FontWeight.bold, fontSize: 20),
                textAlign: TextAlign.center),
            const SizedBox(height: 12),
            const Text(
              'Vous perdrez l\'accès aux documents Premium après la fin de votre période d\'abonnement actuelle.',
              textAlign: TextAlign.center,
              style: TextStyle(color: const Color(0xFF424242)),
            ),
            const SizedBox(height: 24),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  Navigator.pop(context); // Close dialog
                  _handleCancelSubscription(); // Perform cancellation
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.red,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16)),
                ),
                child: const Text('Confirmer l\'annulation',
                    style: TextStyle(fontWeight: FontWeight.bold)),
              ),
            ),
            const SizedBox(height: 12),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () => Navigator.pop(context),
                style: ElevatedButton.styleFrom(
                  backgroundColor:
                      theme.colorScheme.onSurface.withOpacity(0.05),
                  foregroundColor: theme.colorScheme.onSurface,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16)),
                  elevation: 0,
                ),
                child: const Text('Garder mon abonnement',
                    style: TextStyle(fontWeight: FontWeight.bold)),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
