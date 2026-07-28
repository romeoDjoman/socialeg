import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../contexts/legal_resource_provider.dart';
import '../../core/models/legal_models.dart';

class OfflineDownloadButton extends StatefulWidget {
  final LegalDocument document;

  const OfflineDownloadButton({
    super.key,
    required this.document,
  });

  @override
  State<OfflineDownloadButton> createState() => _OfflineDownloadButtonState();
}

class _OfflineDownloadButtonState extends State<OfflineDownloadButton> {
  bool _isDownloading = false;

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<LegalResourceProvider>();
    final isCached = provider.isDocumentCached(widget.document.id);

    if (_isDownloading) {
      return const Padding(
        padding: EdgeInsets.all(12.0),
        child: SizedBox(
          width: 20,
          height: 20,
          child: CircularProgressIndicator(strokeWidth: 2.5),
        ),
      );
    }

    return IconButton(
      tooltip: isCached ? 'Disponible Hors-Ligne' : 'Télécharger pour Hors-Ligne',
      icon: Icon(
        isCached ? LucideIcons.checkCircle2 : LucideIcons.downloadCloud,
        color: isCached ? Colors.green : null,
      ),
      onPressed: () async {
        setState(() => _isDownloading = true);
        try {
          if (isCached) {
            await provider.removeDocumentFromCache(widget.document.id);
            if (mounted) {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Document retiré du stockage local.')),
              );
            }
          } else {
            await provider.cacheDocumentOffline(widget.document);
            if (mounted) {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Document sauvegardé pour la lecture hors-ligne.')),
              );
            }
          }
        } finally {
          if (mounted) {
            setState(() => _isDownloading = false);
          }
        }
      },
    );
  }
}
