import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_html/flutter_html.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:go_router/go_router.dart';
import 'package:provider/provider.dart';
import 'package:share_plus/share_plus.dart';

import '../../../core/models/analysis_model.dart';
import '../../../core/services/user_preferences_service.dart';
import '../../../contexts/auth_provider.dart';
import '../../../contexts/box_provider.dart';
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

    // Homogeneous reading UI colors from LegalDocumentReaderScreen
    final bgColor =
        prefs.isDarkMode ? const Color(0xFF111827) : const Color(0xFFFAFAFA);
    final textColor = prefs.isDarkMode ? Colors.white : const Color(0xFF111827);

    final colorCode = widget.analysis.category != null
        ? Color(int.parse(
            widget.analysis.category!.colorCode.replaceFirst('#', '0xff')))
        : theme.primaryColor;

    final isBookmarked = prefs.isBookmarked(
        widget.analysis.id * 1000); // Unique offset if needed vs logic

    return Scaffold(
      backgroundColor: bgColor,
      appBar: AppBar(
        leading: IconButton(
          icon: Icon(LucideIcons.arrowLeft, color: textColor),
          onPressed: () => context.pop(),
        ),
        actions: [
          IconButton(
            icon: Icon(LucideIcons.bookmark,
                color: isBookmarked ? theme.primaryColor : textColor),
            onPressed: () {
              prefs.toggleBookmark(
                  widget.analysis.id * 1000); // Placeholder id schema
            },
          ),
          IconButton(
            icon: Icon(LucideIcons.settings, color: textColor),
            tooltip: "Confort de lecture",
            onPressed: () => _showSettingsSheet(context, prefs),
          ),
          Consumer<BoxStateProvider>(
            builder: (context, box, _) {
              final isInBox = box.isInBox(widget.analysis.id, 'analyses');
              return IconButton(
                icon: Icon(
                  isInBox ? LucideIcons.archive : LucideIcons.archive,
                  color: isInBox ? theme.primaryColor : textColor,
                ),
                onPressed: () {
                  final msg = box.addItem(widget.analysis.toJson(), 'analyses');
                  if (msg == "Déjà dans la boîte") {
                    box.removeItem(widget.analysis.id, 'analyses');
                    ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text('Retiré de la boîte')));
                  } else {
                    ScaffoldMessenger.of(context)
                        .showSnackBar(SnackBar(content: Text(msg)));
                  }
                },
              );
            },
          ),
          PopupMenuButton<String>(
            icon: Icon(LucideIcons.moreHorizontal,
                color: textColor.withOpacity(0.8), size: 20),
            onSelected: (value) async {
              if (value == 'copy') {
                final textToCopy =
                    "${widget.analysis.title}\n\n${widget.analysis.excerpt}\n\nAuteur: ${widget.analysis.expert?.fullName ?? 'Anonyme'}";
                await Clipboard.setData(ClipboardData(text: textToCopy));
                if (mounted) {
                  ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
                      content:
                          Text("Référence copiée dans le presse-papier.")));
                }
              } else if (value == 'share') {
                Share.share(
                    "${widget.analysis.title}\nRetrouvez cette analyse experte sur Socialeg : https://socialeg.com/analyses/${widget.analysis.slug}");
              }
            },
            itemBuilder: (context) => [
              const PopupMenuItem(
                  value: 'copy', child: Text('Copier la référence')),
              const PopupMenuItem(
                  value: 'share', child: Text('Partager l\'analyse')),
            ],
          ),
        ],
        elevation: 0,
        backgroundColor: bgColor,
      ),
      body: SingleChildScrollView(
        controller: _scrollController,
        padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (widget.analysis.category != null) ...[
              Text(
                widget.analysis.category!.name.toUpperCase(),
                style: TextStyle(
                  color: colorCode,
                  fontWeight: FontWeight.bold,
                  letterSpacing: 1.5,
                  fontSize: 12,
                ),
              ),
              const SizedBox(height: 16),
            ],
            Text(
              widget.analysis.title,
              style: TextStyle(
                fontFamily: 'serif',
                fontWeight: FontWeight.bold,
                fontSize: prefs.fontSize * 1.4,
                height: 1.2,
                color: textColor,
              ),
            ),
            const SizedBox(height: 24),

            // Expert block
            if (widget.analysis.expert != null)
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: textColor.withOpacity(0.05),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Row(
                  children: [
                    CircleAvatar(
                      radius: 24,
                      backgroundImage:
                          widget.analysis.expert?.avatarUrl.isNotEmpty == true
                              ? NetworkImage(widget.analysis.expert!.avatarUrl)
                              : null,
                      child:
                          widget.analysis.expert?.avatarUrl.isNotEmpty != true
                              ? Icon(LucideIcons.user,
                                  color: textColor.withOpacity(0.5))
                              : null,
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            widget.analysis.expert!.fullName,
                            style: TextStyle(
                                fontWeight: FontWeight.bold,
                                fontSize: 16,
                                color: textColor),
                          ),
                          Text(
                            widget.analysis.expert!.titleRole,
                            style: TextStyle(
                                color: textColor.withOpacity(0.6),
                                fontSize: 13),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),

            const SizedBox(height: 32),

            if (widget.analysis.excerpt.isNotEmpty) ...[
              Container(
                decoration: BoxDecoration(
                  border: Border(left: BorderSide(color: colorCode, width: 4)),
                ),
                padding: const EdgeInsets.only(left: 16),
                child: Text(
                  widget.analysis.excerpt,
                  style: TextStyle(
                    fontStyle: FontStyle.italic,
                    color: textColor.withOpacity(0.8),
                    fontSize: prefs.fontSize * 1.1,
                    height: 1.5,
                  ),
                ),
              ),
              const SizedBox(height: 32),
            ],

            Divider(color: textColor.withOpacity(0.1)),
            const SizedBox(height: 16),

            // HTML Content OR Premium Block
            if (isLocked)
              Container(
                padding: const EdgeInsets.all(24),
                decoration: BoxDecoration(
                  color: colorCode.withOpacity(0.05),
                  borderRadius: BorderRadius.circular(24),
                  border: Border.all(color: colorCode.withOpacity(0.1)),
                ),
                child: Column(
                  children: [
                    Icon(LucideIcons.lock, color: colorCode, size: 48),
                    const SizedBox(height: 16),
                    Text(
                      "Analyse Premium",
                      style: TextStyle(
                          fontSize: 20,
                          fontWeight: FontWeight.bold,
                          color: textColor),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      "L'intégralité de cette analyse experte est réservée aux abonnés Socialeg. Abonnez-vous pour accéder à nos conseils juridiques stratégiques.",
                      textAlign: TextAlign.center,
                      style: TextStyle(
                          color: textColor.withOpacity(0.7), height: 1.5),
                    ),
                    const SizedBox(height: 24),
                    ElevatedButton(
                      onPressed: () => context.push('/subscription'),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: colorCode,
                        foregroundColor: Colors.white,
                        padding: const EdgeInsets.symmetric(
                            horizontal: 32, vertical: 16),
                        shape: RoundedRectangleBorder(
                            borderRadius: BorderRadius.circular(16)),
                      ),
                      child: const Text("S'abonner maintenant"),
                    ),
                  ],
                ),
              )
            else
              Html(
                data: widget.analysis.content,
                style: {
                  "body": Style(
                    fontFamily: 'Georgia',
                    fontSize: FontSize(
                        prefs.fontSize), // Responsive typography from settings
                    lineHeight: LineHeight(1.8),
                    color: textColor,
                    margin: Margins.zero,
                    padding: HtmlPaddings.zero,
                  ),
                  "h2": Style(
                    fontFamily: 'sans-serif',
                    fontSize: FontSize(prefs.fontSize * 1.25),
                    fontWeight: FontWeight.bold,
                    margin: Margins.only(top: 24, bottom: 16),
                    color: textColor,
                  ),
                  "p": Style(
                    margin: Margins.only(bottom: 16),
                    color: textColor,
                  ),
                  "strong": Style(
                    fontWeight: FontWeight.bold,
                    color: textColor,
                  ),
                  "em": Style(
                    fontStyle: FontStyle.italic,
                  ),
                  "blockquote": Style(
                    margin: Margins.only(left: 16, top: 16, bottom: 16),
                    padding: HtmlPaddings.only(left: 16),
                    border: Border(
                        left: BorderSide(
                            color: textColor.withOpacity(0.2), width: 4)),
                    fontStyle: FontStyle.italic,
                    color: textColor.withOpacity(0.8),
                  )
                },
              ),

            const SizedBox(height: 64),
            Center(
              child: Text(
                "Fin de l'analyse",
                style: TextStyle(
                  color: textColor.withOpacity(0.3),
                  fontStyle: FontStyle.italic,
                ),
              ),
            ),
            const SizedBox(height: 48),
          ],
        ),
      ),
    );
  }

  void _showSettingsSheet(BuildContext context, UserPreferencesService prefs) {
    // Exactly replicating the smooth UX element from Legal resources
    showModalBottomSheet(
      context: context,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(32)),
      ),
      builder: (context) {
        return StatefulBuilder(builder: (context, setModalState) {
          return Container(
            padding: const EdgeInsets.all(32),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text("Confort de lecture",
                    style:
                        TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
                const SizedBox(height: 24),
                const Text("Taille du texte",
                    style: TextStyle(fontWeight: FontWeight.w500)),
                Slider(
                  value: prefs.fontSize,
                  min: 14,
                  max: 30,
                  onChanged: (val) {
                    prefs.setFontSize(val);
                    setModalState(() {});
                  },
                ),
                const SizedBox(height: 16),
                const Text("Thème",
                    style: TextStyle(fontWeight: FontWeight.w500)),
                const SizedBox(height: 12),
                Row(
                  children: [
                    _buildThemeChoice(Colors.white, const Color(0xFF111827),
                        "Clair", !prefs.isDarkMode, () {
                      if (prefs.isDarkMode) prefs.toggleDarkMode();
                      setModalState(() {});
                    }),
                    const SizedBox(width: 16),
                    _buildThemeChoice(const Color(0xFF111827), Colors.white,
                        "Sombre", prefs.isDarkMode, () {
                      if (!prefs.isDarkMode) prefs.toggleDarkMode();
                      setModalState(() {});
                    }),
                  ],
                ),
              ],
            ),
          );
        });
      },
    );
  }

  Widget _buildThemeChoice(
      Color bg, Color text, String label, bool isSelected, VoidCallback onTap) {
    return GestureDetector(
      onTap: onTap,
      child: Column(
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: bg,
              shape: BoxShape.circle,
              border: Border.all(
                  color: isSelected
                      ? Theme.of(context).primaryColor
                      : Colors.grey.withOpacity(0.3),
                  width: isSelected ? 3 : 1),
            ),
          ),
          const SizedBox(height: 8),
          Text(label, style: const TextStyle(fontSize: 12)),
        ],
      ),
    );
  }
}
