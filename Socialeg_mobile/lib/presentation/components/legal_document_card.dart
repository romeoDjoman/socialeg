import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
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
    Key? key,
    required this.doc,
    required this.index,
    required this.docColor,
  }) : super(key: key);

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

    return GestureDetector(
      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (context) => InteractiveDocumentReaderScreen(document: doc),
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
              color: Colors.black.withOpacity(0.04),
              blurRadius: 15,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  width: 56,
                  height: 56,
                  decoration: BoxDecoration(
                    color: docColor.withOpacity(0.1),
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
                        : docColor,
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                        decoration: BoxDecoration(
                          color: colors.onSurface.withOpacity(0.05),
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Text(
                              _normalizeType(doc.type),
                              style: textTheme.labelSmall?.copyWith(
                                color: colors.onSurface.withOpacity(0.6),
                                fontWeight: FontWeight.w800,
                                letterSpacing: 0.5,
                                fontSize: 9,
                              ),
                            ),
                            if (doc.isPremium) ...[
                              const SizedBox(width: 8),
                              Icon(LucideIcons.crown, size: 14, color: colors.primary),
                            ]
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
                    ],
                  ),
                ),
                const SizedBox(width: 8),
                Icon(LucideIcons.chevronRight, color: colors.onSurface.withOpacity(0.2)),
              ],
            ),
            const SizedBox(height: 16),
            Container(
              padding: const EdgeInsets.only(top: 12),
              decoration: BoxDecoration(
                border: Border(top: BorderSide(color: colors.onSurface.withOpacity(0.06))),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(
                        doc.status.toLowerCase().contains('vigueur')
                            ? LucideIcons.checkCircle2
                            : LucideIcons.info,
                        size: 14,
                        color: doc.status.toLowerCase().contains('vigueur')
                            ? Colors.green[600]
                            : colors.onSurface.withOpacity(0.5),
                      ),
                      const SizedBox(width: 6),
                      Expanded(
                        child: Text(
                          doc.status.isNotEmpty ? doc.status : 'Statut inconnu',
                          style: textTheme.labelSmall?.copyWith(
                            color: doc.status.toLowerCase().contains('vigueur')
                                ? Colors.green[600]
                                : colors.onSurface.withOpacity(0.7),
                            fontWeight: doc.status.toLowerCase().contains('vigueur')
                                ? FontWeight.w700
                                : FontWeight.w600,
                            fontSize: 11,
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 6),
                  Row(
                    children: [
                      Icon(LucideIcons.calendar, size: 14, color: colors.onSurface.withOpacity(0.5)),
                      const SizedBox(width: 6),
                      Expanded(
                        child: Text(
                          'Promulgué le ${_formatDate(doc.promulgationDate)}  •  Mis à jour le ${_formatDate(doc.lastRevisionDate)}',
                          style: textTheme.labelSmall?.copyWith(
                            color: colors.onSurface.withOpacity(0.6),
                            fontSize: 11,
                          ),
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
                ],
              ),
            ),
          ],
        ),
      ),
    ).animate().fadeIn(delay: Duration(milliseconds: 100 + (index * 50))).slideY(begin: 0.1, end: 0);
  }
}
