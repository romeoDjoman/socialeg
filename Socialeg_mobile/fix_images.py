import sys

def fix_file(path):
    with open(path, 'r') as f:
        content = f.read()

    # For analysis_reader_screen.dart
    content = content.replace(
        "widget.analysis.expert?.avatarUrl != null \n                          ? NetworkImage(widget.analysis.expert!.avatarUrl)\n                          : null,",
        "widget.analysis.expert?.avatarUrl?.isNotEmpty == true \n                          ? NetworkImage(widget.analysis.expert!.avatarUrl)\n                          : null,"
    )
    content = content.replace(
        "child: widget.analysis.expert?.avatarUrl == null \n                          ? Icon(LucideIcons.user, color: textColor.withOpacity(0.5)) \n                          : null,",
        "child: widget.analysis.expert?.avatarUrl?.isNotEmpty != true \n                          ? Icon(LucideIcons.user, color: textColor.withOpacity(0.5)) \n                          : null,"
    )

    # For box_tab.dart
    content = content.replace(
        "backgroundImage: analysis.expert?.avatarUrl != null \n                            ? NetworkImage(analysis.expert!.avatarUrl)\n                            : null,",
        "backgroundImage: analysis.expert?.avatarUrl?.isNotEmpty == true \n                            ? NetworkImage(analysis.expert!.avatarUrl)\n                            : null,"
    )
    content = content.replace(
        "child: analysis.expert?.avatarUrl == null \n                            ? Icon(LucideIcons.user, size: 14, color: colors.onSurfaceVariant) \n                            : null,",
        "child: analysis.expert?.avatarUrl?.isNotEmpty != true \n                            ? Icon(LucideIcons.user, size: 14, color: colors.onSurfaceVariant) \n                            : null,"
    )

    with open(path, 'w') as f:
        f.write(content)

fix_file('/Users/romy/Documents/work/projects/socialeg-flutter/lib/presentation/screens/tabs/box_tab.dart')
print("Done")
