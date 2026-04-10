import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';

import '../../../contexts/box_provider.dart';
import '../../../contexts/cart_provider.dart';
import '../details/resource_detail_screen.dart';

class BoxTab extends StatefulWidget {
  const BoxTab({super.key});

  @override
  State<BoxTab> createState() => _BoxTabState();
}

class _BoxTabState extends State<BoxTab> {
  String _searchQuery = '';

  // Mock items since we don't have the context actual items array
  final List<Map<String, dynamic>> _mockItems = [
    {
      'id': 'doc1',
      'title': 'Contrat de prestation de services',
      'subtitle': 'Modèle standard B2B',
      'type': 'PDF',
      'pages': 12,
      'year': '2025',
      'lastUpdated': '20 Jan 2025',
      'pricing': 'paid',
      'price': 25000,
    }
  ];

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final box = context.watch<BoxStateProvider>();
    final cart = context.watch<CartStateProvider>();

    // Using mock items instead of box.items for UI demonstration parity
    final filteredItems = _mockItems.where((item) {
      if (_searchQuery.isEmpty) return true;
      return item['title']
          .toString()
          .toLowerCase()
          .contains(_searchQuery.toLowerCase());
    }).toList();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // Header
        Container(
          padding: const EdgeInsets.all(24.0),
          decoration: BoxDecoration(
            color: Theme.of(context).scaffoldBackgroundColor.withOpacity(0.95),
            border: Border(
                bottom: BorderSide(
                    color: Theme.of(context).dividerColor.withOpacity(0.4))),
            boxShadow: [
              BoxShadow(
                color: Colors.black.withOpacity(0.02),
                blurRadius: 3,
                offset: const Offset(0, 1),
              ),
            ],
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
                      color: colors.primary.withOpacity(0.1),
                      shape: BoxShape.circle,
                    ),
                    alignment: Alignment.center,
                    child: Icon(LucideIcons.archive,
                        size: 20, color: colors.primary),
                  ),
                  const SizedBox(width: 12),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Ma Boîte', style: textTheme.displayMedium),
                      Text(
                        '${_mockItems.length} documents',
                        style: textTheme.bodyMedium?.copyWith(
                          color: colors.onSurface.withOpacity(0.6),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
              if (_mockItems.isNotEmpty) ...[
                const SizedBox(height: 16),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16),
                  decoration: BoxDecoration(
                    color: colors.onSurface.withOpacity(0.05),
                    borderRadius:
                        BorderRadius.circular(10), // ios search bar shape
                    border: Border.all(color: Theme.of(context).dividerColor),
                  ),
                  child: TextField(
                    onChanged: (val) => setState(() => _searchQuery = val),
                    decoration: InputDecoration(
                      hintText: 'Rechercher dans ma boîte...',
                      hintStyle: textTheme.bodyLarge
                          ?.copyWith(color: colors.onSurface.withOpacity(0.5)),
                      icon: Icon(LucideIcons.search,
                          size: 20, color: colors.onSurface.withOpacity(0.5)),
                      border: InputBorder.none,
                      isDense: true,
                      contentPadding: const EdgeInsets.symmetric(vertical: 14),
                    ),
                  ),
                ),
              ],
            ],
          ),
        ),

        // Content List
        Expanded(
          child: _mockItems.isEmpty
              ? Center(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Container(
                        width: 80,
                        height: 80,
                        decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.05),
                          shape: BoxShape.circle,
                        ),
                        alignment: Alignment.center,
                        child: Icon(LucideIcons.archive,
                            size: 40, color: colors.onSurface.withOpacity(0.5)),
                      ),
                      const SizedBox(height: 16),
                      Text('Votre boîte est vide',
                          style: textTheme.bodyLarge
                              ?.copyWith(fontWeight: FontWeight.w600)),
                      const SizedBox(height: 8),
                      Text(
                        'Les documents que vous ajouterez\napparaîtront ici',
                        style: textTheme.bodyMedium?.copyWith(
                            color: colors.onSurface.withOpacity(0.6)),
                        textAlign: TextAlign.center,
                      ),
                    ],
                  ),
                )
              : ListView.separated(
                  padding: const EdgeInsets.all(24.0),
                  itemCount: filteredItems.length,
                  separatorBuilder: (context, index) =>
                      const SizedBox(height: 16),
                  itemBuilder: (context, index) {
                    final item = filteredItems[index];
                    return InkWell(
                      onTap: () {
                        Navigator.of(context).push(MaterialPageRoute(
                            builder: (ctx) =>
                                ResourceDetailScreen(id: item['id'])));
                      },
                      child: Container(
                        padding: const EdgeInsets.all(16),
                        decoration: BoxDecoration(
                          color: Theme.of(context).cardColor,
                          borderRadius: BorderRadius.circular(15),
                          border:
                              Border.all(color: Theme.of(context).dividerColor),
                        ),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Container(
                              width: 48,
                              height: 48,
                              decoration: BoxDecoration(
                                color: colors.primary.withOpacity(0.1),
                                borderRadius: BorderRadius.circular(12),
                              ),
                              alignment: Alignment.center,
                              child: Icon(LucideIcons.bookOpen,
                                  color: colors.primary),
                            ),
                            const SizedBox(width: 16),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    children: [
                                      Expanded(
                                        child: Column(
                                          crossAxisAlignment:
                                              CrossAxisAlignment.start,
                                          children: [
                                            Text(
                                              item['title'],
                                              style: textTheme.bodyLarge
                                                  ?.copyWith(
                                                      fontWeight:
                                                          FontWeight.w600),
                                              maxLines: 2,
                                              overflow: TextOverflow.ellipsis,
                                            ),
                                            if (item['subtitle'] != null) ...[
                                              const SizedBox(height: 2),
                                              Text(
                                                item['subtitle'],
                                                style: textTheme.bodyMedium
                                                    ?.copyWith(
                                                  color: colors.onSurface
                                                      .withOpacity(0.6),
                                                ),
                                                maxLines: 1,
                                                overflow: TextOverflow.ellipsis,
                                              ),
                                            ],
                                          ],
                                        ),
                                      ),
                                    ],
                                  ),
                                  const SizedBox(height: 8),
                                  Wrap(
                                    spacing: 8,
                                    crossAxisAlignment:
                                        WrapCrossAlignment.center,
                                    children: [
                                      if (item['type'] != null)
                                        Container(
                                          padding: const EdgeInsets.symmetric(
                                              horizontal: 8, vertical: 4),
                                          decoration: BoxDecoration(
                                            color:
                                                colors.primary.withOpacity(0.1),
                                            borderRadius:
                                                BorderRadius.circular(4),
                                          ),
                                          child: Text(
                                            item['type'],
                                            style:
                                                textTheme.labelLarge?.copyWith(
                                              color: colors.primary,
                                              fontWeight: FontWeight.w600,
                                            ),
                                          ),
                                        ),
                                      if (item['pages'] != null)
                                        Text(
                                          '${item['pages']} pages',
                                          style: textTheme.labelLarge?.copyWith(
                                            color: colors.onSurface
                                                .withOpacity(0.6),
                                          ),
                                        ),
                                      if (item['year'] != null) ...[
                                        Text('•',
                                            style: TextStyle(
                                                color: colors.onSurface
                                                    .withOpacity(0.6))),
                                        Text(
                                          item['year'],
                                          style: textTheme.labelLarge?.copyWith(
                                            color: colors.onSurface
                                                .withOpacity(0.6),
                                          ),
                                        ),
                                      ],
                                    ],
                                  ),
                                  const SizedBox(height: 12),
                                  const Divider(),
                                  const SizedBox(height: 12),
                                  Row(
                                    children: [
                                      Expanded(
                                        flex: 3,
                                        child: ElevatedButton(
                                          onPressed: () {
                                            cart.addItem(item);
                                          },
                                          style: ElevatedButton.styleFrom(
                                            backgroundColor:
                                                Colors.orange.withOpacity(0.1),
                                            foregroundColor: Colors.orange,
                                            elevation: 0,
                                            shape: RoundedRectangleBorder(
                                                borderRadius:
                                                    BorderRadius.circular(12)),
                                            padding: const EdgeInsets.symmetric(
                                                vertical: 12),
                                          ),
                                          child: const Row(
                                            mainAxisAlignment:
                                                MainAxisAlignment.center,
                                            children: [
                                              Icon(LucideIcons.shoppingCart,
                                                  size: 16),
                                              SizedBox(width: 8),
                                              Text('Ajouter au panier'),
                                            ],
                                          ),
                                        ),
                                      ),
                                      const SizedBox(width: 8),
                                      Expanded(
                                        flex: 1,
                                        child: ElevatedButton(
                                          onPressed: () {},
                                          style: ElevatedButton.styleFrom(
                                            backgroundColor:
                                                colors.error.withOpacity(0.1),
                                            foregroundColor: colors.error,
                                            elevation: 0,
                                            shape: RoundedRectangleBorder(
                                                borderRadius:
                                                    BorderRadius.circular(12)),
                                            padding: const EdgeInsets.symmetric(
                                                vertical: 12),
                                          ),
                                          child: const Icon(LucideIcons.trash2,
                                              size: 16),
                                        ),
                                      ),
                                    ],
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    );
                  },
                ),
        ),
      ],
    );
  }
}
