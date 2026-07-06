import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_html/flutter_html.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:go_router/go_router.dart';
import 'package:provider/provider.dart';
import 'package:share_plus/share_plus.dart';
import 'package:google_fonts/google_fonts.dart';

import '../../../core/models/analysis_model.dart';
import '../../../core/services/user_preferences_service.dart';
import '../../../contexts/auth_provider.dart';
import '../../../contexts/box_provider.dart';
import '../../../core/models/bookmark_item.dart';
import '../../components/premium_paywall.dart';

class AnalysisReaderScreen extends StatefulWidget {
  final Analysis analysis;

  const AnalysisReaderScreen({super.key, required this.analysis});

  @override
  State<AnalysisReaderScreen> createState() => _AnalysisReaderScreenState();
}

class _AnalysisReaderScreenState extends State<AnalysisReaderScreen> {
  final ScrollController _scrollController = ScrollController();

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthStateProvider>();
    final isSubscribed = auth.isSubscribed;
    final isLocked = widget.analysis.isPremium && !isSubscribed;

    final prefs = context.watch<UserPreferencesService>();
    final theme = Theme.of(context);
    final bgColor = theme.scaffoldBackgroundColor;
    final textColor = theme.colorScheme.onSurface;



    return Scaffold(
      backgroundColor: bgColor,
      appBar: AppBar(
        leading: IconButton(
          icon: Icon(LucideIcons.arrowLeft, color: textColor),
          onPressed: () => context.pop(),
        ),
        actions: [
          Consumer<BoxStateProvider>(
            builder: (context, boxProvider, child) {
              final isBookmarked = boxProvider.isBookmarked(
                widget.analysis.id,
                BookmarkType.analysis,
              );
              return IconButton(
                icon: Icon(
                    isBookmarked ? LucideIcons.bookmark : LucideIcons.bookmark,
                    color: isBookmarked
                        ? theme.primaryColor
                        : textColor.withOpacity(0.5)),
                onPressed: () {
                  HapticFeedback.lightImpact();
                  boxProvider.toggleBookmark(
                    BookmarkItem(
                      itemId: widget.analysis.id,
                      type: BookmarkType.analysis,
                      title: widget.analysis.title,
                      subtitle: widget.analysis.category?.name ?? "Analyse",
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
            icon:
                Icon(LucideIcons.settings2, color: textColor.withOpacity(0.5)),
            onPressed: () => _showAdvancedSettings(context, prefs),
          ),
          _buildMoreMenu(textColor),
        ],
        elevation: 0,
        backgroundColor: bgColor,
      ),
      body: SingleChildScrollView(
        controller: _scrollController,
        child: Center(
          child: Container(
            constraints:
                BoxConstraints(maxWidth: 800 * prefs.columnWidthFactor),
            padding:
                const EdgeInsets.symmetric(horizontal: 24.0, vertical: 40.0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (widget.analysis.category != null) ...[
                  Text(
                    widget.analysis.category!.name.toUpperCase(),
                    style: TextStyle(
                        color: theme.primaryColor,
                        fontWeight: FontWeight.bold,
                        letterSpacing: 1.5,
                        fontSize: 12),
                  ),
                  const SizedBox(height: 16),
                ],
                Text(
                  widget.analysis.title,
                  style: GoogleFonts.getFont(
                    prefs.fontFamily,
                    fontWeight: FontWeight.bold,
                    fontSize: prefs.fontSize * 1.5,
                    height: 1.2,
                    color: textColor,
                  ),
                ),
                const SizedBox(height: 32),
                _buildExpertInfo(textColor),
                const SizedBox(height: 40),
                if (widget.analysis.excerpt.isNotEmpty) ...[
                  _buildExcerpt(theme.primaryColor, textColor, prefs),
                  const SizedBox(height: 40),
                ],
                Divider(color: textColor.withOpacity(0.05)),
                const SizedBox(height: 32),
                if (isLocked)
                  PremiumPaywall(color: theme.primaryColor)
                else
                  Html(
                    data: widget.analysis.content,
                    style: {
                      "body": Style(
                        fontFamily: prefs.fontFamily,
                        fontSize: FontSize(prefs.fontSize),
                        lineHeight: LineHeight(prefs.lineHeight),
                        color: textColor,
                        margin: Margins.zero,
                      ),
                      "h2": Style(
                          fontSize: FontSize(prefs.fontSize * 1.3),
                          fontWeight: FontWeight.bold,
                          margin: Margins.only(top: 32, bottom: 16)),
                      "p": Style(margin: Margins.only(bottom: 20)),
                    },
                  ),
                const SizedBox(height: 80),
                Center(
                    child: Text("— Fin de l'analyse —",
                        style: TextStyle(
                            color: Colors.grey[800],
                            fontStyle: FontStyle.italic))),
                _buildLegalFooter(textColor),
                const SizedBox(height: 60),
              ],
            ),
          ),
        ),
      ),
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
              "AVERTISSEMENT : Les analyses publiées sur Socialeg sont des opinions d'experts et ne constituent pas un conseil juridique engageant la responsabilité de la plateforme.",
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 11,
                fontStyle: FontStyle.italic,
                height: 1.5,
                color: Colors.grey[800],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildExpertInfo(Color textColor) {
    if (widget.analysis.expert == null) return const SizedBox.shrink();
    return Row(
      children: [
        CircleAvatar(
          radius: 24,
          backgroundColor: textColor.withOpacity(0.1),
          backgroundImage: widget.analysis.expert!.avatarUrl.isNotEmpty
              ? NetworkImage(widget.analysis.expert!.avatarUrl)
              : null,
          child: widget.analysis.expert!.avatarUrl.isEmpty
              ? Icon(LucideIcons.user, color: textColor.withOpacity(0.5))
              : null,
        ),
        const SizedBox(width: 16),
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(widget.analysis.expert!.fullName,
                style: TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: 16,
                    color: textColor)),
            Text(widget.analysis.expert!.titleRole,
                style:
                    TextStyle(color: Colors.grey[800], fontSize: 13)),
          ],
        ),
      ],
    );
  }

  Widget _buildExcerpt(
      Color accentColor, Color textColor, UserPreferencesService prefs) {
    return Container(
      decoration: BoxDecoration(
          border: Border(left: BorderSide(color: accentColor, width: 4))),
      padding: const EdgeInsets.only(left: 20),
      child: Text(
        widget.analysis.excerpt,
        style: TextStyle(
            fontStyle: FontStyle.italic,
            color: Colors.grey[800],
            fontSize: prefs.fontSize * 1.1,
            height: 1.6),
      ),
    );
  }

  Widget _buildMoreMenu(Color textColor) {
    return PopupMenuButton<String>(
      icon: Icon(LucideIcons.moreVertical, color: textColor.withOpacity(0.5)),
      onSelected: (val) {
        if (val == 'copy') {
          Clipboard.setData(ClipboardData(
              text: "${widget.analysis.title}\nSource: Socialeg"));
          ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(content: Text("Référence copiée !")));
        } else if (val == 'share') {
          Share.share(
              "${widget.analysis.title}\nConsultez cette analyse sur Socialeg.");
        }
      },
      itemBuilder: (context) => [
        const PopupMenuItem(value: 'copy', child: Text("Copier la référence")),
        const PopupMenuItem(value: 'share', child: Text("Partager")),
      ],
    );
  }

  void _showAdvancedSettings(
      BuildContext context, UserPreferencesService prefs) {
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (context) {
        final theme = Theme.of(context);
        return Container(
          padding: const EdgeInsets.all(32),
          decoration: BoxDecoration(
            color: theme.cardColor,
            borderRadius: const BorderRadius.vertical(top: Radius.circular(32)),
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text("Réglages de lecture",
                  style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
              const SizedBox(height: 24),
              _buildSettingRow(
                  "Taille de police",
                  Slider(
                      value: prefs.fontSize,
                      min: 12,
                      max: 28,
                      onChanged: prefs.setFontSize)),
              _buildSettingRow(
                  "Interligne",
                  Slider(
                      value: prefs.lineHeight,
                      min: 1.0,
                      max: 2.2,
                      onChanged: prefs.setLineHeight)),
              const SizedBox(height: 16),
              const Text("Police de caractère",
                  style: TextStyle(fontWeight: FontWeight.bold)),
              const SizedBox(height: 12),
              SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Row(
                  children: ['Lora', 'Roboto', 'Merriweather', 'Open Sans']
                      .map((font) => Padding(
                            padding: const EdgeInsets.only(right: 12.0),
                            child: ChoiceChip(
                              label:
                                  Text(font, style: GoogleFonts.getFont(font)),
                              selected: prefs.fontFamily == font,
                              onSelected: (_) => prefs.setFontFamily(font),
                            ),
                          ))
                      .toList(),
                ),
              ),
              const SizedBox(height: 24),
              ListTile(
                leading:
                    Icon(prefs.isDarkMode ? LucideIcons.moon : LucideIcons.sun),
                title: const Text("Mode Sombre"),
                trailing: Switch(
                    value: prefs.isDarkMode,
                    onChanged: (_) => prefs.toggleDarkMode()),
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _buildSettingRow(String label, Widget widget) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 16.0),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(label, style: const TextStyle(fontWeight: FontWeight.w500)),
        widget
      ]),
    );
  }
}
