import 'package:flutter/material.dart';
import 'package:flutter_html/flutter_html.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../core/models/tool_model.dart';
import '../../../contexts/tools_provider.dart';
import '../../../contexts/auth_provider.dart';
import '../../../contexts/box_provider.dart';
import '../../../core/models/bookmark_item.dart';
import '../../components/premium_paywall.dart';
import 'package:flutter/services.dart';

class ToolDetailScreen extends StatefulWidget {
  final Tool tool;

  const ToolDetailScreen({super.key, required this.tool});

  @override
  State<ToolDetailScreen> createState() => _ToolDetailScreenState();
}

class _ToolDetailScreenState extends State<ToolDetailScreen> {
  final TextEditingController _searchController = TextEditingController();
  bool _isSearching = false;

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  Future<void> _handleDownload(BuildContext context) async {
    final tool = widget.tool;
    if (tool.fileUrl != null && tool.fileUrl!.isNotEmpty) {
      final uri = Uri.parse(tool.fileUrl!);
      if (await canLaunchUrl(uri)) {
        await launchUrl(uri, mode: LaunchMode.externalApplication);
        if (tool.id != null) {
          context.read<ToolsProvider>().downloadTool(tool.id!);
        }
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Impossible d\'ouvrir le lien de téléchargement.')),
        );
      }
    }
  }

  String _formatDate(DateTime? date) {
    if (date == null) return '-';
    return '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}/${date.year}';
  }

  @override
  Widget build(BuildContext context) {
    final tool = widget.tool;
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    final auth = context.watch<AuthStateProvider>();
    final isSubscribed = auth.isSubscribed;
    final isLocked = tool.isPremium && !isSubscribed;

    final hasContent = (tool.contentHtml != null && tool.contentHtml!.isNotEmpty) || (tool.description != null && tool.description!.isNotEmpty && tool.description != '<p><br></p>');
    
    final isFicheExpert = tool.category.toUpperCase() == 'FICHE D\'EXPERT' || tool.category.toUpperCase() == 'FICHES PRATIQUES';


    if (isLocked) {
      return Scaffold(
        appBar: AppBar(
          backgroundColor: Colors.transparent,
          elevation: 0,
          leading: const BackButton(),
          actions: [
            Consumer<BoxStateProvider>(
              builder: (context, boxProvider, _) {
                final isBookmarked = boxProvider.isBookmarked(
                  tool.id ?? 0,
                  BookmarkType.tool,
                );
                return IconButton(
                  icon: Icon(
                    isBookmarked ? LucideIcons.bookmark : LucideIcons.bookmark, 
                    color: isBookmarked ? colors.primary : colors.onSurface, 
                  ),
                  onPressed: () {
                    HapticFeedback.lightImpact();
                    boxProvider.toggleBookmark(
                      BookmarkItem(
                        itemId: tool.id ?? 0,
                        type: BookmarkType.tool,
                        title: tool.title,
                        subtitle: tool.category,
                      ),
                    );
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(
                        content: Text(isBookmarked
                            ? "Retiré de Ma Boîte"
                            : "Ajouté à Ma Boîte"),
                        behavior: SnackBarBehavior.floating,
                        duration: const Duration(seconds: 2),
                      ),
                    );
                  },
                );
              },
            ),
          ],
        ),
        body: const PremiumPaywall(
          title: 'Outil Premium',
          message: 'Cet outil est réservé à nos abonnés. Abonnez-vous pour le télécharger et accéder à tous nos modèles exclusifs.',
        ),
      );
    }

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      bottomNavigationBar: tool.fileUrl != null && tool.fileUrl!.isNotEmpty
          ? SafeArea(
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                decoration: BoxDecoration(
                  color: Theme.of(context).scaffoldBackgroundColor,
                  boxShadow: [
                    BoxShadow(
                      color: colors.shadow.withOpacity(0.05),
                      blurRadius: 10,
                      offset: const Offset(0, -5),
                    ),
                  ],
                ),
                child: ElevatedButton.icon(
                  onPressed: () => _handleDownload(context),
                  icon: const Icon(LucideIcons.downloadCloud, size: 24),
                  label: Text(
                    'Télécharger (${tool.fileSize ?? ""})',
                    style: textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.bold,
                      color: Colors.white,
                    ),
                  ),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: Theme.of(context).primaryColor,
                    foregroundColor: Colors.white,
                    padding: const EdgeInsets.symmetric(vertical: 18),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                    elevation: 0,
                  ),
                ),
              ),
            )
          : null,
      body: CustomScrollView(
        physics: const BouncingScrollPhysics(),
        slivers: [
          SliverAppBar(
            expandedHeight: 300,
            pinned: true,
            stretch: true,
            backgroundColor: Theme.of(context).scaffoldBackgroundColor,
            elevation: 0,
            leading: _isSearching
                ? IconButton(
                    icon: Icon(LucideIcons.arrowLeft, color: colors.onSurface),
                    onPressed: () {
                      setState(() {
                        _isSearching = false;
                        _searchController.clear();
                      });
                    })
                : Padding(
                    padding: const EdgeInsets.all(8.0),
                    child: CircleAvatar(
                      backgroundColor: Theme.of(context).scaffoldBackgroundColor.withOpacity(0.85),
                      child: IconButton(
                        icon: Icon(LucideIcons.arrowLeft, color: colors.onSurface, size: 20),
                        onPressed: () => Navigator.pop(context),
                      ),
                    ),
                  ),
            title: _isSearching
                ? TextField(
                    controller: _searchController,
                    autofocus: true,
                    style: TextStyle(color: colors.onSurface),
                    decoration: InputDecoration(
                        hintText: "Rechercher...",
                        hintStyle: TextStyle(color: colors.onSurface.withOpacity(0.5)),
                        border: InputBorder.none),
                    onChanged: (val) => setState(() {}),
                  )
                : null,
            actions: [
              if (!_isSearching)
                Padding(
                  padding: const EdgeInsets.all(8.0),
                  child: CircleAvatar(
                    backgroundColor: Theme.of(context).scaffoldBackgroundColor.withOpacity(0.85),
                    child: IconButton(
                      icon: Icon(LucideIcons.search, color: colors.onSurface, size: 20),
                      onPressed: () {
                        setState(() => _isSearching = true);
                      },
                    ),
                  ),
                ),
              Consumer<BoxStateProvider>(
                builder: (context, boxProvider, _) {
                  final isBookmarked = boxProvider.isBookmarked(
                    tool.id ?? 0,
                    BookmarkType.tool,
                  );
                  return Padding(
                    padding: const EdgeInsets.all(8.0),
                    child: CircleAvatar(
                      backgroundColor: Theme.of(context).scaffoldBackgroundColor.withOpacity(0.85),
                      child: IconButton(
                        icon: Icon(
                          isBookmarked ? LucideIcons.bookmark : LucideIcons.bookmark, 
                          color: isBookmarked ? colors.primary : colors.onSurface, 
                          size: 20
                        ),
                        onPressed: () {
                          HapticFeedback.lightImpact();
                          boxProvider.toggleBookmark(
                            BookmarkItem(
                              itemId: tool.id ?? 0,
                              type: BookmarkType.tool,
                              title: tool.title,
                              subtitle: tool.category,
                            ),
                          );
                          ScaffoldMessenger.of(context).showSnackBar(
                            SnackBar(
                              content: Text(isBookmarked
                                  ? "Retiré de Ma Boîte"
                                  : "Ajouté à Ma Boîte"),
                              behavior: SnackBarBehavior.floating,
                              duration: const Duration(seconds: 2),
                            ),
                          );
                        },
                      ),
                    ),
                  );
                },
              ),
              const SizedBox(width: 8),
            ],
            flexibleSpace: FlexibleSpaceBar(
              stretchModes: const [StretchMode.zoomBackground],
              background: Stack(
                fit: StackFit.expand,
                children: [
                  // Subtle patterned background
                  Container(
                    color: Theme.of(context).primaryColor.withOpacity(0.05),
                    child: CustomPaint(
                      painter: _BackgroundDotsPainter(color: Theme.of(context).primaryColor.withOpacity(0.1)),
                    ),
                  ),
                  // Visual Thumbnail Document Mockup
                  Center(
                    child: _buildDocumentMockup(context).animate().scale(delay: 100.ms, duration: 400.ms, curve: Curves.easeOutBack),
                  ),
                  // Gradient for elegant bottom fading
                  Positioned(
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 100,
                    child: Container(
                      decoration: BoxDecoration(
                        gradient: LinearGradient(
                          begin: Alignment.topCenter,
                          end: Alignment.bottomCenter,
                          colors: [
                            Colors.transparent,
                            Theme.of(context).scaffoldBackgroundColor.withOpacity(0.8),
                            Theme.of(context).scaffoldBackgroundColor,
                          ],
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
          
          SliverToBoxAdapter(
            child: Container(
              color: Theme.of(context).scaffoldBackgroundColor,
              padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Category Tag and Format
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(
                          color: Theme.of(context).primaryColor.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: Text(
                          tool.category.toUpperCase(),
                          style: textTheme.labelSmall?.copyWith(
                            color: Theme.of(context).primaryColor,
                            fontWeight: FontWeight.w800,
                            letterSpacing: 0.5,
                          ),
                        ),
                      ).animate().slideX(begin: -0.2, end: 0, duration: 400.ms).fadeIn(),
                      
                      if (tool.fileFormat != null)
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                          decoration: BoxDecoration(
                            color: colors.onSurface.withOpacity(0.05),
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Row(
                            children: [
                              Icon(
                                tool.fileFormat?.toLowerCase() == 'pdf' ? LucideIcons.fileText : 
                                tool.fileFormat?.toLowerCase() == 'excel' ? LucideIcons.sheet : LucideIcons.fileEdit,
                                size: 14,
                                color: colors.onSurface.withOpacity(0.6),
                              ),
                              const SizedBox(width: 6),
                              Text(
                                tool.fileFormat!.toUpperCase(),
                                style: textTheme.labelSmall?.copyWith(
                                  color: Colors.grey[800],
                                  fontWeight: FontWeight.w800,
                                ),
                              ),
                            ],
                          ),
                        ).animate().fadeIn(delay: 200.ms),
                    ],
                  ),
                  
                  const SizedBox(height: 24),
                  
                  // Title
                  Text(
                    tool.title,
                    style: textTheme.headlineMedium?.copyWith(
                      fontWeight: FontWeight.w900,
                      height: 1.2,
                      letterSpacing: -0.5,
                      color: colors.onSurface,
                    ),
                  ).animate().slideY(begin: 0.1, end: 0, duration: 400.ms).fadeIn(delay: 100.ms),
                  
                  const SizedBox(height: 24),
                  
                  // Metadata Row
                  Container(
                    padding: const EdgeInsets.symmetric(vertical: 16),
                    decoration: BoxDecoration(
                      border: Border.symmetric(
                        horizontal: BorderSide(color: colors.onSurface.withOpacity(0.1)),
                      ),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                      children: [
                        if (isFicheExpert) ...[
                          _buildMetaItem(
                            context,
                            LucideIcons.calendar,
                            'Date de publication',
                            _formatDate(tool.publishedAt),
                          ),
                          Container(width: 1, height: 40, color: colors.onSurface.withOpacity(0.1)),
                          _buildMetaItem(
                            context,
                            LucideIcons.user,
                            'Auteur',
                            tool.author ?? 'Équipe Socialeg',
                          ),
                          Container(width: 1, height: 40, color: colors.onSurface.withOpacity(0.1)),
                          _buildMetaItem(
                            context,
                            LucideIcons.clock,
                            'Lecture',
                            '5 min',
                          ),
                        ] else ...[
                          _buildMetaItem(
                            context,
                            LucideIcons.calendar,
                            'Date',
                            _formatDate(tool.publishedAt),
                          ),
                          Container(width: 1, height: 40, color: colors.onSurface.withOpacity(0.1)),
                          _buildMetaItem(
                            context,
                            LucideIcons.hardDrive,
                            'Taille',
                            tool.fileSize ?? '-',
                          ),
                          Container(width: 1, height: 40, color: colors.onSurface.withOpacity(0.1)),
                          _buildMetaItem(
                            context,
                            LucideIcons.download,
                            'Téléchargements',
                            '${tool.downloadCount}',
                          ),
                        ]
                      ],
                    ),
                  ).animate().fadeIn(delay: 300.ms),
                  
                  const SizedBox(height: 32),
                  
                  // Description
                  if (hasContent) ...[
                    Builder(
                      builder: (context) {
                        String htmlContent = tool.contentHtml ?? tool.description ?? '';
                        final query = _searchController.text.trim();
                        if (query.isNotEmpty && (query.length > 2 || int.tryParse(query) != null)) {
                          final escapedQuery = RegExp.escape(query);
                          htmlContent = htmlContent.replaceAllMapped(
                              RegExp(escapedQuery, caseSensitive: false),
                              (match) => '<span style="background-color: #FDE047; color: #000; padding: 2px 4px; border-radius: 4px;">${match.group(0)}</span>');
                        }
                        return Html(
                          data: htmlContent,
                          style: {
                            "body": Style(
                              margin: Margins.zero,
                              padding: HtmlPaddings.zero,
                              fontSize: FontSize(16),
                              lineHeight: const LineHeight(1.6),
                              color: colors.onSurface.withOpacity(0.85),
                            ),
                          },
                        ).animate().slideY(begin: 0.1, end: 0, duration: 500.ms).fadeIn(delay: 450.ms);
                      }
                    ),
                  ],
                  
                  const SizedBox(height: 48),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildMetaItem(BuildContext context, IconData icon, String label, String value) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Column(
      children: [
        Icon(icon, size: 20, color: colors.onSurface.withOpacity(0.4)),
        const SizedBox(height: 8),
        Text(
          value,
          style: textTheme.titleSmall?.copyWith(fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 2),
        Text(
          label,
          style: textTheme.labelSmall?.copyWith(color: Colors.grey[800]),
        ),
      ],
    );
  }

  Widget _buildDocumentMockup(BuildContext context) {
    final tool = widget.tool;
    final colors = Theme.of(context).colorScheme;
    
    return Container(
      width: 140,
      height: 190,
      decoration: BoxDecoration(
        color: Theme.of(context).cardColor,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: colors.outlineVariant.withOpacity(0.5)),
        boxShadow: [
          BoxShadow(
            color: colors.shadow.withOpacity(0.08),
            blurRadius: 20,
            offset: const Offset(0, 10),
          )
        ]
      ),
      child: Stack(
        children: [
          // Mock text lines
          Positioned(
            top: 30, left: 20, right: 20,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(height: 8, width: 90, decoration: BoxDecoration(color: colors.onSurface.withOpacity(0.1), borderRadius: BorderRadius.circular(4))),
                const SizedBox(height: 16),
                Container(height: 5, width: double.infinity, decoration: BoxDecoration(color: colors.onSurface.withOpacity(0.05), borderRadius: BorderRadius.circular(2))),
                const SizedBox(height: 8),
                Container(height: 5, width: double.infinity, decoration: BoxDecoration(color: colors.onSurface.withOpacity(0.05), borderRadius: BorderRadius.circular(2))),
                const SizedBox(height: 8),
                Container(height: 5, width: 70, decoration: BoxDecoration(color: colors.onSurface.withOpacity(0.05), borderRadius: BorderRadius.circular(2))),
              ],
            )
          ),
          // Format Icon Bubble
          Align(
            alignment: Alignment.center,
            child: Container(
              width: 56, height: 56,
              decoration: BoxDecoration(
                color: Theme.of(context).primaryColor.withOpacity(0.1),
                shape: BoxShape.circle,
              ),
              child: Icon(
                tool.fileFormat?.toLowerCase() == 'pdf' ? LucideIcons.fileText : 
                tool.fileFormat?.toLowerCase() == 'excel' ? LucideIcons.sheet : LucideIcons.fileEdit,
                color: Theme.of(context).primaryColor,
                size: 28,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _BackgroundDotsPainter extends CustomPainter {
  final Color color;

  _BackgroundDotsPainter({required this.color});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.fill;

    const spacing = 20.0;
    const radius = 1.5;

    for (double i = 0; i < size.width; i += spacing) {
      for (double j = 0; j < size.height; j += spacing) {
        canvas.drawCircle(Offset(i, j), radius, paint);
      }
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
