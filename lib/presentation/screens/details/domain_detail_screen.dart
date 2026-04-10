import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../readers/immersive_reader.dart';
import '../modals/paywall_modal.dart';
import '../modals/checkout_modal.dart';

class DomainDetailScreen extends StatefulWidget {
  final String domainId; // 'travail' or 'protection-sociale'

  const DomainDetailScreen({super.key, required this.domainId});

  @override
  State<DomainDetailScreen> createState() => _DomainDetailScreenState();
}

class _DomainDetailScreenState extends State<DomainDetailScreen> {
  String _selectedCategory = 'all';

  Map<String, dynamic> _getDomainInfo() {
    if (widget.domainId == 'travail') {
      return {
        'title': 'Droit du Travail',
        'subtitle':
            'Code du travail, contrats, licenciements, conventions collectives',
        'icon': LucideIcons.bookOpen,
        'color': const Color(0xFFD4AF37), // Primary
      };
    } else {
      return {
        'title': 'Droit de Protection Sociale',
        'subtitle': 'CNPS, sécurité sociale, retraites, prestations familiales',
        'icon': LucideIcons.shield,
        'color': const Color(0xFFC0A062), // Accent
      };
    }
  }

  // Categories definition
  final Map<String, dynamic> _categories = {
    'code': {
      'label': 'Codes',
      'icon': LucideIcons.bookOpen,
      'color': Colors.amber
    },
    'textes': {
      'label': 'Textes',
      'icon': LucideIcons.fileText,
      'color': Colors.blue
    },
    'decrets': {
      'label': 'Décrets',
      'icon': LucideIcons.scale,
      'color': Colors.purple
    },
    'modeles': {
      'label': 'Modèles',
      'icon': LucideIcons.fileCode,
      'color': Colors.green
    },
    'publications': {
      'label': 'Publications',
      'icon': LucideIcons.bookOpen,
      'color': Colors.orange
    },
    'mediatheque': {
      'label': 'Médiathèque',
      'icon': LucideIcons.download,
      'color': Colors.cyan
    },
  };

  // Mock Products
  List<Map<String, dynamic>> _getProducts() {
    if (widget.domainId == 'travail') {
      return [
        {
          'id': 't1',
          'title': 'Code du travail de Côte d\'Ivoire',
          'description':
              'Loi n° 2015-532 du 20 juillet 2015 portant Code du travail',
          'category': 'code',
          'pricing': {'type': 'subscription', 'amount': 9900},
          'downloads': 1245,
          'rating': 4.8,
          'isPurchased': false,
        },
        {
          'id': 't2',
          'title': 'Textes d\'application du Code du travail',
          'description': 'Ensemble des textes réglementaires',
          'category': 'textes',
          'pricing': {'type': 'one-time', 'amount': 15000},
          'downloads': 856,
          'rating': 4.6,
          'isPurchased': false,
        },
        {
          'id': 't3',
          'title': 'Décret sur les congés payés',
          'description': 'Conditions et modalités d\'attribution',
          'category': 'decrets',
          'pricing': {'type': 'free'},
          'downloads': 2341,
          'rating': 4.9,
          'isPurchased': false,
        },
        {
          'id': 't4',
          'title': 'Modèle de contrat de travail CDI',
          'description': 'Modèle conforme au Code du travail ivoirien',
          'category': 'modeles',
          'pricing': {'type': 'one-time', 'amount': 5000},
          'downloads': 3421,
          'rating': 4.7,
          'isPurchased': true,
        },
      ];
    } else {
      return [
        {
          'id': 'ps1',
          'title': 'Code de prévoyance sociale',
          'description': 'Loi n° 99-477 du 2 août 1999',
          'category': 'code',
          'pricing': {'type': 'subscription', 'amount': 9900},
          'downloads': 892,
          'rating': 4.7,
          'isPurchased': false,
        },
        {
          'id': 'ps3',
          'title': 'Décret sur les prestations',
          'description': 'Conditions d\'attribution des prestations',
          'category': 'decrets',
          'pricing': {'type': 'free'},
          'downloads': 1876,
          'rating': 4.6,
          'isPurchased': false,
        },
      ];
    }
  }

