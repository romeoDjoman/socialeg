import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class SocialegLogo extends StatelessWidget {
  final double size;
  final Color? color;
  final bool showText;

  const SocialegLogo({
    super.key,
    this.size = 100,
    this.color,
    this.showText = true,
  });

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final baseColor = color ?? (isDark ? Colors.white : Theme.of(context).colorScheme.primary);
    final sageGreen = const Color(0xFFB4CCBC);

    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Row(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.end,
          children: [
            Text(
              's',
              style: GoogleFonts.lexendDeca(
                fontSize: size,
                fontWeight: FontWeight.w700,
                color: baseColor,
                height: 0.9,
              ),
            ),
            Text(
              'l',
              style: GoogleFonts.lexendDeca(
                fontSize: size * 1.15,
                fontWeight: FontWeight.w700,
                color: baseColor,
                height: 0.9,
              ),
            ),
            Text(
              'l',
              style: GoogleFonts.lexendDeca(
                fontSize: size * 1.15,
                fontWeight: FontWeight.w700,
                color: Theme.of(context).colorScheme.secondary,
                height: 0.9,
              ),
            ),
          ],
        ),
        if (showText) ...[
          const SizedBox(height: 4),
          Text(
            'SL LEGAL',
            style: GoogleFonts.lexendDeca(
              fontSize: size * 0.18,
              fontWeight: FontWeight.w300,
              color: baseColor.withOpacity(0.9),
              letterSpacing: size * 0.08,
            ),
          ),
        ],
      ],
    );
  }
}
