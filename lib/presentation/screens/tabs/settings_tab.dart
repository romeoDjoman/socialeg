import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:go_router/go_router.dart';

import '../../../contexts/auth_provider.dart';
import '../../../core/api_constants.dart';
import '../../screens/settings/profile_edit_screen.dart';
import '../../screens/settings/security_settings_screen.dart';
import '../../screens/settings/language_settings_screen.dart';
import '../../screens/settings/theme_settings_screen.dart';
import '../../screens/settings/notification_settings_screen.dart';
import '../../screens/settings/payment_settings_screen.dart';
import '../../screens/settings/subscription_settings_screen.dart';
import '../../screens/settings/help_center_screen.dart';
import '../../screens/settings/contact_form_screen.dart';
import '../../screens/settings/about_settings_screen.dart';
import '../../screens/settings/cookie_settings_screen.dart';

class SettingsTab extends StatelessWidget {
  const SettingsTab({super.key});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final auth = context.watch<AuthStateProvider>();

    final user = auth.currentUser;
    final email = user?['email'] ?? 'utilisateur@exemple.com';
    final firstName = user?['firstName'] ?? '';
    final lastName = user?['lastName'] ?? '';
    final fullName = firstName.isNotEmpty ? '$firstName $lastName' : email;

    final settingsGroups = [
      {
        'title': 'Compte',
        'items': [
          {
            'id': 'profile',
            'icon': LucideIcons.user,
            'label': 'Profil',
            'description': 'Gérer vos informations'
          },
          {
            'id': 'security',
            'icon': LucideIcons.shield,
            'label': 'Sécurité',
            'description': 'Mot de passe et authentification'
          },
        ]
      },
      {
        'title': 'Préférences',
        'items': [
          {
            'id': 'notifications',
            'icon': LucideIcons.bell,
            'label': 'Notifications',
            'description': 'Gérer les alertes'
          },
          {
            'id': 'language',
            'icon': LucideIcons.globe,
            'label': 'Langue',
            'description': 'Français'
          },
        ]
      },
      {
        'title': 'Paiement',
        'items': [
          {
            'id': 'payment',
            'icon': LucideIcons.creditCard,
            'label': 'Moyens de paiement',
            'description': 'Cartes et méthodes'
          },
        ]
      },
      {
        'title': 'Support',
        'items': [
          {
            'id': 'help',
            'icon': LucideIcons.helpCircle,
            'label': "Centre d'aide",
            'description': 'FAQ et guides'
          },
          {
            'id': 'contact',
            'icon': LucideIcons.mail,
            'label': 'Nous contacter',
            'description': 'Assistance client'
          },
        ]
      },
      {
        'title': 'Abonnement',
        'items': [
          {
            'id': 'subscription',
            'icon': LucideIcons.crown,
            'label': 'Abonnement',
            'description': 'Gérer votre abonnement'
          },
        ]
      },
      {
        'title': 'Thème',
        'items': [
          {
            'id': 'theme',
            'icon': LucideIcons.palette,
            'label': 'Thème',
            'description': "Personnaliser l'apparence"
          },
        ]
      },
      {
        'title': 'À propos',
        'items': [
          {
            'id': 'about',
            'icon': LucideIcons.info,
            'label': 'À propos',
            'description': "Informations sur l'application"
          },
        ]
      },
      {
        'title': 'Cookies',
        'items': [
          {
            'id': 'cookies',
            'icon': LucideIcons.cookie,
            'label': 'Cookies',
            'description': 'Gérer les cookies'
          },
        ]
      },
    ];

