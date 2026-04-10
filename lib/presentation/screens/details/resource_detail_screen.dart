import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../readers/immersive_reader.dart';
import '../modals/paywall_modal.dart';
import '../modals/checkout_modal.dart';

class ResourceDetailScreen extends StatefulWidget {
  final String id;

  const ResourceDetailScreen({super.key, required this.id});

  @override
  State<ResourceDetailScreen> createState() => _ResourceDetailScreenState();
}

class _ResourceDetailScreenState extends State<ResourceDetailScreen> {
  // Mock Data
  final Map<String, dynamic> _document = {
    'id': 'd1',
    'title': 'Le Guide Pratique du Droit Ivoirien',
    'type': 'Guide Universum',
    'provider': 'Socialeg',
    'date': 'Janvier 2025',
    'pages': 145,
    'description':
        'Un guide complet qui explique en termes simples et clairs les aspects fondamentaux du droit ivoirien. Idéal pour les étudiants, les entrepreneurs et les citoyens désireux de comprendre leurs droits et devoirs.',
    'summary': [
      'Introduction au système juridique ivoirien',
      'Le droit des personnes et de la famille',
      'Les fondamentaux du droit des obligations',
      'Créer et gérer son entreprise: aspects légaux',
      'Le droit du travail au quotidien'
    ],
    'tags': ['Guide', 'Général', 'Droit Ivoirien', '2025'],
    'pricing': 'subscription', // 'free', 'subscription', 'one-time'
    'price': null,
    'isPurchased': false,
  };

