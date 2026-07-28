import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../core/services/user_preferences_service.dart';

class ReaderSettingsSheet extends StatelessWidget {
  const ReaderSettingsSheet({super.key});

  static void show(BuildContext context) {
    showModalBottomSheet(
      context: context,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      builder: (context) => const ReaderSettingsSheet(),
    );
  }

  @override
  Widget build(BuildContext context) {
    final prefs = context.watch<UserPreferencesService>();
    final colors = Theme.of(context).colorScheme;

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 20.0),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text(
                'Options de Lecture',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.bold,
                ),
              ),
              IconButton(
                icon: const Icon(LucideIcons.x, size: 20),
                onPressed: () => Navigator.pop(context),
              ),
            ],
          ),
          const SizedBox(height: 16),
          const Text(
            'Taille du texte',
            style: TextStyle(fontWeight: FontWeight.w600, color: Colors.grey),
          ),
          Row(
            children: [
              const Icon(LucideIcons.type, size: 16),
              Expanded(
                child: Slider(
                  value: prefs.fontSize,
                  min: 12.0,
                  max: 28.0,
                  divisions: 8,
                  activeColor: colors.primary,
                  label: '${prefs.fontSize.toInt()} pt',
                  onChanged: (val) => prefs.setFontSize(val),
                ),
              ),
              const Icon(LucideIcons.type, size: 26),
            ],
          ),
          const SizedBox(height: 16),
          const Text(
            'Mode de Contraste',
            style: TextStyle(fontWeight: FontWeight.w600, color: Colors.grey),
          ),
          const SizedBox(height: 12),
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceEvenly,
            children: [
              _ThemeChip(
                label: 'Clair',
                backgroundColor: Colors.white,
                textColor: Colors.black,
                isSelected: prefs.readerThemeMode == 'light',
                onTap: () => prefs.setReaderThemeMode('light'),
              ),
              _ThemeChip(
                label: 'Sépia',
                backgroundColor: const Color(0xFFFBF0D9),
                textColor: const Color(0xFF5F4B32),
                isSelected: prefs.readerThemeMode == 'sepia',
                onTap: () => prefs.setReaderThemeMode('sepia'),
              ),
              _ThemeChip(
                label: 'Sombre',
                backgroundColor: const Color(0xFF1E1E1E),
                textColor: Colors.white,
                isSelected: prefs.readerThemeMode == 'dark',
                onTap: () => prefs.setReaderThemeMode('dark'),
              ),
            ],
          ),
          const SizedBox(height: 20),
        ],
      ),
    );
  }
}

class _ThemeChip extends StatelessWidget {
  final String label;
  final Color backgroundColor;
  final Color textColor;
  final bool isSelected;
  final VoidCallback onTap;

  const _ThemeChip({
    required this.label,
    required this.backgroundColor,
    required this.textColor,
    required this.isSelected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
        decoration: BoxDecoration(
          color: backgroundColor,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color: isSelected ? Theme.of(context).colorScheme.primary : Colors.grey.shade300,
            width: isSelected ? 2 : 1,
          ),
          boxShadow: isSelected
              ? [
                  BoxShadow(
                    color: Theme.of(context).colorScheme.primary.withOpacity(0.2),
                    blurRadius: 8,
                  )
                ]
              : [],
        ),
        child: Text(
          label,
          style: TextStyle(
            color: textColor,
            fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
          ),
        ),
      ),
    );
  }
}
