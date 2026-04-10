import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../readers/article_reader.dart';
import '../modals/paywall_modal.dart';
import '../modals/checkout_modal.dart';

class CategoryInfo {
  final String id;
  final String title;
  final String description;

  CategoryInfo(
      {required this.id, required this.title, required this.description});
}

class DomainInfo {
  final String id;
  final String title;
  final Color color;

  DomainInfo({required this.id, required this.title, required this.color});
}

class CategoryDetailScreen extends StatefulWidget {
  final CategoryInfo category;
  final DomainInfo domain;

  const CategoryDetailScreen(
      {super.key, required this.category, required this.domain});

  @override
  State<CategoryDetailScreen> createState() => _CategoryDetailScreenState();
}

class _CategoryDetailScreenState extends State<CategoryDetailScreen> {
  String _searchQuery = '';
  String _accessFilter = 'all'; // 'all', 'free', 'premium'

  // Mock Data
  List<Map<String, dynamic>> _getArticles() {
    return [
      {
        'id': '1', 'title': 'Article de la catégorie ${widget.category.title}',
        'description': 'Description détaillée de l\'article ou du document',
        'date': '2025-01-28',
        'accessType': 'subscription', // free, subscription, one-time-purchase
        'price': '2.500 FCFA',
      },
      {
        'id': '2',
        'title': 'Loi sur les congés payés',
        'description': 'Nouvelles dispositions relatives aux congés',
        'date': '2024-12-15',
        'accessType': 'free',
      },
      {
        'id': '3',
        'title': 'Décret sur le salaire minimum',
        'description': 'Modalités de calcul et d\'application du SMIG',
        'date': '2024-11-20',
        'accessType': 'one-time-purchase',
        'price': '2.500 FCFA',
      },
      {
        'id': '4',
        'title': 'Licenciement abusif: Analyse',
        'description': 'Étude des décisions récentes de la Cour Suprême',
        'date': '2025-01-25',
        'accessType': 'subscription',
      }
    ];
  }

