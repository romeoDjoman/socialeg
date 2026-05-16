import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';

class CookieSettingsScreen extends StatefulWidget {
  const CookieSettingsScreen({super.key});

  @override
  State<CookieSettingsScreen> createState() => _CookieSettingsScreenState();
}

class _CookieSettingsScreenState extends State<CookieSettingsScreen> {
  final Map<String, bool> _preferences = {
    'necessary': true,
    'functional': true,
    'analytics': false,
    'marketing': false,
  };

  final List<Map<String, dynamic>> _categories = [
    {
      'id': 'necessary',
      'name': 'Cookies nécessaires',
      'icon': LucideIcons.shield,
      'description':
          'Ces cookies sont essentiels au fonctionnement du site et ne peuvent pas être désactivés. Ils permettent la navigation et l\'utilisation des fonctionnalités de base.',
      'required': true
    },
    {
      'id': 'functional',
      'name': 'Cookies fonctionnels',
      'icon': LucideIcons.settings,
      'description':
          'Ces cookies permettent de mémoriser vos préférences et choix (langue, thème, etc.) pour améliorer votre expérience.',
      'required': false
    },
    {
      'id': 'analytics',
      'name': 'Cookies analytiques',
      'icon': LucideIcons.barChart,
      'description':
          'Ces cookies nous aident à comprendre comment vous utilisez notre application pour l\'améliorer continuellement.',
      'required': false
    },
    {
      'id': 'marketing',
      'name': 'Cookies marketing',
      'icon': LucideIcons.cookie,
      'description':
          'Ces cookies sont utilisés pour personnaliser les publicités et mesurer l\'efficacité de nos campagnes marketing.',
      'required': false
    }
  ];

  void _handleToggle(String id) {
    if (id == 'necessary') return;
    setState(() {
      _preferences[id] = !_preferences[id]!;
    });
  }

  void _handleAcceptAll() {
    setState(() {
      _preferences.updateAll((key, value) => true);
    });
    _savePreferences();
  }

  void _handleRejectAll() {
    setState(() {
      _preferences.updateAll((key, value) => key == 'necessary' ? true : false);
    });
    _savePreferences();
  }

  void _savePreferences() {
    // In a real app, save to SharedPreferences
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
          content: Text('Préférences enregistrées avec succès',
              style: TextStyle(color: Colors.white)),
          backgroundColor: Colors.green),
    );
    Navigator.pop(context);
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Cookies & Confidentialité',
            style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Introduction
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: theme.colorScheme.onSurface.withOpacity(0.03),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    width: 48,
                    height: 48,
                    decoration: BoxDecoration(
                      color: theme.colorScheme.primary.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Icon(LucideIcons.cookie,
                        color: theme.colorScheme.primary),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text('Gestion des cookies',
                            style: TextStyle(
                                fontWeight: FontWeight.w600, fontSize: 16)),
                        const SizedBox(height: 8),
                        Text(
                          'Nous utilisons des cookies pour améliorer votre expérience. Vous pouvez personnaliser vos préférences ci-dessous.',
                          style: theme.textTheme.bodyMedium
                              ?.copyWith(color: Colors.grey[800], height: 1.5),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 32),

            // Categories
            ..._categories.map((category) {
              final id = category['id'] as String;
              final isRequired = category['required'] as bool;
              final isEnabled = _preferences[id] ?? false;

              return Container(
                margin: const EdgeInsets.only(bottom: 16),
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: theme.cardColor,
                  border: Border.all(color: theme.dividerColor),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      width: 40,
                      height: 40,
                      decoration: BoxDecoration(
                        color: theme.colorScheme.primary.withOpacity(0.1),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Icon(category['icon'],
                          color: theme.colorScheme.primary, size: 20),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text(category['name'],
                                  style: const TextStyle(
                                      fontWeight: FontWeight.w600)),
                              if (isRequired)
                                Container(
                                  padding: const EdgeInsets.symmetric(
                                      horizontal: 8, vertical: 4),
                                  decoration: BoxDecoration(
                                    color: theme.colorScheme.onSurface
                                        .withOpacity(0.1),
                                    borderRadius: BorderRadius.circular(8),
                                  ),
                                  child: const Text('Requis',
                                      style: TextStyle(
                                          fontSize: 10,
                                          fontWeight: FontWeight.bold)),
                                )
                              else
                                Switch(
                                  value: isEnabled,
                                  onChanged: (val) => _handleToggle(id),
                                  activeThumbColor: theme.colorScheme.primary,
                                ),
                            ],
                          ),
                          const SizedBox(height: 8),
                          Text(
                            category['description'],
                            style: theme.textTheme.bodyMedium
                                ?.copyWith(color: Colors.grey[800], height: 1.4),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              );
            }),

            const SizedBox(height: 24),
            // Quick Actions
            Row(
              children: [
                Expanded(
                  child: ElevatedButton(
                    onPressed: _handleRejectAll,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: theme.cardColor,
                      foregroundColor: theme.colorScheme.onSurface,
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                        side: BorderSide(color: theme.dividerColor),
                      ),
                      elevation: 0,
                    ),
                    child: const Text('Tout refuser',
                        style: TextStyle(fontWeight: FontWeight.w600)),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: ElevatedButton(
                    onPressed: _handleAcceptAll,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: theme.colorScheme.primary,
                      foregroundColor: theme.colorScheme.onPrimary,
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12)),
                    ),
                    child: const Text('Tout accepter',
                        style: TextStyle(fontWeight: FontWeight.w600)),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 32),

            // RGPD Info
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: theme.colorScheme.primary.withOpacity(0.05),
                border: Border.all(
                    color: theme.colorScheme.primary.withOpacity(0.2)),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(LucideIcons.shieldCheck,
                      color: theme.colorScheme.primary, size: 24),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text('Conformité RGPD',
                            style: TextStyle(fontWeight: FontWeight.w600)),
                        const SizedBox(height: 4),
                        Text(
                          'Vos données sont protégées conformément au Règlement Général sur la Protection des Données. Vous pouvez modifier vos préférences à tout moment.',
                          style: theme.textTheme.bodySmall
                              ?.copyWith(color: Colors.grey[800], height: 1.5),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
      bottomNavigationBar: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: ElevatedButton(
            onPressed: _savePreferences,
            style: ElevatedButton.styleFrom(
              backgroundColor: theme.colorScheme.primary,
              foregroundColor: theme.colorScheme.onPrimary,
              padding: const EdgeInsets.symmetric(vertical: 16),
              shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16)),
            ),
            child: const Text('Enregistrer mes préférences',
                style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16)),
          ),
        ),
      ),
    );
  }
}
