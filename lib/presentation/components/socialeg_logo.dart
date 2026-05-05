import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class SocialegLogo extends StatelessWidget {
  final double size;
  final Color? color;
  final bool showText;
  final bool hasBorder;
  final Color? borderColor;

  const SocialegLogo({
    super.key,
    this.size = 100,
    this.color,
    this.showText = true,
    this.hasBorder = false,
    this.borderColor,
  });

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final colors = Theme.of(context).colorScheme;
    final baseColor = color ?? (isDark ? Colors.white : colors.primary);
    final brown = borderColor ?? const Color(0xFF4A342E);

    Widget logo = Column(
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

    if (hasBorder) {
      return Container(
        padding: EdgeInsets.all(size * 0.4),
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          color: colors.onSurface.withValues(alpha: 0.03),
          border: Border.all(
            color: brown.withValues(alpha: 0.15), 
            width: 0.8,
          ),
        ),
        child: logo,
      );
    }

    return logo;
  }
}