    void handleLogout() {
      showDialog(
        context: context,
        builder: (dialogContext) => AlertDialog(
          title: const Text('Déconnexion'),
          content: const Text(
              'Êtes-vous sûr de vouloir vous déconnecter de Socialeg ?'),
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext),
              child: Text('ANNULER',
                  style: TextStyle(color: colors.onSurface.withOpacity(0.5))),
            ),
            TextButton(
              onPressed: () async {
                // Close dialog first
                Navigator.pop(dialogContext);

                // Perform logout
                final authProvider = context.read<AuthStateProvider>();
                await authProvider.logout();

                // Pop pushed screens (like SettingsTab) to reveal AuthScreen
                if (context.mounted) {
                  Navigator.of(context).popUntil((route) => route.isFirst);
                }
              },
              child: Text('SE DÉCONNECTER',
                  style: TextStyle(
                      color: colors.error, fontWeight: FontWeight.bold)),
            ),
          ],
        ),
      );
    }

    return Scaffold(
        appBar: AppBar(
          title: const Text('Paramètres',
              style: TextStyle(fontWeight: FontWeight.bold)),
          centerTitle: true,
        ),
        body: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // User Info Header
            Container(
              padding: const EdgeInsets.fromLTRB(24, 0, 24, 24),
              decoration: BoxDecoration(
                color: Theme.of(context).scaffoldBackgroundColor,
                border: Border(
                    bottom: BorderSide(
                        color:
                            Theme.of(context).dividerColor.withOpacity(0.4))),
              ),
              child: Row(
                children: [
                  Container(
                    width: 50,
                    height: 50,
                    decoration: BoxDecoration(
                      color: colors.primary.withOpacity(0.1),
                      shape: BoxShape.circle,
                    ),
                    child: ClipOval(
                      child: auth.currentUser?['avatar'] != null
                          ? Image.network(
                              ApiConstants.getFullUrl(
                                  auth.currentUser!['avatar']['url']),
                              fit: BoxFit.cover,
                              width: 50,
                              height: 50,
                              errorBuilder: (context, error, stackTrace) =>
                                  Icon(LucideIcons.user,
                                      size: 24, color: colors.primary),
                            )
                          : Icon(LucideIcons.user,
                              size: 24, color: colors.primary),
                    ),
                  ),
                  const SizedBox(width: 16),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        fullName,
                        style: textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                      Text(
                        'Mon Compte Socialeg',
                        style: textTheme.bodySmall?.copyWith(
                          color: colors.onSurface.withOpacity(0.6),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),

            // Settings Content
            Expanded(
              child: ListView(
                padding: const EdgeInsets.all(24.0),
                children: [
                  ...settingsGroups.map((group) => Padding(
                        padding: const EdgeInsets.only(bottom: 24.0),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Padding(
                              padding: const EdgeInsets.only(
                                  left: 4.0, bottom: 12.0),
                              child: Text(
                                group['title'].toString().toUpperCase(),
                                style: textTheme.labelLarge?.copyWith(
                                  color: colors.onSurface.withOpacity(0.6),
                                  fontWeight: FontWeight.w600,
                                  letterSpacing: 0.5,
                                ),
                              ),
                            ),
                            ...((group['items'] as List).map((item) =>
                                Container(
                                  margin: const EdgeInsets.only(bottom: 8.0),
                                  child: InkWell(
                                    onTap: () {
                                      // Open corresponding modal/screen
                                      Widget? targetScreen;
                                      switch (item['id']) {
                                        case 'profile':
                                          targetScreen =
                                              const ProfileEditScreen();
                                          break;
                                        case 'security':
                                          targetScreen =
                                              const SecuritySettingsScreen();
                                          break;
                                        case 'notifications':
                                          targetScreen =
                                              const NotificationSettingsScreen();
                                          break;
                                        case 'language':
                                          targetScreen =
                                              const LanguageSettingsScreen();
                                          break;
                                        case 'payment':
                                          targetScreen =
                                              const PaymentSettingsScreen();
                                          break;
                                        case 'help':
                                          targetScreen =
                                              const HelpCenterScreen();
                                          break;
                                        case 'contact':
                                          targetScreen =
                                              const ContactFormScreen();
                                          break;
                                        case 'subscription':
                                          targetScreen =
                                              const SubscriptionSettingsScreen();
                                          break;
                                        case 'theme':
                                          targetScreen =
                                              const ThemeSettingsScreen();
                                          break;
                                        case 'about':
                                          targetScreen =
                                              const AboutSettingsScreen();
                                          break;
                                        case 'cookies':
                                          targetScreen =
                                              const CookieSettingsScreen();
                                          break;
                                      }

                                      if (targetScreen != null) {
                                        Navigator.push(
                                          context,
                                          MaterialPageRoute(
                                              builder: (context) =>
                                                  targetScreen!),
                                        );
                                      }
                                    },
                                    borderRadius: BorderRadius.circular(12),
                                    child: Container(
                                      padding: const EdgeInsets.all(16.0),
                                      decoration: BoxDecoration(
                                        color: Theme.of(context).cardColor,
                                        borderRadius: BorderRadius.circular(12),
                                        border: Border.all(
                                            color:
                                                Theme.of(context).dividerColor),
                                      ),
                                      child: Row(
                                        children: [
                                          Container(
                                            width: 40,
                                            height: 40,
                                            decoration: BoxDecoration(
                                              color: colors.onSurface
                                                  .withOpacity(0.05),
                                              borderRadius:
                                                  BorderRadius.circular(8),
                                            ),
                                            alignment: Alignment.center,
                                            child: Icon(
                                                item['icon'] as IconData,
                                                size: 20,
                                                color: colors.onSurface),
                                          ),
                                          const SizedBox(width: 12),
                                          Expanded(
                                            child: Column(
                                              crossAxisAlignment:
                                                  CrossAxisAlignment.start,
                                              children: [
                                                Text(
                                                  item['label'] as String,
                                                  style: textTheme.bodyLarge
                                                      ?.copyWith(
                                                          fontWeight:
                                                              FontWeight.w600),
                                                ),
                                                const SizedBox(height: 2),
                                                Text(
                                                  item['description'] as String,
                                                  style: textTheme.bodyMedium
                                                      ?.copyWith(
                                                    color: colors.onSurface
                                                        .withOpacity(0.6),
                                                  ),
                                                ),
                                              ],
                                            ),
                                          ),
                                          Icon(LucideIcons.chevronRight,
                                              size: 20,
                                              color: colors.onSurface
                                                  .withOpacity(0.5)),
                                        ],
                                      ),
                                    ),
                                  ),
                                ))),
                          ],
                        ),
                      )),

                  // Logout Button
                  InkWell(
                    onTap: handleLogout,
                    borderRadius: BorderRadius.circular(12),
                    child: Container(
                      padding: const EdgeInsets.all(16.0),
                      decoration: BoxDecoration(
                        color: colors.error.withOpacity(0.1),
                        borderRadius: BorderRadius.circular(12),
                        border:
                            Border.all(color: colors.error.withOpacity(0.2)),
                      ),
                      child: Row(
                        children: [
                          Container(
                            width: 40,
                            height: 40,
                            decoration: BoxDecoration(
                              color: colors.error.withOpacity(0.1),
                              borderRadius: BorderRadius.circular(8),
                            ),
                            alignment: Alignment.center,
                            child: Icon(LucideIcons.logOut,
                                size: 20, color: colors.error),
                          ),
                          const SizedBox(width: 12),
                          Text(
                            'Se déconnecter',
                            style: textTheme.bodyLarge?.copyWith(
                              color: colors.error,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 32),
                ],
              ),
            ),
          ],
        ));
  }
}
