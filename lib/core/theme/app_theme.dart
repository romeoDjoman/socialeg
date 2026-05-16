import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppTheme {
  // Light Theme Colors - Refined for a warmer, fresher, and more premium feel
  static const Color lightBackground = Color(0xFFF7F9F8); // Very soft sage-tinted white
  static const Color lightForeground = Color(0xFF0F1713); // Deep charcoal with green hint
  static const Color lightCard = Color(0xFFFFFFFF);
  static const Color lightPrimary = Color(0xFF0F3D2E); // Solid Brand Green
  static const Color lightSecondary = Color(0xFF8B5A2B); // Warmer, more vibrant brown
  static const Color lightAccent = Color(0xFFD4E7DC); // Softer Mint Green
  static const Color lightMuted = Color(0xFFF1F3F2);
  static const Color lightMutedForeground = Color(0xFF6E7E77);
  static const Color lightDestructive = Color(0xFFE53935); 
  static const Color lightBorder = Color(0xFFE9EDEA); // Softer border

  // Dark Theme Colors
  static const Color darkBackground = Color(0xFF09090B); // Zinc 950 (Neutral Black)
  static const Color darkForeground = Color(0xFFFAFAFA);
  static const Color darkCard = Color(0xFF18181B); // Zinc 900
  static const Color darkPrimary = Color(0xFFB9D8C2); // Brand Mint Green
  static const Color darkSecondary = Color(0xFF8B5A2B); 
  static const Color darkMuted = Color(0xFF27272A); // Zinc 800
  static const Color darkMutedForeground = Color(0xFF71717A); // Zinc 500
  static const Color darkDestructive = Color(0xFFEF4444); 
  static const Color darkBorder = Color(0xFF27272A); // Zinc 800

  static ThemeData get lightTheme {
    return ThemeData(
      brightness: Brightness.light,
      primaryColor: lightPrimary,
      scaffoldBackgroundColor: lightBackground,
      colorScheme: const ColorScheme.light(
        primary: lightPrimary,
        secondary: lightSecondary,
        surface: lightCard,
        error: lightDestructive,
        onPrimary: Colors.white,
        onSecondary: Colors.white,
        onSurface: lightForeground,
        onSurfaceVariant: Colors.grey[800],
        onError: Colors.white,
      ),
      textTheme: GoogleFonts.lexendDecaTextTheme(ThemeData.light().textTheme).copyWith(
        displayLarge: GoogleFonts.lexendDeca(fontSize: 44, fontWeight: FontWeight.w600, color: lightForeground),
        displayMedium: GoogleFonts.lexendDeca(fontSize: 24, fontWeight: FontWeight.w600, color: lightForeground),
        displaySmall: GoogleFonts.lexendDeca(fontSize: 19, fontWeight: FontWeight.w600, color: lightForeground),
        headlineLarge: GoogleFonts.lexendDeca(fontSize: 32, fontWeight: FontWeight.w600, color: lightForeground),
        headlineMedium: GoogleFonts.lexendDeca(fontSize: 28, fontWeight: FontWeight.w600, color: lightForeground),
        headlineSmall: GoogleFonts.lexendDeca(fontSize: 24, fontWeight: FontWeight.w600, color: lightForeground),
        titleLarge: GoogleFonts.lexendDeca(fontSize: 22, fontWeight: FontWeight.w600, color: lightForeground),
        titleMedium: GoogleFonts.lexendDeca(fontSize: 18, fontWeight: FontWeight.w600, color: lightForeground),
        titleSmall: GoogleFonts.lexendDeca(fontSize: 16, fontWeight: FontWeight.w500, color: lightForeground),
        bodyLarge: GoogleFonts.lexendDeca(fontSize: 18, fontWeight: FontWeight.w400, color: lightForeground, height: 1.5),
        bodyMedium: GoogleFonts.lexendDeca(fontSize: 16, fontWeight: FontWeight.w400, color: Colors.grey[800], height: 1.5),
        bodySmall: GoogleFonts.lexendDeca(fontSize: 14, fontWeight: FontWeight.w400, color: Colors.grey[700], height: 1.5),
        labelLarge: GoogleFonts.lexendDeca(fontSize: 15, fontWeight: FontWeight.w500, color: lightForeground),
        labelMedium: GoogleFonts.lexendDeca(fontSize: 13, fontWeight: FontWeight.w500, color: lightForeground),
        labelSmall: GoogleFonts.lexendDeca(fontSize: 12, fontWeight: FontWeight.w500, color: lightForeground),
      ),
      cardTheme: CardThemeData(
        color: lightCard,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
          side: BorderSide(color: lightBorder.withValues(alpha: 0.5), width: 1),
        ),
        elevation: 0,
      ),
      dividerColor: lightBorder,
      iconTheme: const IconThemeData(color: lightForeground),
      bottomNavigationBarTheme: const BottomNavigationBarThemeData(
        backgroundColor: lightBackground,
        selectedItemColor: lightPrimary,
        unselectedItemColor: lightMutedForeground,
      ),
    );
  }

  static ThemeData get darkTheme {
    return ThemeData(
      brightness: Brightness.dark,
      primaryColor: darkPrimary,
      scaffoldBackgroundColor: darkBackground,
      colorScheme: const ColorScheme.dark(
        primary: darkPrimary,
        secondary: darkSecondary,
        surface: darkCard,
        error: darkDestructive,
        onPrimary: Colors.white,
        onSecondary: Colors.white,
        onSurface: darkForeground,
        onSurfaceVariant: Colors.grey[300],
        onError: Colors.white,
      ),
      textTheme: GoogleFonts.lexendDecaTextTheme(ThemeData.dark().textTheme).copyWith(
        displayLarge: GoogleFonts.lexendDeca(fontSize: 44, fontWeight: FontWeight.w600, color: darkForeground),
        displayMedium: GoogleFonts.lexendDeca(fontSize: 24, fontWeight: FontWeight.w600, color: darkForeground),
        displaySmall: GoogleFonts.lexendDeca(fontSize: 19, fontWeight: FontWeight.w600, color: darkForeground),
        headlineLarge: GoogleFonts.lexendDeca(fontSize: 32, fontWeight: FontWeight.w600, color: darkForeground),
        headlineMedium: GoogleFonts.lexendDeca(fontSize: 28, fontWeight: FontWeight.w600, color: darkForeground),
        headlineSmall: GoogleFonts.lexendDeca(fontSize: 24, fontWeight: FontWeight.w600, color: darkForeground),
        titleLarge: GoogleFonts.lexendDeca(fontSize: 22, fontWeight: FontWeight.w600, color: darkForeground),
        titleMedium: GoogleFonts.lexendDeca(fontSize: 18, fontWeight: FontWeight.w600, color: darkForeground),
        titleSmall: GoogleFonts.lexendDeca(fontSize: 16, fontWeight: FontWeight.w500, color: darkForeground),
        bodyLarge: GoogleFonts.lexendDeca(fontSize: 18, fontWeight: FontWeight.w400, color: darkForeground, height: 1.5),
        bodyMedium: GoogleFonts.lexendDeca(fontSize: 16, fontWeight: FontWeight.w400, color: Colors.grey[300], height: 1.5),
        bodySmall: GoogleFonts.lexendDeca(fontSize: 14, fontWeight: FontWeight.w400, color: Colors.grey[400], height: 1.5),
        labelLarge: GoogleFonts.lexendDeca(fontSize: 15, fontWeight: FontWeight.w500, color: darkForeground),
        labelMedium: GoogleFonts.lexendDeca(fontSize: 13, fontWeight: FontWeight.w500, color: darkForeground),
        labelSmall: GoogleFonts.lexendDeca(fontSize: 12, fontWeight: FontWeight.w500, color: darkForeground),
      ),
      cardTheme: CardThemeData(
        color: darkCard,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(15),
          side: const BorderSide(color: darkBorder, width: 2),
        ),
        elevation: 0.2, // Dark mode has higher elevation shadow
      ),
      dividerColor: darkBorder,
      iconTheme: const IconThemeData(color: darkForeground),
      bottomNavigationBarTheme: const BottomNavigationBarThemeData(
        backgroundColor: darkBackground,
        selectedItemColor: darkPrimary,
        unselectedItemColor: darkMutedForeground,
      ),
    );
  }
}
