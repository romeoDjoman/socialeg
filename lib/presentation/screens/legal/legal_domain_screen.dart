import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../contexts/legal_resource_provider.dart';
import '../../../contexts/auth_provider.dart';
import 'legal_document_details_screen.dart';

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
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context
          .read<LegalResourceProvider>()
          .loadDocuments(domainSlug: widget.domain['slugId']);
    });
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

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final provider = context.watch<LegalResourceProvider>();

    final domainColor = _getColor(widget.domain['color']);
    final domainIcon = _getIconData(widget.domain['icon']);
    final domainName = widget.domain['name'] ?? 'Domaine';

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      body: CustomScrollView(
        physics: const BouncingScrollPhysics(),
        slivers: [
          SliverAppBar(
            expandedHeight: 200,
            pinned: true,
            stretch: true,
            backgroundColor: colors.primary,
            elevation: 0,
            leading: Padding(
              padding: const EdgeInsets.all(8.0),
              child: CircleAvatar(
                backgroundColor:
                    Theme.of(context).scaffoldBackgroundColor.withOpacity(0.2),
                child: IconButton(
                  icon: const Icon(LucideIcons.arrowLeft,
                      color: Colors.white, size: 20),
                  onPressed: () => Navigator.pop(context),
                ),
              ),
            ),
            flexibleSpace: FlexibleSpaceBar(
              stretchModes: const [StretchMode.zoomBackground],
              background: Stack(
                fit: StackFit.expand,
                children: [
                  Container(
                    color: colors.primary,
                    child: CustomPaint(
                      painter: _BackgroundPatternPainter(
                          color: Colors.white.withOpacity(0.05)),
                    ),
                  ),
                  Positioned(
                    right: -20,
                    bottom: -20,
                    child: Icon(
                      domainIcon,
                      size: 140,
                      color: Colors.white.withOpacity(0.1),
                    ),
                  ),
                  Container(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [
                          Colors.transparent,
                          Theme.of(context)
                              .scaffoldBackgroundColor
                              .withOpacity(0.8),
                          Theme.of(context).scaffoldBackgroundColor,
                        ],
                      ),
                    ),
                  ),
                ],
              ),
              title: Text(
                domainName,
                style: textTheme.titleLarge?.copyWith(
                  fontWeight: FontWeight.w900,
                  color: Colors.white,
                  letterSpacing: -0.5,
                ),
              ),
              centerTitle: true,
            ),
          ),
          if (provider.isLoading && provider.documents.isEmpty)
            const SliverFillRemaining(
              child: Center(child: CircularProgressIndicator()),
            )
          else if (provider.documents.isEmpty)
            SliverFillRemaining(
              child: Center(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(domainIcon,
                        size: 64, color: colors.onSurface.withOpacity(0.2)),
                    const SizedBox(height: 16),
                    Text("Aucun document trouvé",
                        style: textTheme.bodyLarge?.copyWith(
                            color: colors.onSurface.withOpacity(0.5))),
                  ],
                ),
              ),
            )
          else
            SliverPadding(
              padding: const EdgeInsets.all(24),
              sliver: SliverList(
                delegate: SliverChildBuilderDelegate(
                  (context, index) {
                    final doc = provider.documents[index];
                    final auth = context.read<AuthStateProvider>();
                    final isLocked = doc.isPremium && !auth.isSubscribed;

                    return Padding(
                      padding: const EdgeInsets.only(bottom: 16.0),
                      child: GestureDetector(
                        onTap: () {
                          Navigator.push(
                            context,
                            MaterialPageRoute(
                              builder: (context) => LegalDocumentDetailsScreen(
                                  document: doc),
                            ),
                          );
                        },
                        behavior: HitTestBehavior.opaque,
                        child: Container(
                          padding: const EdgeInsets.all(20),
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
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Container(
                                width: 56,
                                height: 56,
                                decoration: BoxDecoration(
                                  color: colors.primary.withOpacity(0.1),
                                  borderRadius: BorderRadius.circular(16),
                                ),
                                alignment: Alignment.center,
                                child: Icon(
                                    isLocked
                                        ? LucideIcons.lock
                                        : (doc.type == 'CODE'
                                            ? LucideIcons.bookOpen
                                            : LucideIcons.fileText),
                                    size: 28,
                                    color: isLocked
                                        ? colors.onSurface.withOpacity(0.3)
                                        : colors.primary),
                              ),
                              const SizedBox(width: 16),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Container(
                                      padding: const EdgeInsets.symmetric(
                                          horizontal: 8, vertical: 4),
                                      decoration: BoxDecoration(
                                        color:
                                            colors.onSurface.withOpacity(0.05),
                                        borderRadius: BorderRadius.circular(6),
                                      ),
                                      child: Row(
                                        mainAxisAlignment:
                                            MainAxisAlignment.spaceBetween,
                                        children: [
                                          Text(
                                            (doc.type ?? 'Document')
                                                .toUpperCase(),
                                            style:
                                                textTheme.labelSmall?.copyWith(
                                              color: colors.onSurface
                                                  .withOpacity(0.6),
                                              fontWeight: FontWeight.w800,
                                              letterSpacing: 0.5,
                                              fontSize: 9,
                                            ),
                                          ),
                                          if (doc.isPremium)
                                            Icon(LucideIcons.crown,
                                                size: 14,
                                                color: colors.primary),
                                        ],
                                      ),
                                    ),
                                    const SizedBox(height: 8),
                                    Text(
                                      doc.title,
                                      style: textTheme.titleMedium?.copyWith(
                                        fontWeight: FontWeight.w800,
                                        height: 1.2,
                                      ),
                                      maxLines: 3,
                                      overflow: TextOverflow.ellipsis,
                                    ),
                                    const SizedBox(height: 16),
                                    Row(
                                      children: [
                                        Icon(LucideIcons.fileSearch,
                                            size: 14, color: colors.primary),
                                        const SizedBox(width: 6),
                                        Text(
                                          'Consulter le document',
                                          style: textTheme.labelSmall?.copyWith(
                                            color: colors.primary,
                                            fontWeight: FontWeight.w700,
                                          ),
                                        ),
                                      ],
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
                          .fadeIn(
                              delay: Duration(milliseconds: 100 + (index * 50)))
                          .slideY(begin: 0.1, end: 0),
                    );
                  },
                  childCount: provider.documents.length,
                ),
              ),
            ),
          const SliverPadding(padding: EdgeInsets.only(bottom: 40)),
        ],
      ),
    );
  }
}

class _BackgroundPatternPainter extends CustomPainter {
  final Color color;

  _BackgroundPatternPainter({required this.color});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..strokeWidth = 2
      ..style = PaintingStyle.stroke;

    const spacing = 30.0;
    for (double i = -size.height; i < size.width; i += spacing) {
      canvas.drawLine(
        Offset(i, 0),
        Offset(i + size.height, size.height),
        paint,
      );
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
