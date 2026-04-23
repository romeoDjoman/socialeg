import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../contexts/legal_resource_provider.dart';
import '../../../contexts/resource_provider.dart';
import '../../../contexts/auth_provider.dart';
import '../../../core/models/legal_models.dart';
import '../../../core/models/resource_model.dart';
import '../legal/legal_document_details_screen.dart';
import '../../components/premium_paywall.dart';

class LegalResourcesTab extends StatefulWidget {
  const LegalResourcesTab({super.key});

  @override
  State<LegalResourcesTab> createState() => _LegalResourcesTabState();
}

enum LegalResourcesView { domains, documents, resources }

class _LegalResourcesTabState extends State<LegalResourcesTab> {
  LegalResourcesView _currentView = LegalResourcesView.domains;
  dynamic _selectedDomain;
  LegalDocument? _selectedDocument;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final rProvider = context.watch<ResourceProvider>();
    final lProvider = context.watch<LegalResourceProvider>();

    // Sync with external triggers (e.g. from HomeTab)
    if (rProvider.selectedLegalDomainId == null && _currentView != LegalResourcesView.domains) {
      if (mounted) {
        Future.microtask(() => setState(() {
          _currentView = LegalResourcesView.domains;
          _selectedDomain = null;
          _selectedDocument = null;
        }));
      }
    }