  void _handleAction(Map<String, dynamic> product) {
    if (product['pricing']['type'] == 'free' ||
        product['pricing']['type'] == 'subscription' ||
        product['isPurchased'] == true) {
      if (product['pricing']['type'] == 'subscription' &&
          !product['isPurchased']) {
        PaywallModal.show(context,
            item: PaywallItem(
                id: product['id'],
                title: product['title'],
                accessType: AccessType.subscription), onSubscribe: () {
          CheckoutModal.show(context,
              items: [
                CheckoutItem(
                    id: 'sub', title: 'Abonnement Mensuel', price: 9900)
              ],
              total: 9900,
              onClose: () {});
        }, onPurchase: () {});
      } else {
        // Read
        Navigator.of(context).push(MaterialPageRoute(
            builder: (ctx) => ImmersiveReaderScreen(
                  document: ImmersiveReaderProps(
                    id: product['id']?.toString() ?? '',
                    title: product['title']?.toString() ?? '',
                    type: product['category']?.toString() ?? '',
                    content: [
                      'Contenu du document de démonstration pour ${product['title'] ?? ''}'
                    ],
                  ),
                  onClose: () => Navigator.pop(ctx),
                )));
      }
    } else if (product['pricing']['type'] == 'one-time' &&
        !product['isPurchased']) {
      // Purchase
      CheckoutModal.show(context,
          items: [
            CheckoutItem(
                id: product['id'],
                title: product['title'],
                price: (product['pricing']['amount'] as int).toDouble())
          ],
          total: (product['pricing']['amount'] as int).toDouble(),
          onClose: () {});
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final info = _getDomainInfo();
    final allProducts = _getProducts();
    final products = _selectedCategory == 'all'
        ? allProducts
        : allProducts.where((p) => p['category'] == _selectedCategory).toList();

    return Scaffold(
      backgroundColor: theme.scaffoldBackgroundColor,
      appBar: AppBar(
        title: Text(info['title'],
            style: const TextStyle(fontWeight: FontWeight.bold)),
        backgroundColor: theme.scaffoldBackgroundColor,
        elevation: 0,
        leading: IconButton(
          icon: Icon(LucideIcons.arrowLeft, color: theme.iconTheme.color),
          onPressed: () => Navigator.pop(context),
        ),
      ),
      body: Column(
        children: [
          // Header Domain Info
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
            child: Row(
              children: [
                Container(
                  width: 56,
                  height: 56,
                  decoration: BoxDecoration(
                    color: (info['color'] as Color).withOpacity(0.1),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Icon(info['icon'] as IconData,
                      color: info['color'] as Color, size: 28),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        info['title'],
                        style: theme.textTheme.titleLarge
                            ?.copyWith(fontWeight: FontWeight.bold),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        info['subtitle'],
                        style: theme.textTheme.bodySmall?.copyWith(
                            color: theme.colorScheme.onSurfaceVariant),
                      ),
                    ],
                  ),
                )
              ],
            ),
          ),

          // Categories horizontal list
          SizedBox(
            height: 60,
            child: ListView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
              children: [
                _buildCategoryPill(
                    'all', 'Tous', null, allProducts.length, theme),
                ..._categories.entries.map((e) {
                  final count =
                      allProducts.where((p) => p['category'] == e.key).length;
                  if (count == 0) return const SizedBox.shrink();
                  return _buildCategoryPill(
                      e.key, e.value['label'], e.value['icon'], count, theme);
                })
              ],
            ),
          ),

          // Products List
          Expanded(
            child: ListView.separated(
              padding: const EdgeInsets.all(24),
              itemCount: products.length,
              separatorBuilder: (_, __) => const SizedBox(height: 16),
              itemBuilder: (context, index) {
                final product = products[index];
                final cat = _categories[product['category']];

                return Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: theme.cardColor,
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: theme.dividerColor),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Tag + Purchased Badge
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(
                                horizontal: 8, vertical: 4),
                            decoration: BoxDecoration(
                              color:
                                  (cat?['color'] as Color?)?.withOpacity(0.1) ??
                                      Colors.grey.withOpacity(0.1),
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Row(
                              children: [
                                Icon(cat?['icon'] ?? LucideIcons.fileText,
                                    size: 12, color: cat?['color']),
                                const SizedBox(width: 4),
                                Text(
                                  (cat?['label'] ?? '').toUpperCase(),
                                  style: theme.textTheme.labelSmall?.copyWith(
                                      color: cat?['color'],
                                      fontWeight: FontWeight.bold),
                                )
                              ],
                            ),
                          ),
                          if (product['isPurchased'] == true)
                            Container(
                              padding: const EdgeInsets.symmetric(
                                  horizontal: 8, vertical: 4),
                              decoration: BoxDecoration(
                                color: Colors.green.withOpacity(0.1),
                                borderRadius: BorderRadius.circular(8),
                              ),
                              child: Row(
                                children: [
                                  const Icon(LucideIcons.checkCircle,
                                      size: 12, color: Colors.green),
                                  const SizedBox(width: 4),
                                  Text("ACHETÉ",
                                      style: theme.textTheme.labelSmall
                                          ?.copyWith(
                                              color: Colors.green,
                                              fontWeight: FontWeight.bold)),
                                ],
                              ),
                            )
                        ],
                      ),
                      const SizedBox(height: 12),

                      Text(product['title'],
                          style: theme.textTheme.titleMedium
                              ?.copyWith(fontWeight: FontWeight.bold)),
                      const SizedBox(height: 4),
                      Text(product['description'],
                          style: theme.textTheme.bodySmall?.copyWith(
                              color: theme.colorScheme.onSurfaceVariant)),

                      const SizedBox(height: 16),
                      const Divider(),
                      const SizedBox(height: 12),

                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          if (product['pricing']['type'] == 'free')
                            Text("Gratuit",
                                style: theme.textTheme.titleMedium?.copyWith(
                                    color: Colors.green,
                                    fontWeight: FontWeight.bold))
                          else
                            Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text("${product['pricing']['amount']} FCFA",
                                    style: theme.textTheme.titleMedium
                                        ?.copyWith(
                                            fontWeight: FontWeight.bold)),
                                if (product['pricing']['type'] ==
                                    'subscription')
                                  Text("par mois",
                                      style: theme.textTheme.bodySmall
                                          ?.copyWith(
                                              color: theme.colorScheme
                                                  .onSurfaceVariant)),
                              ],
                            ),
                          Row(
                            children: [
                              if (product['pricing']['type'] != 'free' &&
                                  product['isPurchased'] == false)
                                IconButton(
                                  onPressed: () {},
                                  icon: const Icon(LucideIcons.shoppingCart),
                                  style: IconButton.styleFrom(
                                      backgroundColor: theme
                                          .colorScheme.surfaceContainerHighest),
                                ),
                              const SizedBox(width: 8),
                              ElevatedButton(
                                onPressed: () => _handleAction(product),
                                style: ElevatedButton.styleFrom(
                                  backgroundColor: theme.primaryColor,
                                  foregroundColor: Colors.white,
                                  elevation: 0,
                                  shape: RoundedRectangleBorder(
                                      borderRadius: BorderRadius.circular(12)),
                                ),
                                child: Text(
                                    (product['pricing']['type'] == 'free' ||
                                            product['pricing']['type'] ==
                                                'subscription' ||
                                            product['isPurchased'] == true)
                                        ? "Lire"
                                        : "Acheter"),
                              )
                            ],
                          )
                        ],
                      )
                    ],
                  ),
                );
              },
            ),
          )
        ],
      ),
    );
  }

  Widget _buildCategoryPill(
      String id, String label, IconData? icon, int count, ThemeData theme) {
    bool isSelected = _selectedCategory == id;
    return Padding(
      padding: const EdgeInsets.only(right: 8),
      child: InkWell(
        onTap: () => setState(() => _selectedCategory = id),
        borderRadius: BorderRadius.circular(20),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
          decoration: BoxDecoration(
            color: isSelected
                ? theme.primaryColor
                : theme.colorScheme.surfaceContainerHighest.withOpacity(0.5),
            borderRadius: BorderRadius.circular(20),
          ),
          child: Row(
            children: [
              if (icon != null) ...[
                Icon(icon,
                    size: 16,
                    color: isSelected ? Colors.white : theme.iconTheme.color),
                const SizedBox(width: 4),
              ],
              Text(
                "$label ($count)",
                style: theme.textTheme.bodySmall?.copyWith(
                  fontWeight: FontWeight.bold,
                  color:
                      isSelected ? Colors.white : theme.colorScheme.onSurface,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
