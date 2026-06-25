import 'package:flutter/material.dart';

class AdminDashboardScreen extends StatelessWidget {
  const AdminDashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.transparent, // Uses parent F4F7F9
      appBar: AppBar(
        title: const Text(
          'Vue d\'ensemble',
          style: TextStyle(
            color: Color(0xFF031525),
            fontSize: 26,
            fontWeight: FontWeight.w800,
            letterSpacing: -0.5,
          ),
        ),
        backgroundColor: Colors.transparent,
        elevation: 0,
        scrolledUnderElevation: 0,
        iconTheme: const IconThemeData(color: Color(0xFF031525)),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Bienvenue dans votre espace',
              style: TextStyle(
                fontSize: 32,
                fontWeight: FontWeight.w800,
                color: Color(0xFF031525),
                letterSpacing: -1,
              ),
            ),
            const SizedBox(height: 8),
            const Text(
              'Gérez vos contenus de manière simple et performante.',
              style: TextStyle(
                fontSize: 16,
                color: Color(0xFF5F6368),
                fontWeight: FontWeight.w500,
              ),
            ),
            const SizedBox(height: 48),
            // Quick Stats
            LayoutBuilder(
              builder: (context, constraints) {
                final isMobile = constraints.maxWidth < 600;
                final cards = [
                  _buildStatCard('Actualités', '12', Icons.article_rounded, const [Color(0xFF1A73E8), Color(0xFF4285F4)]),
                  if (isMobile) const SizedBox(height: 24) else const SizedBox(width: 32),
                  _buildStatCard('Utilisateurs', '145', Icons.people_rounded, const [Color(0xFF0F9D58), Color(0xFF34A853)]),
                  if (isMobile) const SizedBox(height: 24) else const SizedBox(width: 32),
                  _buildStatCard('Abonnements', '54', Icons.stars_rounded, const [Color(0xFFFFCA28), Color(0xFFF57C00)]),
                ];
                
                if (isMobile) {
                  return Column(children: cards.map((c) => SizedBox(width: double.infinity, child: c)).toList());
                }
                return Row(children: cards.map((c) => c is SizedBox ? c : Expanded(child: c)).toList());
              },
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStatCard(String title, String value, IconData icon, List<Color> gradientColors) {
    return Container(
      padding: const EdgeInsets.all(32),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(24),
        boxShadow: const [
          BoxShadow(
            color: Color(0x0A031525),
            blurRadius: 20,
            offset: Offset(0, 8),
          ),
        ],
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: gradientColors,
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(16),
              boxShadow: [
                BoxShadow(
                  color: gradientColors.last.withOpacity(0.3),
                  blurRadius: 12,
                  offset: const Offset(0, 6),
                ),
              ],
            ),
            child: Icon(icon, color: Colors.white, size: 32),
          ),
          const SizedBox(width: 24),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                value,
                style: const TextStyle(
                  fontSize: 36,
                  fontWeight: FontWeight.w800,
                  color: Color(0xFF031525),
                  letterSpacing: -1,
                ),
              ),
              Text(
                title,
                style: const TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w600,
                  color: Color(0xFF5F6368),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