  void _handleArticleClick(Map<String, dynamic> article) {
    if (article['accessType'] == 'free') {
      // Free article read
      Navigator.of(context).push(MaterialPageRoute(
          builder: (ctx) => ArticleReaderScreen(
                article: ArticleReaderProps(
                  id: article['id'],
                  title: article['title'],
                  author: 'Auteur Inconnu',
                  date: article['date'],
                  category: widget.category.title,
                  isPremium: false,
                  content: 'Contenu intégral de l\'article gratuit ici.',
                ),
                isSubscribed: false,
                onClose: () => Navigator.pop(ctx),
                onPremiumRequired: () {},
              )));
    } else {
      // Premium / Purchase required
      PaywallModal.show(context,
          item: PaywallItem(
            id: article['id'],
            title: article['title'],
            accessType: article['accessType'] == 'subscription'
                ? AccessType.subscription
                : AccessType.oneTimePurchase,
            price: article['price'],
          ), onSubscribe: () {
        CheckoutModal.show(context,
            items: [
              CheckoutItem(id: 'sub', title: 'Abonnement Mensuel', price: 9900)
            ],
            total: 9900,
            onClose: () {});
      }, onPurchase: () {
        CheckoutModal.show(context,
            items: [
              CheckoutItem(
                  id: article['id'], title: article['title'], price: 2500)
            ],
            total: 2500,
            onClose: () {});
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    List<Map<String, dynamic>> articles = _getArticles();

    if (_searchQuery.isNotEmpty) {
      articles = articles
          .where((a) =>
              a['title'].toLowerCase().contains(_searchQuery.toLowerCase()))
          .toList();
    }
    if (_accessFilter == 'free') {
      articles = articles.where((a) => a['accessType'] == 'free').toList();
    } else if (_accessFilter == 'premium') {
      articles = articles.where((a) => a['accessType'] != 'free').toList();
    }

    return Scaffold(
      backgroundColor: theme.scaffoldBackgroundColor,
      appBar: AppBar(
        backgroundColor: theme.scaffoldBackgroundColor,
        elevation: 0,
        leading: IconButton(
          icon: Icon(LucideIcons.chevronLeft, color: widget.domain.color),
          onPressed: () => Navigator.pop(context),
        ),
        title: Text(widget.domain.title,
            style: TextStyle(
                color: widget.domain.color,
                fontSize: 16,
                fontWeight: FontWeight.bold)),
      ),
      body: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  widget.category.title,
                  style: theme.textTheme.headlineMedium
                      ?.copyWith(fontWeight: FontWeight.bold),
                ),
                const SizedBox(height: 8),
                Text(
                  widget.category.description,
                  style: theme.textTheme.bodyMedium
                      ?.copyWith(color: theme.colorScheme.onSurfaceVariant),
                ),
                const SizedBox(height: 24),

                // Search
                TextField(
                  onChanged: (val) => setState(() => _searchQuery = val),
                  decoration: InputDecoration(
                    hintText: "Rechercher un article...",
                    prefixIcon: const Icon(LucideIcons.search),
                    filled: true,
                    fillColor: theme.colorScheme.surfaceContainerHighest
                        .withOpacity(0.5),
                    border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(16),
                        borderSide: BorderSide.none),
                  ),
                ),
                const SizedBox(height: 16),

                // Access Filter
                Row(
                  children: [
                    _buildFilterPill('all', 'Tous', null, theme),
                    const SizedBox(width: 8),
                    _buildFilterPill(
                        'free', 'Gratuit', LucideIcons.check, theme,
                        activeColor: Colors.green),
                    const SizedBox(width: 8),
                    _buildFilterPill(
                        'premium', 'Premium', LucideIcons.lock, theme,
                        activeColor: theme.primaryColor),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),
          Expanded(
            child: articles.isEmpty
                ? Center(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const Icon(LucideIcons.search,
                            size: 64, color: Colors.grey),
                        const SizedBox(height: 16),
                        Text("Aucun résultat",
                            style: theme.textTheme.titleLarge
                                ?.copyWith(fontWeight: FontWeight.bold)),
                      ],
                    ),
                  )
                : ListView.separated(
                    padding: const EdgeInsets.all(24),
                    itemCount: articles.length,
                    separatorBuilder: (_, __) => const SizedBox(height: 12),
                    itemBuilder: (context, index) {
                      final article = articles[index];
                      return InkWell(
                        onTap: () => _handleArticleClick(article),
                        borderRadius: BorderRadius.circular(16),
                        child: Container(
                          padding: const EdgeInsets.all(16),
                          decoration: BoxDecoration(
                            color: theme.colorScheme.surfaceContainerHighest
                                .withOpacity(0.3),
                            borderRadius: BorderRadius.circular(16),
                            border: Border.all(color: Colors.transparent),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                mainAxisAlignment:
                                    MainAxisAlignment.spaceBetween,
                                children: [
                                  Row(
                                    children: [
                                      const Icon(LucideIcons.calendar,
                                          size: 14, color: Colors.grey),
                                      const SizedBox(width: 4),
                                      Text(article['date'],
                                          style: const TextStyle(
                                              fontSize: 12,
                                              color: Colors.grey)),
                                    ],
                                  ),
                                  if (article['accessType'] == 'free')
                                    Container(
                                      padding: const EdgeInsets.symmetric(
                                          horizontal: 8, vertical: 2),
                                      decoration: BoxDecoration(
                                          color: Colors.green.withOpacity(0.1),
                                          borderRadius:
                                              BorderRadius.circular(4)),
                                      child: const Row(
                                        children: [
                                          Icon(LucideIcons.check,
                                              size: 12, color: Colors.green),
                                          SizedBox(width: 4),
                                          Text("Gratuit",
                                              style: TextStyle(
                                                  color: Colors.green,
                                                  fontSize: 10,
                                                  fontWeight: FontWeight.bold)),
                                        ],
                                      ),
                                    )
                                  else if (article['accessType'] ==
                                      'subscription')
                                    Container(
                                      padding: const EdgeInsets.symmetric(
                                          horizontal: 8, vertical: 2),
                                      decoration: BoxDecoration(
                                          color: theme.primaryColor
                                              .withOpacity(0.1),
                                          borderRadius:
                                              BorderRadius.circular(4)),
                                      child: Row(
                                        children: [
                                          Icon(LucideIcons.lock,
                                              size: 12,
                                              color: theme.primaryColor),
                                          const SizedBox(width: 4),
                                          Text("Premium",
                                              style: TextStyle(
                                                  color: theme.primaryColor,
                                                  fontSize: 10,
                                                  fontWeight: FontWeight.bold)),
                                        ],
                                      ),
                                    )
                                  else
                                    Container(
                                      padding: const EdgeInsets.symmetric(
                                          horizontal: 8, vertical: 2),
                                      decoration: BoxDecoration(
                                          color: Colors.orange.withOpacity(0.1),
                                          borderRadius:
                                              BorderRadius.circular(4)),
                                      child: const Row(
                                        children: [
                                          Icon(LucideIcons.lock,
                                              size: 12, color: Colors.orange),
                                          SizedBox(width: 4),
                                          Text("Achat",
                                              style: TextStyle(
                                                  color: Colors.orange,
                                                  fontSize: 10,
                                                  fontWeight: FontWeight.bold)),
                                        ],
                                      ),
                                    )
                                ],
                              ),
                              const SizedBox(height: 12),
                              Text(article['title'],
                                  style: theme.textTheme.titleMedium
                                      ?.copyWith(fontWeight: FontWeight.bold)),
                              const SizedBox(height: 4),
                              Text(article['description'],
                                  style: theme.textTheme.bodySmall?.copyWith(
                                      color:
                                          theme.colorScheme.onSurfaceVariant)),
                            ],
                          ),
                        ),
                      ).animate().fadeIn().slideY(
                          begin: 0.1,
                          end: 0,
                          duration: 300.ms,
                          delay: Duration(milliseconds: index * 50));
                    },
                  ),
          )
        ],
      ),
    );
  }

  Widget _buildFilterPill(
      String value, String label, IconData? icon, ThemeData theme,
      {Color? activeColor}) {
    bool isSelected = _accessFilter == value;
    Color color = activeColor ?? theme.primaryColor;

    return InkWell(
      onTap: () => setState(() => _accessFilter = value),
      borderRadius: BorderRadius.circular(20),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        decoration: BoxDecoration(
          color: isSelected
              ? color
              : theme.colorScheme.surfaceContainerHighest.withOpacity(0.5),
          borderRadius: BorderRadius.circular(20),
        ),
        child: Row(
          children: [
            if (icon != null) ...[
              Icon(icon,
                  size: 14, color: isSelected ? Colors.white : Colors.grey),
              const SizedBox(width: 4),
            ],
            Text(
              label,
              style: TextStyle(
                color: isSelected ? Colors.white : Colors.grey,
                fontWeight: FontWeight.bold,
                fontSize: 12,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
