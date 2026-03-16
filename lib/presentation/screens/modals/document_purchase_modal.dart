import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'dart:async';
import 'checkout_modal.dart'; // Reusing some types like PaymentMethod if needed

class PurchaseDocument {
  final String id;
  final String title;
  final String description;
  final double price;
  final int pages;
  final String format;

  PurchaseDocument({
    required this.id,
    required this.title,
    required this.description,
    required this.price,
    required this.pages,
    required this.format,
  });
}

enum PurchaseStep { preview, method, details, processing, success }

class DocumentPurchaseModal extends StatefulWidget {
  final PurchaseDocument document;
  final VoidCallback onClose;
  final VoidCallback? onSuccess;

  const DocumentPurchaseModal({
    super.key,
    required this.document,
    required this.onClose,
    this.onSuccess,
  });

  static Future<void> show(
    BuildContext context, {
    required PurchaseDocument document,
    required VoidCallback onClose,
    VoidCallback? onSuccess,
  }) {
    return showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (context) => DocumentPurchaseModal(
        document: document,
        onClose: onClose,
        onSuccess: onSuccess,
      ),
    );
  }

  @override
  State<DocumentPurchaseModal> createState() => _DocumentPurchaseModalState();
}

class _DocumentPurchaseModalState extends State<DocumentPurchaseModal> {
  PurchaseStep _step = PurchaseStep.preview;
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
          Container(
            margin: const EdgeInsets.symmetric(vertical: 12),
            width: 48,
            height: 4,
            decoration: BoxDecoration(
              color: theme.dividerColor,
              borderRadius: BorderRadius.circular(2),
            ),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(24, 8, 24, 16),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                if (_step != PurchaseStep.preview && _step != PurchaseStep.processing && _step != PurchaseStep.success)
                  IconButton(
                    onPressed: () => setState(() {
                      if (_step == PurchaseStep.details) {
                        _step = PurchaseStep.method;
                      } else {
                        _step = PurchaseStep.preview;
                      }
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

                if (_step != PurchaseStep.processing && _step != PurchaseStep.success)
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
      case PurchaseStep.preview: return "Achat de document";
      case PurchaseStep.method: return "Paiement";
      case PurchaseStep.details: return "Détails de paiement";
      case PurchaseStep.processing: return "Traitement en cours";
      case PurchaseStep.success: return "Paiement réussi";
    }
  }

  Widget _buildCurrentStep(ThemeData theme) {
    switch (_step) {
      case PurchaseStep.preview:
        return _buildPreviewStep(theme);
      case PurchaseStep.method:
        return _buildMethodStep(theme);
      case PurchaseStep.details:
        return _buildDetailsStep(theme);
      case PurchaseStep.processing:
        return _buildProcessingStep(theme);
      case PurchaseStep.success:
        return _buildSuccessStep(theme);
    }
  }

  Widget _buildPreviewStep(ThemeData theme) {
    return Column(
      key: const ValueKey('preview'),
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Container(
          padding: const EdgeInsets.all(24),
          decoration: BoxDecoration(
            color: theme.colorScheme.surfaceContainerHighest.withOpacity(0.5),
            borderRadius: BorderRadius.circular(24),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(
                  color: theme.primaryColor.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Text(
                  "DOCUMENT ISOLÉ",
                  style: theme.textTheme.labelSmall?.copyWith(
                    color: theme.primaryColor,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
              const SizedBox(height: 16),
              Text(
                widget.document.title,
                style: theme.textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 8),
              Text(
                widget.document.description,
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: theme.colorScheme.onSurfaceVariant,
                ),
              ),
              const SizedBox(height: 24),
              Row(
                children: [
                  _buildMetaItem(theme, LucideIcons.fileText, "${widget.document.pages} pages"),
                  const SizedBox(width: 16),
                  _buildMetaItem(theme, LucideIcons.fileType, widget.document.format.toUpperCase()),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 24),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text("Prix", style: theme.textTheme.titleMedium),
            Text(
              "${widget.document.price.toStringAsFixed(0)} FCFA",
              style: theme.textTheme.headlineSmall?.copyWith(
                fontWeight: FontWeight.bold,
                color: theme.primaryColor,
              ),
            ),
          ],
        ),
        const SizedBox(height: 32),
        ElevatedButton(
          onPressed: () => setState(() => _step = PurchaseStep.method),
          style: ElevatedButton.styleFrom(
            backgroundColor: theme.primaryColor,
            foregroundColor: Colors.white,
            padding: const EdgeInsets.symmetric(vertical: 16),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          ),
          child: const Text("Procéder au paiement", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
        ),
      ],
    );
  }

  Widget _buildMetaItem(ThemeData theme, IconData icon, String text) {
    return Row(
      children: [
        Icon(icon, size: 16, color: theme.colorScheme.onSurfaceVariant),
        const SizedBox(width: 6),
        Text(text, style: theme.textTheme.bodySmall?.copyWith(color: theme.colorScheme.onSurfaceVariant)),
      ],
    );
  }

  // --- REUSED STEPS (Identical layout to CheckoutModal) ---
  Widget _buildMethodStep(ThemeData theme) {
    return Column(
      key: const ValueKey('method'),
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text("Sélectionnez votre moyen de paiement", style: theme.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600)),
        const SizedBox(height: 16),
        _buildMethodCard(theme, title: "Mobile Money", subtitle: "Orange, MTN, Moov", icon: LucideIcons.smartphone, value: PaymentMethod.mobileMoney),
        const SizedBox(height: 12),
        _buildMethodCard(theme, title: "Carte Bancaire", subtitle: "Visa, Mastercard", icon: LucideIcons.creditCard, value: PaymentMethod.card),
        const SizedBox(height: 12),
        _buildMethodCard(theme, title: "Virement Bancaire", subtitle: "Traitement en 24-48h", icon: LucideIcons.building, value: PaymentMethod.bankTransfer),
        const SizedBox(height: 32),
        ElevatedButton(
          onPressed: _selectedMethod == null ? null : () => setState(() => _step = PurchaseStep.details),
          style: ElevatedButton.styleFrom(
            backgroundColor: theme.primaryColor,
            foregroundColor: Colors.white,
            disabledBackgroundColor: theme.primaryColor.withOpacity(0.5),
            padding: const EdgeInsets.symmetric(vertical: 16),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          ),
          child: const Text("Continuer", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
        ),
      ],
    );
  }

  Widget _buildMethodCard(ThemeData theme, {required String title, required String subtitle, required IconData icon, required PaymentMethod value}) {
    final isSelected = _selectedMethod == value;
    return InkWell(
      onTap: () => setState(() => _selectedMethod = value),
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          border: Border.all(color: isSelected ? theme.primaryColor : theme.dividerColor, width: isSelected ? 2 : 1),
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
            Icon(isSelected ? LucideIcons.checkCircle2 : LucideIcons.circle, color: isSelected ? theme.primaryColor : theme.dividerColor),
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
            child: Text("Payer ${widget.document.price.toStringAsFixed(0)} FCFA", style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          ),
        ],
      );
    } else {
      return Column(
        key: const ValueKey('details_other'),
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text("Fonctionnalité simulée", style: theme.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600)),
          const SizedBox(height: 8),
          Text("Les paiements par Carte bancaire et Virement sont simulés.", style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant)),
          const SizedBox(height: 32),
          ElevatedButton(
            onPressed: () => _processPayment(),
            style: ElevatedButton.styleFrom(
              backgroundColor: theme.primaryColor,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 16),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            ),
            child: Text("Simuler le paiement ${widget.document.price.toStringAsFixed(0)} FCFA", style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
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
      _step = PurchaseStep.processing;
    });

    Timer(const Duration(seconds: 3), () {
      if (mounted) {
        setState(() => _step = PurchaseStep.success);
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
              child: CircularProgressIndicator(strokeWidth: 4, valueColor: AlwaysStoppedAnimation<Color>(theme.primaryColor)),
            ),
            const SizedBox(height: 32),
            Text("Veuillez patienter...", style: theme.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600)),
            const SizedBox(height: 8),
            Text("Validation en cours.", style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant), textAlign: TextAlign.center),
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
              decoration: const BoxDecoration(color: Colors.green, shape: BoxShape.circle),
              child: const Icon(LucideIcons.check, color: Colors.white, size: 40),
            ).animate().scale(curve: Curves.easeOutBack, duration: 500.ms),
            const SizedBox(height: 24),
            Text("Achat réussi !", style: theme.textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold), textAlign: TextAlign.center),
            const SizedBox(height: 8),
            Text("Le document a été ajouté à votre espace personnel.", style: theme.textTheme.bodyMedium?.copyWith(color: theme.colorScheme.onSurfaceVariant), textAlign: TextAlign.center),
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
