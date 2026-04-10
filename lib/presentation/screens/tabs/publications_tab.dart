import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../../contexts/article_provider.dart';
import '../readers/article_reader.dart';
import '../modals/paywall_modal.dart';
import '../modals/checkout_modal.dart';

class PublicationsTab extends StatefulWidget {
  const PublicationsTab({super.key});

  @override
  State<PublicationsTab> createState() => _PublicationsTabState();
}

class _PublicationsTabState extends State<PublicationsTab> {
  String _searchQuery = '';
  bool _isPremiumUser = false;

  String _formatDate(String? isoDate) {
    if (isoDate == null) return '';
    try {
      final date = DateTime.parse(isoDate);
      return '${date.day.toString().padLeft(2, '0')} ${[
        'Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin',
        'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'
      ][date.month - 1]} ${date.year}';
    } catch (_) {
      return isoDate;
    }
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final articleProvider = context.watch<ArticleProvider>();

    final articles = articleProvider.articles;
    final filteredArticles = articles.where((pub) {
      final query = _searchQuery.toLowerCase();
      return (pub['title'] ?? '').toString().toLowerCase().contains(query) ||
          (pub['author'] ?? '').toString().toLowerCase().contains(query) ||
          (pub['category'] ?? '').toString().toLowerCase().contains(query);
    }).toList();

    final premiumCount =
        articles.where((p) => p['premium'] == true).length;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // Header
        Padding(
          padding: const EdgeInsets.all(24.0).copyWith(bottom: 16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Ressources juridiques',
                            style: textTheme.displayMedium),
                        const SizedBox(height: 4),
                        Row(
                          children: [
                            Text(
                              '${articles.length} articles',
                              style: textTheme.bodyMedium?.copyWith(
                                color: colors.onSurface.withOpacity(0.6),
                              ),
                            ),
                            const SizedBox(width: 8),
                            Text('•',
                                style: TextStyle(
                                    color:
                                        colors.onSurface.withOpacity(0.6))),
                            const SizedBox(width: 8),
                            const Icon(LucideIcons.crown,
                                size: 12, color: Colors.amber),
                            const SizedBox(width: 4),
                            Text(
                              '$premiumCount Premium',
                              style: textTheme.labelLarge?.copyWith(
                                color: Colors.amber,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),

                  // Premium Toggle
                  GestureDetector(
                    onTap: () =>
                        setState(() => _isPremiumUser = !_isPremiumUser),
                    child: Container(
                      padding: const EdgeInsets.symmetric(
                          horizontal: 12, vertical: 6),
                      decoration: BoxDecoration(
                        gradient: _isPremiumUser
                            ? const LinearGradient(
                                colors: [Colors.orange, Colors.deepOrange])
                            : null,
                        color: _isPremiumUser
                            ? null
                            : colors.onSurface.withOpacity(0.1),
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Icon(LucideIcons.crown,
                              size: 14,
                              color: _isPremiumUser
                                  ? Colors.white
                                  : colors.onSurface.withOpacity(0.6)),
                          const SizedBox(width: 4),
                          Text(
                            _isPremiumUser ? 'Abonné' : 'Non-abonné',
                            style: textTheme.labelLarge?.copyWith(
                              color: _isPremiumUser
                                  ? Colors.white
                                  : colors.onSurface.withOpacity(0.6),
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),

              // Search Bar
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                decoration: BoxDecoration(
                  color: colors.onSurface.withOpacity(0.05),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: TextField(
                  onChanged: (val) => setState(() => _searchQuery = val),
                  decoration: InputDecoration(
                    hintText: 'Rechercher une ressource...',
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
          ),
        ),

        // Loading state
        if (articleProvider.isLoading)
          const Expanded(
            child: Center(
              child: CircularProgressIndicator(),
            ),
          )
        // Error state
        else if (articleProvider.error != null)
          Expanded(
            child: Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(LucideIcons.alertCircle,
                      size: 48, color: colors.error),
                  const SizedBox(height: 12),
                  Text(
                    'Erreur de chargement',
                    style: textTheme.titleMedium,
                  ),
                  const SizedBox(height: 8),
                  TextButton(
                    onPressed: () => articleProvider.fetchArticles(),
                    child: const Text('Réessayer'),
                  ),
                ],
              ),
            ),
          )
        // List
        else
          Expanded(
            child: filteredArticles.isEmpty
                ? Center(
                    child: Text(
                      _searchQuery.isNotEmpty
                          ? 'Aucun résultat pour "$_searchQuery"'
                          : 'Aucune ressource disponible',
                      style: textTheme.bodyLarge?.copyWith(
                          color: colors.onSurface.withOpacity(0.5)),
                    ),
                  )
                : RefreshIndicator(
                    onRefresh: () => articleProvider.fetchArticles(),
                    child: ListView.separated(
                      padding: const EdgeInsets.symmetric(
                          horizontal: 24.0, vertical: 8.0),
                      itemCount: filteredArticles.length,
                      separatorBuilder: (context, index) =>
                          const SizedBox(height: 12),
                      itemBuilder: (context, index) {
                        final pub = filteredArticles[index];
                        final isPremium = pub['premium'] == true;
                        final dateStr = _formatDate(
                            pub['publishDate']?.toString());

                        return InkWell(
                          onTap: () {
                            if (isPremium && !_isPremiumUser) {
                              PaywallModal.show(context,
                                  item: PaywallItem(
                                      id: pub['id'].toString(),
                                      title: pub['title'] ?? '',
                                      accessType: AccessType.subscription),
                                  onSubscribe: () {
                                CheckoutModal.show(context,
                                    items: [
                                      CheckoutItem(
                                          id: 'sub',
                                          title: 'Abonnement',
                                          price: 9900)
                                    ],
                                    total: 9900,
                                    onClose: () {});
                              }, onPurchase: () {});
                            } else {
                              Navigator.of(context).push(MaterialPageRoute(
                                  builder: (ctx) => ArticleReaderScreen(
                                      article: ArticleReaderProps(
                                        id: pub['id'].toString(),
                                        title: pub['title'] ?? '',
                                        author: pub['author'] ?? '',
                                        date: dateStr,
                                        category: pub['category'] ?? '',
                                        isPremium: isPremium,
                                        content: pub['content'] ??
                                            pub['excerpt'] ??
                                            '',
                                      ),
                                      isSubscribed: _isPremiumUser,
                                      onClose: () => Navigator.pop(ctx),
                                      onPremiumRequired: () {})));
                            }
                          },
                          borderRadius: BorderRadius.circular(15),
                          child: Container(
                            padding: const EdgeInsets.all(16),
                            decoration: BoxDecoration(
                              color: Theme.of(context).cardColor,
                              borderRadius: BorderRadius.circular(15),
                              border: Border.all(
                                  color: Theme.of(context).dividerColor),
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
                                const SizedBox(width: 12),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Row(
                                        crossAxisAlignment:
                                            CrossAxisAlignment.start,
                                        children: [
                                          Expanded(
                                            child: Text(
                                              pub['title'] ?? '',
                                              style: textTheme.bodyLarge
                                                  ?.copyWith(
                                                      fontWeight:
                                                          FontWeight.w600),
                                            ),
                                          ),
                                          if (isPremium)
                                            Container(
                                              margin: const EdgeInsets.only(
                                                  left: 8),
                                              padding:
                                                  const EdgeInsets.symmetric(
                                                      horizontal: 8,
                                                      vertical: 4),
                                              decoration: BoxDecoration(
                                                color: Colors.amber
                                                    .withOpacity(0.1),
                                                borderRadius:
                                                    BorderRadius.circular(8),
                                              ),
                                              child: Row(
                                                mainAxisSize:
                                                    MainAxisSize.min,
                                                children: [
                                                  const Icon(
                                                      LucideIcons.crown,
                                                      size: 12,
                                                      color: Colors.amber),
                                                  const SizedBox(width: 4),
                                                  Text('Premium',
                                                      style: textTheme
                                                          .labelLarge
                                                          ?.copyWith(
                                                              color: Colors
                                                                  .amber,
                                                              fontWeight:
                                                                  FontWeight
                                                                      .w600)),
                                                ],
                                              ),
                                            ),
                                        ],
                                      ),
                                      const SizedBox(height: 4),
                                      Text(
                                        pub['excerpt'] ?? '',
                                        style: textTheme.bodyMedium?.copyWith(
                                            color: colors.onSurface
                                                .withOpacity(0.6)),
                                      ),
                                      const SizedBox(height: 8),
                                      Wrap(
                                        crossAxisAlignment:
                                            WrapCrossAlignment.center,
                                        spacing: 8,
                                        children: [
                                          Text(pub['author'] ?? '',
                                              style: textTheme.labelLarge
                                                  ?.copyWith(
                                                      color: colors.onSurface
                                                          .withOpacity(0.6))),
                                          Text('•',
                                              style: TextStyle(
                                                  color: colors.onSurface
                                                      .withOpacity(0.6))),
                                          Text(dateStr,
                                              style: textTheme.labelLarge
                                                  ?.copyWith(
                                                      color: colors.onSurface
                                                          .withOpacity(0.6))),
                                          Container(
                                            padding:
                                                const EdgeInsets.symmetric(
                                                    horizontal: 8,
                                                    vertical: 4),
                                            decoration: BoxDecoration(
                                              color: colors.onSurface
                                                  .withOpacity(0.05),
                                              borderRadius:
                                                  BorderRadius.circular(6),
                                            ),
                                            child: Text(
                                              pub['category'] ?? '',
                                              style: textTheme.labelLarge
                                                  ?.copyWith(
                                                      fontWeight:
                                                          FontWeight.w600,
                                                      color: colors.onSurface
                                                          .withOpacity(0.6)),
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
          ),
      ],
    );
  }
}
