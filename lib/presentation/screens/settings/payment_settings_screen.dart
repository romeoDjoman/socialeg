import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';

class PaymentMethod {
  final String id;
  final String type; // 'card' or 'mobile'
  final String name;
  final String details;
  final bool isDefault;

  PaymentMethod({
    required this.id,
    required this.type,
    required this.name,
    required this.details,
    required this.isDefault,
  });

  PaymentMethod copyWith({bool? isDefault}) {
    return PaymentMethod(
      id: id,
      type: type,
      name: name,
      details: details,
      isDefault: isDefault ?? this.isDefault,
    );
  }
}

class PaymentSettingsScreen extends StatefulWidget {
  const PaymentSettingsScreen({super.key});

  @override
  State<PaymentSettingsScreen> createState() => _PaymentSettingsScreenState();
}

class _PaymentSettingsScreenState extends State<PaymentSettingsScreen> {
  List<PaymentMethod> _methods = [
    PaymentMethod(
        id: '1',
        type: 'card',
        name: 'Visa',
        details: '**** **** **** 4242',
        isDefault: true),
    PaymentMethod(
        id: '2',
        type: 'mobile',
        name: 'Orange Money',
        details: '+225 07 XX XX XX XX',
        isDefault: false),
  ];

  void _handleSetDefault(String id) {
    setState(() {
      _methods =
          _methods.map((m) => m.copyWith(isDefault: m.id == id)).toList();
    });
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
          content: Text('Moyen de paiement par défaut modifié'),
          backgroundColor: Colors.green),
    );
  }

  void _handleDelete(String id) {
    final method = _methods.firstWhere((m) => m.id == id);
    if (method.isDefault && _methods.length > 1) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
            content: Text(
                'Vous ne pouvez pas supprimer le moyen de paiement par défaut'),
            backgroundColor: Colors.red),
      );
      return;
    }
    setState(() {
      _methods.removeWhere((m) => m.id == id);
    });
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Moyen de paiement supprimé')),
    );
  }

  void _showAddModal() {
    showGeneralDialog(
      context: context,
      barrierDismissible: true,
      barrierLabel: 'Dismiss',
      pageBuilder: (context, animation, secondaryAnimation) {
        final theme = Theme.of(context);
        return ScaleTransition(
          scale: CurvedAnimation(parent: animation, curve: Curves.easeOutBack),
          child: Center(
            child: Material(
              color: Colors.transparent,
              child: Container(
                margin: const EdgeInsets.symmetric(horizontal: 24),
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: theme.cardColor,
                  borderRadius: BorderRadius.circular(24),
                  border: Border.all(color: theme.dividerColor),
                ),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text('Ajouter un moyen de paiement',
                        style: theme.textTheme.titleLarge
                            ?.copyWith(fontWeight: FontWeight.bold)),
                    const SizedBox(height: 16),
                    Text(
                      'Fonctionnalité disponible prochainement. Vous pourrez bientôt ajouter vos cartes bancaires et comptes mobile money.',
                      textAlign: TextAlign.center,
                      style: theme.textTheme.bodyMedium?.copyWith(
                        color: theme.colorScheme.onSurface.withOpacity(0.6),
                        height: 1.5,
                      ),
                    ),
                    const SizedBox(height: 24),
                    SizedBox(
                      width: double.infinity,
                      child: ElevatedButton(
                        onPressed: () => Navigator.pop(context),
                        style: ElevatedButton.styleFrom(
                          backgroundColor: theme.colorScheme.primary,
                          foregroundColor: theme.colorScheme.onPrimary,
                          padding: const EdgeInsets.symmetric(vertical: 16),
                          shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(12)),
                        ),
                        child: const Text('Compris',
                            style: TextStyle(
                                fontWeight: FontWeight.w600, fontSize: 16)),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        );
      },
      transitionDuration: const Duration(milliseconds: 300),
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Moyens de paiement',
            style: TextStyle(fontWeight: FontWeight.bold)),
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Add Payment Method Button
            InkWell(
              onTap: _showAddModal,
              borderRadius: BorderRadius.circular(16),
              child: Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  border: Border.all(
                      color: theme.dividerColor, style: BorderStyle.solid),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(LucideIcons.plus, color: theme.colorScheme.primary),
                    const SizedBox(width: 8),
                    Text(
                      'Ajouter un moyen de paiement',
                      style: TextStyle(
                          color: theme.colorScheme.primary,
                          fontWeight: FontWeight.w600,
                          fontSize: 16),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 24),

            // Payment Methods List
            ..._methods.map((method) {
              return Container(
                margin: const EdgeInsets.only(bottom: 12),
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: method.isDefault
                      ? theme.colorScheme.primary.withOpacity(0.05)
                      : theme.cardColor,
                  border: Border.all(
                      color: method.isDefault
                          ? theme.colorScheme.primary
                          : theme.dividerColor),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Row(
                  children: [
                    Container(
                      width: 48,
                      height: 48,
                      decoration: BoxDecoration(
                        color: method.type == 'card'
                            ? theme.colorScheme.primary.withOpacity(0.1)
                            : Colors.green.withOpacity(0.1),
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Icon(
                        method.type == 'card'
                            ? LucideIcons.creditCard
                            : LucideIcons.smartphone,
                        color: method.type == 'card'
                            ? theme.colorScheme.primary
                            : Colors.green,
                      ),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Text(method.name,
                                  style: const TextStyle(
                                      fontWeight: FontWeight.w600,
                                      fontSize: 16)),
                              if (method.isDefault) ...[
                                const SizedBox(width: 8),
                                Container(
                                  padding: const EdgeInsets.symmetric(
                                      horizontal: 8, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: theme.colorScheme.primary,
                                    borderRadius: BorderRadius.circular(12),
                                  ),
                                  child: Text('Par défaut',
                                      style: TextStyle(
                                          color: theme.colorScheme.onPrimary,
                                          fontSize: 10,
                                          fontWeight: FontWeight.bold)),
                                ),
                              ]
                            ],
                          ),
                          const SizedBox(height: 4),
                          Text(method.details,
                              style: theme.textTheme.bodyMedium
                                  ?.copyWith(color: Colors.grey)),
                        ],
                      ),
                    ),
                    if (!method.isDefault)
                      IconButton(
                        onPressed: () => _handleSetDefault(method.id),
                        icon: const Icon(LucideIcons.check),
                        style: IconButton.styleFrom(
                            backgroundColor:
                                theme.colorScheme.onSurface.withOpacity(0.05)),
                        tooltip: 'Définir par défaut',
                      ),
                    const SizedBox(width: 8),
                    IconButton(
                      onPressed: () => _handleDelete(method.id),
                      icon: const Icon(LucideIcons.trash2),
                      style: IconButton.styleFrom(
                        backgroundColor: Colors.red.withOpacity(0.1),
                        foregroundColor: Colors.red,
                      ),
                      tooltip: 'Supprimer',
                    ),
                  ],
                ),
              );
            }),

            const SizedBox(height: 24),
            // Info
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: theme.colorScheme.onSurface.withOpacity(0.03),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Text.rich(
                const TextSpan(
                  children: [
                    TextSpan(text: '🔒 '),
                    TextSpan(
                        text: 'Paiement sécurisé : ',
                        style: TextStyle(fontWeight: FontWeight.bold)),
                    TextSpan(
                        text:
                            'Toutes vos informations de paiement sont cryptées et sécurisées. Nous ne stockons jamais les détails complets de votre carte.'),
                  ],
                ),
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: theme.colorScheme.onSurface.withOpacity(0.6),
                  height: 1.5,
                ),
              ),
            ),

            const SizedBox(height: 32),
            Text('Moyens de paiement acceptés',
                style: theme.textTheme.titleMedium
                    ?.copyWith(fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            GridView.count(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              crossAxisCount: 2,
              mainAxisSpacing: 12,
              crossAxisSpacing: 12,
              childAspectRatio: 3,
              children: [
                _buildAcceptedMethod(theme, '💳', 'Visa / Mastercard'),
                _buildAcceptedMethod(theme, '📱', 'Orange Money'),
                _buildAcceptedMethod(theme, '📱', 'MTN Money'),
                _buildAcceptedMethod(theme, '📱', 'Moov Money'),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildAcceptedMethod(ThemeData theme, String emoji, String text) {
    return Container(
      decoration: BoxDecoration(
        color: theme.colorScheme.onSurface.withOpacity(0.03),
        borderRadius: BorderRadius.circular(12),
      ),
      alignment: Alignment.center,
      child: Text(
        '$emoji  $text',
        style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14),
      ),
    );
  }
}
