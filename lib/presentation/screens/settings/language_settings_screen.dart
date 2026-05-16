import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../../core/services/user_preferences_service.dart';

class LanguageSettingsScreen extends StatefulWidget {
  const LanguageSettingsScreen({super.key});

  @override
  State<LanguageSettingsScreen> createState() => _LanguageSettingsScreenState();
}

class _LanguageSettingsScreenState extends State<LanguageSettingsScreen> {
  final String _selectedLanguage = 'fr';

  final List<Map<String, dynamic>> _languages = [
    {'code': 'fr', 'name': 'Français', 'flag': '🇫🇷', 'available': true},
    {'code': 'en', 'name': 'English', 'flag': '🇬🇧', 'available': true},
    {'code': 'ar', 'name': 'العربية', 'flag': '🇸🇦', 'available': false},
    {'code': 'es', 'name': 'Español', 'flag': '🇪🇸', 'available': false},
    {'code': 'pt', 'name': 'Português', 'flag': '🇵🇹', 'available': false},
  ];

  void _handleLanguageSelect(String code, bool available) {
    if (!available) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Cette langue sera bientôt disponible')),
      );
      return;
    }

    context.read<UserPreferencesService>().setLanguage(code);

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
          content: Text('Langue modifiée avec succès'),
          backgroundColor: Colors.green),
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final prefs = context.watch<UserPreferencesService>();
    final selectedLanguage = prefs.language;

    return Scaffold(
      appBar: AppBar(
        title:
            const Text('Langue', style: TextStyle(fontWeight: FontWeight.bold)),
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              'Choisissez la langue de l\'application. Certaines langues sont encore en développement.',
              style: theme.textTheme.bodyMedium?.copyWith(
                color: theme.colorScheme.onSurface.withOpacity(0.6),
                height: 1.5,
              ),
            ),
            const SizedBox(height: 24),

            // Language List
            ..._languages.map((language) {
              final isSelected = selectedLanguage == language['code'];
              final isAvailable = language['available'] as bool;

              return Padding(
                padding: const EdgeInsets.only(bottom: 12.0),
                child: Material(
                  color: isSelected
                      ? theme.colorScheme.primary.withOpacity(0.05)
                      : (isAvailable
                          ? theme.cardColor
                          : theme.colorScheme.onSurface.withOpacity(0.02)),
                  borderRadius: BorderRadius.circular(16),
                  child: InkWell(
                    onTap: () =>
                        _handleLanguageSelect(language['code'], isAvailable),
                    borderRadius: BorderRadius.circular(16),
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        border: Border.all(
                          color: isSelected
                              ? theme.colorScheme.primary
                              : (isAvailable
                                  ? theme.dividerColor
                                  : Colors.transparent),
                        ),
                        borderRadius: BorderRadius.circular(16),
                      ),
                      child: Row(
                        children: [
                          Text(language['flag'],
                              style: const TextStyle(fontSize: 32)),
                          const SizedBox(width: 16),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  language['name'],
                                  style: theme.textTheme.titleMedium?.copyWith(
                                    fontWeight: FontWeight.w600,
                                    color: isAvailable
                                        ? theme.colorScheme.onSurface
                                        : theme.colorScheme.onSurface
                                            .withOpacity(0.5),
                                  ),
                                ),
                                if (!isAvailable) ...[
                                  const SizedBox(height: 4),
                                  Text(
                                    'Bientôt disponible',
                                    style: theme.textTheme.bodySmall?.copyWith(
                                      color: theme.colorScheme.onSurface
                                          .withOpacity(0.5),
                                    ),
                                  ),
                                ],
                              ],
                            ),
                          ),
                          if (isSelected)
                            Container(
                              width: 24,
                              height: 24,
                              decoration: BoxDecoration(
                                color: theme.colorScheme.primary,
                                shape: BoxShape.circle,
                              ),
                              child: Icon(LucideIcons.check,
                                  size: 16, color: theme.colorScheme.onPrimary),
                            ),
                        ],
                      ),
                    ),
                  ),
                ),
              );
            }),

            const SizedBox(height: 24),
            // Info block
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: theme.colorScheme.primary.withOpacity(0.05),
                border: Border.all(
                    color: theme.colorScheme.primary.withOpacity(0.2)),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Text.rich(
                const TextSpan(
                  children: [
                    TextSpan(text: '💡 '),
                    TextSpan(
                        text: 'Astuce : ',
                        style: TextStyle(fontWeight: FontWeight.bold)),
                    TextSpan(
                        text:
                            'La langue sélectionnée s\'appliquera à l\'ensemble de l\'application, y compris les notifications et les emails.'),
                  ],
                ),
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: theme.colorScheme.primary,
                  height: 1.5,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
