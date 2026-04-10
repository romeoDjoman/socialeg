import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';

import '../../../contexts/box_provider.dart';
import '../../../contexts/cart_provider.dart';
import '../details/resource_detail_screen.dart';
import '../modals/paywall_modal.dart';

class BoxDrawer extends StatefulWidget {
  final VoidCallback onClose;

  const BoxDrawer({super.key, required this.onClose});

  @override
  State<BoxDrawer> createState() => _BoxDrawerState();
}

class _BoxDrawerState extends State<BoxDrawer>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<Offset> _offsetAnimation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      duration: const Duration(milliseconds: 300),
      vsync: this,
    );
    _offsetAnimation = Tween<Offset>(
      begin: const Offset(1.0, 0.0),
      end: Offset.zero,
    ).animate(CurvedAnimation(
      parent: _controller,
      curve: Curves.easeOut,
    ));
    _controller.forward();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  Future<void> _closeDrawer() async {
    await _controller.reverse();
    widget.onClose();
  }

  Widget _getPricingBadge(ThemeData theme, String? pricing, num? price) {
    if (pricing == null || pricing == 'free') {
      return Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
        decoration: BoxDecoration(
          color: Colors.green.withOpacity(0.1),
          borderRadius: BorderRadius.circular(12),
        ),
        child: const Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(LucideIcons.unlock, size: 14, color: Colors.green),
            SizedBox(width: 6),
            Text(
              'Gratuit',
              style: TextStyle(
                  color: Colors.green,
                  fontSize: 12,
                  fontWeight: FontWeight.bold),
            ),
          ],
        ),
      );
    }

    if (pricing == 'one-time') {
      return Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
        decoration: BoxDecoration(
          color: Colors.orange.withOpacity(0.1),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(LucideIcons.lock, size: 14, color: Colors.orange),
            const SizedBox(width: 6),
            Text(
              price != null ? '${price.toStringAsFixed(0)} FCFA' : 'Payant',
              style: const TextStyle(
                  color: Colors.orange,
                  fontSize: 12,
                  fontWeight: FontWeight.bold),
            ),
          ],
        ),
      );
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: theme.colorScheme.primary.withOpacity(0.1),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(LucideIcons.crown, size: 14, color: theme.colorScheme.primary),
          const SizedBox(width: 6),
          Text(
            'Premium',
            style: TextStyle(
                color: theme.colorScheme.primary,
                fontSize: 12,
                fontWeight: FontWeight.bold),
          ),
        ],
      ),
    );
  }

  Widget _getActionButton(
      ThemeData theme, Map<String, dynamic> item, CartStateProvider cart) {
    final pricing = item['pricing'];
    final price = item['price'];
    final isInCart = cart.items.any((i) => i['id'] == item['id']);

    if (pricing == null || pricing == 'free') {
      return ElevatedButton(
        onPressed: () {
          _closeDrawer();
          Navigator.of(context).push(MaterialPageRoute(
              builder: (ctx) => ResourceDetailScreen(id: item['id'])));
        },
        style: ElevatedButton.styleFrom(
          backgroundColor: theme.colorScheme.primary,
          foregroundColor: theme.colorScheme.onPrimary,
          padding: const EdgeInsets.symmetric(vertical: 12),
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
          elevation: 0,
        ),
        child: const Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(LucideIcons.bookOpen, size: 16),
            SizedBox(width: 8),
            Text('Lire gratuitement',
                style: TextStyle(fontWeight: FontWeight.bold)),
          ],
        ),
      );
    }

    if (pricing == 'one-time') {
      return ElevatedButton(
        onPressed: isInCart
            ? null
            : () {
                cart.addItem(item);
                ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Ajouté au panier')));
              },
        style: ElevatedButton.styleFrom(
          backgroundColor: isInCart
              ? theme.colorScheme.onSurface.withOpacity(0.1)
              : Colors.orange.withOpacity(0.1),
          foregroundColor: isInCart
              ? theme.colorScheme.onSurface.withOpacity(0.5)
              : Colors.orange,
          padding: const EdgeInsets.symmetric(vertical: 12),
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
          elevation: 0,
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(isInCart ? LucideIcons.checkCircle : LucideIcons.shoppingCart,
                size: 16),
            const SizedBox(width: 8),
            Text(isInCart ? 'Dans le panier' : 'Ajouter au panier',
                style: const TextStyle(fontWeight: FontWeight.bold)),
          ],
        ),
      );
    }

    return ElevatedButton(
      onPressed: () {
        _closeDrawer();
        PaywallModal.show(
          context,
          item: PaywallItem(
            id: item['id'].toString(),
            title: item['title'] ?? 'Document Premium',
            accessType: item['pricing'] == 'one-time'
                ? AccessType.oneTimePurchase
                : AccessType.subscription,
            price: item['price']?.toString(),
          ),
          onSubscribe: () {
            Navigator.of(context).push(MaterialPageRoute(
                builder: (ctx) => ResourceDetailScreen(id: item['id'])));
          },
          onPurchase: () {
            Navigator.of(context).push(MaterialPageRoute(
                builder: (ctx) => ResourceDetailScreen(id: item['id'])));
          },
        );
      },
      style: ElevatedButton.styleFrom(
        backgroundColor: theme.colorScheme.primary,
        foregroundColor: theme.colorScheme.onPrimary,
        padding: const EdgeInsets.symmetric(vertical: 12),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        elevation: 0,
      ),
      child: const Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(LucideIcons.crown, size: 16),
          SizedBox(width: 8),
          Text('S\'abonner Premium',
              style: TextStyle(fontWeight: FontWeight.bold)),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final cart = context.watch<CartStateProvider>();

    return Stack(
      children: [
        // Backdrop
        GestureDetector(
          onTap: _closeDrawer,
          child: Container(
            color: Colors.black54,
          ),
        ),
        // Drawer
        Align(
          alignment: Alignment.centerRight,
          child: SlideTransition(
            position: _offsetAnimation,
            child: Container(
              width: MediaQuery.of(context).size.width * 0.85,
              constraints: const BoxConstraints(maxWidth: 400),
              decoration: BoxDecoration(
                color: theme.scaffoldBackgroundColor,
                boxShadow: const [
                  BoxShadow(
                    color: Colors.black12,
                    blurRadius: 24,
                    offset: Offset(-4, 0),
                  ),
                ],
              ),
              child: Consumer<BoxStateProvider>(
                builder: (context, box, child) {
                  return Column(
                    children: [
                      // Header
                      Padding(
                        padding: const EdgeInsets.all(24.0),
                        child: Row(
                          children: [
                            Container(
                              width: 40,
                              height: 40,
                              decoration: BoxDecoration(
                                color:
                                    theme.colorScheme.primary.withOpacity(0.1),
                                shape: BoxShape.circle,
                              ),
                              child: Icon(
                                LucideIcons.archive,
                                size: 20,
                                color: theme.colorScheme.primary,
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    'Ma Boîte',
                                    style:
                                        theme.textTheme.headlineSmall?.copyWith(
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                  Text(
                                    '${box.items.length} document(s)',
                                    style: theme.textTheme.bodyMedium?.copyWith(
                                      color: theme.colorScheme.onSurface
                                          .withOpacity(0.6),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            IconButton(
                              onPressed: _closeDrawer,
                              icon: const Icon(LucideIcons.x),
                              style: IconButton.styleFrom(
                                backgroundColor: theme.colorScheme.onSurface
                                    .withOpacity(0.05),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const Divider(height: 1),

                      // Content
                      Expanded(
                        child: box.items.isEmpty
                            ? _buildEmptyState()
                            : ListView.separated(
                                padding: const EdgeInsets.all(24),
                                itemCount: box.items.length,
                                separatorBuilder: (context, index) =>
                                    const SizedBox(height: 12),
                                itemBuilder: (context, index) {
                                  final item = box.items[index];
                                  return _buildBoxItem(item, box, cart, theme);
                                },
                              ),
                      ),
                    ],
                  );
                },
              ),
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildEmptyState() {
    final theme = Theme.of(context);
    return Center(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 32),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              width: 80,
              height: 80,
              decoration: BoxDecoration(
                color: theme.colorScheme.onSurface.withOpacity(0.05),
                shape: BoxShape.circle,
              ),
              child: Icon(
                LucideIcons.archive,
                size: 40,
                color: theme.colorScheme.onSurface.withOpacity(0.5),
              ),
            ),
            const SizedBox(height: 16),
            Text(
              'Votre boîte est vide',
              style: theme.textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.w600,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              'Les documents que vous ajouterez apparaîtront ici',
              textAlign: TextAlign.center,
              style: theme.textTheme.bodyMedium?.copyWith(
                color: theme.colorScheme.onSurface.withOpacity(0.6),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildBoxItem(Map<String, dynamic> item, BoxStateProvider box,
      CartStateProvider cart, ThemeData theme) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: theme.cardColor,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: theme.dividerColor),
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
            child: Icon(
              LucideIcons.bookOpen,
              color: theme.colorScheme.primary,
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            item['title'],
                            style: theme.textTheme.bodyLarge?.copyWith(
                              fontWeight: FontWeight.w600,
                            ),
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                          ),
                          if (item['subtitle'] != null) ...[
                            const SizedBox(height: 2),
                            Text(
                              item['subtitle'],
                              style: theme.textTheme.bodySmall?.copyWith(
                                color: theme.colorScheme.onSurface
                                    .withOpacity(0.6),
                              ),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                            ),
                          ],
                        ],
                      ),
                    ),
                    if (item['rating'] != null)
                      Row(
                        children: [
                          const Icon(LucideIcons.star,
                              size: 14, color: Colors.amber),
                          const SizedBox(width: 4),
                          Text(item['rating'].toString(),
                              style: const TextStyle(
                                  fontWeight: FontWeight.bold, fontSize: 12)),
                        ],
                      ),
                  ],
                ),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 8,
                  runSpacing: 4,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    if (item['type'] != null)
                      Container(
                        padding: const EdgeInsets.symmetric(
                            horizontal: 8, vertical: 2),
                        decoration: BoxDecoration(
                          color: theme.colorScheme.primary.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(4),
                        ),
                        child: Text(
                          item['type'],
                          style: theme.textTheme.labelSmall?.copyWith(
                            color: theme.colorScheme.primary,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                      ),
                    if (item['pages'] != null)
                      Text(
                        '${item['pages']} pages',
                        style: theme.textTheme.labelSmall?.copyWith(
                          color: theme.colorScheme.onSurface.withOpacity(0.6),
                        ),
                      ),
                    if (item['year'] != null) ...[
                      Text('•',
                          style: TextStyle(
                              color: theme.colorScheme.onSurface
                                  .withOpacity(0.6))),
                      Text(
                        item['year'],
                        style: theme.textTheme.labelSmall?.copyWith(
                          color: theme.colorScheme.onSurface.withOpacity(0.6),
                        ),
                      ),
                    ],
                  ],
                ),
                const SizedBox(height: 12),
                _getPricingBadge(theme, item['pricing'], item['price']),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: _getActionButton(theme, item, cart),
                    ),
                    const SizedBox(width: 8),
                    IconButton(
                      onPressed: () {
                        box.removeItem(item['id']);
                        ScaffoldMessenger.of(context).showSnackBar(
                            const SnackBar(
                                content: Text('Retiré de la Boîte')));
                      },
                      icon: const Icon(LucideIcons.trash2, size: 20),
                      color: theme.colorScheme.error,
                      style: IconButton.styleFrom(
                        backgroundColor:
                            theme.colorScheme.error.withOpacity(0.1),
                        shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(12)),
                        padding: const EdgeInsets.all(12),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
