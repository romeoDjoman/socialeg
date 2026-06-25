import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../widgets/status_badge.dart';

class AdminNewsEditorScreen extends StatefulWidget {
  final String? newsId; // null if creating a new one

  const AdminNewsEditorScreen({super.key, this.newsId});

  @override
  State<AdminNewsEditorScreen> createState() => _AdminNewsEditorScreenState();
}

class _AdminNewsEditorScreenState extends State<AdminNewsEditorScreen> {
  final _titleController = TextEditingController();
  final _contentController = TextEditingController();
  final _authorController = TextEditingController();

  NewsStatus _currentStatus = NewsStatus.draft;
  String _selectedCategory = 'Général';

  final List<String> _categories = [
    'Général',
    'Fiscalité',
    'Social',
    'Technologie',
    'Constitutionnel'
  ];

  @override
  void initState() {
    super.initState();
    if (widget.newsId != null) {
      // Mock loading data
      _titleController.text = 'Titre de l\'actualité ${widget.newsId}';
      _contentController.text =
          'Contenu de l\'actualité chargé pour l\'édition...';
      _authorController.text = 'Auteur courant';
      _currentStatus = NewsStatus.published;
    }
  }

  @override
  void dispose() {
    _titleController.dispose();
    _contentController.dispose();
    _authorController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final isEditing = widget.newsId != null;

    return Scaffold(
      backgroundColor: Colors.transparent, // Inherits F4F7F9
      appBar: AppBar(
        leading: BackButton(
            color: const Color(0xFF031525),
            onPressed: () => context.go('/admin/news')),
        title: Text(
          isEditing ? 'Modifier l\'actualité' : 'Créer une actualité',
          style: const TextStyle(
              color: Color(0xFF031525),
              fontSize: 24,
              fontWeight: FontWeight.w800,
              letterSpacing: -0.5),
        ),
        backgroundColor: Colors.transparent,
        elevation: 0,
        actions: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 8.0, vertical: 8.0),
            child: OutlinedButton.icon(
              icon: const Icon(Icons.visibility_rounded),
              label: const Text('Prévisualiser',
                  style: TextStyle(fontWeight: FontWeight.w600)),
              style: OutlinedButton.styleFrom(
                foregroundColor: const Color(0xFF1A73E8),
                side: const BorderSide(color: Color(0xFF1A73E8), width: 1.5),
                shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(30)),
                padding: const EdgeInsets.symmetric(horizontal: 24),
              ),
              onPressed: () {},
            ),
          ),
          Padding(
            padding: const EdgeInsets.only(
                right: 32.0, left: 8.0, top: 8.0, bottom: 8.0),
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
                icon: const Icon(Icons.save_rounded, size: 20),
                label: const Text('Enregistrer',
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
                onPressed: () {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                        content: Text('Article enregistré avec succès!')),
                  );
                  context.go('/admin/news');
                },
              ),
            ),
          ),
        ],
      ),
      body: LayoutBuilder(
        builder: (context, constraints) {
          final isMobile = constraints.maxWidth < 800;
          final mainContent = Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _buildSectionTitle('Contenu principal'),
              const SizedBox(height: 16),
              Container(
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(16),
                  boxShadow: const [
                    BoxShadow(
                        color: Color(0x0A031525),
                        blurRadius: 10,
                        offset: Offset(0, 4))
                  ],
                ),
                child: TextField(
                  controller: _titleController,
                  decoration: const InputDecoration(
                    labelText: 'Titre de l\'article',
                    labelStyle: TextStyle(color: Color(0xFF8A94A6)),
                    border: OutlineInputBorder(borderSide: BorderSide.none),
                    contentPadding:
                        EdgeInsets.symmetric(horizontal: 24, vertical: 20),
                  ),
                ),
              ),
              const SizedBox(height: 32),
              Container(
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(24),
                  boxShadow: const [
                    BoxShadow(
                        color: Color(0x0A031525),
                        blurRadius: 20,
                        offset: Offset(0, 8))
                  ],
                ),
                child: Column(
                  children: [
                    Container(
                      padding: const EdgeInsets.all(12),
                      decoration: const BoxDecoration(
                        border: Border(
                            bottom: BorderSide(color: Color(0xFFF1F3F4))),
                        color: Colors.transparent,
                      ),
                      child: Row(
                        children: [
                          IconButton(
                              icon: const Icon(Icons.format_bold_rounded,
                                  color: Color(0xFF5F6368)),
                              onPressed: () {}),
                          IconButton(
                              icon: const Icon(Icons.format_italic_rounded,
                                  color: Color(0xFF5F6368)),
                              onPressed: () {}),
                          IconButton(
                              icon: const Icon(Icons.format_underline_rounded,
                                  color: Color(0xFF5F6368)),
                              onPressed: () {}),
                          const SizedBox(
                              height: 24,
                              child: VerticalDivider(
                                  width: 24, color: Color(0xFFE8ECEF))),
                          IconButton(
                              icon: const Icon(
                                  Icons.format_list_bulleted_rounded,
                                  color: Color(0xFF5F6368)),
                              onPressed: () {}),
                          IconButton(
                              icon: const Icon(
                                  Icons.format_list_numbered_rounded,
                                  color: Color(0xFF5F6368)),
                              onPressed: () {}),
                          const SizedBox(
                              height: 24,
                              child: VerticalDivider(
                                  width: 24, color: Color(0xFFE8ECEF))),
                          IconButton(
                              icon: const Icon(Icons.image_rounded,
                                  color: Color(0xFF5F6368)),
                              onPressed: () {}),
                          IconButton(
                              icon: const Icon(Icons.link_rounded,
                                  color: Color(0xFF5F6368)),
                              onPressed: () {}),
                        ],
                      ),
                    ),
                    TextField(
                      controller: _contentController,
                      maxLines: 25,
                      decoration: const InputDecoration(
                        hintText: 'Écrivez le contenu de l\'article ici...',
                        hintStyle: TextStyle(color: Color(0xFF8A94A6)),
                        border: InputBorder.none,
                        contentPadding: EdgeInsets.all(24),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          );

          final sideContent = Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _buildSectionTitle('Paramètres'),
              const SizedBox(height: 16),
              _buildCard(
                title: 'Statut de publication',
                child: DropdownButtonFormField<NewsStatus>(
                  initialValue: _currentStatus,
                  decoration: InputDecoration(
                    border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(12),
                        borderSide: BorderSide.none),
                    filled: true,
                    fillColor: const Color(0xFFF4F7F9),
                  ),
                  items: const [
                    DropdownMenuItem(
                        value: NewsStatus.draft, child: Text('Brouillon')),
                    DropdownMenuItem(
                        value: NewsStatus.published, child: Text('Publié')),
                    DropdownMenuItem(
                        value: NewsStatus.archived, child: Text('Archivé')),
                  ],
                  onChanged: (val) {
                    if (val != null) setState(() => _currentStatus = val);
                  },
                ),
              ),
              const SizedBox(height: 24),
              _buildCard(
                title: 'Catégorie',
                child: DropdownButtonFormField<String>(
                  initialValue: _selectedCategory,
                  decoration: InputDecoration(
                    border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(12),
                        borderSide: BorderSide.none),
                    filled: true,
                    fillColor: const Color(0xFFF4F7F9),
                  ),
                  items: _categories
                      .map((c) => DropdownMenuItem(value: c, child: Text(c)))
                      .toList(),
                  onChanged: (val) {
                    if (val != null) setState(() => _selectedCategory = val);
                  },
                ),
              ),
              const SizedBox(height: 24),
              _buildCard(
                title: 'Auteur',
                child: TextField(
                  controller: _authorController,
                  decoration: InputDecoration(
                    border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(12),
                        borderSide: BorderSide.none),
                    filled: true,
                    fillColor: const Color(0xFFF4F7F9),
                    hintText: 'Ex: Jean Dupont',
                    hintStyle: const TextStyle(color: Color(0xFF8A94A6)),
                  ),
                ),
              ),
              const SizedBox(height: 24),
              _buildCard(
                title: 'Image de couverture',
                child: InkWell(
                  onTap: () {},
                  child: Container(
                    height: 140,
                    width: double.infinity,
                    decoration: BoxDecoration(
                      color: const Color(0xFFF4F7F9),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(
                          color: const Color(0xFFE8ECEF),
                          width: 2,
                          style: BorderStyle.none), // Or dashed
                    ),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: Colors.white,
                            shape: BoxShape.circle,
                            boxShadow: [
                              BoxShadow(
                                  color:
                                      const Color(0xFF1A73E8).withOpacity(0.1),
                                  blurRadius: 8)
                            ],
                          ),
                          child: const Icon(Icons.add_photo_alternate_rounded,
                              size: 28, color: Color(0xFF1A73E8)),
                        ),
                        const SizedBox(height: 12),
                        const Text('Importer une image',
                            style: TextStyle(
                                color: Color(0xFF1A73E8),
                                fontWeight: FontWeight.w600)),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          );

          if (isMobile) {
            return SingleChildScrollView(
              padding: const EdgeInsets.all(24),
              child: Column(
                children: [
                  mainContent,
                  const SizedBox(height: 48),
                  sideContent,
                ],
              ),
            );
          }

          return SingleChildScrollView(
            padding: const EdgeInsets.all(32),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(flex: 7, child: mainContent),
                const SizedBox(width: 48),
                Expanded(flex: 3, child: sideContent),
              ],
            ),
          );
        },
      ),
    );
  }

  Widget _buildSectionTitle(String title) {
    return Padding(
      padding: const EdgeInsets.only(left: 4),
      child: Text(
        title,
        style: const TextStyle(
          fontSize: 20,
          fontWeight: FontWeight.w800,
          color: Color(0xFF031525),
          letterSpacing: -0.5,
        ),
      ),
    );
  }

  Widget _buildCard({required String title, required Widget child}) {
    return Container(
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(24),
        boxShadow: const [
          BoxShadow(
              color: Color(0x0A031525), blurRadius: 20, offset: Offset(0, 8))
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: const TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w700,
              color: Color(0xFF031525),
            ),
          ),
          const SizedBox(height: 16),
          child,
        ],
      ),
    );
  }
}
