import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../../core/services/user_preferences_service.dart';

class NotificationSettingsScreen extends StatefulWidget {
  const NotificationSettingsScreen({super.key});

  @override
  State<NotificationSettingsScreen> createState() =>
      _NotificationSettingsScreenState();
}

class _NotificationSettingsScreenState
    extends State<NotificationSettingsScreen> {
  final bool _pushEnabled = true;
  final bool _emailEnabled = true;
  bool _soundEnabled = true;

  bool _orders = true;
  bool _publications = true;
  bool _library = true;
  bool _chat = true;
  bool _promotions = false;
  bool _updates = true;

  void _handleSaveAll() {
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('Toutes les préférences ont été enregistrées'),
        backgroundColor: Colors.green,
      ),
    );
    Navigator.pop(context);
  }

  void _showSavedMessage() {
    ScaffoldMessenger.of(context).clearSnackBars();
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
          content: Text('Préférences enregistrées'),
          duration: Duration(seconds: 1)),
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final prefs = context.watch<UserPreferencesService>();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Notifications',
            style: TextStyle(fontWeight: FontWeight.bold)),
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // General Settings
            Text('Paramètres généraux',
                style: theme.textTheme.titleLarge
                    ?.copyWith(fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),

            _buildGeneralSwitch(
              icon: LucideIcons.bell,
              iconColor: theme.colorScheme.primary,
              title: 'Notifications push',
              subtitle: 'Recevoir les notifications',
              value: prefs.pushNotificationsEnabled,
              onChanged: (val) {
                prefs.setPushNotifications(val);
                _showSavedMessage();
              },
            ),
            const SizedBox(height: 12),
            _buildGeneralSwitch(
              icon: LucideIcons.mail,
              iconColor: Colors.amber,
              title: 'Notifications par email',
              subtitle: 'Recevoir des emails',
              value: prefs.emailNotificationsEnabled,
              onChanged: (val) {
                prefs.setEmailNotifications(val);
                _showSavedMessage();
              },
            ),
            const SizedBox(height: 12),
            _buildGeneralSwitch(
              icon: LucideIcons.volume2,
              iconColor: Colors.green,
              title: 'Sons',
              subtitle: 'Jouer un son',
              value: _soundEnabled,
              onChanged: (val) {
                setState(() => _soundEnabled = val);
                _showSavedMessage();
              },
            ),

            const SizedBox(height: 24),
            const Divider(),
            const SizedBox(height: 24),

            // Category Settings
            Text('Notifications par catégorie',
                style: theme.textTheme.titleLarge
                    ?.copyWith(fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),

            _buildCategorySwitch(
              icon: LucideIcons.shoppingBag,
              title: 'Commandes',
              subtitle: 'Confirmation, livraison',
              value: _orders,
              onChanged: (val) {
                setState(() => _orders = val);
                _showSavedMessage();
              },
            ),
            const SizedBox(height: 12),
            _buildCategorySwitch(
              icon: LucideIcons.bookOpen,
              title: 'Ressources juridiques',
              subtitle: 'Nouveaux articles',
              value: _publications,
              onChanged: (val) {
                setState(() => _publications = val);
                _showSavedMessage();
              },
            ),
            const SizedBox(height: 12),
            _buildCategorySwitch(
              icon: LucideIcons.bookOpen,
              title: 'Accueil',
              subtitle: 'Nouveaux contenus',
              value: _library,
              onChanged: (val) {
                setState(() => _library = val);
                _showSavedMessage();
              },
            ),
            const SizedBox(height: 12),
            _buildCategorySwitch(
              icon: LucideIcons.messageSquare,
              title: 'Messages',
              subtitle: 'Nouveaux messages',
              value: _chat,
              onChanged: (val) {
                setState(() => _chat = val);
                _showSavedMessage();
              },
            ),
            const SizedBox(height: 12),
            _buildCategorySwitch(
              icon: LucideIcons.mail,
              title: 'Promotions',
              subtitle: 'Offres spéciales',
              value: _promotions,
              onChanged: (val) {
                setState(() => _promotions = val);
                _showSavedMessage();
              },
            ),
            const SizedBox(height: 12),
            _buildCategorySwitch(
              icon: LucideIcons.bell,
              title: 'Mises à jour',
              subtitle: 'Nouvelles fonctionnalités',
              value: _updates,
              onChanged: (val) {
                setState(() => _updates = val);
                _showSavedMessage();
              },
            ),

            const SizedBox(height: 32),
            ElevatedButton(
              onPressed: _handleSaveAll,
              style: ElevatedButton.styleFrom(
                backgroundColor: theme.colorScheme.primary,
                foregroundColor: theme.colorScheme.onPrimary,
                padding: const EdgeInsets.symmetric(vertical: 16),
                shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(12)),
              ),
              child: const Text('Enregistrer les préférences',
                  style: TextStyle(fontWeight: FontWeight.w600, fontSize: 16)),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildGeneralSwitch({
    required IconData icon,
    required Color iconColor,
    required String title,
    required String subtitle,
    required bool value,
    required ValueChanged<bool> onChanged,
  }) {
    final theme = Theme.of(context);
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: theme.colorScheme.onSurface.withOpacity(0.03),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Row(
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: iconColor.withOpacity(0.1),
              shape: BoxShape.circle,
            ),
            child: Icon(icon, color: iconColor),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title,
                    style: const TextStyle(fontWeight: FontWeight.w600)),
                const SizedBox(height: 4),
                Text(subtitle,
                    style: theme.textTheme.bodySmall
                        ?.copyWith(color: Colors.grey[800])),
              ],
            ),
          ),
          Switch(
            value: value,
            onChanged: onChanged,
            activeThumbColor: theme.colorScheme.primary,
          ),
        ],
      ),
    );
  }

  Widget _buildCategorySwitch({
    required IconData icon,
    required String title,
    required String subtitle,
    required bool value,
    required ValueChanged<bool> onChanged,
  }) {
    final theme = Theme.of(context);
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: theme.cardColor,
        border: Border.all(color: theme.dividerColor),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Row(
        children: [
          Icon(icon, color: theme.colorScheme.onSurface),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title,
                    style: const TextStyle(fontWeight: FontWeight.w600)),
                const SizedBox(height: 4),
                Text(subtitle,
                    style: theme.textTheme.bodySmall
                        ?.copyWith(color: Colors.grey[800])),
              ],
            ),
          ),
          Switch(
            value: value,
            onChanged: onChanged,
            activeThumbColor: theme.colorScheme.primary,
          ),
        ],
      ),
    );
  }
}
