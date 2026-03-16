import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'dart:async';

class CheckoutItem {
  final String id;
  final String title;
  final double price;

  CheckoutItem({
    required this.id,
    required this.title,
    required this.price,
  });
}

enum CheckoutStep { method, details, processing, success }
enum PaymentMethod { mobileMoney, card, bankTransfer }

class CheckoutModal extends StatefulWidget {
  final List<CheckoutItem> items;
  final double total;
  final VoidCallback onClose;
  final VoidCallback? onSuccess;

  const CheckoutModal({
    super.key,
    required this.items,
    required this.total,
    required this.onClose,
    this.onSuccess,
  });

  static Future<void> show(
    BuildContext context, {
    required List<CheckoutItem> items,
    required double total,
    required VoidCallback onClose,
    VoidCallback? onSuccess,
  }) {
    return showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (context) => CheckoutModal(
        items: items,
        total: total,
        onClose: onClose,
        onSuccess: onSuccess,
      ),
    );
  }

  @override
  State<CheckoutModal> createState() => _CheckoutModalState();
}

class _CheckoutModalState extends State<CheckoutModal> {
  CheckoutStep _step = CheckoutStep.method;
  PaymentMethod? _selectedMethod;
  String _phoneNumber = '';
  String? _error;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Container(
      decoration: BoxDecoration(
        color: theme.scaffoldBackgroundColor,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(32)),
      ),
      padding: EdgeInsets.only(
        bottom: MediaQuery.of(context).viewInsets.bottom,
      ),
      constraints: BoxConstraints(
        maxHeight: MediaQuery.of(context).size.height * 0.9,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          // Handle bar
          Container(
            margin: const EdgeInsets.symmetric(vertical: 12),
            width: 48,
            height: 4,
            decoration: BoxDecoration(
              color: theme.dividerColor,
              borderRadius: BorderRadius.circular(2),
            ),
          ),

          // Header
          Padding(
            padding: const EdgeInsets.fromLTRB(24, 8, 24, 16),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                if (_step == CheckoutStep.details)
                  IconButton(
                    onPressed: () => setState(() {
                      _step = CheckoutStep.method;
                      _error = null;
                    }),
                    icon: Icon(LucideIcons.arrowLeft, color: theme.iconTheme.color),
                  )
                else
                  const SizedBox(width: 48),

                Text(
                  _getTitle(),
                  style: theme.textTheme.titleLarge?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
                ),

                if (_step != CheckoutStep.processing && _step != CheckoutStep.success)
                  IconButton(
                    onPressed: () {
                      Navigator.pop(context);
                      widget.onClose();
                    },
                    icon: Icon(LucideIcons.x, color: theme.iconTheme.color),
                  )
                else
                  const SizedBox(width: 48),
              ],
            ),
          ),
          
          Flexible(
            child: SingleChildScrollView(
              padding: const EdgeInsets.fromLTRB(24, 0, 24, 32),
              child: AnimatedSwitcher(
                duration: const Duration(milliseconds: 300),
                child: _buildCurrentStep(theme),
              ),
            ),
          ),
        ],
      ),
    );
  }

  String _getTitle() {
    switch (_step) {
      case CheckoutStep.method: return "Paiement";
      case CheckoutStep.details: return "Détails de paiement";
      case CheckoutStep.processing: return "Traitement en cours";
      case CheckoutStep.success: return "Paiement réussi";
    }
  }

  Widget _buildCurrentStep(ThemeData theme) {
    switch (_step) {
      case CheckoutStep.method:
        return _buildMethodStep(theme);
      case CheckoutStep.details:
        return _buildDetailsStep(theme);
      case CheckoutStep.processing:
        return _buildProcessingStep(theme);
      case CheckoutStep.success:
        return _buildSuccessStep(theme);
    }
  }

  Widget _buildMethodStep(ThemeData theme) {
    return Column(
      key: const ValueKey('method'),
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // Order Summary
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: theme.colorScheme.surfaceContainerHighest.withOpacity(0.5),
            borderRadius: BorderRadius.circular(16),
          ),
          child: Column(
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text("Total à payer", style: theme.textTheme.bodyMedium?.copyWith(
                    color: theme.colorScheme.onSurfaceVariant,
                  )),
                  Text(
                    "${widget.total.toStringAsFixed(0)} FCFA",
                    style: theme.textTheme.titleLarge?.copyWith(
                      fontWeight: FontWeight.bold,
                      color: theme.primaryColor,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Text("${widget.items.length} article(s)", style: theme.textTheme.bodySmall?.copyWith(
                color: theme.colorScheme.onSurfaceVariant,
              )),
            ],
          ),
        ),
        const SizedBox(height: 24),

        // Methods
        Text("Sélectionnez votre moyen de paiement", style: theme.textTheme.titleMedium?.copyWith(
          fontWeight: FontWeight.w600,
        )),
        const SizedBox(height: 16),
        _buildMethodCard(
          theme,
          title: "Mobile Money",
          subtitle: "Orange, MTN, Moov",
          icon: LucideIcons.smartphone,
          value: PaymentMethod.mobileMoney,
        ),
        const SizedBox(height: 12),
        _buildMethodCard(
          theme,
          title: "Carte Bancaire",
          subtitle: "Visa, Mastercard",
          icon: LucideIcons.creditCard,
          value: PaymentMethod.card,
        ),
        const SizedBox(height: 12),
        _buildMethodCard(
          theme,
          title: "Virement Bancaire",
          subtitle: "Traitement en 24-48h",
          icon: LucideIcons.building,
          value: PaymentMethod.bankTransfer,
        ),
        const SizedBox(height: 32),

        // Continue Button
        ElevatedButton(
          onPressed: _selectedMethod == null
              ? null
              : () => setState(() => _step = CheckoutStep.details),
          style: ElevatedButton.styleFrom(
            backgroundColor: theme.primaryColor,
            foregroundColor: Colors.white,
            disabledBackgroundColor: theme.primaryColor.withOpacity(0.5),
            padding: const EdgeInsets.symmetric(vertical: 16),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            elevation: 0,
          ),
          child: const Text("Continuer", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
        ),
      ],
    );
  }

  Widget _buildMethodCard(ThemeData theme, {
    required String title,
    required String subtitle,
    required IconData icon,
    required PaymentMethod value,
  }) {
    final isSelected = _selectedMethod == value;
    return InkWell(
      onTap: () => setState(() => _selectedMethod = value),
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          border: Border.all(
            color: isSelected ? theme.primaryColor : theme.dividerColor,
            width: isSelected ? 2 : 1,
          ),
          borderRadius: BorderRadius.circular(16),
          color: isSelected ? theme.primaryColor.withOpacity(0.05) : Colors.transparent,
        ),
        child: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: isSelected ? theme.primaryColor.withOpacity(0.1) : theme.colorScheme.surfaceContainerHighest,
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(icon, color: isSelected ? theme.primaryColor : theme.colorScheme.onSurfaceVariant),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: theme.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600)),
                  Text(subtitle, style: theme.textTheme.bodySmall?.copyWith(color: theme.colorScheme.onSurfaceVariant)),
                ],
              ),
            ),
            Icon(
              isSelected ? LucideIcons.checkCircle2 : LucideIcons.circle,
              color: isSelected ? theme.primaryColor : theme.dividerColor,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildDetailsStep(ThemeData theme) {
    if (_selectedMethod == PaymentMethod.mobileMoney) {
      return Column(
        key: const ValueKey('details_mm'),
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text("Payez par Mobile Money", style: theme.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600)),
          const SizedBox(height: 8),
          Text("Saisissez votre numéro de téléphone. Vous recevrez une notification pour valider le paiement.", style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant)),
          const SizedBox(height: 24),
          
          TextField(
            keyboardType: TextInputType.phone,
            onChanged: (val) => setState(() { _phoneNumber = val; _error = null; }),
            decoration: InputDecoration(
              labelText: "Numéro de téléphone",
              hintText: "Ex: 0123456789",
              prefixIcon: const Icon(LucideIcons.phone),
              errorText: _error,
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
            ),
          ),
          const SizedBox(height: 32),

          ElevatedButton(
            onPressed: () => _processPayment(),
            style: ElevatedButton.styleFrom(
              backgroundColor: theme.primaryColor,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 16),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            ),
            child: Text("Payer ${widget.total.toStringAsFixed(0)} FCFA", style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          ),
        ],
      );
    } else {
      // Placeholder for Card / Bank Transfer details
      return Column(
        key: const ValueKey('details_other'),
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text("Fonctionnalité simulée", style: theme.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600)),
          const SizedBox(height: 8),
          Text("Les paiements par Carte bancaire et Virement sont simulés dans cette version de démonstration.", style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant)),
          const SizedBox(height: 32),
          ElevatedButton(
            onPressed: () => _processPayment(),
            style: ElevatedButton.styleFrom(
              backgroundColor: theme.primaryColor,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 16),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            ),
            child: Text("Simuler le paiement ${widget.total.toStringAsFixed(0)} FCFA", style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          ),
        ],
      );
    }
  }

  void _processPayment() {
    if (_selectedMethod == PaymentMethod.mobileMoney && _phoneNumber.length < 8) {
      setState(() => _error = "Numéro de téléphone invalide");
      return;
    }
    setState(() {
      _error = null;
      _step = CheckoutStep.processing;
    });

    Timer(const Duration(seconds: 3), () {
      if (mounted) {
        setState(() => _step = CheckoutStep.success);
      }
    });
  }

  Widget _buildProcessingStep(ThemeData theme) {
    return Center(
      key: const ValueKey('processing'),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 48),
        child: Column(
          children: [
            SizedBox(
              width: 80,
              height: 80,
              child: CircularProgressIndicator(
                strokeWidth: 4,
                valueColor: AlwaysStoppedAnimation<Color>(theme.primaryColor),
              ),
            ),
            const SizedBox(height: 32),
            Text("Veuillez patienter...", style: theme.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600)),
            const SizedBox(height: 8),
            Text(
              _selectedMethod == PaymentMethod.mobileMoney
                  ? "Consultez votre téléphone pour valider le paiement"
                  : "Traitement de votre paiement en cours sécurisé",
              style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ).animate().fadeIn(),
    );
  }

  Widget _buildSuccessStep(ThemeData theme) {
    return Center(
      key: const ValueKey('success'),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Container(
              width: 80,
              height: 80,
              decoration: const BoxDecoration(
                color: Colors.green,
                shape: BoxShape.circle,
              ),
              child: const Icon(LucideIcons.check, color: Colors.white, size: 40),
            ).animate().scale(curve: Curves.easeOutBack, duration: 500.ms),
            const SizedBox(height: 24),
            Text("Paiement réussi !", style: theme.textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold), textAlign: TextAlign.center),
            const SizedBox(height: 8),
            Text("Votre commande a été traitée avec succès.", style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant), textAlign: TextAlign.center),
            const SizedBox(height: 32),
            ElevatedButton(
              onPressed: () {
                Navigator.pop(context);
                if (widget.onSuccess != null) widget.onSuccess!();
              },
              style: ElevatedButton.styleFrom(
                backgroundColor: theme.primaryColor,
                foregroundColor: Colors.white,
                padding: const EdgeInsets.symmetric(vertical: 16),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
              ),
              child: const Text("Terminer", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
            ),
          ],
        ),
      ),
    );
  }
}
