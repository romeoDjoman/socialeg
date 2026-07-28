import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../components/socialeg_logo.dart';

class SplashScreen extends StatelessWidget {
  const SplashScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;

    return Scaffold(
      backgroundColor: const Color(0xFF17453B), // Exact background color of the logo
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            ClipRRect(
              borderRadius: BorderRadius.circular(20),
              child: Image.asset(
                'assets/images/socialeg_logo.png',
                width: 250,
                fit: BoxFit.contain,
              ),
            )
                .animate()
                .scale(
                  duration: 800.ms,
                  curve: Curves.easeOutBack,
                )
                .fadeIn(duration: 600.ms)
                .shimmer(
                  delay: 600.ms, // Starts right after fade-in
                  duration: 1200.ms,
                  color: Colors.white.withOpacity(0.4), // Bright reflection
                  angle: 1.0, // Left-to-right
                )
                .then() // Wait for first shimmer
                .shimmer(
                  duration: 1200.ms,
                  color: Colors.white.withOpacity(0.4),
                  angle: 2.4, // Right-to-left
                ),
          ],
        ),
      ),
    );
  }
}
