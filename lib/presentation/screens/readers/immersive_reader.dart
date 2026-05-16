import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';

class ImmersiveReaderProps {
  final String id;
  final String title;
  final String? subtitle;
  final String type;
  final int? pages;
  final List<String> content;

  ImmersiveReaderProps({
    required this.id,
    required this.title,
    this.subtitle,
    required this.type,
    this.pages,
    required this.content,
  });
}

enum ReadingTheme { light, dark, sepia, cream, night }

enum ReadingWidth { narrow, medium, wide }

class ImmersiveReaderScreen extends StatefulWidget {
  final ImmersiveReaderProps document;
  final VoidCallback onClose;

  const ImmersiveReaderScreen({
    super.key,
    required this.document,
    required this.onClose,
  });

  @override
  State<ImmersiveReaderScreen> createState() => _ImmersiveReaderScreenState();
}

class _ImmersiveReaderScreenState extends State<ImmersiveReaderScreen> {
  int _currentPage = 0;
  double _fontSize = 18;
  final double _lineHeight = 1.8;
  bool _isSearchOpen = false;
  final List<int> _bookmarks = [];
  ReadingTheme _readingTheme = ReadingTheme.light;
  bool _showTableOfContents = false;
  bool _showSettings = false;
  ReadingWidth _readingWidth = ReadingWidth.medium;
  bool _focusMode = false;

  final ScrollController _scrollController = ScrollController();
  final TextEditingController _searchController = TextEditingController();

  @override
  void dispose() {
    _scrollController.dispose();
    _searchController.dispose();
    super.dispose();
  }

  void _scrollToTop() {
    if (_scrollController.hasClients) {
      _scrollController.animateTo(
        0,
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeOut,
      );
    }
  }

  void _handleNextPage() {
    if (_currentPage < widget.document.content.length - 1) {
      setState(() {
        _currentPage++;
      });
      _scrollToTop();
    }
  }

  void _handlePrevPage() {
    if (_currentPage > 0) {
      setState(() {
        _currentPage--;
      });
      _scrollToTop();
    }
  }

