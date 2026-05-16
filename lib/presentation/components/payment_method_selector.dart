import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';

enum PaymentMethod { orangeMoney, mtnMoney, wave, cardStripe }

class PaymentMethodSelector extends StatelessWidget {
  final Function(PaymentMethod) onSelected;

  const PaymentMethodSelector({super.key, required this.onSelected});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Container(
      padding: const EdgeInsets.fromLTRB(24, 12, 24, 32),
      decoration: BoxDecoration(
        color: Theme.of(context).scaffoldBackgroundColor,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(32)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 40,
            height: 4,
            decoration: BoxDecoration(
              color: colors.onSurface.withOpacity(0.1),
              borderRadius: BorderRadius.circular(2),
            ),
          ),
          const SizedBox(height: 24),
          Text(
            'Mode de paiement',
            style: textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 8),
          Text(
            'Sélectionnez votre moyen de paiement préféré',
            textAlign: TextAlign.center,
            style: TextStyle(color: colors.onSurface.withOpacity(0.6)),
          ),
          const SizedBox(height: 32),
          
          _buildOption(
            context,
            method: PaymentMethod.orangeMoney,
            name: 'Orange Money',
            icon: Icons.smartphone,
            color: Colors.orange,
          ),
          const SizedBox(height: 12),
          _buildOption(
            context,
            method: PaymentMethod.mtnMoney,
            name: 'MTN MoMo',
            icon: Icons.smartphone,
            color: Colors.yellow.shade800,
          ),
          const SizedBox(height: 12),
          _buildOption(
            context,
            method: PaymentMethod.wave,
            name: 'Wave',
            icon: Icons.waves,
            color: Colors.blue,
          ),
          const SizedBox(height: 12),
          _buildOption(
            context,
            method: PaymentMethod.cardStripe,
            name: 'Carte Bancaire (Stripe)',
            icon: Icons.credit_card,
            color: colors.primary,
          ),
        ],
      ),
    );
  }

  Widget _buildOption(
    BuildContext context, {
    required PaymentMethod method,
    required String name,
    required IconData icon,
    required Color color,
  }) {
    final colors = Theme.of(context).colorScheme;
    return InkWell(
      onTap: () {
        Navigator.pop(context);
        onSelected(method);
      },
      borderRadius: BorderRadius.circular(20),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          border: Border.all(color: colors.outlineVariant),
          borderRadius: BorderRadius.circular(20),
        ),
        child: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: color.withOpacity(0.1),
                shape: BoxShape.circle,
              ),
              child: Icon(icon, color: color, size: 24),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    name,
                    style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
                  ),
                  Text(
                    method == PaymentMethod.cardStripe ? 'Visa, Mastercard' : 'Paiement via Mobile Money',
                    style: TextStyle(color: colors.onSurface.withOpacity(0.5), fontSize: 12),
                  ),
                ],
              ),
            ),
            const Icon(LucideIcons.chevronRight, size: 20),
          ],
        ),
      ),
    );
  }
}
