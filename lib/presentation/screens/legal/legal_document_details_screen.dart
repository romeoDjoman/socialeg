import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../core/models/legal_models.dart';
import '../../../contexts/auth_provider.dart';
import '../../../contexts/box_provider.dart';
import '../../components/premium_paywall.dart';
import 'interactive_document_reader_screen.dart';

class LegalDocumentDetailsScreen extends StatelessWidget {
  final LegalDocument document;

  const LegalDocumentDetailsScreen({super.key, required this.document});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    final auth = context.watch<AuthStateProvider>();
    final isSubscribed = auth.isSubscribed;
    final isLocked = document.isPremium && !isSubscribed;

    if (isLocked) {
      return Scaffold(
        appBar: AppBar(
          backgroundColor: Colors.transparent,
          elevation: 0,
          leading: const BackButton(),
        ),
        body: const PremiumPaywall(
          title: 'Document Premium',
          message:
              'L\'accès complet à ce document juridique est réservé à nos abonnés. Rejoignez Socialeg pour consulter toute la bibliothèque.',
        ),
      );
    }

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      bottomNavigationBar: SafeArea(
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
            onPressed: () {
              Navigator.push(
                context,
                MaterialPageRoute(
                  builder: (context) =>
                      InteractiveDocumentReaderScreen(document: document),
                ),
              );
            },
            icon: const Icon(LucideIcons.bookOpen, size: 24),
            label: Text(
              'COMMENCER LA LECTURE',
              style: textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.bold,
                color: Colors.white,
                letterSpacing: 0.5,
              ),
            ),
            style: ElevatedButton.styleFrom(
              backgroundColor: Theme.of(context).primaryColor,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 18),
              shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16)),
              elevation: 0,
            ),
          ),
        ),
      ),
      body: CustomScrollView(
        physics: const BouncingScrollPhysics(),
        slivers: [
          SliverAppBar(
            expandedHeight: 300,
            pinned: true,
            stretch: true,
            backgroundColor: Theme.of(context).scaffoldBackgroundColor,
            elevation: 0,
            leading: Padding(
              padding: const EdgeInsets.all(8.0),
              child: CircleAvatar(
                backgroundColor:
                    Theme.of(context).scaffoldBackgroundColor.withOpacity(0.85),
                child: IconButton(
                  icon: Icon(LucideIcons.arrowLeft,
                      color: colors.onSurface, size: 20),
                  onPressed: () => Navigator.pop(context),
                ),
              ),
            ),
            actions: [
              Padding(
                padding: const EdgeInsets.all(8.0),
                child: CircleAvatar(
                  backgroundColor: Theme.of(context)
                      .scaffoldBackgroundColor
                      .withOpacity(0.85),
                  child: IconButton(
                    icon: Icon(LucideIcons.share2,
                        color: colors.onSurface, size: 20),
                    onPressed: () {},
                  ),
                ),
              ),
              Consumer<BoxStateProvider>(
                builder: (context, box, _) {
                  final isInBox = box.isInBox(document.id, 'resources');
                  return Padding(
                    padding: const EdgeInsets.all(8.0),
                    child: CircleAvatar(
                      backgroundColor: Theme.of(context)
                          .scaffoldBackgroundColor
                          .withOpacity(0.85),
                      child: IconButton(
                        icon: Icon(
                            isInBox ? LucideIcons.archive : LucideIcons.archive,
                            color: isInBox ? colors.primary : colors.onSurface,
                            size: 20),
                        onPressed: () {
                          final msg =
                              box.addItem(document.toJson(), 'resources');
                          if (msg == "Déjà dans la boîte") {
                            box.removeItem(document.id, 'resources');
                            ScaffoldMessenger.of(context).showSnackBar(
                                const SnackBar(
                                    content: Text('Retiré de la boîte')));
                          } else {
                            ScaffoldMessenger.of(context)
                                .showSnackBar(SnackBar(content: Text(msg)));
                          }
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
                      painter:
                          _BackgroundDotsPainter(color: Theme.of(context).primaryColor.withOpacity(0.1)),
                    ),
                  ),
                  // Visual Thumbnail Document Mockup
                  Center(
                    child: _buildDocumentMockup(context).animate().scale(
                        delay: 100.ms,
                        duration: 400.ms,
                        curve: Curves.easeOutBack),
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
                            Theme.of(context)
                                .scaffoldBackgroundColor
                                .withOpacity(0.8),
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
              padding:
                  const EdgeInsets.symmetric(horizontal: 24.0, vertical: 16.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Type Tag
                  Container(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    decoration: BoxDecoration(
                      color: Theme.of(context).primaryColor.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Text(
                      document.type.toUpperCase(),
                      style: textTheme.labelSmall?.copyWith(
                        color: Theme.of(context).primaryColor,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 0.5,
                      ),
                    ),
                  )
                      .animate()
                      .slideX(begin: -0.2, end: 0, duration: 400.ms)
                      .fadeIn(),

                  const SizedBox(height: 24),

                  // Title
                  Text(
                    document.title,
                    style: textTheme.headlineMedium?.copyWith(
                      fontWeight: FontWeight.w900,
                      height: 1.2,
                      letterSpacing: -0.5,
                      color: colors.onSurface,
                    ),
                  )
                      .animate()
                      .slideY(begin: 0.1, end: 0, duration: 400.ms)
                      .fadeIn(delay: 100.ms),

                  if (document.officialSource != null) ...[
                    const SizedBox(height: 12),
                    Text(
                      "Source : ${document.officialSource!}",
                      style: textTheme.bodyMedium?.copyWith(
                        color: colors.primary,
                        fontWeight: FontWeight.w600,
                      ),
                    ).animate().fadeIn(delay: 200.ms),
                  ],

                  const SizedBox(height: 32),

                  // Metadata Row
                  Container(
                    padding: const EdgeInsets.symmetric(vertical: 16),
                    decoration: BoxDecoration(
                      border: Border.symmetric(
                        horizontal: BorderSide(
                            color: colors.onSurface.withOpacity(0.1)),
                      ),
                    ),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                      children: [
                        _buildMetaItem(
                          context,
                          LucideIcons.calendar,
                          'Promulgué',
                          document.promulgationDate != null
                              ? "${document.promulgationDate!.year}"
                              : "-",
                        ),
                        Container(
                            width: 1,
                            height: 40,
                            color: colors.onSurface.withOpacity(0.1)),
                        _buildMetaItem(
                          context,
                          LucideIcons.refreshCw,
                          'Mise à jour',
                          document.lastRevisionDate != null
                              ? "${document.lastRevisionDate!.year}"
                              : "-",
                        ),
                        Container(
                            width: 1,
                            height: 40,
                            color: colors.onSurface.withOpacity(0.1)),
                        _buildMetaItem(
                          context,
                          LucideIcons.checkCircle,
                          'Statut',
                          document.status,
                        ),
                      ],
                    ),
                  ).animate().fadeIn(delay: 300.ms),

                  const SizedBox(height: 32),

                  // Description
                  Text(
                    'À propos du texte',
                    style: textTheme.titleLarge
                        ?.copyWith(fontWeight: FontWeight.w800),
                  ).animate().fadeIn(delay: 400.ms),
                  const SizedBox(height: 16),
                  Text(
                    "Ce document contient l'intégralité du texte législatif avec ses dernières mises à jour. Notre outil de lecture immersive vous permet de naviguer par section, de rechercher des mots-clés et de mémoriser vos passages favoris.",
                    style: textTheme.bodyLarge?.copyWith(
                      height: 1.6,
                      color: colors.onSurface.withOpacity(0.85),
                    ),
                  )
                      .animate()
                      .slideY(begin: 0.1, end: 0, duration: 500.ms)
                      .fadeIn(delay: 450.ms),

                  const SizedBox(height: 32),

                  // Legal Disclaimer
                  Container(
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: colors.onSurface.withOpacity(0.03),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: colors.onSurface.withOpacity(0.05)),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Icon(LucideIcons.alertTriangle, size: 18, color: colors.primary),
                            const SizedBox(width: 10),
                            Text(
                              "Avertissement Légal",
                              style: textTheme.titleSmall?.copyWith(fontWeight: FontWeight.bold, color: colors.primary),
                            ),
                          ],
                        ),
                        const SizedBox(height: 12),
                        Text(
                          "Les informations fournies par Socialeg sont à titre informatif uniquement et ne constituent pas un conseil juridique professionnel. Bien que nous nous efforcions de maintenir les textes à jour, seule la version publiée au Journal Officiel de la République de Côte d'Ivoire fait foi.",
                          style: textTheme.bodySmall?.copyWith(height: 1.5, color: colors.onSurface.withOpacity(0.6)),
                        ),
                      ],
                    ),
                  ).animate().fadeIn(delay: 500.ms),

                  const SizedBox(height: 48),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildMetaItem(
      BuildContext context, IconData icon, String label, String value) {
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
          style: textTheme.labelSmall
              ?.copyWith(color: colors.onSurface.withOpacity(0.5)),
        ),
      ],
    );
  }

  Widget _buildDocumentMockup(BuildContext context) {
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
          ]),
      child: Stack(
        children: [
          // Mock text lines
          Positioned(
              top: 30,
              left: 20,
              right: 20,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                      height: 8,
                      width: 90,
                      decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.1),
                          borderRadius: BorderRadius.circular(4))),
                  const SizedBox(height: 16),
                  Container(
                      height: 5,
                      width: double.infinity,
                      decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.05),
                          borderRadius: BorderRadius.circular(2))),
                  const SizedBox(height: 8),
                  Container(
                      height: 5,
                      width: double.infinity,
                      decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.05),
                          borderRadius: BorderRadius.circular(2))),
                  const SizedBox(height: 8),
                  Container(
                      height: 5,
                      width: 70,
                      decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.05),
                          borderRadius: BorderRadius.circular(2))),
                ],
              )),
          // Format Icon Bubble
          Align(
            alignment: Alignment.center,
            child: Container(
              width: 56,
              height: 56,
              decoration: BoxDecoration(
                color: Theme.of(context).primaryColor.withOpacity(0.1),
                shape: BoxShape.circle,
              ),
              child: Icon(
                document.type == 'CODE'
                    ? LucideIcons.bookOpen
                    : LucideIcons.scale,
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
