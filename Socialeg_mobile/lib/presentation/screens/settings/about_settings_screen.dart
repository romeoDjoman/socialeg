import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'legal_info_screen.dart';

class AboutSettingsScreen extends StatefulWidget {
  const AboutSettingsScreen({super.key});

  @override
  State<AboutSettingsScreen> createState() => _AboutSettingsScreenState();
}

class _AboutSettingsScreenState extends State<AboutSettingsScreen> {
  final List<Map<String, String>> _appInfo = [
    {'label': 'Version', 'value': '1.0.0'},
    {'label': 'Dernière mise à jour', 'value': '3 Février 2026'},
    {'label': 'Développé par', 'value': 'Socialeg'},
    {'label': 'Plateforme', 'value': 'Android, iOS, Web'},
  ];

  final List<Map<String, dynamic>> _sections = [
    {
      'icon': LucideIcons.info,
      'title': 'À propos de Socialeg',
      'description':
          'Socialeg est votre plateforme de référence pour accéder aux ressources juridiques en Côte d\'Ivoire. Nous mettons à votre disposition des textes de loi, publications, et outils juridiques pour faciliter votre compréhension du droit ivoirien.'
    },
    {
      'icon': LucideIcons.shield,
      'title': 'Notre mission',
      'description':
          'Démocratiser l\'accès au droit en rendant les ressources juridiques accessibles, compréhensibles et utilisables par tous les citoyens et professionnels de Côte d\'Ivoire.'
    },
    {
      'icon': LucideIcons.users,
      'title': 'Notre équipe',
      'description':
          'Une équipe passionnée de juristes, développeurs et designers travaillant ensemble pour créer la meilleure expérience d\'accès au droit.'
    }
  ];

  final List<Map<String, String>> _links = [
    {'label': 'Site web', 'url': 'https://socialegci.com'},
    {'label': 'Conditions d\'utilisation', 'url': 'https://socialegci.com/terms'},
    {
      'label': 'Politique de confidentialité',
      'url': 'https://socialegci.com/privacy'
    },
    {'label': 'Licences open source', 'url': 'https://socialegci.com/licenses'},
  ];

  void _openLink(String url) {
    // In a real app, use url_launcher
    ScaffoldMessenger.of(context)
        .showSnackBar(SnackBar(content: Text('Ouverture de $url')));
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      appBar: AppBar(
        title: const Text('À propos',
            style: TextStyle(fontWeight: FontWeight.bold)),
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // App Logo & Name
            Container(
              alignment: Alignment.center,
              padding: const EdgeInsets.symmetric(vertical: 24),
              child: Column(
                children: [
                  Container(
                    width: 80,
                    height: 80,
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        colors: [
                          theme.colorScheme.primary,
                          theme.colorScheme.primary.withOpacity(0.6)
                        ],
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                      ),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Center(
                      child: Text(
                        'SL',
                        style: TextStyle(
                          color: theme.colorScheme.onPrimary,
                          fontSize: 32,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),
                  Text('Socialeg',
                      style: theme.textTheme.headlineSmall
                          ?.copyWith(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  Text('Votre compagnon juridique en Côte d\'Ivoire',
                      style: theme.textTheme.bodyMedium
                          ?.copyWith(color: Colors.grey[800])),
                ],
              ),
            ),
            const SizedBox(height: 16),

            // App Info
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: theme.cardColor,
                border: Border.all(color: theme.dividerColor),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Column(
                children: _appInfo.asMap().entries.map((entry) {
                  final index = entry.key;
                  final info = entry.value;
                  final isLast = index == _appInfo.length - 1;

                  return Container(
                    padding: const EdgeInsets.symmetric(vertical: 12),
                    decoration: BoxDecoration(
                      border: isLast
                          ? null
                          : Border(
                              bottom: BorderSide(color: theme.dividerColor)),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(info['label']!,
                            style: theme.textTheme.bodyMedium
                                ?.copyWith(color: Colors.grey[800])),
                        Text(info['value']!,
                            style:
                                const TextStyle(fontWeight: FontWeight.w600)),
                      ],
                    ),
                  );
                }).toList(),
              ),
            ),
            const SizedBox(height: 24),

            // Sections
            ..._sections.map((section) {
              return Container(
                margin: const EdgeInsets.only(bottom: 16),
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: theme.cardColor,
                  border: Border.all(color: theme.dividerColor),
                  borderRadius: BorderRadius.circular(16),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Container(
                          width: 40,
                          height: 40,
                          decoration: BoxDecoration(
                            color: theme.colorScheme.primary.withOpacity(0.1),
                            borderRadius: BorderRadius.circular(10),
                          ),
                          child: Icon(section['icon'],
                              color: theme.colorScheme.primary),
                        ),
                        const SizedBox(width: 12),
                        Text(section['title'],
                            style: const TextStyle(
                                fontWeight: FontWeight.w600, fontSize: 16)),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Text(
                      section['description'],
                      style: theme.textTheme.bodyMedium
                          ?.copyWith(color: Colors.grey[800], height: 1.5),
                    ),
                  ],
                ),
              );
            }),
            const SizedBox(height: 8),

            // Links
            Container(
              decoration: BoxDecoration(
                color: theme.cardColor,
                border: Border.all(color: theme.dividerColor),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Column(
                children: [
                  _buildLegalLink('Conditions d\'utilisation', 'Les présentes CGU régissent l\'accès et l\'utilisation des services Socialeg en Côte d\'Ivoire... [Texte complet à intégrer]'),
                  _buildLegalLink('Politique de confidentialité', 'Socialeg s\'engage à protéger vos données personnelles conformément aux dispositions de l\'ARTCI... [Texte complet à intégrer]'),
                  _buildLegalLink('Mentions Légales', 'Socialeg est une plateforme éditée par la société... Siège social : Abidjan, Côte d\'Ivoire... [Texte complet à intégrer]'),
                ],
              ),
            ),
            const SizedBox(height: 32),

            // Footer
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text('Fait avec ',
                    style: theme.textTheme.bodySmall
                        ?.copyWith(color: Colors.grey[800])),
                const Icon(LucideIcons.heart, size: 14, color: Colors.red),
                Text(' en Côte d\'Ivoire',
                    style: theme.textTheme.bodySmall
                        ?.copyWith(color: Colors.grey[800])),
              ],
            ),
            const SizedBox(height: 8),
            Text(
              '© ${DateTime.now().year} Socialeg. Tous droits réservés.',
              textAlign: TextAlign.center,
              style: theme.textTheme.bodySmall
                  ?.copyWith(color: Colors.grey[800], fontSize: 10),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildLegalLink(String title, String content) {
    final theme = Theme.of(context);
    return InkWell(
      onTap: () => Navigator.push(
        context,
        MaterialPageRoute(
          builder: (_) => LegalInfoScreen(title: title, content: content),
        ),
      ),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          border: Border(bottom: BorderSide(color: theme.dividerColor.withOpacity(0.5))),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(title, style: const TextStyle(fontWeight: FontWeight.w500)),
            Icon(LucideIcons.chevronRight, size: 16, color: theme.colorScheme.onSurface.withOpacity(0.3)),
          ],
        ),
      ),
    );
  }
}
