import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'app_design_system.dart';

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
    final baseTextTheme = GoogleFonts.lexendDecaTextTheme(ThemeData.light().textTheme);
    
    return ThemeData(
      brightness: Brightness.light,
      primaryColor: lightPrimary,
      scaffoldBackgroundColor: lightBackground,
      colorScheme: ColorScheme.light(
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
      textTheme: baseTextTheme.copyWith(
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
          borderRadius: AppRadius.borderLg,
          side: BorderSide(color: lightBorder.withValues(alpha: 0.8), width: 1),
        ),
        elevation: 0,
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: lightCard,
        contentPadding: const EdgeInsets.symmetric(horizontal: AppSpacing.md, vertical: AppSpacing.md),
        border: OutlineInputBorder(
          borderRadius: AppRadius.borderMd,
          borderSide: BorderSide(color: lightBorder.withValues(alpha: 0.8)),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: AppRadius.borderMd,
          borderSide: BorderSide(color: lightBorder.withValues(alpha: 0.8)),
        ),
        focusedBorder: const OutlineInputBorder(
          borderRadius: AppRadius.borderMd,
          borderSide: BorderSide(color: lightPrimary, width: 1.5),
        ),
        errorBorder: const OutlineInputBorder(
          borderRadius: AppRadius.borderMd,
          borderSide: BorderSide(color: lightDestructive, width: 1),
        ),
        focusedErrorBorder: const OutlineInputBorder(
          borderRadius: AppRadius.borderMd,
          borderSide: BorderSide(color: lightDestructive, width: 1.5),
        ),
        hintStyle: baseTextTheme.bodyMedium?.copyWith(
          color: lightMutedForeground,
          fontSize: 14,
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: lightPrimary,
          foregroundColor: Colors.white,
          minimumSize: const Size(double.infinity, AppTouchTarget.minSize),
          padding: const EdgeInsets.symmetric(horizontal: AppSpacing.lg, vertical: AppSpacing.md),
          shape: const RoundedRectangleBorder(borderRadius: AppRadius.borderMd),
          elevation: 0,
          textStyle: GoogleFonts.lexendDeca(fontSize: 15, fontWeight: FontWeight.w600),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: lightForeground,
          minimumSize: const Size(double.infinity, AppTouchTarget.minSize),
          padding: const EdgeInsets.symmetric(horizontal: AppSpacing.lg, vertical: AppSpacing.md),
          side: BorderSide(color: lightBorder.withValues(alpha: 0.8)),
          shape: const RoundedRectangleBorder(borderRadius: AppRadius.borderMd),
          textStyle: GoogleFonts.lexendDeca(fontSize: 15, fontWeight: FontWeight.w600),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: lightPrimary,
          minimumSize: const Size(48, AppTouchTarget.minSize),
          padding: const EdgeInsets.symmetric(horizontal: AppSpacing.md, vertical: AppSpacing.sm),
          textStyle: GoogleFonts.lexendDeca(fontSize: 14, fontWeight: FontWeight.w600),
        ),
      ),
      chipTheme: ChipThemeData(
        backgroundColor: lightMuted,
        selectedColor: lightAccent,
        side: BorderSide(color: lightBorder.withValues(alpha: 0.6)),
        shape: const RoundedRectangleBorder(borderRadius: AppRadius.borderPill),
        labelStyle: GoogleFonts.lexendDeca(fontSize: 13, color: lightForeground),
        padding: const EdgeInsets.symmetric(horizontal: AppSpacing.sm, vertical: 4),
      ),
      appBarTheme: AppBarTheme(
        backgroundColor: lightBackground,
        foregroundColor: lightForeground,
        elevation: 0,
        centerTitle: false,
        titleTextStyle: GoogleFonts.lexendDeca(
          fontSize: 18,
          fontWeight: FontWeight.w600,
          color: lightForeground,
        ),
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
    final baseTextTheme = GoogleFonts.lexendDecaTextTheme(ThemeData.dark().textTheme);

    return ThemeData(
      brightness: Brightness.dark,
      primaryColor: darkPrimary,
      scaffoldBackgroundColor: darkBackground,
      colorScheme: ColorScheme.dark(
        primary: darkPrimary,
        secondary: darkSecondary,
        surface: darkCard,
        error: darkDestructive,
        onPrimary: darkBackground,
        onSecondary: Colors.white,
        onSurface: darkForeground,
        onSurfaceVariant: Colors.grey[300],
        onError: Colors.white,
      ),
      textTheme: baseTextTheme.copyWith(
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
          borderRadius: AppRadius.borderLg,
          side: BorderSide(color: darkBorder.withValues(alpha: 0.8), width: 1),
        ),
        elevation: 0,
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: darkCard,
        contentPadding: const EdgeInsets.symmetric(horizontal: AppSpacing.md, vertical: AppSpacing.md),
        border: OutlineInputBorder(
          borderRadius: AppRadius.borderMd,
          borderSide: BorderSide(color: darkBorder.withValues(alpha: 0.8)),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: AppRadius.borderMd,
          borderSide: BorderSide(color: darkBorder.withValues(alpha: 0.8)),
        ),
        focusedBorder: const OutlineInputBorder(
          borderRadius: AppRadius.borderMd,
          borderSide: BorderSide(color: darkPrimary, width: 1.5),
        ),
        errorBorder: const OutlineInputBorder(
          borderRadius: AppRadius.borderMd,
          borderSide: BorderSide(color: darkDestructive, width: 1),
        ),
        focusedErrorBorder: const OutlineInputBorder(
          borderRadius: AppRadius.borderMd,
          borderSide: BorderSide(color: darkDestructive, width: 1.5),
        ),
        hintStyle: baseTextTheme.bodyMedium?.copyWith(
          color: darkMutedForeground,
          fontSize: 14,
        ),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: darkPrimary,
          foregroundColor: darkBackground,
          minimumSize: const Size(double.infinity, AppTouchTarget.minSize),
          padding: const EdgeInsets.symmetric(horizontal: AppSpacing.lg, vertical: AppSpacing.md),
          shape: const RoundedRectangleBorder(borderRadius: AppRadius.borderMd),
          elevation: 0,
          textStyle: GoogleFonts.lexendDeca(fontSize: 15, fontWeight: FontWeight.w600),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: darkForeground,
          minimumSize: const Size(double.infinity, AppTouchTarget.minSize),
          padding: const EdgeInsets.symmetric(horizontal: AppSpacing.lg, vertical: AppSpacing.md),
          side: BorderSide(color: darkBorder.withValues(alpha: 0.8)),
          shape: const RoundedRectangleBorder(borderRadius: AppRadius.borderMd),
          textStyle: GoogleFonts.lexendDeca(fontSize: 15, fontWeight: FontWeight.w600),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: darkPrimary,
          minimumSize: const Size(48, AppTouchTarget.minSize),
          padding: const EdgeInsets.symmetric(horizontal: AppSpacing.md, vertical: AppSpacing.sm),
          textStyle: GoogleFonts.lexendDeca(fontSize: 14, fontWeight: FontWeight.w600),
        ),
      ),
      chipTheme: ChipThemeData(
        backgroundColor: darkMuted,
        selectedColor: darkPrimary.withValues(alpha: 0.2),
        side: BorderSide(color: darkBorder.withValues(alpha: 0.6)),
        shape: const RoundedRectangleBorder(borderRadius: AppRadius.borderPill),
        labelStyle: GoogleFonts.lexendDeca(fontSize: 13, color: darkForeground),
        padding: const EdgeInsets.symmetric(horizontal: AppSpacing.sm, vertical: 4),
      ),
      appBarTheme: AppBarTheme(
        backgroundColor: darkBackground,
        foregroundColor: darkForeground,
        elevation: 0,
        centerTitle: false,
        titleTextStyle: GoogleFonts.lexendDeca(
          fontSize: 18,
          fontWeight: FontWeight.w600,
          color: darkForeground,
        ),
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
