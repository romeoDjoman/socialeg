import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../contexts/tools_provider.dart';
import '../../../contexts/auth_provider.dart';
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
      body: CustomScrollView(
        physics: const BouncingScrollPhysics(),
        slivers: [
          SliverAppBar(
            expandedHeight: 200,
            pinned: true,
            stretch: true,
            backgroundColor: widget.categoryColor,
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
                    color: widget.categoryColor,
                    child: CustomPaint(
                      painter: _BackgroundPatternPainter(
                          color: Colors.white.withOpacity(0.05)),
                    ),
                  ),
                  Positioned(
                    right: -20,
                    bottom: -20,
                    child: Icon(
                      widget.categoryIcon,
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
                widget.categoryName,
                style: textTheme.titleLarge?.copyWith(
                  fontWeight: FontWeight.w900,
                  color: Colors.white,
                  letterSpacing: -0.5,
                ),
              ),
              centerTitle: true,
            ),
          ),
          if (provider.isLoading && tools.isEmpty)
            const SliverFillRemaining(
              child: Center(child: CircularProgressIndicator()),
            )
          else if (tools.isEmpty)
            SliverFillRemaining(
              child: Center(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Icon(widget.categoryIcon,
                        size: 64, color: colors.onSurface.withOpacity(0.2)),
                    const SizedBox(height: 16),
                    Text("Aucun outil trouvé",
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
                    final tool = tools[index];
                    final auth = context.read<AuthStateProvider>();
                    final isLocked = tool.isPremium && !auth.isSubscribed;

                    return Padding(
                      padding: const EdgeInsets.only(bottom: 16.0),
                      child: GestureDetector(
                        onTap: () {
                          if (isLocked) {
                            showModalBottomSheet(
                              context: context,
                              isScrollControlled: true,
                              backgroundColor: Colors.transparent,
                              builder: (context) => Container(
                                height:
                                    MediaQuery.of(context).size.height * 0.7,
                                decoration: BoxDecoration(
                                  color:
                                      Theme.of(context).scaffoldBackgroundColor,
                                  borderRadius: const BorderRadius.vertical(
                                      top: Radius.circular(32)),
                                ),
                                child: const PremiumPaywall(),
                              ),
                            );
                          } else {
                            Navigator.push(
                              context,
                              MaterialPageRoute(
                                  builder: (context) => ToolDetailScreen(
                                      tool: tool, color: widget.categoryColor)),
                            );
                          }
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
                                  color: isLocked
                                      ? colors.onSurface.withOpacity(0.05)
                                      : widget.categoryColor.withOpacity(0.1),
                                  borderRadius: BorderRadius.circular(16),
                                ),
                                alignment: Alignment.center,
                                child: Icon(
                                    isLocked
                                        ? LucideIcons.lock
                                        : LucideIcons.fileText,
                                    size: 28,
                                    color: isLocked
                                        ? colors.onSurface.withOpacity(0.3)
                                        : widget.categoryColor),
                              ),
                              const SizedBox(width: 16),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Row(
                                      mainAxisAlignment:
                                          MainAxisAlignment.spaceBetween,
                                      children: [
                                        Expanded(
                                          child: Text(
                                            tool.title,
                                            style:
                                                textTheme.titleMedium?.copyWith(
                                              fontWeight: FontWeight.w800,
                                              color: isLocked
                                                  ? colors.onSurface
                                                      .withOpacity(0.6)
                                                  : colors.onSurface,
                                              height: 1.2,
                                            ),
                                            maxLines: 2,
                                            overflow: TextOverflow.ellipsis,
                                          ),
                                        ),
                                        if (tool.isPremium)
                                          Padding(
                                            padding: const EdgeInsets.only(
                                                left: 8.0),
                                            child: Icon(LucideIcons.crown,
                                                size: 18,
                                                color: colors.primary),
                                          ),
                                      ],
                                    ),
                                    const SizedBox(height: 8),
                                    Text(
                                      tool.description?.replaceAll(
                                              RegExp(r'<[^>]*>|&[^;]+;'), '') ??
                                          'Aucune description',
                                      style: textTheme.bodySmall?.copyWith(
                                        color:
                                            colors.onSurface.withOpacity(0.6),
                                        height: 1.4,
                                      ),
                                      maxLines: 2,
                                      overflow: TextOverflow.ellipsis,
                                    ),
                                    const SizedBox(height: 16),
                                    Row(
                                      children: [
                                        if (tool.fileFormat != null) ...[
                                          Container(
                                            padding: const EdgeInsets.symmetric(
                                                horizontal: 8, vertical: 4),
                                            decoration: BoxDecoration(
                                              color: colors.onSurface
                                                  .withOpacity(0.05),
                                              borderRadius:
                                                  BorderRadius.circular(6),
                                            ),
                                            child: Text(
                                              tool.fileFormat!.toUpperCase(),
                                              style: textTheme.labelSmall
                                                  ?.copyWith(
                                                color: colors.onSurface
                                                    .withOpacity(0.6),
                                                fontWeight: FontWeight.w800,
                                              ),
                                            ),
                                          ),
                                          const SizedBox(width: 8),
                                          Text(tool.fileSize ?? '',
                                              style: textTheme.labelSmall
                                                  ?.copyWith(
                                                color: colors.onSurface
                                                    .withOpacity(0.5),
                                                fontWeight: FontWeight.w600,
                                              )),
                                          const Spacer(),
                                        ],
                                        if (isLocked)
                                          Text(
                                            'PREMIUM',
                                            style:
                                                textTheme.labelSmall?.copyWith(
                                              color: colors.primary,
                                              fontWeight: FontWeight.w900,
                                              letterSpacing: 0.5,
                                            ),
                                          )
                                        else ...[
                                          Icon(LucideIcons.download,
                                              size: 14,
                                              color: colors.onSurface
                                                  .withOpacity(0.4)),
                                          const SizedBox(width: 4),
                                          Text('${tool.downloadCount}',
                                              style: textTheme.labelSmall
                                                  ?.copyWith(
                                                color: colors.onSurface
                                                    .withOpacity(0.5),
                                                fontWeight: FontWeight.w600,
                                              )),
                                        ],
                                      ],
                                    ),
                                  ],
                                ),
                              ),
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
                  childCount: tools.length,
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
