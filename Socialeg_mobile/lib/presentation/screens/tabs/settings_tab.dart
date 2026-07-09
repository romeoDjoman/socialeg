import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:go_router/go_router.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

import '../../../contexts/auth_provider.dart';
import '../../../core/api_constants.dart';

class SettingsTab extends StatefulWidget {
  const SettingsTab({super.key});

  @override
  State<SettingsTab> createState() => _SettingsTabState();
}

class _SettingsTabState extends State<SettingsTab> {
  bool _isDeleting = false;
  bool _isLoadingSettings = true;
  Map<String, String> _settings = {};

  @override
  void initState() {
    super.initState();
    _fetchSettings();
  }

  Future<void> _fetchSettings() async {
    try {
      final response = await http.get(Uri.parse('${ApiConstants.baseUrl}/settings'));
      if (response.statusCode == 200) {
        final Map<String, dynamic> data = json.decode(response.body);
        setState(() {
          _settings = data.map((key, value) => MapEntry(key, value.toString()));
          _isLoadingSettings = false;
        });
      } else {
        setState(() => _isLoadingSettings = false);
      }
    } catch (e) {
      debugPrint('Error fetching settings: $e');
      setState(() => _isLoadingSettings = false);
    }
  }

  Future<void> _launchURL(String key, String fallbackUrl) async {
    final urlString = _settings[key] ?? fallbackUrl;
    final uri = Uri.parse(urlString);
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri, mode: LaunchMode.externalApplication);
    } else {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Impossible d\'ouvrir le lien')),
        );
      }
    }
  }

  Future<void> _contactSupport(String userId) async {
    final supportEmail = _settings['support_email'] ?? 'support@socialeg-ci.com';
    final Uri emailLaunchUri = Uri(
      scheme: 'mailto',
      path: supportEmail,
      query: 'subject=Support Socialeg - $userId',
    );
    if (await canLaunchUrl(emailLaunchUri)) {
      await launchUrl(emailLaunchUri);
    } else {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Impossible d\'ouvrir l\'application Mail')),
        );
      }
    }
  }

  void _showCookieManager() {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Gestion des Cookies'),
        content: const Text(
            'L\'application Socialeg n\'utilise que des cookies techniques strictement nécessaires au fonctionnement de votre session. Aucun cookie de pistage publicitaire n\'est utilisé.\n\nVous pouvez révoquer votre consentement à tout moment, mais cela nécessitera une déconnexion de votre session.'),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Annuler'),
          ),
          ElevatedButton(
            onPressed: () {
              Navigator.pop(context);
              context.read<AuthStateProvider>().logout();
              context.go('/auth/login');
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.red,
              foregroundColor: Colors.white,
            ),
            child: const Text('Révoquer et se déconnecter'),
          ),
        ],
      ),
    );
  }

  void _handleLogout() {
    showDialog(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: const Text('Déconnexion'),
        content: const Text('Êtes-vous sûr de vouloir vous déconnecter de Socialeg ?'),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogContext),
            child: const Text('Annuler'),
          ),
          ElevatedButton(
            onPressed: () {
              Navigator.pop(dialogContext);
              context.read<AuthStateProvider>().logout();
              context.go('/auth/login');
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: Theme.of(context).colorScheme.primary,
              foregroundColor: Colors.white,
            ),
            child: const Text('Se déconnecter'),
          ),
        ],
      ),
    );
  }

  void _handleDeleteAccount() {
    showDialog(
      context: context,
      barrierDismissible: false,
      builder: (dialogContext) => AlertDialog(
        title: const Text('Supprimer mon compte', style: TextStyle(color: Colors.red)),
        content: const Text(
            'Êtes-vous sûr ? Cette action est irréversible et supprimera définitivement toutes vos données, abonnements et favoris. Vous ne pourrez plus y accéder.'),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        actions: [
          TextButton(
            onPressed: _isDeleting ? null : () => Navigator.pop(dialogContext),
            child: const Text('Annuler'),
          ),
          ElevatedButton(
            onPressed: _isDeleting ? null : () async {
              setState(() {
                _isDeleting = true;
              });
              Navigator.pop(dialogContext); // close dialog
              
              showDialog(
                context: context,
                barrierDismissible: false,
                builder: (_) => const Center(child: CircularProgressIndicator()),
              );

              final success = await context.read<AuthStateProvider>().deleteAccount();
              
              if (mounted) {
                Navigator.pop(context); // close loading
                setState(() {
                  _isDeleting = false;
                });
                
                if (success) {
                  context.go('/auth/login');
                } else {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Erreur lors de la suppression du compte.')),
                  );
                }
              }
            },
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.red,
              foregroundColor: Colors.white,
            ),
            child: const Text('Supprimer définitivement'),
          ),
        ],
      ),
    );
  }

  Widget _buildListTile({
    required IconData icon,
    required String title,
    String? subtitle,
    Color? iconColor,
    Color? textColor,
    Widget? trailing,
    required VoidCallback onTap,
  }) {
    return ListTile(
      leading: Container(
        padding: const EdgeInsets.all(8),
        decoration: BoxDecoration(
          color: (iconColor ?? Theme.of(context).colorScheme.primary).withOpacity(0.1),
          borderRadius: BorderRadius.circular(8),
        ),
        child: Icon(
          icon,
          color: iconColor ?? Theme.of(context).colorScheme.primary,
          size: 20,
        ),
      ),
      title: Text(
        title,
        style: TextStyle(
          fontWeight: FontWeight.w600,
          color: textColor,
        ),
      ),
      subtitle: subtitle != null ? Text(subtitle) : null,
      trailing: trailing ?? const Icon(LucideIcons.chevronRight, size: 16),
      onTap: onTap,
    );
  }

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
    final isPremium = auth.isSubscribed;
    final userId = user?['id']?.toString() ?? 'unknown';

    return Scaffold(
      backgroundColor: colors.surface,
      appBar: AppBar(
        title: const Text('Paramètres'),
        centerTitle: false,
        backgroundColor: colors.surface,
        elevation: 0,
      ),
      body: _isLoadingSettings 
        ? const Center(child: CircularProgressIndicator())
        : ListView(
        padding: const EdgeInsets.all(16),
        children: [
          // En-tête Profil
          Row(
            children: [
              CircleAvatar(
                radius: 40,
                backgroundColor: colors.primary.withOpacity(0.1),
                child: Text(
                  firstName.isNotEmpty ? firstName[0].toUpperCase() : 'U',
                  style: textTheme.headlineMedium?.copyWith(
                    color: colors.primary,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      fullName,
                      style: textTheme.titleLarge?.copyWith(
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      email,
                      style: textTheme.bodyMedium?.copyWith(
                        color: Colors.grey[600],
                      ),
                    ),
                    const SizedBox(height: 8),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 4,
                      ),
                      decoration: BoxDecoration(
                        color: isPremium
                            ? const Color(0xFFFFD700).withOpacity(0.2)
                            : Colors.grey[200],
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Text(
                        isPremium ? 'Membre Premium' : 'Membre Gratuit',
                        style: textTheme.bodySmall?.copyWith(
                          color: isPremium ? const Color(0xFFB8860B) : Colors.grey[700],
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 32),

          // Upgrade Premium Button if free
          if (!isPremium) ...[
            Container(
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [Color(0xFFB8860B), Color(0xFFFFD700)],
                ),
                borderRadius: BorderRadius.circular(16),
              ),
              child: ListTile(
                title: const Text(
                  'Passer à la version Premium',
                  style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold),
                ),
                subtitle: const Text(
                  'Débloquez tout le contenu juridique',
                  style: TextStyle(color: Colors.white70),
                ),
                trailing: const Icon(LucideIcons.crown, color: Colors.white),
                onTap: () async {
                  final url = await context.read<AuthStateProvider>().createCheckoutSession();
                  if (url != null) {
                    await _launchURL('paywall_url', url); // We use fallback for the dynamic url since it's from authprovider
                  }
                },
              ),
            ),
            const SizedBox(height: 24),
          ],

          const Divider(),
          const SizedBox(height: 8),
          Text(
            'LÉGAL & RGPD',
            style: textTheme.labelMedium?.copyWith(
              color: Colors.grey[600],
              fontWeight: FontWeight.bold,
              letterSpacing: 1.2,
            ),
          ),
          const SizedBox(height: 8),
          
          _buildListTile(
            icon: LucideIcons.shieldCheck,
            title: 'Politique de confidentialité',
            iconColor: Colors.blue,
            onTap: () => _launchURL('privacy_url', 'https://socialeg-ci.com/privacy'),
          ),
          _buildListTile(
            icon: LucideIcons.fileText,
            title: 'Conditions d\'utilisation',
            iconColor: Colors.blue,
            onTap: () => _launchURL('terms_url', 'https://socialeg-ci.com/terms'),
          ),
          _buildListTile(
            icon: LucideIcons.cookie,
            title: 'Gérer les cookies',
            iconColor: Colors.orange,
            onTap: _showCookieManager,
          ),
          
          const SizedBox(height: 16),
          const Divider(),
          const SizedBox(height: 8),
          Text(
            'SUPPORT',
            style: textTheme.labelMedium?.copyWith(
              color: Colors.grey[600],
              fontWeight: FontWeight.bold,
              letterSpacing: 1.2,
            ),
          ),
          const SizedBox(height: 8),

          _buildListTile(
            icon: LucideIcons.mail,
            title: 'Nous contacter',
            subtitle: 'Besoin d\'aide ?',
            iconColor: Colors.green,
            onTap: () => _contactSupport(userId),
          ),

          const SizedBox(height: 32),
          const Divider(),
          const SizedBox(height: 8),
          Text(
            'DANGER ZONE',
            style: textTheme.labelMedium?.copyWith(
              color: Colors.red,
              fontWeight: FontWeight.bold,
              letterSpacing: 1.2,
            ),
          ),
          const SizedBox(height: 8),

          _buildListTile(
            icon: LucideIcons.logOut,
            title: 'Se déconnecter',
            iconColor: Colors.grey[700],
            textColor: Colors.grey[800],
            trailing: const SizedBox.shrink(),
            onTap: _handleLogout,
          ),
          
          _buildListTile(
            icon: LucideIcons.trash2,
            title: 'Supprimer mon compte',
            subtitle: 'Action irréversible',
            iconColor: Colors.red,
            textColor: Colors.red,
            trailing: const SizedBox.shrink(),
            onTap: _handleDeleteAccount,
          ),
          
          const SizedBox(height: 48),
          Center(
            child: Text(
              'Socialeg v1.0.0',
              style: textTheme.bodySmall?.copyWith(color: Colors.grey),
            ),
          ),
          const SizedBox(height: 24),
        ],
      ),
    );
  }
}
