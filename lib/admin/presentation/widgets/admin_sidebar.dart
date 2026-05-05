import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

class AdminSidebar extends StatelessWidget {
  const AdminSidebar({super.key});

  @override
  Widget build(BuildContext context) {
    final String currentRoute = GoRouterState.of(context).uri.toString();

    return Container(
      width: 280,
      color: const Color(0xFF031525), // Ultra deep navy
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          _buildHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.symmetric(vertical: 24, horizontal: 16),
              children: [
                _SidebarItem(
                  icon: Icons.grid_view_rounded,
                  title: 'Vue d\'ensemble',
                  isActive: currentRoute == '/admin' || currentRoute == '/admin/',
                  onTap: () {
                    if (Scaffold.maybeOf(context)?.hasDrawer ?? false) Navigator.pop(context);
                    context.go('/admin');
                  },
                ),
                _SidebarItem(
                  icon: Icons.article_rounded,
                  title: 'Actualités',
                  isActive: currentRoute.startsWith('/admin/news'),
                  onTap: () {
                    if (Scaffold.maybeOf(context)?.hasDrawer ?? false) Navigator.pop(context);
                    context.go('/admin/news');
                  },
                ),
                const Padding(
                  padding: EdgeInsets.symmetric(horizontal: 16, vertical: 16),
                  child: Divider(color: Color(0x33FFFFFF), height: 1),
                ),
                _SidebarItem(
                  icon: Icons.people_alt_rounded,
                  title: 'Utilisateurs',
                  isActive: currentRoute.startsWith('/admin/users'),
                  onTap: () {},
                ),
                _SidebarItem(
                  icon: Icons.settings_rounded,
                  title: 'Paramètres du projet',
                  isActive: currentRoute.startsWith('/admin/settings'),
                  onTap: () {},
                ),
              ],
            ),
          ),
          // Footer
          Container(
            padding: const EdgeInsets.all(24),
            child: Row(
              children: [
                const CircleAvatar(
                  backgroundColor: Color(0xFF1A1F36),
                  backgroundImage: NetworkImage('https://i.pravatar.cc/100'),
                  radius: 18,
                ),
                const SizedBox(width: 12),
                const Expanded(
                  child: Text('Admin', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w500)),
                ),
                IconButton(
                  icon: const Icon(Icons.logout, color: Color(0xFF8A94A6), size: 20),
                  onPressed: () {},
                ),
              ],
            ),
          )
        ],
      ),
    );
  }

  Widget _buildHeader() {
    return Container(
      height: 80,
      padding: const EdgeInsets.symmetric(horizontal: 24),
      alignment: Alignment.centerLeft,
      decoration: const BoxDecoration(
        border: Border(bottom: BorderSide(color: Color(0x1AFFFFFF), width: 1)),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(8),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFFFFCA28), Color(0xFFF57C00)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(10),
              boxShadow: const [
                BoxShadow(color: Color(0x4DF57C00), blurRadius: 8, offset: Offset(0, 4)),
              ],
            ),
            child: const Icon(Icons.flash_on_rounded, color: Colors.white, size: 24),
          ),
          const SizedBox(width: 16),
          RichText(
            text: const TextSpan(
              style: TextStyle(
                fontSize: 22,
                fontWeight: FontWeight.bold,
                color: Colors.white,
                letterSpacing: 0.5,
              ),
              children: [
                TextSpan(text: 'Socia'),
                TextSpan(
                  text: 'l',
                  style: TextStyle(color: Color(0xFF6A3805)), // Marron foncé & bright
                ),
                TextSpan(text: 'eg'),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _SidebarItem extends StatelessWidget {
  final IconData icon;
  final String title;
  final bool isActive;
  final VoidCallback onTap;

  const _SidebarItem({
    required this.icon,
    required this.title,
    required this.isActive,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    final color = isActive ? Colors.white : const Color(0xFF8A94A6);
    final bgColor = isActive ? const Color(0x26FFFFFF) : Colors.transparent;

    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        hoverColor: const Color(0x1AFFFFFF),
        child: Container(
          decoration: BoxDecoration(
            color: bgColor,
            borderRadius: BorderRadius.circular(12),
          ),
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
          child: Row(
            children: [
              Icon(icon, size: 22, color: color),
              const SizedBox(width: 16),
              Text(
                title,
                style: TextStyle(
                  fontWeight: isActive ? FontWeight.w600 : FontWeight.w500,
                  color: color,
                  fontSize: 15,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
