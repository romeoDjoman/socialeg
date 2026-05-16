import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:intl/intl.dart';

import '../../widgets/status_badge.dart';

class AdminNewsListScreen extends StatefulWidget {
  const AdminNewsListScreen({super.key});

  @override
  State<AdminNewsListScreen> createState() => _AdminNewsListScreenState();
}

class _AdminNewsListScreenState extends State<AdminNewsListScreen> {
  // Mock data for demonstration
  final List<Map<String, dynamic>> _newsItems = [
    {
      'id': '1',
      'title': 'Nouvelle loi de finances 2026 : Ce qu\'il faut savoir',
      'author': 'Jean Dupont',
      'date': DateTime.now().subtract(const Duration(days: 2)),
      'category': 'Fiscalité',
      'status': NewsStatus.published,
    },
    {
      'id': '2',
      'title': 'Réforme du code du travail : Les 5 points clés',
      'author': 'Marie Martin',
      'date': DateTime.now().subtract(const Duration(days: 5)),
      'category': 'Social',
      'status': NewsStatus.published,
    },
    {
      'id': '3',
      'title': 'Impact de l\'IA sur la rédaction des contrats',
      'author': 'Alexandre Leroux',
      'date': DateTime.now().add(const Duration(days: 1)),
      'category': 'Technologie',
      'status': NewsStatus.draft,
    },
    {
      'id': '4',
      'title': 'Bilan de la jurisprudence constitutionnelle 2025',
      'author': 'Sophie Legrand',
      'date': DateTime.now().subtract(const Duration(days: 30)),
      'category': 'Constitutionnel',
      'status': NewsStatus.archived,
    },
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.transparent, // Inherits F4F7F9
      appBar: AppBar(
        title: const Text(
          'Gestion des Actualités',
          style: TextStyle(
              color: Color(0xFF031525),
              fontSize: 26,
              fontWeight: FontWeight.w800,
              letterSpacing: -0.5),
        ),
        backgroundColor: Colors.transparent,
        elevation: 0,
        scrolledUnderElevation: 0,
        iconTheme: const IconThemeData(color: Color(0xFF031525)),
        actions: [
          Padding(
            padding: const EdgeInsets.only(right: 32, top: 8, bottom: 8),
            child: Container(
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [Color(0xFF1A73E8), Color(0xFF4285F4)],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                borderRadius: BorderRadius.circular(30),
                boxShadow: [
                  BoxShadow(
                      color: const Color(0xFF1A73E8).withOpacity(0.3),
                      blurRadius: 10,
                      offset: const Offset(0, 4)),
                ],
              ),
              child: ElevatedButton.icon(
                onPressed: () {
                  context.go('/admin/news/new');
                },
                icon: const Icon(Icons.add_rounded, size: 20),
                label: const Text('Créer un article',
                    style: TextStyle(fontWeight: FontWeight.w600)),
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.transparent,
                  shadowColor: Colors.transparent,
                  foregroundColor: Colors.white,
                  elevation: 0,
                  shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(30)),
                  padding: const EdgeInsets.symmetric(horizontal: 24),
                ),
              ),
            ),
          ),
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.all(32),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _buildFiltersBar(),
            const SizedBox(height: 32),
            Expanded(
              child: _buildDataTable(),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildFiltersBar() {
    return LayoutBuilder(
      builder: (context, constraints) {
        final isMobile = constraints.maxWidth < 600;

        final searchDecoration = BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          boxShadow: const [
            BoxShadow(
                color: Color(0x0A031525), blurRadius: 10, offset: Offset(0, 4))
          ],
        );

        final searchBar = Container(
          decoration: searchDecoration,
          child: TextField(
            decoration: InputDecoration(
              hintText: 'Rechercher un article...',
              hintStyle: const TextStyle(color: Color(0xFF8A94A6)),
              prefixIcon:
                  const Icon(Icons.search_rounded, color: Color(0xFF8A94A6)),
              border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(16),
                  borderSide: BorderSide.none),
              filled: true,
              fillColor: Colors.transparent,
              contentPadding:
                  const EdgeInsets.symmetric(vertical: 0, horizontal: 16),
            ),
          ),
        );

        final dropdown = Container(
          decoration: searchDecoration,
          child: DropdownButtonFormField<NewsStatus>(
            decoration: InputDecoration(
              border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(16),
                  borderSide: BorderSide.none),
              filled: true,
              fillColor: Colors.transparent,
              contentPadding: const EdgeInsets.symmetric(horizontal: 16),
            ),
            icon: const Icon(Icons.keyboard_arrow_down_rounded,
                color: Color(0xFF8A94A6)),
            hint: const Text('Tous les statuts',
                style: TextStyle(color: Color(0xFF8A94A6))),
            items: const [
              DropdownMenuItem(
                  value: NewsStatus.published, child: Text('Publiés')),
              DropdownMenuItem(
                  value: NewsStatus.draft, child: Text('Brouillons')),
              DropdownMenuItem(
                  value: NewsStatus.archived, child: Text('Archivés')),
            ],
            onChanged: (val) {},
          ),
        );

        if (isMobile) {
          return Column(
            children: [
              searchBar,
              const SizedBox(height: 16),
              dropdown,
            ],
          );
        }

        return Row(
          children: [
            Expanded(flex: 2, child: searchBar),
            const SizedBox(width: 24),
            Expanded(child: dropdown),
          ],
        );
      },
    );
  }

  Widget _buildDataTable() {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(24),
        boxShadow: const [
          BoxShadow(
              color: Color(0x0A031525), blurRadius: 20, offset: Offset(0, 8))
        ],
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Expanded(
              child: SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: SingleChildScrollView(
                  child: DataTable(
                    headingRowColor: WidgetStateProperty.all(Colors.white),
                    dataRowMinHeight: 70,
                    dataRowMaxHeight: 70,
                    horizontalMargin: 32,
                    columnSpacing: 48,
                    dividerThickness: 1,
                    columns: const [
                      DataColumn(
                          label: Text('Titre',
                              style: TextStyle(
                                  fontWeight: FontWeight.w700,
                                  color: Color(0xFF8A94A6),
                                  fontSize: 13,
                                  letterSpacing: 0.5))),
                      DataColumn(
                          label: Text('Auteur',
                              style: TextStyle(
                                  fontWeight: FontWeight.w700,
                                  color: Color(0xFF8A94A6),
                                  fontSize: 13,
                                  letterSpacing: 0.5))),
                      DataColumn(
                          label: Text('Catégorie',
                              style: TextStyle(
                                  fontWeight: FontWeight.w700,
                                  color: Color(0xFF8A94A6),
                                  fontSize: 13,
                                  letterSpacing: 0.5))),
                      DataColumn(
                          label: Text('Date',
                              style: TextStyle(
                                  fontWeight: FontWeight.w700,
                                  color: Color(0xFF8A94A6),
                                  fontSize: 13,
                                  letterSpacing: 0.5))),
                      DataColumn(
                          label: Text('Statut',
                              style: TextStyle(
                                  fontWeight: FontWeight.w700,
                                  color: Color(0xFF8A94A6),
                                  fontSize: 13,
                                  letterSpacing: 0.5))),
                      DataColumn(
                          label: Text('Actions',
                              style: TextStyle(
                                  fontWeight: FontWeight.w700,
                                  color: Color(0xFF8A94A6),
                                  fontSize: 13,
                                  letterSpacing: 0.5))),
                    ],
                    rows: _newsItems.map((item) {
                      final dateStr = DateFormat('dd/MM/yyyy')
                          .format(item['date'] as DateTime);
                      return DataRow(
                        cells: [
                          DataCell(
                            SizedBox(
                              width: 300,
                              child: Text(
                                item['title'],
                                style: const TextStyle(
                                    fontWeight: FontWeight.w600,
                                    color: Color(0xFF031525),
                                    fontSize: 15),
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                          ),
                          DataCell(Text(item['author'],
                              style: const TextStyle(
                                  color: Color(0xFF5F6368),
                                  fontWeight: FontWeight.w500))),
                          DataCell(Text(item['category'],
                              style: const TextStyle(
                                  color: Color(0xFF5F6368),
                                  fontWeight: FontWeight.w500))),
                          DataCell(Text(dateStr,
                              style:
                                  const TextStyle(color: Color(0xFF5F6368)))),
                          DataCell(StatusBadge(
                              status: item['status'] as NewsStatus)),
                          DataCell(
                            Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                IconButton(
                                  icon:
                                      const Icon(Icons.edit_rounded, size: 20),
                                  color: const Color(0xFF1A73E8),
                                  tooltip: 'Modifier',
                                  onPressed: () {
                                    context
                                        .go('/admin/news/edit/${item['id']}');
                                  },
                                ),
                                IconButton(
                                  icon: const Icon(Icons.delete_rounded,
                                      size: 20),
                                  color:
                                      const Color(0xFFEA4335), // Firebase Red
                                  tooltip: 'Supprimer',
                                  onPressed: () {},
                                ),
                              ],
                            ),
                          ),
                        ],
                      );
                    }).toList(),
                  ),
                ),
              ),
            ),
            // Pagination placeholder
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
              decoration: const BoxDecoration(
                border: Border(top: BorderSide(color: Color(0xFFF1F3F4))),
              ),
              child: const Row(
                mainAxisAlignment: MainAxisAlignment.end,
                children: [
                  Text('Lignes par page: 10',
                      style: TextStyle(color: Color(0xFF5F6368), fontSize: 13)),
                  SizedBox(width: 32),
                  Text('1-4 sur 4',
                      style: TextStyle(color: Color(0xFF5F6368), fontSize: 13)),
                  SizedBox(width: 32),
                  IconButton(
                    icon: Icon(Icons.chevron_left_rounded,
                        color: Color(0xFF5F6368)),
                    onPressed: null, // Disabled if first page
                  ),
                  IconButton(
                    icon: Icon(Icons.chevron_right_rounded,
                        color: Color(0xFF5F6368)),
                    onPressed: null, // Disabled if last page
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
