import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';

import '../../core/theme/app_design_system.dart';
import '../../core/models/legal_models.dart';
import '../../core/models/bookmark_item.dart';
import '../../contexts/auth_provider.dart';
import '../screens/legal/interactive_document_reader_screen.dart';
import 'bookmark_button.dart';

class LegalDocumentCard extends StatelessWidget {
  final LegalDocument doc;
  final int index;
  final Color docColor;

  const LegalDocumentCard({
    super.key,
    required this.doc,
    required this.index,
    required this.docColor,
  });

  String _normalizeType(String type) {
    if (type.isEmpty) return 'DOCUMENT';
    type = type.toUpperCase().trim();
    switch (type) {
      case 'DECREE':
      case 'DECRET':
        return 'DÉCRET';
      case 'ARRETE':
        return 'ARRÊTÉ';
      case 'LOI':
        return 'LOI';
      case 'CODE':
        return 'CODE';
      case 'CONVENTION':
        return 'CONVENTION';
      case 'ORDONNANCE':
        return 'ORDONNANCE';
      default:
        return type.toUpperCase();
    }
  }

  String _formatDate(DateTime? date) {
    if (date == null) return '-';
    return '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}/${date.year}';
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final auth = context.read<AuthStateProvider>();
    final isLocked = doc.isPremium && !auth.isSubscribed;

    return InkWell(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (context) => InteractiveDocumentReaderScreen(document: doc),
          ),
        );
      },
      borderRadius: AppRadius.borderLg,
      child: Container(
        padding: const EdgeInsets.all(AppSpacing.md),
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: AppRadius.borderLg,
          border: Border.all(color: colors.onSurface.withValues(alpha: 0.08)),
          boxShadow: AppShadows.soft(context),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  width: 48,
                  height: 48,
                  decoration: BoxDecoration(
                    color: docColor.withValues(alpha: 0.12),
                    borderRadius: AppRadius.borderMd,
                  ),
                  alignment: Alignment.center,
                  child: Icon(
                    isLocked
                        ? LucideIcons.lock
                        : (doc.type == 'CODE'
                            ? LucideIcons.bookOpen
                            : LucideIcons.fileText),
                    size: 24,
                    color: isLocked
                        ? colors.onSurface.withValues(alpha: 0.4)
                        : docColor,
                  ),
                ),
                const SizedBox(width: AppSpacing.md),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: AppSpacing.sm, vertical: 2),
                        decoration: BoxDecoration(
                          color: colors.onSurface.withValues(alpha: 0.06),
                          borderRadius: AppRadius.borderXs,
                        ),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Text(
                              _normalizeType(doc.type),
                              style: textTheme.labelSmall?.copyWith(
                                color: colors.onSurface.withValues(alpha: 0.7),
                                fontWeight: FontWeight.bold,
                                letterSpacing: 0.5,
                                fontSize: 10,
                              ),
                            ),
                            if (doc.isPremium) ...[
                              const SizedBox(width: AppSpacing.xs),
                              Icon(LucideIcons.crown, size: 14, color: colors.primary),
                            ]
                          ],
                        ),
                      ),
                      const SizedBox(height: AppSpacing.xs),
                      Text(
                        doc.title,
                        style: textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.bold,
                          height: 1.2,
                        ),
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: AppSpacing.xs),
                Icon(
                  LucideIcons.chevronRight,
                  color: colors.onSurface.withValues(alpha: 0.3),
                  size: 20,
                ),
              ],
            ),
            const SizedBox(height: AppSpacing.md),
            Container(
              padding: const EdgeInsets.only(top: AppSpacing.sm),
              decoration: BoxDecoration(
                border: Border(
                  top: BorderSide(color: colors.onSurface.withValues(alpha: 0.06)),
                ),
              ),
              child: Row(
                children: [
                  Icon(
                    doc.status.toLowerCase().contains('vigueur')
                        ? LucideIcons.checkCircle2
                        : LucideIcons.info,
                    size: 14,
                    color: doc.status.toLowerCase().contains('vigueur')
                        ? Colors.green[600]
                        : colors.onSurface.withValues(alpha: 0.5),
                  ),
                  const SizedBox(width: AppSpacing.xs),
                  Expanded(
                    child: Text(
                      '${doc.status.isNotEmpty ? doc.status : "Statut inconnu"} • Promulgué le ${_formatDate(doc.promulgationDate)}',
                      style: textTheme.labelSmall?.copyWith(
                        color: colors.onSurface.withValues(alpha: 0.6),
                        fontSize: 11,
                      ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                  BookmarkButton(
                    itemId: doc.id,
                    type: BookmarkType.document,
                    title: doc.title,
                    subtitle: doc.type,
                    size: 18,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    ).animate().fadeIn(delay: Duration(milliseconds: 50 * index)).slideY(begin: 0.05, end: 0);
  }
}
