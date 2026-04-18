import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../contexts/tools_provider.dart';
import 'tool_detail_screen.dart';

class ToolsCategoryScreen extends StatefulWidget {
  final String categoryName;
  final IconData categoryIcon;
  final Color categoryColor;

  const ToolsCategoryScreen({
    super.key,
    required this.categoryName,
    required this.categoryIcon,
    required this.categoryColor,
  });

  @override
  State<ToolsCategoryScreen> createState() => _ToolsCategoryScreenState();
}

class _ToolsCategoryScreenState extends State<ToolsCategoryScreen> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<ToolsProvider>().loadTools();
    });
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final provider = context.watch<ToolsProvider>();

    final tools = provider.getToolsByCategory(widget.categoryName);

    return Scaffold(
      backgroundColor: Theme.of(context).scaffoldBackgroundColor,
      appBar: AppBar(
        title: Text(widget.categoryName, style: textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold)),
        backgroundColor: Theme.of(context).cardColor,
        elevation: 0,
        centerTitle: true,
      ),
      body: provider.isLoading && tools.isEmpty
          ? const Center(child: CircularProgressIndicator())
          : tools.isEmpty
              ? Center(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(widget.categoryIcon, size: 64, color: colors.onSurface.withOpacity(0.2)),
                      const SizedBox(height: 16),
                      Text("Aucun outil trouvé", style: textTheme.bodyLarge?.copyWith(color: colors.onSurface.withOpacity(0.5))),
                    ],
                  ),
                )
              : ListView.separated(
                  padding: const EdgeInsets.all(24),
                  itemCount: tools.length,
                  separatorBuilder: (context, index) => const SizedBox(height: 16),
                  itemBuilder: (context, index) {
                    final tool = tools[index];
                    return GestureDetector(
                      onTap: () {
                        Navigator.push(
                          context,
                          MaterialPageRoute(builder: (context) => ToolDetailScreen(tool: tool, color: widget.categoryColor)),
                        );
                      },
                      child: Container(
                        padding: const EdgeInsets.all(20),
                        decoration: BoxDecoration(
                          color: Theme.of(context).cardColor,
                          borderRadius: BorderRadius.circular(20),
                          border: Border.all(color: Theme.of(context).dividerColor),
                        ),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Container(
                              width: 48,
                              height: 48,
                              decoration: BoxDecoration(
                                color: widget.categoryColor.withOpacity(0.1),
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Icon(widget.categoryIcon, color: widget.categoryColor),
                            ),
                            const SizedBox(width: 16),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(tool.title, style: textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w700)),
                                  const SizedBox(height: 6),
                                  Text(
                                    tool.description?.replaceAll(RegExp(r'<[^>]*>|&[^;]+;'), '') ?? 'Aucune description',
                                    style: textTheme.bodySmall?.copyWith(color: colors.onSurface.withOpacity(0.6)),
                                    maxLines: 2,
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                  const SizedBox(height: 12),
                                  Row(
                                    children: [
                                      if (tool.fileFormat != null) ...[
                                        Icon(LucideIcons.file, size: 14, color: widget.categoryColor),
                                        const SizedBox(width: 4),
                                        Text('${tool.fileFormat} • ${tool.fileSize}', style: textTheme.labelSmall?.copyWith(color: widget.categoryColor, fontWeight: FontWeight.bold)),
                                        const SizedBox(width: 16),
                                      ],
                                      Icon(LucideIcons.download, size: 14, color: colors.onSurface.withOpacity(0.4)),
                                      const SizedBox(width: 4),
                                      Text('${tool.downloadCount}', style: textTheme.labelSmall?.copyWith(color: colors.onSurface.withOpacity(0.4))),
                                    ],
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    ).animate().fadeIn(delay: Duration(milliseconds: 100 + (index * 50))).slideY(begin: 0.1, end: 0);
                  },
                ),
    );
  }
}
