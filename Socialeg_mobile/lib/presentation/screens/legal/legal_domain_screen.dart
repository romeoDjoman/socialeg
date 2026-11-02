import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../contexts/legal_resource_provider.dart';
import '../../../contexts/auth_provider.dart';
import '../../../core/models/legal_models.dart';
import '../../components/legal_document_card.dart';
import '../../components/skeletons.dart';

class LegalDomainScreen extends StatefulWidget {
  final Map<String, dynamic> domain;

  const LegalDomainScreen({
    super.key,
    required this.domain,
  });

  @override
  State<LegalDomainScreen> createState() => _LegalDomainScreenState();
}

class _LegalDomainScreenState extends State<LegalDomainScreen> {
  String _selectedCategory = 'TOUT';
  String _searchQuery = '';
  final TextEditingController _searchController = TextEditingController();
  final ScrollController _scrollController = ScrollController();
  final FocusNode _searchFocusNode = FocusNode();
  bool _isScrolled = false;

  String _formatDate(DateTime? date) {
    if (date == null) return '-';
    return '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}/${date.year}';
  }

  @override
  void initState() {
    super.initState();
    _scrollController.addListener(_onScroll);
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context
          .read<LegalResourceProvider>()
          .loadDocuments(domainSlug: widget.domain['slugId']);
    });
  }

  void _onScroll() {
    if (_scrollController.hasClients) {
      if (_scrollController.offset > 240 && !_isScrolled) {
        setState(() => _isScrolled = true);
      } else if (_scrollController.offset <= 240 && _isScrolled) {
        setState(() => _isScrolled = false);
      }
    }
  }

  @override
  void dispose() {
    _searchController.dispose();
    _scrollController.dispose();
    _searchFocusNode.dispose();
    _scrollController.removeListener(_onScroll);
    super.dispose();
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
      case 'shield-check':
        return LucideIcons.shieldCheck;
      default:
        return LucideIcons.folder;
    }
  }

  String _normalizeType(String? type) {
    if (type == null) return 'DOCUMENT';
    switch (type.toUpperCase()) {
      case 'DECRET':
      case 'DÉCRET':
      case 'DECREE':
        return 'DÉCRET';
      case 'ARRETE':
      case 'ARRÊTÉ':
        return 'ARRÊTÉ';
      case 'LOI':
        return 'LOI';
      case 'ORDONNANCE':
        return 'ORDONNANCE';
      case 'CODE':
        return 'CODE';
      case 'CONVENTION':
        return 'CONVENTION';
      default:
        return type.toUpperCase();
    }
  }

  List<String> _getCategories(List<LegalDocument> docs) {
    final Set<String> categories = {'TOUT'};
    for (var doc in docs) {
      if (doc.type.isNotEmpty) {
        categories.add(_normalizeType(doc.type));
      }
    }
    return categories.toList();
  }

  List<LegalDocument> _getFilteredDocuments(List<LegalDocument> docs) {
    var filtered = docs;
    if (_selectedCategory != 'TOUT') {
      filtered = filtered
          .where((doc) => _normalizeType(doc.type) == _selectedCategory)
          .toList();
    }
    if (_searchQuery.isNotEmpty) {
      final query = _searchQuery.toLowerCase();
      filtered = filtered
          .where((doc) =>
              doc.title.toLowerCase().contains(query) ||
              (doc.description != null &&
                  doc.description!.toLowerCase().contains(query)))
          .toList();
    }
    return filtered;
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final provider = context.watch<LegalResourceProvider>();

    final domainColor = colors.primary;
    final domainIcon = _getIconData(widget.domain['icon']);
    final domainName = widget.domain['name'] ?? 'Domaine';

    final categories = _getCategories(provider.documents);
    final filteredDocs = _getFilteredDocuments(provider.documents);

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      body: CustomScrollView(
        controller: _scrollController,
        physics: const BouncingScrollPhysics(),
        slivers: [
          SliverAppBar(
            pinned: true,
            scrolledUnderElevation: 4,
            backgroundColor: Theme.of(context).scaffoldBackgroundColor,
            elevation: _isScrolled ? 2 : 0,
            leadingWidth: 72,
            leading: Padding(
              padding: const EdgeInsets.only(left: 24.0, top: 8.0, bottom: 8.0),
              child: GestureDetector(
                onTap: () => Navigator.pop(context),
                child: Container(
                  decoration: BoxDecoration(
                    color: colors.surfaceContainerHighest.withOpacity(0.5),
                    shape: BoxShape.circle,
                  ),
                  child: Icon(LucideIcons.arrowLeft,
                      size: 20, color: colors.onSurface),
                ),
              ),
            ),
            actions: [
              AnimatedOpacity(
                opacity: _isScrolled ? 1.0 : 0.0,
                duration: const Duration(milliseconds: 200),
                child: _isScrolled
                    ? Padding(
                        padding: const EdgeInsets.only(right: 24.0),
                        child: GestureDetector(
                          onTap: () {
                            _scrollController.animateTo(0,
                                duration: const Duration(milliseconds: 300),
                                curve: Curves.easeOut);
                            Future.delayed(const Duration(milliseconds: 300),
                                () {
                              _searchFocusNode.requestFocus();
                            });
                          },
                          child: Container(
                            padding: const EdgeInsets.all(10),
                            decoration: BoxDecoration(
                              color: colors.primary.withOpacity(0.1),
                              shape: BoxShape.circle,
                            ),
                            child: Icon(LucideIcons.search,
                                size: 20, color: colors.primary),
                          ),
                        ),
                      )
                    : const SizedBox.shrink(),
              ),
            ],
          ),
          // Header Modern
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(24.0, 16.0, 24.0, 16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.center,
                    children: [
                      Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: domainColor.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(16),
                        ),
                        child: Icon(domainIcon, size: 28, color: domainColor),
                      ),
                      const SizedBox(width: 16),
                      Expanded(
                        child: Text(
                          domainName,
                          style: textTheme.displaySmall?.copyWith(
                            fontWeight: FontWeight.w900,
                            letterSpacing: -0.5,
                          ),
                        ),
                      ),
                    ],
                  )
                      .animate()
                      .fadeIn(duration: 400.ms)
                      .slideX(begin: -0.1, end: 0),
                  const SizedBox(height: 16),
                  Text(
                    'Explorez les textes légaux, codes et décrets liés à ce domaine.',
                    style: textTheme.bodyLarge?.copyWith(
                      color: Colors.grey[800],
                      height: 1.4,
                    ),
                  ).animate().fadeIn(delay: 100.ms).slideX(begin: -0.1, end: 0),
                  const SizedBox(height: 24),
                  Container(
                    decoration: BoxDecoration(
                      color: colors.onSurface.withValues(alpha: 0.04),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(
                          color: colors.onSurface.withValues(alpha: 0.08),
                          width: 1.5),
                    ),
                    child: TextField(
                      controller: _searchController,
                      focusNode: _searchFocusNode,
                      onChanged: (value) {
                        setState(() {
                          _searchQuery = value;
                        });
                      },
                      decoration: InputDecoration(
                        hintText: 'Rechercher dans ce domaine...',
                        hintStyle: textTheme.bodyLarge?.copyWith(
                          color: colors.onSurface.withValues(alpha: 0.5),
                          fontSize: 14.5,
                          fontWeight: FontWeight.w500,
                        ),
                        prefixIcon: Icon(LucideIcons.search,
                            color: colors.onSurface.withValues(alpha: 0.4),
                            size: 20),
                        suffixIcon: _searchQuery.isNotEmpty
                            ? IconButton(
                                icon: Icon(LucideIcons.x,
                                    color:
                                        colors.onSurface.withValues(alpha: 0.5),
                                    size: 20),
                                onPressed: () {
                                  _searchController.clear();
                                  setState(() {
                                    _searchQuery = '';
                                  });
                                },
                              )
                            : null,
                        border: InputBorder.none,
                        contentPadding: const EdgeInsets.symmetric(
                            horizontal: 16, vertical: 14),
                      ),
                    ),
                  ).animate().fadeIn(delay: 150.ms).slideX(begin: -0.1, end: 0),
                ],
              ),
            ),
          ),

          // Categories / Type de Contenu
          SliverToBoxAdapter(
            child: SizedBox(
              height: 48,
              child: ListView.builder(
                padding: const EdgeInsets.symmetric(horizontal: 24),
                scrollDirection: Axis.horizontal,
                itemCount: categories.length,
                itemBuilder: (context, index) {
                  final cat = categories[index];
                  return GestureDetector(
                    onTap: () {
                      setState(() {
                        _selectedCategory = cat;
                      });
                    },
                    child: _buildCategoryTag(
                      context,
                      cat,
                      isSelected: _selectedCategory == cat,
                    ),
                  );
                },
              ),
            ),
          ),

          const SliverToBoxAdapter(child: SizedBox(height: 24)),

          if (provider.isLoading && provider.documents.isEmpty)
            SliverPadding(
              padding: const EdgeInsets.all(24),
              sliver: SliverList(
                delegate: SliverChildBuilderDelegate(
                  (context, index) => const Padding(
                    padding: EdgeInsets.only(bottom: 16),
                    child: ResourceCardSkeleton(),
                  ),
                  childCount: 4,
                ),
              ),
            )
          else if (filteredDocs.isEmpty)
            SliverFillRemaining(
              hasScrollBody: false,
              child: Center(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(domainIcon,
                        size: 64, color: colors.onSurface.withOpacity(0.2)),
                    const SizedBox(height: 16),
                    Text(
                      _selectedCategory == 'TOUT'
                          ? "Aucun document trouvé"
                          : "Aucun document pour cette catégorie",
                      style: textTheme.bodyLarge?.copyWith(
                        color: Colors.grey[800],
                      ),
                    ),
                  ],
                ),
              ),
            )
          else
            SliverPadding(
              padding: const EdgeInsets.symmetric(horizontal: 24.0),
              sliver: SliverList(
                delegate: SliverChildBuilderDelegate(
                  (context, index) {
                    final doc = filteredDocs[index];
                    return Padding(
                      padding: const EdgeInsets.only(bottom: 16.0),
                      child: LegalDocumentCard(
                        doc: doc,
                        index: index,
                        docColor: domainColor,
                      ),
                    );
                  },
                  childCount: filteredDocs.length,
                ),
              ),
            ),
          const SliverPadding(padding: EdgeInsets.only(bottom: 40)),
        ],
      ),
    );
  }

  Widget _buildCategoryTag(BuildContext context, String label,
      {bool isSelected = false}) {
    final colors = Theme.of(context).colorScheme;
    return Container(
      margin: const EdgeInsets.only(right: 8),
      padding: const EdgeInsets.symmetric(horizontal: 16),
      decoration: BoxDecoration(
        color: isSelected
            ? colors.secondary
            : colors.surfaceContainerHighest.withOpacity(0.5),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: isSelected ? colors.secondary : colors.outlineVariant,
        ),
      ),
      alignment: Alignment.center,
      child: Text(
        label,
        style: TextStyle(
          color: isSelected ? colors.onSecondary : colors.onSurfaceVariant,
          fontWeight: isSelected ? FontWeight.bold : FontWeight.w500,
          fontSize: 12,
        ),
      ),
    );
  }
}
