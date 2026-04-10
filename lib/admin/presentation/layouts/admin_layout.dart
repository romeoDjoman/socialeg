import 'package:flutter/material.dart';

import '../widgets/admin_sidebar.dart';

class AdminLayout extends StatelessWidget {
  final Widget child;

  const AdminLayout({
    super.key,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        final isMobile = constraints.maxWidth < 800;

        return Theme(
          data: Theme.of(context).copyWith(
            scaffoldBackgroundColor: const Color(0xFFF4F7F9),
          ),
          child: Scaffold(
            appBar: isMobile
                ? AppBar(
                    backgroundColor: const Color(0xFF051E34),
                    elevation: 0,
                    title: const Text('Socialeg Admin', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                    iconTheme: const IconThemeData(color: Colors.white),
                  )
                : null,
            drawer: isMobile ? const Drawer(child: AdminSidebar()) : null,
            body: Row(
              children: [
                if (!isMobile) const AdminSidebar(),
                Expanded(child: child),
              ],
            ),
          ),
        );
      },
    );
  }
}
