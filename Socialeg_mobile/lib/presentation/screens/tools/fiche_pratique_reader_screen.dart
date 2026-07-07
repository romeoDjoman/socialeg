import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:flutter_html/flutter_html.dart';
import '../../../core/models/tool_model.dart';
import 'package:provider/provider.dart';
import '../../../contexts/box_provider.dart';
import '../../../core/models/bookmark_item.dart';
import 'package:flutter/services.dart';

enum ReadingTheme { light, dark, sepia, cream, night }
enum ReadingWidth { narrow, medium, wide }

class FichePratiqueReaderScreen extends StatefulWidget {
  final Tool tool;

  const FichePratiqueReaderScreen({
    super.key,
    required this.tool,
  });

  @override
  State<FichePratiqueReaderScreen> createState() => _FichePratiqueReaderScreenState();
}

class _FichePratiqueReaderScreenState extends State<FichePratiqueReaderScreen> {
  double _fontSize = 18;
  final double _lineHeight = 1.8;
  ReadingTheme _readingTheme = ReadingTheme.light;
  bool _showSettings = false;
  ReadingWidth _readingWidth = ReadingWidth.medium;

  final ScrollController _scrollController = ScrollController();

  @override
  void dispose() {
    _scrollController.dispose();
    super.dispose();
  }

  // Helper for Theme Colors
  Color _getBackgroundColor() {
    switch (_readingTheme) {
      case ReadingTheme.light:
        return Colors.white;
      case ReadingTheme.dark:
        return const Color(0xFF030712); // gray-950
      case ReadingTheme.sepia:
        return const Color(0xFFF4ECD8);
      case ReadingTheme.cream:
        return const Color(0xFFFEF9F3);
      case ReadingTheme.night:
        return const Color(0xFF1A1A1A);
    }
  }

  Color _getTextColor() {
    switch (_readingTheme) {
      case ReadingTheme.light:
        return const Color(0xFF111827); // gray-900
      case ReadingTheme.dark:
        return const Color(0xFFF9FAFB); // gray-50
      case ReadingTheme.sepia:
        return const Color(0xFF5C4B37);
      case ReadingTheme.cream:
        return const Color(0xFF3E3E3E);
      case ReadingTheme.night:
        return const Color(0xFFD4D4D4);
    }
  }

  Color _getAccentColor() {
    switch (_readingTheme) {
      case ReadingTheme.light:
        return const Color(0xFFF9FAFB);
      case ReadingTheme.dark:
        return const Color(0xFF1F2937);
      case ReadingTheme.sepia:
        return const Color(0xFFE8DCC4);
      case ReadingTheme.cream:
        return const Color(0xFFF5EDE1);
      case ReadingTheme.night:
        return const Color(0xFF2A2A2A);
    }
  }

  Color _getCardColor() {
    switch (_readingTheme) {
      case ReadingTheme.light:
        return Colors.white;
      case ReadingTheme.dark:
        return const Color(0xFF111827); // gray-900
      case ReadingTheme.sepia:
        return const Color(0xFFF4ECD8);
      case ReadingTheme.cream:
        return const Color(0xFFFEF9F3);
      case ReadingTheme.night:
        return const Color(0xFF1A1A1A);
    }
  }

  Color _getBorderColor() {
    switch (_readingTheme) {
      case ReadingTheme.light:
        return const Color(0xFFE5E7EB);
      case ReadingTheme.dark:
        return const Color(0xFF1F2937);
      case ReadingTheme.sepia:
        return const Color(0xFFD4C4A8);
      case ReadingTheme.cream:
        return const Color(0xFFE8DCC9);
      case ReadingTheme.night:
        return const Color(0xFF3A3A3A);
    }
  }

  double _getMaxWidth() {
    switch (_readingWidth) {
      case ReadingWidth.narrow:
        return 600;
      case ReadingWidth.medium:
        return 800;
      case ReadingWidth.wide:
        return 1000;
    }
  }

  String _formatDate(DateTime? date) {
    if (date == null) return '-';
    return '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}/${date.year}';
  }

