import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:go_router/go_router.dart';
import '../../contexts/notifications_provider.dart';
import '../../contexts/auth_provider.dart';

class NotificationsScreen extends StatefulWidget {
  const NotificationsScreen({super.key});

  @override
  State<NotificationsScreen> createState() => _NotificationsScreenState();
}

class _NotificationsScreenState extends State<NotificationsScreen> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final token = context.read<AuthStateProvider>().token;
      context.read<NotificationsStateProvider>().fetchNotifications(token);
    });
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final notifications = context.watch<NotificationsStateProvider>();
    final token = context.watch<AuthStateProvider>().token;

    return Scaffold(
      backgroundColor: colors.surface,
      appBar: AppBar(
        title: const Text('Notifications'),
        backgroundColor: colors.surface,
        elevation: 0,
        actions: [
          if (notifications.unreadCount > 0)
            TextButton(
              onPressed: () => notifications.markAllAsRead(token),
              child: const Text('Tout marquer comme lu'),
            ),
        ],
      ),
      body: notifications.isLoading
          ? const Center(child: CircularProgressIndicator())
          : notifications.items.isEmpty
              ? _buildEmptyState(colors)
              : RefreshIndicator(
                  onRefresh: () => notifications.fetchNotifications(token),
                  child: ListView.separated(
                    padding: const EdgeInsets.all(16),
                    itemCount: notifications.items.length,
                    separatorBuilder: (context, index) => const SizedBox(height: 12),
                    itemBuilder: (context, index) {
                      final item = notifications.items[index];
                      return _buildNotificationCard(context, item, notifications, token, colors);
                    },
                  ),
                ),
    );
  }

  Widget _buildEmptyState(ColorScheme colors) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(LucideIcons.bellOff, size: 64, color: colors.primary.withOpacity(0.2)),
          const SizedBox(height: 16),
          Text(
            'Pas de notifications',
            style: TextStyle(
              fontSize: 18,
              fontWeight: FontWeight.w600,
              color: colors.onSurface.withOpacity(0.5),
            ),
          ),
          const SizedBox(height: 8),
          Text(
            'Vous êtes à jour !',
            style: TextStyle(color: colors.onSurface.withOpacity(0.4)),
          ),
        ],
      ).animate().fadeIn().scale(),
    );
  }

  Widget _buildNotificationCard(
    BuildContext context,
    Map<String, dynamic> item,
    NotificationsStateProvider provider,
    String? token,
    ColorScheme colors,
  ) {
    final bool isRead = item['isRead'];
    final String type = item['type'];
    
    IconData icon;
    Color iconColor;
    
    switch (type) {
      case 'success':
        icon = LucideIcons.checkCircle;
        iconColor = Colors.green;
        break;
      case 'warning':
        icon = LucideIcons.alertTriangle;
        iconColor = Colors.orange;
        break;
      case 'error':
        icon = LucideIcons.alertCircle;
        iconColor = Colors.red;
        break;
      default:
        icon = LucideIcons.info;
        iconColor = colors.primary;
    }

    return GestureDetector(
      onTap: () {
        if (!isRead) {
          provider.markAsRead(token, item['id'], item['documentId']);
        }
        if (item['link'] != null) {
          context.push(item['link']);
        }
      },
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: isRead ? colors.surface : colors.primary.withOpacity(0.05),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(
            color: isRead ? colors.outlineVariant : colors.primary.withOpacity(0.2),
            width: 1,
          ),
        ),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(
                color: iconColor.withOpacity(0.1),
                shape: BoxShape.circle,
              ),
              child: Icon(icon, size: 20, color: iconColor),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Text(
                          item['title'],
                          style: TextStyle(
                            fontWeight: isRead ? FontWeight.w500 : FontWeight.bold,
                            fontSize: 16,
                          ),
                        ),
                      ),
                      if (!isRead)
                        Container(
                          width: 8,
                          height: 8,
                          decoration: BoxDecoration(
                            color: colors.primary,
                            shape: BoxShape.circle,
                          ),
                        ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Text(
                    item['message'],
                    style: TextStyle(
                      color: colors.onSurface.withOpacity(0.7),
                      fontSize: 14,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    _formatTimestamp(item['timestamp']),
                    style: TextStyle(
                      color: colors.onSurface.withOpacity(0.4),
                      fontSize: 12,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ).animate().fadeIn().slideX(begin: 0.1),
    );
  }

  String _formatTimestamp(String timestamp) {
    final date = DateTime.parse(timestamp);
    final now = DateTime.now();
    final diff = now.difference(date);

    if (diff.inMinutes < 60) {
      return 'Il y a ${diff.inMinutes} min';
    } else if (diff.inHours < 24) {
      return 'Il y a ${diff.inHours} h';
    } else {
      return '${date.day}/${date.month}/${date.year}';
    }
  }
}
