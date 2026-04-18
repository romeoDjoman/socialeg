import 'package:flutter/material.dart';
import 'package:flutter_html/flutter_html.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/models/tool_model.dart';
import '../../../contexts/tools_provider.dart';

class ToolDetailScreen extends StatelessWidget {
  final Tool tool;
  final Color color;

  const ToolDetailScreen({super.key, required this.tool, required this.color});

  Future<void> _handleDownload(BuildContext context) async {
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

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    final hasContent = tool.description != null && tool.description!.isNotEmpty && tool.description != '<p><br></p>';

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      appBar: AppBar(
        title: Text(tool.category, style: textTheme.titleMedium),
        backgroundColor: Theme.of(context).cardColor,
        elevation: 0,
      ),
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Header
            Container(
              padding: const EdgeInsets.all(24),
              color: Theme.of(context).cardColor,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    decoration: BoxDecoration(
                      color: color.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Text(
                      tool.category.toUpperCase(),
                      style: textTheme.labelSmall?.copyWith(color: color, fontWeight: FontWeight.bold),
                    ),
                  ),
                  const SizedBox(height: 16),
                  Text(tool.title, style: textTheme.displaySmall?.copyWith(fontWeight: FontWeight.bold, fontSize: 24)),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Icon(LucideIcons.calendar, size: 16, color: colors.onSurface.withOpacity(0.5)),
                      const SizedBox(width: 6),
                      Text(
                        tool.publishedAt != null ? '${tool.publishedAt!.day}/${tool.publishedAt!.month}/${tool.publishedAt!.year}' : '-',
                        style: textTheme.bodyMedium?.copyWith(color: colors.onSurface.withOpacity(0.5)),
                      ),
                      const SizedBox(width: 16),
                      Icon(LucideIcons.download, size: 16, color: colors.onSurface.withOpacity(0.5)),
                      const SizedBox(width: 6),
                      Text('${tool.downloadCount} téléchargements', style: textTheme.bodyMedium?.copyWith(color: colors.onSurface.withOpacity(0.5))),
                    ],
                  ),
                ],
              ),
            ),
            
            // Download Action with Visual Thumbnail
            if (tool.fileUrl != null && tool.fileUrl!.isNotEmpty)
              Padding(
                padding: const EdgeInsets.all(24),
                child: Column(
                  children: [
                    // Visual Thumbnail
                    Container(
                      width: double.infinity,
                      padding: const EdgeInsets.all(24),
                      decoration: BoxDecoration(
                        color: colors.surface,
                        borderRadius: BorderRadius.circular(16),
                        border: Border.all(color: colors.outlineVariant.withOpacity(0.5)),
                        boxShadow: [
                          BoxShadow(
                            color: colors.shadow.withOpacity(0.05),
                            blurRadius: 15,
                            offset: const Offset(0, 5),
                          )
                        ]
                      ),
                      child: Column(
                        children: [
                          Container(
                            width: 120,
                            height: 160,
                            decoration: BoxDecoration(
                              color: Theme.of(context).cardColor,
                              borderRadius: BorderRadius.circular(8),
                              border: Border.all(color: colors.outlineVariant.withOpacity(0.3)),
                              boxShadow: [
                                BoxShadow(
                                  color: colors.shadow.withOpacity(0.08),
                                  blurRadius: 8,
                                  offset: const Offset(0, 4),
                                )
                              ]
                            ),
                            child: Stack(
                              children: [
                                // Mock text lines
                                Positioned(
                                  top: 24, left: 16, right: 16,
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Container(height: 6, width: 80, decoration: BoxDecoration(color: colors.onSurface.withOpacity(0.1), borderRadius: BorderRadius.circular(3))),
                                      const SizedBox(height: 12),
                                      Container(height: 4, width: double.infinity, decoration: BoxDecoration(color: colors.onSurface.withOpacity(0.05), borderRadius: BorderRadius.circular(2))),
                                      const SizedBox(height: 6),
                                      Container(height: 4, width: double.infinity, decoration: BoxDecoration(color: colors.onSurface.withOpacity(0.05), borderRadius: BorderRadius.circular(2))),
                                      const SizedBox(height: 6),
                                      Container(height: 4, width: 60, decoration: BoxDecoration(color: colors.onSurface.withOpacity(0.05), borderRadius: BorderRadius.circular(2))),
                                    ],
                                  )
                                ),
                                // Format Icon Bubble
                                Align(
                                  alignment: Alignment.center,
                                  child: Container(
                                    width: 48, height: 48,
                                    decoration: BoxDecoration(
                                      color: color.withOpacity(0.1),
                                      shape: BoxShape.circle,
                                    ),
                                    child: Icon(
                                      tool.fileFormat?.toLowerCase() == 'pdf' ? LucideIcons.fileText : 
                                      tool.fileFormat?.toLowerCase() == 'excel' ? LucideIcons.sheet : LucideIcons.fileEdit,
                                      color: color,
                                      size: 24,
                                    ),
                                  ),
                                ),
                                // Format text
                                Positioned(
                                  bottom: 12, right: 12,
                                  child: Text(
                                    (tool.fileFormat ?? 'FILE').toUpperCase(),
                                    style: textTheme.labelSmall?.copyWith(color: colors.onSurface.withOpacity(0.4), fontWeight: FontWeight.bold)
                                  ),
                                )
                              ],
                            ),
                          ),
                          const SizedBox(height: 24),
                          
                          // The actual download button
                          SizedBox(
                            width: double.infinity,
                            child: ElevatedButton.icon(
                              onPressed: () => _handleDownload(context),
                              icon: const Icon(LucideIcons.downloadCloud),
                              label: Text('Télécharger le document (${tool.fileSize ?? ""})'),
                              style: ElevatedButton.styleFrom(
                                backgroundColor: color,
                                foregroundColor: Colors.white,
                                padding: const EdgeInsets.symmetric(vertical: 16),
                                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                                textStyle: textTheme.titleMedium?.copyWith(fontWeight: FontWeight.bold),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),

            // Html Content
            if (hasContent)
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                child: Html(
                  data: tool.description,
                  style: {
                    "body": Style(
                      margin: Margins.zero,
                      padding: HtmlPaddings.zero,
                      fontSize: FontSize(16),
                      lineHeight: const LineHeight(1.6),
                      color: colors.onSurface.withOpacity(0.8),
                    ),
                  },
                ),
              ),
              
            const SizedBox(height: 48),
          ],
        ),
      ),
    );
  }
}
