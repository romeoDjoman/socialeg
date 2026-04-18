import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../core/models/legal_models.dart';
import 'legal_document_reader_screen.dart';

class LegalDocumentDetailsScreen extends StatelessWidget {
  final LegalDocument document;

  const LegalDocumentDetailsScreen({super.key, required this.document});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = theme.colorScheme;

    return Scaffold(
      backgroundColor: theme.scaffoldBackgroundColor,
      body: CustomScrollView(
        slivers: [
          // Hero Header
          SliverAppBar(
            expandedHeight: 240,
            pinned: true,
            flexibleSpace: FlexibleSpaceBar(
              background: Container(
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                    colors: [
                      colors.primary,
                      colors.primary.withOpacity(0.8),
                    ],
                  ),
                ),
                child: Center(
                  child: Icon(
                    LucideIcons.bookOpen,
                    size: 80,
                    color: colors.onPrimary.withOpacity(0.2),
                  ),
                ),
              ),
            ),
          ),

          SliverToBoxAdapter(
            child: Container(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                   // Type Tag
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    decoration: BoxDecoration(
                      color: colors.primary.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Text(
                      document.type.toUpperCase(),
                      style: TextStyle(
                        color: colors.primary,
                        fontSize: 12,
                        fontWeight: FontWeight.bold,
                        letterSpacing: 1.2,
                      ),
                    ),
                  ).animate().fadeIn().slideX(),
                  
                  const SizedBox(height: 16),
                  
                  Text(
                    document.title,
                    style: theme.textTheme.headlineLarge?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  
                  const SizedBox(height: 8),
                  
                  if (document.officialSource != null)
                    Text(
                      document.officialSource!,
                      style: theme.textTheme.bodyMedium?.copyWith(
                        color: colors.onSurface.withOpacity(0.6),
                      ),
                    ),
                    
                  const SizedBox(height: 32),
                  
                  // Info Grid
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      _buildInfoItem(context, LucideIcons.calendar, "Promulgué", 
                        document.promulgationDate != null ? "${document.promulgationDate!.year}" : "N/A"),
                      _buildInfoItem(context, LucideIcons.refreshCw, "Mise à jour", 
                        document.lastRevisionDate != null ? "${document.lastRevisionDate!.year}" : "N/A"),
                      _buildInfoItem(context, LucideIcons.checkCircle, "Statut", document.status),
                    ],
                  ),
                  
                  const SizedBox(height: 40),
                  
                  Text(
                    "À propos",
                    style: theme.textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    "Ce document contient l'intégralité du texte législatif avec ses dernières mises à jour. Notre outil de lecture immersive vous permet de naviguer par section, de rechercher des mots-clés et de mémoriser vos passages favoris.",
                    style: theme.textTheme.bodyLarge?.copyWith(
                      height: 1.6,
                      color: colors.onSurface.withOpacity(0.8),
                    ),
                  ),
                  
                  const SizedBox(height: 48),
                  
                  // Action Button
                  SizedBox(
                    width: double.infinity,
                    height: 56,
                    child: ElevatedButton.icon(
                      onPressed: () {
                        Navigator.push(
                          context,
                          MaterialPageRoute(
                            builder: (context) => LegalDocumentReaderScreen(document: document),
                          ),
                        );
                      },
                      icon: const Icon(LucideIcons.bookOpen),
                      label: const Text("COMMENCER LA LECTURE", style: TextStyle(fontWeight: FontWeight.bold)),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: colors.primary,
                        foregroundColor: colors.onPrimary,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(16),
                        ),
                      ),
                    ),
                  ).animate().shimmer(delay: 1.seconds, duration: 1500.ms),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildInfoItem(BuildContext context, IconData icon, String label, String value) {
    final colors = Theme.of(context).colorScheme;
    return Column(
      children: [
        Icon(icon, size: 20, color: colors.primary),
        const SizedBox(height: 8),
        Text(label, style: Theme.of(context).textTheme.labelSmall?.copyWith(color: colors.onSurface.withOpacity(0.4))),
        const SizedBox(height: 4),
        Text(value, style: Theme.of(context).textTheme.bodyMedium?.copyWith(fontWeight: FontWeight.bold)),
      ],
    );
  }
}
