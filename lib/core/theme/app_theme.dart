import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class AppTheme {
  // Light Theme Colors
  static const Color lightBackground = Color(0xFFE9ECEF);
  static const Color lightForeground = Color(0xFF1A2B24);
  static const Color lightCard = Color(0xFFFFFFFF);
  static const Color lightPrimary = Color(0xFF0F3D2E); // Brand Dark Green
  static const Color lightSecondary = Color(0xFF965F2B); // Richer, more vibrant brown
  static const Color lightAccent = Color(0xFFB9D8C2); // Brand Mint Green
  static const Color lightMuted = Color(0xFFDEE2E6);
  static const Color lightMutedForeground = Color(0xFF6E7E77);
  static const Color lightDestructive = Color(0xFFD32F2F); // Professional Red
  static const Color lightBorder = Color(0xFFCED4DA);

  // Dark Theme Colors
  static const Color darkBackground = Color(0xFF0A2E23); // Deep Forest Green
  static const Color darkForeground = Color(0xFFF8F9FA);
  static const Color darkCard = Color(0xFF133D30);
  static const Color darkPrimary = Color(0xFFB9D8C2); // Mint Green as primary in dark mode for better contrast
  static const Color darkSecondary = Color(0xFFC19A6B); // Brand Light Brown (Marron clair)
  static const Color darkMuted = Color(0xFF1B4332);
  static const Color darkMutedForeground = Color(0xFFA6BCB2);
  static const Color darkDestructive = Color(0xFFE53935); // Professional Red for dark mode
  static const Color darkBorder = Color(0xFF1B4332);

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
        onError: Colors.white,
      ),
      textTheme: GoogleFonts.lexendDecaTextTheme(ThemeData.light().textTheme).copyWith(
        displayLarge: GoogleFonts.lexendDeca(fontSize: 44, fontWeight: FontWeight.w600, color: lightForeground),
        displayMedium: GoogleFonts.lexendDeca(fontSize: 24, fontWeight: FontWeight.w600, color: lightForeground),
        displaySmall: GoogleFonts.lexendDeca(fontSize: 19, fontWeight: FontWeight.w600, color: lightForeground),
        bodyLarge: GoogleFonts.lexendDeca(fontSize: 16, fontWeight: FontWeight.w400, color: lightForeground),
        bodyMedium: GoogleFonts.lexendDeca(fontSize: 14, fontWeight: FontWeight.w400, color: lightForeground),
        labelLarge: GoogleFonts.lexendDeca(fontSize: 11, fontWeight: FontWeight.w400, color: lightForeground),
      ),
      cardTheme: CardThemeData(
        color: lightCard,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(15),
          side: const BorderSide(color: lightBorder, width: 2),
        ),
        elevation: 0.04,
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
        onError: Colors.white,
      ),
      textTheme: GoogleFonts.lexendDecaTextTheme(ThemeData.dark().textTheme).copyWith(
        displayLarge: GoogleFonts.lexendDeca(fontSize: 44, fontWeight: FontWeight.w600, color: darkForeground),
        displayMedium: GoogleFonts.lexendDeca(fontSize: 24, fontWeight: FontWeight.w600, color: darkForeground),
        displaySmall: GoogleFonts.lexendDeca(fontSize: 19, fontWeight: FontWeight.w600, color: darkForeground),
        bodyLarge: GoogleFonts.lexendDeca(fontSize: 16, fontWeight: FontWeight.w400, color: darkForeground),
        bodyMedium: GoogleFonts.lexendDeca(fontSize: 14, fontWeight: FontWeight.w400, color: darkForeground),
        labelLarge: GoogleFonts.lexendDeca(fontSize: 11, fontWeight: FontWeight.w400, color: darkForeground),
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