  void _handleAction() {
    if (_document['pricing'] == 'free' ||
        _document['pricing'] == 'subscription' ||
        _document['isPurchased'] == true) {
      if (_document['pricing'] == 'subscription' && !_document['isPurchased']) {
        PaywallModal.show(context,
            item: PaywallItem(
                id: _document['id'],
                title: _document['title'],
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
        Navigator.of(context).push(MaterialPageRoute(
            builder: (ctx) => ImmersiveReaderScreen(
                  document: ImmersiveReaderProps(
                    id: _document['id'],
                    title: _document['title'],
                    type: _document['type'],
                    pages: _document['pages'],
                    content: [
                      'Extrait du contenu pour ${_document['title']}...'
                    ],
                  ),
                  onClose: () => Navigator.pop(ctx),
                )));
      }
    } else if (_document['pricing'] == 'one-time' &&
        !_document['isPurchased']) {
      CheckoutModal.show(context,
          items: [
            CheckoutItem(
                id: _document['id'], title: _document['title'], price: 5000)
          ],
          total: 5000,
          onClose: () {});
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isPremium = _document['pricing'] != 'free';

    return Scaffold(
      backgroundColor: theme.scaffoldBackgroundColor,
      appBar: AppBar(
        backgroundColor: theme.scaffoldBackgroundColor,
        elevation: 0,
        leading: IconButton(
          icon: Icon(LucideIcons.arrowLeft, color: theme.iconTheme.color),
          onPressed: () => Navigator.pop(context),
        ),
        actions: [
          IconButton(
            icon: Icon(LucideIcons.bookmarkPlus, color: theme.iconTheme.color),
            onPressed: () {},
          )
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.only(bottom: 120),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header Image/Color block
            Container(
              height: 200,
              width: double.infinity,
              margin: const EdgeInsets.symmetric(horizontal: 24),
              decoration: BoxDecoration(
                  gradient: LinearGradient(
                    colors: [
                      theme.primaryColor.withOpacity(0.8),
                      theme.primaryColor
                    ],
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                  ),
                  borderRadius: BorderRadius.circular(24),
                  boxShadow: [
                    BoxShadow(
                        color: theme.primaryColor.withOpacity(0.3),
                        blurRadius: 20,
                        offset: const Offset(0, 10))
                  ]),
              child: Stack(
                children: [
                  Positioned(
                    top: 24,
                    left: 24,
                    child: Container(
                      padding: const EdgeInsets.symmetric(
                          horizontal: 12, vertical: 6),
                      decoration: BoxDecoration(
                          color: Colors.white.withOpacity(0.2),
                          borderRadius: BorderRadius.circular(20)),
                      child: Text(_document['type'].toUpperCase(),
                          style: const TextStyle(
                              color: Colors.white,
                              fontWeight: FontWeight.bold,
                              fontSize: 10)),
                    ),
                  ),
                  Positioned(
                    bottom: 24,
                    left: 24,
                    right: 24,
                    child: Text(
                      _document['title'],
                      style: const TextStyle(
                          color: Colors.white,
                          fontSize: 24,
                          fontWeight: FontWeight.bold,
                          height: 1.2),
                    ),
                  )
                ],
              ),
            ),

            const SizedBox(height: 24),

            // Meta Row
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              child: Row(
                children: [
                  _buildMetaIcon(
                      LucideIcons.building, _document['provider'], theme),
                  const SizedBox(width: 16),
                  _buildMetaIcon(
                      LucideIcons.calendar, _document['date'], theme),
                  const SizedBox(width: 16),
                  _buildMetaIcon(LucideIcons.fileText,
                      "${_document['pages']} pages", theme),
                ],
              ),
            ),

            const SizedBox(height: 24),

            // Description
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text("À propos de ce document",
                      style: theme.textTheme.titleMedium
                          ?.copyWith(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 8),
                  Text(_document['description'],
                      style: theme.textTheme.bodyMedium?.copyWith(
                          color: theme.colorScheme.onSurfaceVariant,
                          height: 1.5)),
                ],
              ),
            ),

            const SizedBox(height: 24),

            // Summary
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              child: Container(
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: theme.colorScheme.surfaceContainerHighest
                      .withOpacity(0.3),
                  borderRadius: BorderRadius.circular(24),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text("Sommaire",
                        style: theme.textTheme.titleMedium
                            ?.copyWith(fontWeight: FontWeight.bold)),
                    const SizedBox(height: 16),
                    ..._document['summary'].map((item) => Padding(
                          padding: const EdgeInsets.only(bottom: 12),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Icon(LucideIcons.checkCircle2,
                                  size: 16, color: theme.primaryColor),
                              const SizedBox(width: 12),
                              Expanded(
                                  child: Text(item,
                                      style: theme.textTheme.bodyMedium)),
                            ],
                          ),
                        ))
                  ],
                ),
              ),
            ),

            const SizedBox(height: 24),

            // Tags
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              child: Wrap(
                spacing: 8,
                runSpacing: 8,
                children: _document['tags']
                    .map<Widget>((tag) => Container(
                          padding: const EdgeInsets.symmetric(
                              horizontal: 12, vertical: 6),
                          decoration: BoxDecoration(
                            border: Border.all(color: theme.dividerColor),
                            borderRadius: BorderRadius.circular(20),
                          ),
                          child: Text(tag,
                              style: theme.textTheme.bodySmall?.copyWith(
                                  color: theme.colorScheme.onSurfaceVariant)),
                        ))
                    .toList(),
              ),
            ),
          ],
        ),
      ),
      bottomSheet: SafeArea(
        child: Container(
          padding: const EdgeInsets.fromLTRB(24, 12, 24, 12),
          decoration:
              BoxDecoration(color: theme.scaffoldBackgroundColor, boxShadow: [
            BoxShadow(
                color: Colors.black.withOpacity(0.05),
                blurRadius: 20,
                offset: const Offset(0, -5))
          ]),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              if (isPremium && !_document['isPurchased']) ...[
                Expanded(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text("Document Premium",
                          style: theme.textTheme.labelMedium?.copyWith(
                              color: theme.primaryColor,
                              fontWeight: FontWeight.bold)),
                      if (_document['pricing'] == 'subscription')
                        Text("Compris dans l'abonnement",
                            style: theme.textTheme.titleMedium
                                ?.copyWith(fontWeight: FontWeight.bold))
                      else if (_document['price'] != null)
                        Text("${_document['price']} FCFA",
                            style: theme.textTheme.titleMedium
                                ?.copyWith(fontWeight: FontWeight.bold))
                      else
                        Text("Prix à définir",
                            style: theme.textTheme.titleMedium?.copyWith(
                                fontWeight: FontWeight.bold,
                                color: theme.colorScheme.onSurfaceVariant)),
                    ],
                  ),
                ),
                const SizedBox(width: 12),
              ],
              Expanded(
                child: ElevatedButton(
                  onPressed: _handleAction,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: theme.primaryColor,
                    foregroundColor: Colors.white,
                    padding: const EdgeInsets.symmetric(vertical: 14),
                    shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(16)),
                    elevation: 0,
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(
                          (!isPremium || _document['isPurchased'] == true)
                              ? LucideIcons.bookOpen
                              : LucideIcons.lock,
                          size: 18),
                      const SizedBox(width: 8),
                      Text(
                          (!isPremium || _document['isPurchased'] == true)
                              ? "Lire"
                              : (_document['pricing'] == 'subscription'
                                  ? "S'abonner"
                                  : "Acheter"),
                          style: const TextStyle(
                              fontWeight: FontWeight.bold, fontSize: 16)),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMetaIcon(IconData icon, String text, ThemeData theme) {
    return Row(
      children: [
        Icon(icon, size: 16, color: theme.colorScheme.onSurfaceVariant),
        const SizedBox(width: 6),
        Text(text,
            style: theme.textTheme.bodySmall
                ?.copyWith(color: theme.colorScheme.onSurfaceVariant)),
      ],
    );
  }
}
