import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../contexts/resource_provider.dart';
import '../../../contexts/legal_resource_provider.dart';
import '../legal/legal_domain_screen.dart';
import '../../../core/models/legal_models.dart';
import '../legal/legal_document_details_screen.dart';
import '../../../contexts/auth_provider.dart';
import '../../components/skeletons.dart';

class LegalResourcesTab extends StatefulWidget {
  const LegalResourcesTab({super.key});

  @override
  State<LegalResourcesTab> createState() => _LegalResourcesTabState();
}

class _LegalResourcesTabState extends State<LegalResourcesTab> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      // Fetch some recent documents from the API without a specific domain
      context.read<LegalResourceProvider>().loadDocuments(domainSlug: null);
    });
  }

  List<LegalDocument> _getRecentDocuments() {
    final provider = context.watch<LegalResourceProvider>();
    if (provider.documents.isEmpty) return [];

    // Sort logic assuming higher ID means more recent if no date is available
    final sortedDocs = List<LegalDocument>.from(provider.documents)
      ..sort((a, b) {
        if (a.lastRevisionDate != null && b.lastRevisionDate != null) {
          return b.lastRevisionDate!.compareTo(a.lastRevisionDate!);
        }
        return (b.id).compareTo(a.id);
      });

    return sortedDocs.take(5).toList();
  }

  Color _getColor(String? hexCode) {
    if (hexCode == null || !hexCode.startsWith('#')) return Colors.blue;
    try {
      return Color(int.parse(hexCode.replaceFirst('#', '0xFF')));
    } catch (_) {
      return Colors.blue;
    }
  }

  IconData _getIconData(String? iconName) {
    switch (iconName) {
      case 'bookOpen':
        return LucideIcons.bookOpen;
      case 'shield':
        return LucideIcons.shield;
      case 'briefcase':
        return LucideIcons.briefcase;
      case 'scale':
        return LucideIcons.scale;
      default:
        return LucideIcons.folder;
    }
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final rProvider = context.watch<ResourceProvider>();
    final lProvider = context.watch<LegalResourceProvider>();

    final domains = rProvider.domains;
    final recentDocuments = _getRecentDocuments();

    return RefreshIndicator(
      onRefresh: () async {
        await rProvider.fetchDomains();
        await lProvider.loadDocuments(domainSlug: null);
      },
      color: colors.primary,
      backgroundColor: colors.surface,
      child: CustomScrollView(
        physics: const BouncingScrollPhysics(parent: AlwaysScrollableScrollPhysics()),
        slivers: [
          // Header Modern
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(24.0, 24.0, 24.0, 16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Ressources',
                    style: textTheme.displayMedium?.copyWith(
                      fontWeight: FontWeight.w900,
                      letterSpacing: -0.5,
                    ),
                  )
                      .animate()
                      .fadeIn(duration: 400.ms)
                      .slideX(begin: -0.1, end: 0),
                  const SizedBox(height: 8),
                  Text(
                    'Votre bibliothèque exhaustive de textes légaux et codes.',
                    style: textTheme.bodyLarge?.copyWith(
                      color: colors.onSurface.withOpacity(0.6),
                      height: 1.4,
                    ),
                  ).animate().fadeIn(delay: 100.ms).slideX(begin: -0.1, end: 0),
                ],
              ),
            ),
          ),
  
          // Domains (Categories) Section
          SliverToBoxAdapter(
            child: Padding(
              padding:
                  const EdgeInsets.symmetric(horizontal: 24.0, vertical: 16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Parcourir par thématique',
                    style: textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.w800,
                    ),
                  ).animate().fadeIn(delay: 150.ms),
                  const SizedBox(height: 16),
                  if (rProvider.isLoading)
                    ListView.separated(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      itemCount: 4,
                      separatorBuilder: (context, index) => const SizedBox(height: 12),
                      itemBuilder: (context, index) => const ResourceCardSkeleton(),
                    )
                  else
                    ListView.separated(
                      shrinkWrap: true,
                      physics: const NeverScrollableScrollPhysics(),
                      itemCount: domains.length,
                      separatorBuilder: (context, index) =>
                          const SizedBox(height: 12),
                      itemBuilder: (context, index) {
                        final domain = domains[index];
                        return _buildDomainCard(context, domain, index);
                      },
                    ),
                ],
              ),
            ),
          ),
  
          // Recent Documents Section
          if (lProvider.isLoading)
            SliverPadding(
              padding: const EdgeInsets.all(24),
              sliver: SliverList(
                delegate: SliverChildBuilderDelegate(
                  (context, index) => const Padding(
                    padding: EdgeInsets.only(bottom: 12),
                    child: ResourceCardSkeleton(),
                  ),
                  childCount: 3,
                ),
              ),
            )
          else if (recentDocuments.isNotEmpty)
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(24.0, 32.0, 24.0, 16.0),
                child: Text(
                  'Textes récemment mis à jour',
                  style: textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.w800,
                  ),
                ).animate().fadeIn(delay: 200.ms),
              ),
            ),
  
          if (recentDocuments.isNotEmpty)
            SliverPadding(
              padding: const EdgeInsets.symmetric(horizontal: 24.0),
              sliver: SliverList(
                delegate: SliverChildBuilderDelegate(
                  (context, index) {
                    final doc = recentDocuments[index];
                    return Padding(
                      padding: const EdgeInsets.only(bottom: 12.0),
                      child: _buildRecentDocumentCard(context, doc, index),
                    );
                  },
                  childCount: recentDocuments.length,
                ),
              ),
            ),
  
          const SliverPadding(padding: EdgeInsets.only(bottom: 40)),
        ],
      ),
    );
  }

  Widget _buildDomainCard(BuildContext context, dynamic domain, int index) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final pColor = _getColor(domain['color']);
    final iconData = _getIconData(domain['icon']);

    return GestureDetector(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (context) => LegalDomainScreen(domain: domain),
          ),
        );
      },
      child: Container(
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: BorderRadius.circular(24),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.06),
              blurRadius: 20,
              offset: const Offset(0, 10),
            ),
          ],
        ),
        padding: const EdgeInsets.all(20),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Container(
              width: 56,
              height: 56,
              decoration: BoxDecoration(
                color: pColor.withOpacity(0.1),
                borderRadius: BorderRadius.circular(16),
              ),
              alignment: Alignment.center,
              child: Icon(iconData, size: 26, color: pColor),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    domain['name'] ?? '',
                    style: textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '${domain['resourceCount'] ?? 0} contenus disponibles',
                    style: textTheme.bodySmall?.copyWith(
                      color: colors.onSurface.withOpacity(0.6),
                      height: 1.3,
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                ],
              ),
            ),
            const SizedBox(width: 8),
            Icon(LucideIcons.chevronRight,
                color: colors.onSurface.withOpacity(0.2)),
          ],
        ),
      ),
    )
        .animate()
        .fadeIn(delay: Duration(milliseconds: 150 + (index * 50)))
        .slideY(begin: 0.1, end: 0);
  }

  Widget _buildRecentDocumentCard(
      BuildContext context, LegalDocument doc, int index) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    // Default color since we don't have the domain mapped here purely from the document
    final docColor = Theme.of(context).primaryColor;
    final auth = context.read<AuthStateProvider>();
    final isLocked = doc.isPremium && !auth.isSubscribed;

    return GestureDetector(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (context) =>
                LegalDocumentDetailsScreen(document: doc),
          ),
        );
      },
      behavior: HitTestBehavior.opaque,
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: BorderRadius.circular(16),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.04),
              blurRadius: 15,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                color: docColor.withOpacity(0.1),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(
                isLocked
                    ? LucideIcons.lock
                    : (doc.type == 'CODE'
                        ? LucideIcons.bookOpen
                        : LucideIcons.fileText),
                color: isLocked ? colors.onSurface.withOpacity(0.3) : docColor,
                size: 24,
              ),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                    decoration: BoxDecoration(
                      color: colors.onSurface.withOpacity(0.05),
                      borderRadius: BorderRadius.circular(4),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(
                          (doc.type ?? 'DOCUMENT').toUpperCase(),
                          style: textTheme.labelSmall?.copyWith(
                            color: colors.onSurface.withOpacity(0.6),
                            fontWeight: FontWeight.w800,
                            letterSpacing: 0.5,
                            fontSize: 9,
                          ),
                        ),
                        if (doc.isPremium)
                          Icon(LucideIcons.crown,
                              size: 14, color: colors.primary),
                      ],
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    doc.title,
                    style: textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.w700,
                      height: 1.2,
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    )
        .animate()
        .fadeIn(delay: Duration(milliseconds: 200 + (index * 50)))
        .slideY(begin: 0.1, end: 0);
  }
}
