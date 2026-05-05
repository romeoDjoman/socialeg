import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../core/services/user_preferences_service.dart';

class OnboardingScreen extends StatefulWidget {
  final VoidCallback onComplete;

  const OnboardingScreen({super.key, required this.onComplete});

  @override
  State<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends State<OnboardingScreen> {
  final PageController _pageController = PageController();
  int _currentSlide = 0;

  final List<Map<String, dynamic>> _slides = [
    {
      'icon': LucideIcons.gavel,
      'title': 'Le droit à votre portée',
      'description': "Accédez instantanément aux textes de lois, codes et analyses juridiques de Côte d'Ivoire. Simple, rapide et partout avec vous.",
    },
    {
      'icon': LucideIcons.shieldCheck,
      'title': 'Confiance & Sérénité',
      'description': 'Protégez vos activités et vos proches avec un accompagnement juridique fiable et transparent, sans frais cachés.',
    },
    {
      'icon': LucideIcons.briefcase,
      'title': 'Partenaire des Pros',
      'description': 'Entrepreneurs, PME ou indépendants : sécurisez vos contrats et démarches administratives pour faire grandir votre business.',
    },
    {
      'icon': LucideIcons.userPlus,
      'title': 'Qui êtes-vous ?',
      'description': 'Personnalisez votre expérience en choisissant votre profil principal.',
      'isRoleSelection': true,
    }
  ];

  void _handleNext() {
    if (_currentSlide < _slides.length - 1) {
      _pageController.nextPage(
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeInOut,
      );
    } else {
      widget.onComplete();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            // Slide Content
            Expanded(
              child: PageView.builder(
                controller: _pageController,
                onPageChanged: (index) {
                  setState(() {
                    _currentSlide = index;
                  });
                },
                itemCount: _slides.length,
                itemBuilder: (context, index) {
                  final slide = _slides[index];
                  final isRoleSelection = slide['isRoleSelection'] == true;

                  return Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 32.0),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        if (!isRoleSelection) ...[
                          Container(
                            width: 128,
                            height: 128,
                            decoration: BoxDecoration(
                              color: Theme.of(context).colorScheme.primary.withValues(alpha: 0.1),
                              borderRadius: BorderRadius.circular(24),
                            ),
                            alignment: Alignment.center,
                            child: Icon(
                              slide['icon'] as IconData,
                              size: 64,
                              color: Theme.of(context).colorScheme.primary,
                            ),
                          ).animate(key: ValueKey(index)).scale(
                                duration: 400.ms,
                                curve: Curves.easeOutBack,
                              ),
                        ] else ...[
                          _buildRoleGrid(context),
                        ],
                        const SizedBox(height: 32),
                        Text(
                          slide['title'] as String,
                          style: Theme.of(context).textTheme.displayMedium,
                          textAlign: TextAlign.center,
                        ).animate(key: ValueKey('title_$index')).fadeIn(delay: 100.ms).slideY(begin: 0.1, end: 0),
                        const SizedBox(height: 16),
                        Text(
                          slide['description'] as String,
                          style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                                color: Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.6),
                              ),
                          textAlign: TextAlign.center,
                        ).animate(key: ValueKey('desc_$index')).fadeIn(delay: 200.ms).slideY(begin: 0.1, end: 0),
                      ],
                    ),
                  );
                },
              ),
            ),
            
            // Progress Dots
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: List.generate(
                _slides.length,
                (index) => AnimatedContainer(
                  duration: const Duration(milliseconds: 300),
                  margin: const EdgeInsets.symmetric(horizontal: 4),
                  height: 8,
                  width: _currentSlide == index ? 32 : 8,
                  decoration: BoxDecoration(
                    color: _currentSlide == index
                        ? Theme.of(context).colorScheme.primary
                        : Theme.of(context).colorScheme.secondary.withValues(alpha: 0.2),
                    borderRadius: BorderRadius.circular(4),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 32),
            
            // Next Button
            Padding(
              padding: const EdgeInsets.fromLTRB(24, 0, 24, 32),
              child: SizedBox(
                width: double.infinity,
                height: 56,
                child: ElevatedButton(
                  onPressed: _handleNext,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: Theme.of(context).colorScheme.primary,
                    foregroundColor: Theme.of(context).colorScheme.onPrimary,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
                    ),
                    elevation: 0,
                  ),
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text(
                        _currentSlide < _slides.length - 1 ? 'Suivant' : 'Commencer',
                        style: const TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                      const SizedBox(width: 8),
                      const Icon(LucideIcons.chevronRight, size: 20),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildRoleGrid(BuildContext context) {
    final prefs = context.watch<UserPreferencesService>();
    final roles = [
      {'label': 'Juriste', 'icon': LucideIcons.scale},
      {'label': 'Étudiant', 'icon': LucideIcons.graduationCap},
      {'label': 'Entrepreneur', 'icon': LucideIcons.building},
      {'label': 'Particulier', 'icon': LucideIcons.user},
    ];

    return Wrap(
      spacing: 12,
      runSpacing: 12,
      alignment: WrapAlignment.center,
      children: roles.map((role) {
        final isSelected = prefs.userRole == role['label'];
        return InkWell(
          onTap: () => prefs.setUserRole(role['label'] as String),
          borderRadius: BorderRadius.circular(16),
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            width: 140,
            padding: const EdgeInsets.symmetric(vertical: 20, horizontal: 12),
            decoration: BoxDecoration(
              color: isSelected
                  ? Theme.of(context).colorScheme.primary
                  : Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.05),
              borderRadius: BorderRadius.circular(16),
              border: Border.all(
                color: isSelected
                    ? Theme.of(context).colorScheme.primary
                    : Theme.of(context).colorScheme.onSurface.withValues(alpha: 0.1),
              ),
            ),
            child: Column(
              children: [
                Icon(
                  role['icon'] as IconData,
                  color: isSelected ? Colors.white : Theme.of(context).colorScheme.primary,
                  size: 32,
                ),
                const SizedBox(height: 12),
                Text(
                  role['label'] as String,
                  style: TextStyle(
                    color: isSelected ? Colors.white : Theme.of(context).colorScheme.onSurface,
                    fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                    fontSize: 14,
                  ),
                ),
              ],
            ),
          ),
        );
      }).toList(),
    );
  }
}
