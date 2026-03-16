import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../../contexts/resource_provider.dart';
import '../details/domain_detail_screen.dart';

class LibraryTab extends StatefulWidget {
  const LibraryTab({super.key});

  @override
  State<LibraryTab> createState() => _LibraryTabState();
}

class _LibraryTabState extends State<LibraryTab> {
  bool _isSearchFocused = false;
  final TextEditingController _searchController = TextEditingController();

  final List<String> _recentSearches = [
    'Code du travail',
    'CNPS prestations',
    'Contrats de travail',
  ];

  final List<String> _popularSearches = [
    'Congés payés',
    'Licenciement',
    'CDI',
    'Retraite CNPS',
    'Démission',
    'Accident travail',
  ];

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  IconData _getIconData(String? iconName) {
    switch (iconName) {
      case 'bookOpen': return LucideIcons.bookOpen;
      case 'shield': return LucideIcons.shield;
      case 'briefcase': return LucideIcons.briefcase;
      case 'scale': return LucideIcons.scale;
      case 'fileText': return LucideIcons.fileText;
      case 'fileCheck': return LucideIcons.fileCheck;
      case 'lightbulb': return LucideIcons.lightbulb;
      default: return LucideIcons.folder;
    }
  }

  Color _getColor(String? hexCode) {
    if (hexCode == null || !hexCode.startsWith('#')) return Colors.blue;
    try {
      return Color(int.parse(hexCode.replaceFirst('#', '0xFF')));
    } catch (_) {
      return Colors.blue;
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_isSearchFocused) {
      return _buildSearchOverlay(context);
    }
    return _buildMainContent(context);
  }

