import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../contexts/tools_provider.dart';
import '../../../contexts/auth_provider.dart';
import '../premium/subscription_screen.dart';
import '../../components/premium_paywall.dart';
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
                    final auth = context.read<AuthStateProvider>();
                    final isLocked = tool.isPremium && !auth.isSubscribed;

                    return GestureDetector(
                      onTap: () {
                        if (isLocked) {
                          showModalBottomSheet(
                            context: context,
                            isScrollControlled: true,
                            backgroundColor: Colors.transparent,
                            builder: (context) => Container(
                              height: MediaQuery.of(context).size.height * 0.7,
                              decoration: BoxDecoration(
                                color: Theme.of(context).scaffoldBackgroundColor,
                                borderRadius: const BorderRadius.vertical(top: Radius.circular(32)),
                              ),
                              child: const PremiumPaywall(),
                            ),
                          );
                        } else {
                          Navigator.push(
                            context,
                            MaterialPageRoute(builder: (context) => ToolDetailScreen(tool: tool, color: widget.categoryColor)),
                          );
                        }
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
                                color: isLocked ? colors.onSurface.withOpacity(0.05) : widget.categoryColor.withOpacity(0.1),
                                borderRadius: BorderRadius.circular(12),
                              ),
                              child: Icon(
                                isLocked ? LucideIcons.lock : widget.categoryIcon, 
                                color: isLocked ? colors.onSurface.withOpacity(0.3) : widget.categoryColor
                              ),
                            ),
                            const SizedBox(width: 16),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                    children: [
                                      Expanded(
                                        child: Text(
                                          tool.title, 
                                          style: textTheme.titleMedium?.copyWith(
                                            fontWeight: FontWeight.w700,
                                            color: isLocked ? colors.onSurface.withOpacity(0.5) : colors.onSurface,
                                          )
                                        ),
                                      ),
                                      if (tool.isPremium)
                                        Icon(LucideIcons.crown, size: 16, color: colors.primary),
                                    ],
                                  ),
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
                                        Icon(LucideIcons.file, size: 14, color: widget.categoryColor.withOpacity(isLocked ? 0.4 : 1.0)),
                                        const SizedBox(width: 4),
                                        Text(
                                          '${tool.fileFormat} • ${tool.fileSize}', 
                                          style: textTheme.labelSmall?.copyWith(
                                            color: widget.categoryColor.withOpacity(isLocked ? 0.4 : 1.0), 
                                            fontWeight: FontWeight.bold
                                          )
                                        ),
                                        const SizedBox(width: 16),
                                      ],
                                      if (isLocked)
                                        Text(
                                          'PREMIUM',
                                          style: textTheme.labelSmall?.copyWith(
                                            color: colors.primary,
                                            fontWeight: FontWeight.w900,
                                          ),
                                        )
                                      else ...[
                                        Icon(LucideIcons.download, size: 14, color: colors.onSurface.withOpacity(0.4)),
                                        const SizedBox(width: 4),
                                        Text('${tool.downloadCount}', style: textTheme.labelSmall?.copyWith(color: colors.onSurface.withOpacity(0.4))),
                                      ],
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