  void _toggleBookmark() {
    setState(() {
      if (_bookmarks.contains(_currentPage)) {
        _bookmarks.remove(_currentPage);
      } else {
        _bookmarks.add(_currentPage);
      }
    });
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

  @override
  Widget build(BuildContext context) {
    final bgColor = _getBackgroundColor();
    final textColor = _getTextColor();
    final accentColor = _getAccentColor();
    final cardColor = _getCardColor();
    final borderColor = _getBorderColor();
    final primaryColor = Theme.of(context).primaryColor;
    final primaryForeground = Theme.of(context).colorScheme.onPrimary;

    return Scaffold(
      backgroundColor: bgColor,
      body: Stack(
        children: [
          // Content Area
          Positioned.fill(
            child: GestureDetector(
              onTap: () {
                if (_showSettings) setState(() => _showSettings = false);
                if (_showTableOfContents) {
                  setState(() => _showTableOfContents = false);
                }
              },
              child: Padding(
                padding: const EdgeInsets.only(top: 120, bottom: 80),
                child: Center(
                  child: ConstrainedBox(
                    constraints: BoxConstraints(maxWidth: _getMaxWidth()),
                    child: ListView(
                      controller: _scrollController,
                      padding: const EdgeInsets.all(24),
                      children: [
                        Container(
                          padding: const EdgeInsets.all(32),
                          decoration: BoxDecoration(
                            color: cardColor,
                            borderRadius: BorderRadius.circular(24),
                            boxShadow: [
                              BoxShadow(
                                color: Colors.black.withValues(alpha: 0.05),
                                blurRadius: 20,
                                offset: const Offset(0, 10),
                              )
                            ],
                          ),
                            child: Column(
                              children: [
                                Text(
                                  widget.document.content[_currentPage],
                                  style: TextStyle(
                                    color: textColor,
                                    fontSize: _fontSize,
                                    height: _lineHeight,
                                    fontWeight: FontWeight.w400,
                                  ),
                                ),
                                if (_currentPage == widget.document.content.length - 1)
                                  _buildLegalFooter(textColor),
                              ],
                            ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ),

          // Side Navigation Arrows
          if (!_focusMode) ...[
            if (_currentPage > 0)
              Positioned(
                left: 24,
                top: MediaQuery.of(context).size.height / 2 - 28,
                child: _buildNavArrow(LucideIcons.chevronLeft, _handlePrevPage,
                    accentColor, textColor),
              ),
            if (_currentPage < widget.document.content.length - 1)
              Positioned(
                right: 24,
                top: MediaQuery.of(context).size.height / 2 - 28,
                child: _buildNavArrow(LucideIcons.chevronRight, _handleNextPage,
                    accentColor, textColor),
              ),
          ],

          // Top Bar
          AnimatedPositioned(
            duration: const Duration(milliseconds: 300),
            top: _focusMode ? -120 : 0,
            left: 0,
            right: 0,
            child: Column(
              children: [
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                  decoration: BoxDecoration(
                    color: accentColor.withValues(alpha: 0.95),
                    border: Border(bottom: BorderSide(color: borderColor)),
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      // Close button
                      IconButton(
                        onPressed: widget.onClose,
                        icon: Icon(LucideIcons.x, color: textColor),
                        style: IconButton.styleFrom(
                          backgroundColor: primaryColor.withValues(alpha: 0.1),
                          shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(12)),
                        ),
                      ),

                      // Tool icons
                      Row(
                        children: [
                          _buildTopIcon(
                              _focusMode ? LucideIcons.eye : LucideIcons.eyeOff,
                              _focusMode,
                              () => setState(() => _focusMode = !_focusMode),
                              textColor,
                              primaryColor,
                              accentColor,
                              primaryForeground),
                          const SizedBox(width: 8),
                          _buildTopIcon(LucideIcons.menu, _showTableOfContents,
                              () {
                            setState(() {
                              _showTableOfContents = !_showTableOfContents;
                              _showSettings = false;
                            });
                          }, textColor, primaryColor, accentColor,
                              primaryForeground),
                          const SizedBox(width: 8),
                          _buildTopIcon(LucideIcons.search, _isSearchOpen, () {
                            setState(() {
                              _isSearchOpen = !_isSearchOpen;
                              _showSettings = false;
                            });
                          }, textColor, primaryColor, accentColor,
                              primaryForeground),
                          const SizedBox(width: 8),
                          _buildTopIcon(
                              _bookmarks.contains(_currentPage)
                                  ? LucideIcons.bookmark
                                  : LucideIcons.bookmark,
                              _bookmarks.contains(_currentPage),
                              _toggleBookmark,
                              textColor,
                              primaryColor,
                              accentColor,
                              primaryForeground),
                          const SizedBox(width: 8),
                          _buildTopIcon(LucideIcons.settings, _showSettings,
                              () {
                            setState(() {
                              _showSettings = !_showSettings;
                              _showTableOfContents = false;
                              _isSearchOpen = false;
                            });
                          }, textColor, primaryColor, accentColor,
                              primaryForeground),
                        ],
                      )
                    ],
                  ),
                ),
                // Title Area
                Container(
                  width: double.infinity,
                  padding:
                      const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                  decoration: BoxDecoration(
                    color: accentColor.withValues(alpha: 0.95),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        widget.document.title,
                        style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.bold,
                            color: textColor),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                      if (widget.document.subtitle != null) ...[
                        const SizedBox(height: 2),
                        Text(
                          widget.document.subtitle!,
                          style: TextStyle(
                              fontSize: 12, color: textColor.withOpacity(0.7)),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ]
                    ],
                  ),
                ),
                // Search Bar
                if (_isSearchOpen)
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.symmetric(
                        horizontal: 24, vertical: 12),
                    decoration: BoxDecoration(
                      color: accentColor.withValues(alpha: 0.95),
                    ),
                    child: TextField(
                      controller: _searchController,
                      style: TextStyle(color: textColor),
                      decoration: InputDecoration(
                        hintText: "Rechercher dans le document...",
                        hintStyle: TextStyle(color: textColor.withValues(alpha: 0.5)),
                        prefixIcon: Icon(LucideIcons.search,
                            color: textColor.withValues(alpha: 0.5)),
                        filled: true,
                        fillColor: cardColor,
                        border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide: BorderSide.none,
                        ),
                      ),
                    )
                        .animate()
                        .slideY(begin: -0.2, end: 0, duration: 200.ms)
                        .fadeIn(),
                  ),
              ],
            ),
          ),

          // Bottom Bar
          AnimatedPositioned(
            duration: const Duration(milliseconds: 300),
            bottom: _focusMode ? -100 : 0,
            left: 0,
            right: 0,
            child: Column(
              children: [
                // Progress Bar
                Container(
                  height: 4,
                  width: double.infinity,
                  color: accentColor,
                  alignment: Alignment.centerLeft,
                  child: FractionallySizedBox(
                    widthFactor:
                        (_currentPage + 1) / widget.document.content.length,
                    child: Container(
                      color: primaryColor,
                    ),
                  ),
                ),
                // Controls
                Container(
                  color: accentColor.withValues(alpha: 0.95),
                  padding:
                      const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      TextButton.icon(
                        onPressed: _currentPage > 0 ? _handlePrevPage : null,
                        icon: const Icon(LucideIcons.chevronLeft, size: 20),
                        label: const Text("Précédent"),
                        style: TextButton.styleFrom(
                          foregroundColor: textColor,
                          disabledForegroundColor: textColor.withValues(alpha: 0.4),
                        ),
                      ),
                      Column(
                        children: [
                          Text(
                            "${_currentPage + 1} / ${widget.document.content.length}",
                            style: TextStyle(
                                fontSize: 16,
                                fontWeight: FontWeight.bold,
                                color: textColor),
                          ),
                          Text(
                            "${(((_currentPage + 1) / widget.document.content.length) * 100).round()}% complété",
                            style: TextStyle(
                                fontSize: 12,
                                color: textColor.withValues(alpha: 0.6)),
                          )
                        ],
                      ),
                      TextButton(
                        onPressed:
                            _currentPage < widget.document.content.length - 1
                                ? _handleNextPage
                                : null,
                        style: TextButton.styleFrom(
                          foregroundColor: textColor,
                          disabledForegroundColor: textColor.withOpacity(0.4),
                        ),
                        child: const Row(
                          children: [
                            Text("Suivant"),
                            SizedBox(width: 8),
                            Icon(LucideIcons.chevronRight, size: 20),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),

          // Settings Panel
          if (_showSettings)
            Positioned(
              top: 80,
              right: 24,
              child: _buildSettingsPanel(
                  cardColor, textColor, borderColor, accentColor, primaryColor),
            ),
        ],
      ),
    );
  }

  Widget _buildNavArrow(IconData icon, VoidCallback onTap, Color bg, Color fg) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(30),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration:
            BoxDecoration(color: bg, shape: BoxShape.circle, boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.1),
            blurRadius: 10,
            offset: const Offset(0, 4),
          )
        ]),
        child: Icon(icon, color: fg),
      ),
    ).animate().fadeIn().scale();
  }

  Widget _buildTopIcon(
      IconData icon,
      bool isActive,
      VoidCallback onTap,
      Color textColor,
      Color primaryColor,
      Color accentColor,
      Color primaryForeground) {
    return IconButton(
      onPressed: onTap,
      icon:
          Icon(icon, color: isActive ? primaryForeground : textColor, size: 20),
      style: IconButton.styleFrom(
        backgroundColor: isActive ? primaryColor : accentColor,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        padding: const EdgeInsets.all(10),
      ),
    );
  }

  Widget _buildSettingsPanel(Color cardColor, Color textColor,
      Color borderColor, Color accentColor, Color primaryColor) {
    return Container(
      width: 320,
      decoration: BoxDecoration(
        color: cardColor,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: borderColor),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.1),
            blurRadius: 20,
            offset: const Offset(0, 10),
          )
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text("Paramètres de lecture",
                    style: TextStyle(
                        color: textColor,
                        fontWeight: FontWeight.bold,
                        fontSize: 16)),
                IconButton(
                  icon: Icon(LucideIcons.x, size: 16, color: textColor),
                  onPressed: () => setState(() => _showSettings = false),
                  padding: EdgeInsets.zero,
                  constraints: const BoxConstraints(),
                )
              ],
            ),
          ),
          Divider(color: borderColor, height: 1),
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _buildSettingLabel(
                    LucideIcons.palette, "Thème de lecture", textColor),
                const SizedBox(height: 12),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: ReadingTheme.values.map((theme) {
                    return GestureDetector(
                      onTap: () => setState(() => _readingTheme = theme),
                      child: Container(
                        width: 40,
                        height: 40,
                        decoration: BoxDecoration(
                          color: _getThemePreviewColor(theme),
                          border: Border.all(
                            color: _readingTheme == theme
                                ? primaryColor
                                : borderColor,
                            width: _readingTheme == theme ? 2 : 1,
                          ),
                          borderRadius: BorderRadius.circular(8),
                        ),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 24),
                _buildSettingLabel(LucideIcons.type,
                    "Taille de police (${_fontSize.toInt()}px)", textColor),
                const SizedBox(height: 12),
                Row(
                  children: [
                    IconButton(
                      onPressed: _fontSize > 14
                          ? () => setState(() => _fontSize -= 2)
                          : null,
                      icon: const Icon(LucideIcons.minus),
                      color: textColor,
                    ),
                    Expanded(
                      child: Slider(
                        value: _fontSize,
                        min: 14,
                        max: 28,
                        divisions: 7,
                        onChanged: (val) => setState(() => _fontSize = val),
                        activeColor: primaryColor,
                      ),
                    ),
                    IconButton(
                      onPressed: _fontSize < 28
                          ? () => setState(() => _fontSize += 2)
                          : null,
                      icon: const Icon(LucideIcons.plus),
                      color: textColor,
                    ),
                  ],
                ),
                const SizedBox(height: 24),
                _buildSettingLabel(
                    LucideIcons.alignCenter, "Largeur de colonne", textColor),
                const SizedBox(height: 12),
                Row(
                  children: ReadingWidth.values.map((width) {
                    return Expanded(
                      child: Padding(
                        padding: EdgeInsets.only(
                            right: width != ReadingWidth.wide ? 8.0 : 0.0),
                        child: InkWell(
                          onTap: () => setState(() => _readingWidth = width),
                          child: Container(
                            padding: const EdgeInsets.symmetric(vertical: 8),
                            alignment: Alignment.center,
                            decoration: BoxDecoration(
                              color: _readingWidth == width
                                  ? primaryColor
                                  : accentColor,
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Text(
                              width == ReadingWidth.narrow
                                  ? "Étroit"
                                  : width == ReadingWidth.medium
                                      ? "Moyen"
                                      : "Large",
                              style: TextStyle(
                                color: _readingWidth == width
                                    ? Theme.of(context).colorScheme.onPrimary
                                    : textColor,
                                fontSize: 12,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                          ),
                        ),
                      ),
                    );
                  }).toList(),
                )
              ],
            ),
          )
        ],
      ),
    ).animate().fadeIn().slideY(begin: -0.1, end: 0, duration: 200.ms);
  }

  Widget _buildSettingLabel(IconData icon, String label, Color textColor) {
    return Row(
      children: [
        Icon(icon, size: 16, color: textColor),
        const SizedBox(width: 8),
        Text(label,
            style: TextStyle(
                color: textColor, fontWeight: FontWeight.bold, fontSize: 14)),
      ],
    );
  }

  Widget _buildLegalFooter(Color textColor) {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 40),
      child: Column(
        children: [
          const Divider(),
          const SizedBox(height: 24),
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: textColor.withOpacity(0.03),
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: textColor.withOpacity(0.05)),
            ),
            child: Text(
              "AVERTISSEMENT : Socialeg fournit ces informations à titre documentaire. Consultez un avocat pour tout conseil juridique personnalisé.",
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 11,
                fontStyle: FontStyle.italic,
                height: 1.5,
                color: textColor.withOpacity(0.5),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Color _getThemePreviewColor(ReadingTheme theme) {
    switch (theme) {
      case ReadingTheme.light:
        return Colors.white;
      case ReadingTheme.dark:
        return const Color(0xFF030712);
      case ReadingTheme.sepia:
        return const Color(0xFFF4ECD8);
      case ReadingTheme.cream:
        return const Color(0xFFFEF9F3);
      case ReadingTheme.night:
        return const Color(0xFF1A1A1A);
    }
  }
}