  Widget _buildMainContent(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final resourceProvider = context.watch<ResourceProvider>();
    final domains = resourceProvider.domains;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // Search Header
        Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Bibliothèque',
                style: textTheme.displayMedium,
              ),
              const SizedBox(height: 4),
              Text(
                'Recherchez dans nos documents juridiques',
                style: textTheme.bodyMedium?.copyWith(
                  color: colors.onSurface.withOpacity(0.6),
                ),
              ),
              const SizedBox(height: 16),
              GestureDetector(
                onTap: () => setState(() => _isSearchFocused = true),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                  decoration: BoxDecoration(
                    color: colors.onSurface.withOpacity(0.05),
                    borderRadius: BorderRadius.circular(10), // ios search bar style
                  ),
                  child: Row(
                    children: [
                      Icon(LucideIcons.search, size: 20, color: colors.onSurface.withOpacity(0.5)),
                      const SizedBox(width: 12),
                      Text(
                        'Rechercher un document...',
                        style: textTheme.bodyLarge?.copyWith(
                          color: colors.onSurface.withOpacity(0.5),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),

        // Grid Content
        Expanded(
          child: ListView(
            padding: const EdgeInsets.symmetric(horizontal: 24.0).copyWith(bottom: 24.0),
            children: [
              Text(
                'RESSOURCES JURIDIQUES',
                style: textTheme.labelLarge?.copyWith(
                  color: colors.onSurface.withOpacity(0.6),
                  fontWeight: FontWeight.w600,
                  letterSpacing: 0.5,
                ),
              ),
              const SizedBox(height: 12),
              GridView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: 2,
                  crossAxisSpacing: 12,
                  mainAxisSpacing: 12,
                  childAspectRatio: 0.85,
                ),
                itemCount: resourceProvider.isLoading ? 4 : domains.length,
                itemBuilder: (context, index) {
                  if (resourceProvider.isLoading) {
                    return Container(
                      decoration: BoxDecoration(
                        color: Theme.of(context).cardColor,
                        borderRadius: BorderRadius.circular(15),
                        border: Border.all(color: Theme.of(context).dividerColor),
                      ),
                      child: const Center(child: CircularProgressIndicator()),
                    );
                  }
                  
                  final domain = domains[index];
                  final Color pColor = _getColor(domain['color']);
                  final IconData pIcon = _getIconData(domain['icon']);
                  
                  return InkWell(
                    onTap: () {
                      final domainId = domain['slugId']?.toString() ?? domain['id']?.toString() ?? '';
                      Navigator.of(context).push(MaterialPageRoute(
                        builder: (ctx) => DomainDetailScreen(domainId: domainId),
                      ));
                    },
                    borderRadius: BorderRadius.circular(15),
                    child: Container(
                      decoration: BoxDecoration(
                        color: Theme.of(context).cardColor,
                        borderRadius: BorderRadius.circular(15),
                        border: Border.all(color: Theme.of(context).dividerColor),
                      ),
                      padding: const EdgeInsets.all(16),
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Container(
                            width:  48,
                            height: 48,
                            decoration: BoxDecoration(
                              color: pColor.withOpacity(0.1),
                              borderRadius: BorderRadius.circular(12),
                            ),
                            alignment: Alignment.center,
                            child: Icon(pIcon, color: pColor, size: 24),
                          ),
                          const SizedBox(height: 12),
                          Text(
                            domain['name'] ?? '',
                            style: textTheme.bodyLarge?.copyWith(fontWeight: FontWeight.w600, height: 1.2),
                            textAlign: TextAlign.center,
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                          ),
                          const SizedBox(height: 4),
                          Text(
                            domain['description'] ?? '',
                            style: textTheme.labelLarge?.copyWith(color: colors.onSurface.withOpacity(0.6), height: 1.2),
                            textAlign: TextAlign.center,
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                          ),
                          const Spacer(),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                            decoration: BoxDecoration(
                              color: pColor.withOpacity(0.1),
                              borderRadius: BorderRadius.circular(4),
                            ),
                            child: Text(
                              '${domain['resourceCount'] ?? 0} docs',
                              style: textTheme.labelLarge?.copyWith(
                                color: pColor,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildSearchOverlay(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      body: SafeArea(
        child: Column(
          children: [
            // Search Header
            Container(
              padding: const EdgeInsets.all(16.0),
              child: Row(
                children: [
                  Expanded(
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 16),
                      decoration: BoxDecoration(
                        color: colors.onSurface.withOpacity(0.05),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Row(
                        children: [
                          Icon(LucideIcons.search, size: 20, color: colors.primary),
                          const SizedBox(width: 12),
                          Expanded(
                            child: TextField(
                              controller: _searchController,
                              autofocus: true,
                              style: textTheme.bodyLarge,
                              decoration: InputDecoration(
                                hintText: 'Rechercher dans la bibliothèque...',
                                hintStyle: textTheme.bodyLarge?.copyWith(color: colors.onSurface.withOpacity(0.5)),
                                border: InputBorder.none,
                              ),
                              onChanged: (val) => setState(() {}),
                              onSubmitted: (_) => setState(() => _isSearchFocused = false),
                            ),
                          ),
                          if (_searchController.text.isNotEmpty)
                            GestureDetector(
                              onTap: () {
                                _searchController.clear();
                                setState(() {});
                              },
                              child: Container(
                                padding: const EdgeInsets.all(4),
                                decoration: BoxDecoration(
                                  color: colors.onSurface.withOpacity(0.1),
                                  shape: BoxShape.circle,
                                ),
                                child: Icon(LucideIcons.x, size: 12, color: colors.onSurface.withOpacity(0.6)),
                              ),
                            ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  TextButton(
                    onPressed: () {
                      _searchController.clear();
                      setState(() => _isSearchFocused = false);
                    },
                    child: Text(
                      'Annuler',
                      style: textTheme.bodyLarge?.copyWith(
                        color: colors.primary,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                ],
              ),
            ).animate().slideY(begin: -0.2, end: 0).fadeIn(),

            // Content
            Expanded(
              child: ListView(
                padding: const EdgeInsets.all(16),
                children: [
                  // Recent Searches
                  Text(
                    'RECHERCHES RÉCENTES',
                    style: textTheme.labelLarge?.copyWith(
                      color: colors.onSurface.withOpacity(0.6),
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                  const SizedBox(height: 12),
                  ..._recentSearches.map((item) => _buildListTile(icon: LucideIcons.bookOpen, title: item)),
                  
                  const SizedBox(height: 32),
                  
                  // Popular Searches
                  Text(
                    'RECHERCHES POPULAIRES',
                    style: textTheme.labelLarge?.copyWith(
                      color: colors.onSurface.withOpacity(0.6),
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                  const SizedBox(height: 12),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: _popularSearches.map((term) => ActionChip(
                      label: Text(term),
                      backgroundColor: colors.onSurface.withOpacity(0.05),
                      labelStyle: textTheme.bodyMedium?.copyWith(fontWeight: FontWeight.w600),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(32)),
                      side: BorderSide.none,
                      onPressed: () {
                         _searchController.text = term;
                         setState(() => _isSearchFocused = false);
                      },
                    )).toList(),
                  ),
                ],
              ).animate().slideY(begin: 0.1, end: 0, delay: 100.ms).fadeIn(),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildListTile({required IconData icon, required String title}) {
    return InkWell(
      onTap: () {
        _searchController.text = title;
        setState(() => _isSearchFocused = false);
      },
      borderRadius: BorderRadius.circular(16),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
        child: Row(
          children: [
            Container(
              width: 40,
              height: 40,
              decoration: BoxDecoration(
                color: Theme.of(context).colorScheme.onSurface.withOpacity(0.05),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(icon, color: Theme.of(context).colorScheme.onSurface),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Text(
                title,
                style: Theme.of(context).textTheme.bodyLarge,
              ),
            ),
            Icon(LucideIcons.chevronRight, size: 20, color: Theme.of(context).colorScheme.onSurface.withOpacity(0.5)),
          ],
        ),
      ),
    );
  }
}
