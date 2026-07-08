import 'package:flutter/material.dart';

enum NewsStatus { published, draft, archived }

class StatusBadge extends StatelessWidget {
  final NewsStatus status;

  const StatusBadge({
    super.key,
    required this.status,
  });

  @override
  Widget build(BuildContext context) {
    Color bgColor;
    Color textColor;
    String text;

    switch (status) {
      case NewsStatus.published:
        bgColor = const Color(0xFFE6F4EA);
        textColor = const Color(0xFF137333);
        text = 'Publié';
        break;
      case NewsStatus.draft:
        bgColor = const Color(0xFFFEF7E0);
        textColor = const Color(0xFFB06000);
        text = 'Brouillon';
        break;
      case NewsStatus.archived:
        bgColor = const Color(0xFFF1F3F4);
        textColor = const Color(0xFF5F6368);
        text = 'Archivé';
        break;
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(16),
      ),
      child: Text(
        text,
        style: TextStyle(
          color: textColor,
          fontWeight: FontWeight.bold,
          fontSize: 12,
        ),
      ),
    );
  }
}
