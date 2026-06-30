import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

class PrivacyConsentBanner extends StatefulWidget {
  const PrivacyConsentBanner({super.key});

  @override
  State<PrivacyConsentBanner> createState() => _PrivacyConsentBannerState();
}

class _PrivacyConsentBannerState extends State<PrivacyConsentBanner> {
  bool _isVisible = false;

  @override
  void initState() {
    super.initState();
    _checkConsent();
  }

  Future<void> _checkConsent() async {
    final prefs = await SharedPreferences.getInstance();
    final hasConsented = prefs.getBool('privacy_consent_accepted') ?? false;
    if (!hasConsented) {
      setState(() => _isVisible = true);
    }
  }

  Future<void> _acceptConsent() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('privacy_consent_accepted', true);
    setState(() => _isVisible = false);
  }

  @override
  Widget build(BuildContext context) {
    if (!_isVisible) return const SizedBox.shrink();

    final colors = Theme.of(context).colorScheme;
    return Positioned(
      bottom: 24,
      left: 24,
      right: 24,
      child: Material(
        elevation: 12,
        borderRadius: BorderRadius.circular(24),
        color: Theme.of(context).cardColor,
        child: Container(
          padding: const EdgeInsets.all(24),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(24),
            border: Border.all(color: colors.primary.withOpacity(0.1)),
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.all(8),
                    decoration: BoxDecoration(color: colors.primary.withOpacity(0.1), shape: BoxShape.circle),
                    child: Icon(LucideIcons.shieldCheck, color: colors.primary, size: 20),
                  ),
                  const SizedBox(width: 12),
                  const Text("Respect de votre vie privée", style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                ],
              ),
              const SizedBox(height: 12),
              Text(
                "Conformément à la loi n°2013-450 relative à la protection des données à caractère personnel en Côte d'Ivoire, nous sollicitons votre accord pour traiter vos données afin d'améliorer votre expérience.",
                style: TextStyle(fontSize: 13, color: Colors.grey[800], height: 1.5),
              ),
              const SizedBox(height: 24),
              Wrap(
                alignment: WrapAlignment.end,
                crossAxisAlignment: WrapCrossAlignment.center,
                spacing: 12,
                runSpacing: 8,
                children: [
                  TextButton(
                    onPressed: () => setState(() => _isVisible = false),
                    child: const Text("Plus tard"),
                  ),
                  ElevatedButton(
                    onPressed: _acceptConsent,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: colors.primary,
                      foregroundColor: colors.onPrimary,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                      elevation: 0,
                    ),
                    child: const Text("Accepter et Continuer"),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
