import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../../contexts/tools_provider.dart';
import '../tools/tools_category_screen.dart';

class ToolsTab extends StatefulWidget {
  const ToolsTab({super.key});

  @override
  State<ToolsTab> createState() => _ToolsTabState();
}

class _ToolsTabState extends State<ToolsTab> {
  @override
  void initState() {
    super.initState();
    // Listen for cross-tab navigation requests
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _checkRequestedCategory();
    });
  }

  void _checkRequestedCategory() {
    final provider = context.read<ToolsProvider>();
    final requestedName = provider.requestedCategoryName;

    if (requestedName != null) {
      // Find the corresponding category data
      final categories = _getToolsCategories();
      final category = categories.firstWhere(
        (c) => c['title'] == requestedName,
        orElse: () => {},
      );

      if (category.isNotEmpty) {
        // Clear the request to avoid re-triggering on pop
        provider.clearRequestedCategory();

        // Push the category screen
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (context) => ToolsCategoryScreen(
              categoryName: category['title'] as String,
              categoryIcon: category['icon'] as IconData,
              categoryColor: category['color'] as Color,
            ),
          ),
        );
      }
    }
  }

  List<Map<String, dynamic>> _getToolsCategories() {
    return [
      {
        'title': 'Contrats',
        'description': 'Modèles de contrats de travail (CDI, CDD, Intérim, Apprentissage...)',
        'icon': LucideIcons.fileSignature,
        'color': const Color(0xFF6366F1), // Indigo
      },
      {
        'title': 'Modèles',
        'description': 'Lettres de licenciement, convocations, attestations, mises en demeure',
        'icon': LucideIcons.fileOutput,
        'color': const Color(0xFF10B981), // Emerald
      },
      {
        'title': 'Guides pratiques',
        'description': 'Procédures CNPS, fiches de calcul, contentieux, inspection du travail',
        'icon': LucideIcons.library,
        'color': const Color(0xFFF59E0B), // Amber
      },
    ];
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final List<Map<String, dynamic>> toolsCategories = _getToolsCategories();

    return Scaffold(
      backgroundColor: Colors.transparent,
      body: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12).copyWith(bottom: 48),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              'Outils',
              style: textTheme.displayMedium,
            ).animate().fadeIn(duration: 400.ms).slideX(begin: -0.1, end: 0),
            const SizedBox(height: 8),
            Text(
              'Accédez à nos modèles de documents, contrats et guides pratiques',
              style: textTheme.bodyLarge?.copyWith(
                color: colors.onSurface.withOpacity(0.6),
                height: 1.4,
              ),
            ).animate().fadeIn(delay: 100.ms).slideX(begin: -0.1, end: 0),
            const SizedBox(height: 32),

            ListView.separated(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: toolsCategories.length,
              separatorBuilder: (context, index) => const SizedBox(height: 16),
              itemBuilder: (context, index) {
                final tool = toolsCategories[index];
                return GestureDetector(
                  onTap: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (context) => ToolsCategoryScreen(
                          categoryName: tool['title'] as String,
                          categoryIcon: tool['icon'] as IconData,
                          categoryColor: tool['color'] as Color,
                        ),
                      ),
                    );
                  },
                  child: Container(
                    decoration: BoxDecoration(
                      color: Theme.of(context).cardColor,
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: Theme.of(context).dividerColor),
                      boxShadow: [
                        BoxShadow(
                          color: colors.shadow.withOpacity(0.04),
                          blurRadius: 10,
                          offset: const Offset(0, 4),
                        ),
                      ],
                    ),
                    padding: const EdgeInsets.all(20),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Container(
                          width: 56,
                          height: 56,
                          decoration: BoxDecoration(
                            color: (tool['color'] as Color).withOpacity(0.12),
                            borderRadius: BorderRadius.circular(16),
                          ),
                          alignment: Alignment.center,
                          child: Icon(tool['icon'] as IconData, size: 28, color: tool['color'] as Color),
                        ),
                        const SizedBox(width: 20),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                tool['title'] as String,
                                style: textTheme.titleLarge?.copyWith(
                                  fontWeight: FontWeight.w700,
                                ),
                              ),
                              const SizedBox(height: 6),
                              Text(
                                tool['description'] as String,
                                style: textTheme.bodyMedium?.copyWith(
                                  color: colors.onSurface.withOpacity(0.6),
                                  height: 1.3,
                                ),
                              ),
                            ],
                          ),
                        ),
                        Center(
                          child: Icon(LucideIcons.chevronRight, color: colors.onSurface.withOpacity(0.3)),
                        ),
                      ],
                    ),
                  ),
                ).animate()
                 .fadeIn(delay: Duration(milliseconds: 150 + (index * 50)))
                 .slideY(begin: 0.1, end: 0);
              },
            ),
          ],
        ),
      ),
    );
  }
}