  @override
  Widget build(BuildContext context) {
    final bgColor = _getBackgroundColor();
    final textColor = _getTextColor();
    final accentColor = _getAccentColor();
    final cardColor = _getCardColor();
    final borderColor = _getBorderColor();
    final primaryColor = Theme.of(context).primaryColor;
    final primaryForeground = Theme.of(context).colorScheme.onPrimary;

    final String htmlContent = widget.tool.description ?? 'Aucun contenu disponible pour cette fiche pratique.';

    return Scaffold(
      backgroundColor: bgColor,
      body: Stack(
        children: [
          // Background Color
          Positioned.fill(
            child: Container(color: bgColor),
          ),
          
          // Main Content
          SafeArea(
            bottom: false,
            child: Column(
              children: [
                // Top Navigation Bar
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 8),
                  decoration: BoxDecoration(
                    color: bgColor,
                    border: Border(bottom: BorderSide(color: borderColor, width: 1)),
                  ),
                  child: Row(
                    children: [
                      IconButton(
                        icon: Icon(LucideIcons.arrowLeft, color: textColor),
                        onPressed: () => Navigator.pop(context),
                      ),
                      const Spacer(),
                      Consumer<BoxStateProvider>(
                        builder: (context, boxProvider, _) {
                          final isBookmarked = boxProvider.isBookmarked(
                            widget.tool.id ?? 0,
                            BookmarkType.tool,
                          );
                          return IconButton(
                            icon: Icon(
                              isBookmarked ? LucideIcons.bookmark : LucideIcons.bookmark, 
                              color: isBookmarked ? primaryColor : textColor,
                            ),
                            onPressed: () {
                              HapticFeedback.lightImpact();
                              boxProvider.toggleBookmark(
                                BookmarkItem(
                                  itemId: widget.tool.id ?? 0,
                                  type: BookmarkType.tool,
                                  title: widget.tool.title,
                                  subtitle: widget.tool.category,
                                ),
                              );
                              ScaffoldMessenger.of(context).showSnackBar(
                                SnackBar(
                                  content: Text(isBookmarked
                                      ? "Retiré de Ma Boîte"
                                      : "Ajouté à Ma Boîte"),
                                  behavior: SnackBarBehavior.floating,
                                  duration: const Duration(seconds: 2),
                                ),
                              );
                            },
                          );
                        },
                      ),
                      IconButton(
                        icon: Icon(LucideIcons.type, color: _showSettings ? primaryColor : textColor),
                        onPressed: () {
                          setState(() {
                            _showSettings = !_showSettings;
                          });
                        },
                      ),
                    ],
                  ),
                ),

                // Main Reading Area
                Expanded(
                  child: Center(
                    child: ConstrainedBox(
                      constraints: BoxConstraints(maxWidth: _getMaxWidth()),
                      child: SingleChildScrollView(
                        controller: _scrollController,
                        physics: const BouncingScrollPhysics(),
                        child: Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 48.0),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              // Type Badge
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                                decoration: BoxDecoration(
                                  color: accentColor,
                                  borderRadius: BorderRadius.circular(6),
                                  border: Border.all(color: borderColor),
                                ),
                                child: Text(
                                  widget.tool.category.toUpperCase(),
                                  style: TextStyle(
                                    color: textColor.withOpacity(0.7),
                                    fontSize: 11,
                                    fontWeight: FontWeight.w700,
                                    letterSpacing: 1,
                                  ),
                                ),
                              ).animate().fadeIn(duration: 400.ms).slideY(begin: 0.2, end: 0),
                              
                              const SizedBox(height: 24),
                              
                              // Title
                              Text(
                                widget.tool.title,
                                style: TextStyle(
                                  color: textColor,
                                  fontSize: 32,
                                  fontWeight: FontWeight.w900,
                                  height: 1.2,
                                  letterSpacing: -0.5,
                                ),
                              ).animate().fadeIn(delay: 100.ms, duration: 400.ms).slideY(begin: 0.1, end: 0),
                              
                              const SizedBox(height: 24),
                              
                              // Meta Info
                              Row(
                                children: [
                                  Icon(LucideIcons.calendar, size: 14, color: textColor.withOpacity(0.5)),
                                  const SizedBox(width: 8),
                                  Text(
                                    _formatDate(widget.tool.publishedAt),
                                    style: TextStyle(
                                      color: textColor.withOpacity(0.6),
                                      fontSize: 13,
                                    ),
                                  ),
                                ],
                              ).animate().fadeIn(delay: 200.ms, duration: 400.ms),
                              
                              const SizedBox(height: 48),
                              
                              // Body Content
                              Html(
                                data: htmlContent,
                                style: {
                                  "body": Style(
                                    margin: Margins.zero,
                                    padding: HtmlPaddings.zero,
                                    fontSize: FontSize(_fontSize),
                                    lineHeight: LineHeight(_lineHeight),
                                    color: textColor.withOpacity(0.9),
                                    fontFamily: 'Inter',
                                  ),
                                  "h1": Style(
                                    fontSize: FontSize(_fontSize * 1.5),
                                    fontWeight: FontWeight.w800,
                                    color: textColor,
                                    margin: Margins.only(top: 32, bottom: 16),
                                  ),
                                  "h2": Style(
                                    fontSize: FontSize(_fontSize * 1.3),
                                    fontWeight: FontWeight.w700,
                                    color: textColor,
                                    margin: Margins.only(top: 24, bottom: 12),
                                  ),
                                  "h3": Style(
                                    fontSize: FontSize(_fontSize * 1.1),
                                    fontWeight: FontWeight.w600,
                                    color: textColor,
                                    margin: Margins.only(top: 20, bottom: 10),
                                  ),
                                  "a": Style(
                                    color: primaryColor,
                                    textDecoration: TextDecoration.underline,
                                  ),
                                  "li": Style(
                                    margin: Margins.only(bottom: 8),
                                  ),
                                },
                              ).animate().fadeIn(delay: 300.ms, duration: 600.ms),
                              
                              const SizedBox(height: 100),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
          
          // Typography Settings Overlay
          if (_showSettings)
            Positioned(
              top: MediaQuery.of(context).padding.top + 56,
              right: 16,
              child: _buildSettingsMenu(context, cardColor, textColor, borderColor, bgColor),
            ),
        ],
      ),
    );
  }

  Widget _buildSettingsMenu(BuildContext context, Color cardColor, Color textColor, Color borderColor, Color bgColor) {
    return Material(
      color: Colors.transparent,
      child: Container(
        width: 320,
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          color: cardColor,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: borderColor),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.1),
              blurRadius: 30,
              offset: const Offset(0, 10),
            )
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisSize: MainAxisSize.min,
          children: [
            // Themes
            Text(
              'THÈME',
              style: TextStyle(
                color: textColor.withOpacity(0.5),
                fontSize: 10,
                fontWeight: FontWeight.bold,
                letterSpacing: 1,
              ),
            ),
            const SizedBox(height: 12),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                _buildThemeButton(ReadingTheme.light, Colors.white, Colors.black),
                _buildThemeButton(ReadingTheme.sepia, const Color(0xFFF4ECD8), const Color(0xFF5C4B37)),
                _buildThemeButton(ReadingTheme.cream, const Color(0xFFFEF9F3), const Color(0xFF3E3E3E)),
                _buildThemeButton(ReadingTheme.dark, const Color(0xFF111827), Colors.white),
                _buildThemeButton(ReadingTheme.night, const Color(0xFF1A1A1A), const Color(0xFFD4D4D4)),
              ],
            ),
            const SizedBox(height: 24),

            // Font Size
            Text(
              'TAILLE DE POLICE',
              style: TextStyle(
                color: textColor.withOpacity(0.5),
                fontSize: 10,
                fontWeight: FontWeight.bold,
                letterSpacing: 1,
              ),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Text('A', style: TextStyle(color: textColor, fontSize: 14)),
                Expanded(
                  child: Slider(
                    value: _fontSize,
                    min: 14,
                    max: 28,
                    divisions: 7,
                    activeColor: Theme.of(context).primaryColor,
                    inactiveColor: borderColor,
                    onChanged: (val) {
                      setState(() {
                        _fontSize = val;
                      });
                    },
                  ),
                ),
                Text('A', style: TextStyle(color: textColor, fontSize: 24, fontWeight: FontWeight.bold)),
              ],
            ),
          ],
        ),
      ).animate().fadeIn(duration: 200.ms).slideY(begin: -0.05, end: 0),
    );
  }

  Widget _buildThemeButton(ReadingTheme theme, Color bg, Color text) {
    final isSelected = _readingTheme == theme;
    return GestureDetector(
      onTap: () {
        setState(() {
          _readingTheme = theme;
        });
      },
      child: Container(
        width: 44,
        height: 44,
        decoration: BoxDecoration(
          color: bg,
          shape: BoxShape.circle,
          border: Border.all(
            color: isSelected ? Theme.of(context).primaryColor : Colors.grey.withOpacity(0.3),
            width: isSelected ? 2 : 1,
          ),
          boxShadow: isSelected
              ? [
                  BoxShadow(
                    color: Theme.of(context).primaryColor.withOpacity(0.3),
                    blurRadius: 8,
                    offset: const Offset(0, 2),
                  )
                ]
              : [],
        ),
        child: Center(
          child: Text(
            'Aa',
            style: TextStyle(color: text, fontWeight: FontWeight.bold, fontSize: 14),
          ),
        ),
      ),
    );
  }
}
