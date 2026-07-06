import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter/services.dart';
import '../../contexts/box_provider.dart';
import '../../core/models/bookmark_item.dart';

class BookmarkButton extends StatelessWidget {
  final int itemId;
  final BookmarkType type;
  final String title;
  final String? subtitle;
  final double size;

  const BookmarkButton({
    super.key,
    required this.itemId,
    required this.type,
    required this.title,
    this.subtitle,
    this.size = 24.0,
  });

  @override
  Widget build(BuildContext context) {
    return Consumer<BoxStateProvider>(
      builder: (context, boxProvider, _) {
        final isBookmarked = boxProvider.isBookmarked(itemId, type);
        final theme = Theme.of(context);
        
        return IconButton(
          padding: EdgeInsets.zero,
          constraints: const BoxConstraints(),
          icon: Icon(
            LucideIcons.bookmark,
            size: size,
            color: isBookmarked 
                ? theme.colorScheme.primary 
                : theme.textTheme.bodyMedium?.color?.withOpacity(0.5),
          ),
          onPressed: () {
            HapticFeedback.lightImpact();
            boxProvider.toggleBookmark(
              BookmarkItem(
                itemId: itemId,
                type: type,
                title: title,
                subtitle: subtitle ?? '',
              ),
            );
            ScaffoldMessenger.of(context).clearSnackBars();
            ScaffoldMessenger.of(context).showSnackBar(
              SnackBar(
                content: Text(
                  isBookmarked
                      ? 'Retiré de votre boîte'
                      : 'Ajouté à votre boîte',
                ),
                behavior: SnackBarBehavior.floating,
                duration: const Duration(seconds: 2),
              ),
            );
          },
        );
      },
    );
  }
}
