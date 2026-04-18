import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../contexts/legal_resource_provider.dart';
import '../../../contexts/resource_provider.dart';
import '../../../core/models/legal_models.dart';
import '../legal/legal_document_details_screen.dart';
import '../modals/paywall_modal.dart';
import '../modals/checkout_modal.dart';

class LegalResourcesTab extends StatefulWidget {
  const LegalResourcesTab({super.key});

  @override
  State<LegalResourcesTab> createState() => _LegalResourcesTabState();
}

class _LegalResourcesTabState extends State<LegalResourcesTab> {
  String _searchQuery = '';
  String _selectedCategory = 'all';

  final Map<String, dynamic> _categoryThemes = {
    'CODE': {'label': 'Codes', 'icon': LucideIcons.bookOpen, 'color': Colors.amber},
    'LAW': {'label': 'Lois', 'icon': LucideIcons.fileText, 'color': Colors.blue},
    'DECREE': {'label': 'Décrets', 'icon': LucideIcons.scale, 'color': Colors.purple},
    'CONVENTION': {'label': 'Conventions', 'icon': LucideIcons.briefcase, 'color': Colors.green},
  };

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final legalProvider = context.read<LegalResourceProvider>();
    if (legalProvider.documents.isEmpty && !legalProvider.isLoading) {
      Future.microtask(() => legalProvider.loadDocuments());
    }
  }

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
    final resourceProvider = context.watch<ResourceProvider>();
    final legalProvider = context.watch<LegalResourceProvider>();

    final selectedDomainId = resourceProvider.selectedLegalDomainId;
    
    // If no domain is selected, show the domain selection view (Overview)
    if (selectedDomainId == null) {
      return _buildDomainsOverview(context, resourceProvider, colors, textTheme);
    }

    // If a domain is selected, show the documents view
    return _buildDocumentsView(context, resourceProvider, legalProvider, colors, textTheme);
  }

  Widget _buildDomainsOverview(BuildContext context, ResourceProvider provider, ColorScheme colors, TextTheme textTheme) {
    if (provider.isLoading) return const Center(child: CircularProgressIndicator());

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Ressources juridiques', style: textTheme.displayMedium)
                  .animate().fadeIn(duration: 400.ms).slideX(begin: -0.1, end: 0),
              const SizedBox(height: 8),
              Text('Sélectionnez un domaine pour consulter les textes officiels.', 
                style: textTheme.bodyLarge?.copyWith(color: colors.onSurface.withOpacity(0.6)))
                  .animate().fadeIn(delay: 100.ms).slideX(begin: -0.1, end: 0),
            ],
          ),
        ),
        Expanded(
          child: ListView.separated(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
            itemCount: provider.domains.length,
            separatorBuilder: (_, __) => const SizedBox(height: 16),
            itemBuilder: (context, index) {
              final domain = provider.domains[index];
              return _buildDomainLargeCard(context, domain, provider)
                  .animate()
                  .fadeIn(delay: Duration(milliseconds: 150 + (index * 50)))
                  .slideY(begin: 0.1, end: 0);
            },
          ),
        ),
      ],
    );
  }

  Widget _buildDomainLargeCard(BuildContext context, dynamic domain, ResourceProvider provider) {
    final textTheme = Theme.of(context).textTheme;
    final colors = Theme.of(context).colorScheme;
    final pColor = _getColor(domain['color']);
    
    return InkWell(
      onTap: () => provider.setSelectedLegalDomain(domain['slugId'] ?? domain['id'].toString()),
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Theme.of(context).dividerColor),
        ),
        child: Row(
          children: [
            Container(
              width: 56, height: 56,
              decoration: BoxDecoration(
                color: pColor.withOpacity(0.1),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Icon(_getIconData(domain['icon']), color: pColor, size: 28),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(domain['name'] ?? '', style: textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold)),
                  const SizedBox(height: 4),
                  Text(domain['description'] ?? '', 
                    style: textTheme.bodySmall?.copyWith(color: colors.onSurface.withOpacity(0.6)),
                    maxLines: 2, overflow: TextOverflow.ellipsis),
                ],
              ),
            ),
            Icon(LucideIcons.chevronRight, color: colors.onSurface.withOpacity(0.3)),
          ],
        ),
      ),
    );
  }

  Widget _buildDocumentsView(BuildContext context, ResourceProvider rProvider, LegalResourceProvider lProvider, ColorScheme colors, TextTheme textTheme) {
    final domain = rProvider.domains.firstWhere(
      (d) => (d['slugId'] ?? d['id'].toString()) == rProvider.selectedLegalDomainId,
      orElse: () => null
    );

    if (domain == null) return const Center(child: Text("Domaine introuvable"));

    final allDocs = lProvider.documents;
    final filteredDocs = _selectedCategory == 'all'
        ? allDocs
        : allDocs.where((d) => d.type == _selectedCategory).toList();

    final pColor = _getColor(domain['color']);

    return Column(
      children: [
        // Immersive Domain Header
        Container(
          padding: const EdgeInsets.only(top: 16, bottom: 24, left: 16, right: 24),
          decoration: BoxDecoration(
            color: Theme.of(context).cardColor,
            border: Border(bottom: BorderSide(color: Theme.of(context).dividerColor.withOpacity(0.5))),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  IconButton(
                    icon: const Icon(LucideIcons.arrowLeft),
                    onPressed: () => rProvider.setSelectedLegalDomain(null),
                    style: IconButton.styleFrom(
                      backgroundColor: colors.onSurface.withOpacity(0.05),
                    ),
                  ),
                  const Spacer(),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    decoration: BoxDecoration(
                      color: pColor.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Row(
                      children: [
                        Icon(_getIconData(domain['icon']), size: 14, color: pColor),
                        const SizedBox(width: 6),
                        Text('Domaine juridique', style: textTheme.labelSmall?.copyWith(color: pColor, fontWeight: FontWeight.bold)),
                      ],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              Padding(
                padding: const EdgeInsets.only(left: 8.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(domain['name'], style: textTheme.displaySmall?.copyWith(fontWeight: FontWeight.bold, fontSize: 24)),
                    const SizedBox(height: 4),
                    Text('${allDocs.length} textes officiels disponibles', 
                      style: textTheme.bodyMedium?.copyWith(color: colors.onSurface.withOpacity(0.5))),
                  ],
                ),
              ),
            ],
          ),
        ).animate().fadeIn(duration: 400.ms).slideY(begin: -0.1, end: 0),

        // Categories selector
        Container(
          height: 52,
          margin: const EdgeInsets.symmetric(vertical: 8),
          child: ListView(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 24),
            children: [
              _buildCategoryPill('all', 'Tous', null, allDocs.length, Theme.of(context)),
              ..._categoryThemes.entries.map((e) {
                final count = allDocs.where((d) => d.type == e.key).length;
                return _buildCategoryPill(e.key, e.value['label'], e.value['icon'], count, Theme.of(context));
              })
            ],
          ),
        ),

        // Documents list
        Expanded(
          child: lProvider.isLoading && allDocs.isEmpty
            ? const Center(child: CircularProgressIndicator())
            : filteredDocs.isEmpty 
              ? Center(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(LucideIcons.folderOpen, size: 48, color: colors.onSurface.withOpacity(0.2)),
                      const SizedBox(height: 16),
                      Text("Aucun document trouvé", 
                        style: textTheme.bodyLarge?.copyWith(color: colors.onSurface.withOpacity(0.4))),
                    ],
                  )
                )
              : ListView.separated(
                  padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                  itemCount: filteredDocs.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 16),
                  itemBuilder: (context, index) {
                    final doc = filteredDocs[index];
                    return _buildDocumentCard(context, doc, textTheme, colors)
                        .animate(delay: (index * 50).ms)
                        .fadeIn(duration: 400.ms)
                        .slideY(begin: 0.1, end: 0, curve: Curves.easeOut);
                  },
                ),
        ),
      ],
    );
  }

  Widget _buildDocumentCard(BuildContext context, LegalDocument doc, TextTheme textTheme, ColorScheme colors) {
    final theme = _categoryThemes[doc.type];
    final pColor = theme?['color'] as Color? ?? colors.primary;
    
    return InkWell(
      onTap: () {
        Navigator.of(context).push(MaterialPageRoute(
          builder: (ctx) => LegalDocumentDetailsScreen(document: doc),
        ));
      },
      borderRadius: BorderRadius.circular(20),
      child: Container(
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: Theme.of(context).dividerColor.withOpacity(0.5)),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.03),
              blurRadius: 10,
              offset: const Offset(0, 4),
            ),
          ],
        ),
        clipBehavior: Clip.antiAlias,
        child: IntrinsicHeight(
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              // Left Accent Bar
              Container(
                width: 6,
                color: pColor,
              ),
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Header: Category & Status
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                            decoration: BoxDecoration(
                              color: pColor.withOpacity(0.1),
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Row(
                              children: [
                                Icon(theme?['icon'] ?? LucideIcons.fileText, size: 14, color: pColor),
                                const SizedBox(width: 6),
                                Text(
                                  (theme?['label'] ?? doc.type).toUpperCase(),
                                  style: textTheme.labelSmall?.copyWith(
                                    color: pColor,
                                    fontWeight: FontWeight.bold,
                                    letterSpacing: 0.5,
                                  ),
                                ),
                              ],
                            ),
                          ),
                          _buildStatusChip(doc.status, textTheme, colors),
                        ],
                      ),
                      const SizedBox(height: 16),
                      
                      // Title
                      Text(
                        doc.title,
                        style: textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.bold,
                          height: 1.3,
                          fontSize: 18,
                        ),
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                      ),
                      const SizedBox(height: 12),
                      
                      // Metadata: Source
                      if (doc.officialSource != null)
                        Row(
                          children: [
                            Icon(LucideIcons.landmark, size: 14, color: colors.onSurface.withOpacity(0.4)),
                            const SizedBox(width: 8),
                            Expanded(
                              child: Text(
                                doc.officialSource!,
                                style: textTheme.bodySmall?.copyWith(
                                  color: colors.onSurface.withOpacity(0.5),
                                  fontStyle: FontStyle.italic,
                                ),
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                          ],
                        ),
                      
                      const SizedBox(height: 20),
                      const Spacer(),
                      
                      // Footer: Last Revision & Action Hint
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                "DERNIÈRE RÉVISION",
                                style: textTheme.labelSmall?.copyWith(
                                  color: colors.onSurface.withOpacity(0.3),
                                  fontSize: 9,
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                              Text(
                                _formatDate(doc.lastRevisionDate?.toIso8601String()),
                                style: textTheme.bodySmall?.copyWith(
                                  color: colors.onSurface.withOpacity(0.6),
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            ],
                          ),
                          Container(
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                              color: colors.primary.withOpacity(0.1),
                              shape: BoxShape.circle,
                            ),
                            child: Icon(LucideIcons.arrowRight, size: 16, color: colors.primary),
                          ),
                        ],
                      ),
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

  Widget _buildStatusChip(String status, TextTheme textTheme, ColorScheme colors) {
    final bool isPublished = status == 'PUBLISHED';
    final Color statusColor = isPublished ? Colors.green : Colors.orange;
    
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: statusColor.withOpacity(0.1),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: statusColor.withOpacity(0.2)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 6,
            height: 6,
            decoration: BoxDecoration(
              color: statusColor,
              shape: BoxShape.circle,
            ),
          ).animate(onPlay: (controller) => controller.repeat())
           .fade(duration: 800.ms, begin: 0.3, end: 1.0)
           .then()
           .fade(duration: 800.ms, begin: 1.0, end: 0.3),
          const SizedBox(width: 6),
          Text(
            isPublished ? "Disponible" : "À venir",
            style: textTheme.labelSmall?.copyWith(
              color: statusColor,
              fontWeight: FontWeight.bold,
              fontSize: 10,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildCategoryPill(String id, String label, IconData? icon, int count, ThemeData theme) {
    bool isSelected = _selectedCategory == id;
    final colors = theme.colorScheme;
    return Padding(
      padding: const EdgeInsets.only(right: 8),
      child: InkWell(
        onTap: () => setState(() => _selectedCategory = id),
        borderRadius: BorderRadius.circular(20),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
          decoration: BoxDecoration(
            color: isSelected ? theme.primaryColor : colors.surfaceContainerHighest.withOpacity(0.5),
            borderRadius: BorderRadius.circular(20),
          ),
          child: Row(
            children: [
              if (icon != null) ...[
                Icon(icon, size: 16, color: isSelected ? Colors.white : theme.iconTheme.color),
                const SizedBox(width: 4),
              ],
              Text("$label ($count)", style: theme.textTheme.bodySmall?.copyWith(
                  fontWeight: FontWeight.bold,
                  color: isSelected ? Colors.white : colors.onSurface)),
            ],
          ),
        ),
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