    return Scaffold(
      backgroundColor: Colors.transparent,
      body: AnimatedSwitcher(
        duration: 300.ms,
        child: _buildCurrentView(context, rProvider, lProvider, colors),
      ),
    );
  }

  Widget _buildCurrentView(BuildContext context, ResourceProvider rProvider, LegalResourceProvider lProvider, ColorScheme colors) {
    final textTheme = Theme.of(context).textTheme;
    switch (_currentView) {
      case LegalResourcesView.domains:
        return _buildDomainsOverview(context, rProvider, colors, textTheme);
      case LegalResourcesView.documents:
        return _buildDocumentsOverview(context, lProvider, colors, textTheme);
      case LegalResourcesView.resources:
        return _buildResourcesOverview(context, lProvider, colors, textTheme);
    }
  }

  // ─── 1. DOMAINES JURIDIQUES ───────────────────────────────────────
  Widget _buildDomainsOverview(BuildContext context, ResourceProvider provider, ColorScheme colors, TextTheme textTheme) {
    if (provider.isLoading) return const Center(child: CircularProgressIndicator());

    return CustomScrollView(
      slivers: [
        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.all(24.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Domaines Juridiques', style: textTheme.displayMedium)
                    .animate().fadeIn(duration: 400.ms).slideX(begin: -0.1, end: 0),
                const SizedBox(height: 8),
                Text('Sélectionnez une thématique pour consulter les textes officiels.', 
                  style: textTheme.bodyLarge?.copyWith(color: colors.onSurface.withOpacity(0.6))),
              ],
            ),
          ),
        ),
        SliverPadding(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
          sliver: SliverList(
            delegate: SliverChildBuilderDelegate(
              (context, index) {
                final domain = provider.domains[index];
                return Padding(
                  padding: const EdgeInsets.only(bottom: 16),
                  child: _buildDomainPremiumCard(context, domain, provider, colors, textTheme)
                      .animate().fadeIn(delay: (index * 50).ms).slideY(begin: 0.1, end: 0),
                );
              },
              childCount: provider.domains.length,
            ),
          ),
        ),
        const SliverPadding(padding: EdgeInsets.only(bottom: 40)),
      ],
    );
  }

  Widget _buildDomainPremiumCard(BuildContext context, dynamic domain, ResourceProvider provider, ColorScheme colors, TextTheme textTheme) {
    final hexColor = domain['color'] ?? '#3b82f6';
    final pColor = _getColor(hexColor);
    final iconData = _getIconData(domain['icon']);

    return InkWell(
      onTap: () {
        final domainSlug = domain['slugId'];
        provider.setSelectedLegalDomain(domainSlug);
        setState(() {
          _selectedDomain = domain;
          _currentView = LegalResourcesView.documents;
        });
        context.read<LegalResourceProvider>().loadDocuments(domainSlug: domainSlug);
      },
      borderRadius: BorderRadius.circular(24),
      child: Container(
        height: 120,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(24),
          gradient: LinearGradient(
            colors: [pColor, pColor.withOpacity(0.7)],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
          boxShadow: [
            BoxShadow(color: pColor.withOpacity(0.3), blurRadius: 12, offset: const Offset(0, 6)),
          ],
        ),
        child: Stack(
          children: [
            Positioned(
              right: -20, bottom: -20,
              child: Icon(iconData, color: Colors.white.withOpacity(0.15), size: 100),
            ),
            Padding(
              padding: const EdgeInsets.all(24.0),
              child: Row(
                children: [
                  Container(
                    width: 52, height: 52,
                    decoration: BoxDecoration(color: Colors.white.withOpacity(0.2), borderRadius: BorderRadius.circular(16)),
                    child: Icon(iconData, color: Colors.white, size: 28),
                  ),
                  const SizedBox(width: 20),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text(domain['name'] ?? '', style: textTheme.titleLarge?.copyWith(color: Colors.white, fontWeight: FontWeight.bold)),
                        Text('${domain['resourceCount'] ?? 0} contenus disponibles', 
                          style: textTheme.bodySmall?.copyWith(color: Colors.white.withOpacity(0.8))),
                      ],
                    ),
                  ),
                  const Icon(LucideIcons.chevronRight, color: Colors.white70),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  // ─── 2. DOCUMENTS DU DOMAINE ─────────────────────────────────────
  Widget _buildDocumentsOverview(BuildContext context, LegalResourceProvider lProvider, ColorScheme colors, TextTheme textTheme) {
    final domain = _selectedDomain;
    final pColor = _getColor(domain['color']);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _buildHeader(context, 'Documents du domaine', domain['name'], pColor, () {
          context.read<ResourceProvider>().setSelectedLegalDomain(null);
          setState(() { 
            _currentView = LegalResourcesView.domains;
            _selectedDomain = null;
          });
        }),
        Expanded(
          child: lProvider.isLoading 
            ? const Center(child: CircularProgressIndicator())
            : lProvider.documents.isEmpty
              ? _buildEmptyState(colors, textTheme, "Aucun document trouvé")
              : ListView.separated(
                  padding: const EdgeInsets.all(24),
                  itemCount: lProvider.documents.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 16),
                  itemBuilder: (context, index) {
                    final doc = lProvider.documents[index];
                    return _buildDocumentCard(context, doc, pColor, textTheme)
                        .animate().fadeIn(delay: (index * 50).ms).slideX(begin: 0.05);
                  },
                ),
        ),
      ],
    );
  }

  Widget _buildDocumentCard(BuildContext context, LegalDocument doc, Color pColor, TextTheme textTheme) {
    return InkWell(
      onTap: () {
        setState(() {
          _selectedDocument = doc;
          _currentView = LegalResourcesView.resources;
        });
        context.read<LegalResourceProvider>().loadResources(documentId: doc.id);
      },
      borderRadius: BorderRadius.circular(20),
      child: Container(
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: pColor.withOpacity(0.2)),
        ),
        child: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(color: pColor.withOpacity(0.1), borderRadius: BorderRadius.circular(12)),
              child: Icon(doc.type == 'CODE' ? LucideIcons.book : LucideIcons.fileText, color: pColor, size: 24),
            ),
            const SizedBox(width: 16),
            Expanded(child: Text(doc.title, style: textTheme.titleMedium?.copyWith(fontWeight: FontWeight.bold))),
            const SizedBox(width: 8),
            Icon(LucideIcons.arrowRight, color: pColor.withOpacity(0.5), size: 18),
          ],
        ),
      ),
    );
  }

  // ─── 3. RESSOURCES DU DOCUMENT ───────────────────────────────────
  Widget _buildResourcesOverview(BuildContext context, LegalResourceProvider lProvider, ColorScheme colors, TextTheme textTheme) {
    final doc = _selectedDocument!;
    final pColor = _getColor(_selectedDomain['color']);

    return Column(
      children: [
        _buildHeader(context, 'Ressources du document', doc.title, pColor, () {
          setState(() { _currentView = LegalResourcesView.documents; });
        }),
        Expanded(
          child: lProvider.isLoading 
            ? const Center(child: CircularProgressIndicator())
            : lProvider.resources.isEmpty
              ? _buildEmptyState(colors, textTheme, "Aucune ressource pour ce document")
              : ListView.separated(
                  padding: const EdgeInsets.all(24),
                  itemCount: lProvider.resources.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 20),
                  itemBuilder: (context, index) {
                    final res = lProvider.resources[index];
                    return _buildResourcePremiumCard(context, res, pColor, textTheme, colors)
                        .animate().fadeIn(delay: (index * 50).ms).scale(begin: const Offset(0.98, 0.98));
                  },
                ),
        ),
      ],
    );
  }

  Widget _buildResourcePremiumCard(BuildContext context, ResourceModel res, Color pColor, TextTheme textTheme, ColorScheme colors) {
    final auth = context.read<AuthStateProvider>();
    final isLocked = res.isPremium && !auth.isSubscribed;

    return Container(
      decoration: BoxDecoration(
        color: Theme.of(context).cardColor,
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 10, offset: const Offset(0, 4)),
        ],
        border: Border.all(color: Theme.of(context).dividerColor.withOpacity(0.5)),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.all(20.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(color: pColor.withOpacity(0.1), borderRadius: BorderRadius.circular(8)),
                      child: Text(res.type.toUpperCase(), 
                        style: textTheme.labelSmall?.copyWith(color: pColor, fontWeight: FontWeight.bold, letterSpacing: 0.5)),
                    ),
                    // Premium Badge
                    if (res.isPremium)
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                        decoration: BoxDecoration(
                          color: colors.primary.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: Row(
                          children: [
                            Icon(LucideIcons.crown, size: 12, color: colors.primary),
                            const SizedBox(width: 4),
                            Text(
                              'PREMIUM',
                              style: textTheme.labelSmall?.copyWith(
                                color: colors.primary,
                                fontWeight: FontWeight.w900,
                                fontSize: 9,
                              ),
                            ),
                          ],
                        ),
                      )
                    else
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                        decoration: BoxDecoration(
                          color: Colors.green.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: Text(
                          'GRATUIT',
                          style: textTheme.labelSmall?.copyWith(
                            color: Colors.green,
                            fontWeight: FontWeight.w800,
                            fontSize: 9,
                          ),
                        ),
                      ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(res.title, style: textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold, height: 1.2)),
                const SizedBox(height: 6),
                Text(res.description ?? '', style: textTheme.bodyMedium?.copyWith(color: colors.onSurface.withOpacity(0.6)), 
                  maxLines: 2, overflow: TextOverflow.ellipsis),
              ],
            ),
          ),
          InkWell(
            onTap: () {
              if (isLocked) {
                showModalBottomSheet(
                  context: context,
                  isScrollControlled: true,
                  backgroundColor: Colors.transparent,
                  builder: (context) => Container(
                    height: MediaQuery.of(context).size.height * 0.7,
                    decoration: BoxDecoration(
                      color: Theme.of(context).scaffoldBackgroundColor,
                      borderRadius: const BorderRadius.vertical(top: Radius.circular(32)),
                    ),
                    child: const PremiumPaywall(),
                  ),
                );
              } else {
                Navigator.push(context, MaterialPageRoute(
                  builder: (ctx) => LegalDocumentDetailsScreen(document: _selectedDocument!),
                ));
              }
            },
            child: Container(
              padding: const EdgeInsets.symmetric(vertical: 16),
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: isLocked ? colors.onSurface.withOpacity(0.05) : pColor.withOpacity(0.05),
                border: Border(top: BorderSide(color: Theme.of(context).dividerColor.withOpacity(0.5))),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  if (isLocked) Icon(LucideIcons.lock, size: 16, color: colors.onSurface.withOpacity(0.3)),
                  if (isLocked) const SizedBox(width: 8),
                  Text(
                    isLocked ? "DÉVERROUILLER LE CONTENU" : "CONSULTER L'ÉLÉMENT", 
                    style: TextStyle(
                      color: isLocked ? colors.onSurface.withOpacity(0.4) : pColor, 
                      fontWeight: FontWeight.bold, 
                      letterSpacing: 1
                    )
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  // ─── HELPERS ───────────────────────────────────────────────────────
  Widget _buildHeader(BuildContext context, String title, String subtitle, Color pColor, VoidCallback onBack) {
    final textTheme = Theme.of(context).textTheme;
    final colors = Theme.of(context).colorScheme;
    return Container(
      padding: const EdgeInsets.only(top: 16, bottom: 24, left: 16, right: 24),
      decoration: BoxDecoration(
        color: Theme.of(context).cardColor,
        border: Border(bottom: BorderSide(color: Theme.of(context).dividerColor.withOpacity(0.5))),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          IconButton(
            icon: const Icon(LucideIcons.arrowLeft, size: 20),
            onPressed: onBack,
            style: IconButton.styleFrom(backgroundColor: colors.onSurface.withOpacity(0.05)),
          ),
          const SizedBox(height: 16),
          Padding(
            padding: const EdgeInsets.only(left: 8.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: textTheme.labelLarge?.copyWith(color: pColor, fontWeight: FontWeight.bold)),
                const SizedBox(height: 4),
                Text(subtitle, style: textTheme.displaySmall?.copyWith(fontWeight: FontWeight.bold, fontSize: 24)),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildEmptyState(ColorScheme colors, TextTheme textTheme, String message) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(LucideIcons.folderOpen, size: 48, color: colors.onSurface.withOpacity(0.1)),
          const SizedBox(height: 16),
          Text(message, style: textTheme.bodyLarge?.copyWith(color: colors.onSurface.withOpacity(0.3))),
        ],
      ),
    );
  }

  IconData _getIconData(String? iconName) {
    switch (iconName) {
      case 'bookOpen': return LucideIcons.bookOpen;
      case 'shield': return LucideIcons.shield;
      case 'briefcase': return LucideIcons.briefcase;
      case 'scale': return LucideIcons.scale;
      default: return LucideIcons.folder;
    }
  }

  Color _getColor(String? hexCode) {
    if (hexCode == null || !hexCode.startsWith('#')) return Colors.blue;
    try { return Color(int.parse(hexCode.replaceFirst('#', '0xFF'))); }
    catch (_) { return Colors.blue; }
  }
}
