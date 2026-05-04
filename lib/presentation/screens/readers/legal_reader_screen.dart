import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:provider/provider.dart';
import '../../../core/models/legal_models.dart';
import '../../../contexts/legal_resource_provider.dart';

class LegalReaderScreen extends StatefulWidget {
  final LegalDocument document;

  const LegalReaderScreen({super.key, required this.document});

  @override
  State<LegalReaderScreen> createState() => _LegalReaderScreenState();
}

class _LegalReaderScreenState extends State<LegalReaderScreen> {
  final ScrollController _scrollController = ScrollController();
  List<DocumentNode> _toc = [];
  List<LegalArticle> _flatArticles = [];
  bool _isLoading = true;
  double _fontSize = 16.0;

  @override
  void initState() {
    super.initState();
    _loadTOC();
  }

  Future<void> _loadTOC() async {
    final provider = context.read<LegalResourceProvider>();
    try {
      final toc = await provider.getTableOfContents(widget.document.id);

      if (toc.isEmpty) {
        // Fallback: If no TOC, load articles directly for the document
        final articles =
            await provider.loadMoreArticles(widget.document.id, page: 0);
        if (mounted) {
          setState(() {
            _toc = [];
            _flatArticles = articles;
            _isLoading = false;
          });
        }
      } else {
        if (mounted) {
          setState(() {
            _toc = toc;
            _flatArticles = [];
            _isLoading = false;
          });
        }
      }
    } catch (e) {
      if (mounted) {
        setState(() => _isLoading = false);
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Erreur de chargement: $e')),
        );
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;

    return Scaffold(
      appBar: AppBar(
        title:
            Text(widget.document.title, style: const TextStyle(fontSize: 16)),
        actions: [
          IconButton(
            icon: const Icon(LucideIcons.type),
            onPressed: _showSettings,
          ),
          IconButton(
            icon: const Icon(LucideIcons.search),
            onPressed: () {},
          ),
        ],
      ),
      drawer: _toc.isNotEmpty ? _buildTOCDrawer() : null,
      body: _isLoading
          ? const Center(child: CircularProgressIndicator())
          : _buildReaderBody(),
    );
  }

  Widget _buildTOCDrawer() {
    return Drawer(
      child: Column(
        children: [
          DrawerHeader(
            decoration: BoxDecoration(
                color: Theme.of(context).primaryColor.withValues(alpha: 0.1)),
            child: Center(
              child: Text(
                'Table des matières',
                style: Theme.of(context).textTheme.titleLarge,
              ),
            ),
          ),
          Expanded(
            child: ListView.builder(
              itemCount: _toc.length,
              itemBuilder: (context, index) {
                final node = _toc[index];
                final isSection = node.levelType == 'SECTION';

                return ListTile(
                  contentPadding: EdgeInsets.only(
                      left: _getPaddingForLevel(node.levelType)),
                  title: Text(
                    node.title,
                    style: TextStyle(
                      fontWeight:
                          isSection ? FontWeight.normal : FontWeight.bold,
                      fontSize: isSection ? 14 : 16,
                    ),
                  ),
                  onTap: () {
                    Navigator.pop(context);
                    _scrollToNode(index);
                  },
                );
              },
            ),
          ),
        ],
      ),
    );
  }

  double _getPaddingForLevel(String level) {
    switch (level) {
      case 'LIVRE':
        return 16.0;
      case 'TITRE':
        return 32.0;
      case 'CHAPITRE':
        return 48.0;
      case 'SECTION':
        return 64.0;
      default:
        return 16.0;
    }
  }

  void _scrollToNode(int index) {
    // Estimating position for simplicity, ideally use GlobalKey
    _scrollController.animateTo(
      index * 200.0, // Rough estimate
      duration: const Duration(milliseconds: 500),
      curve: Curves.easeInOut,
    );
  }

  Widget _buildReaderBody() {
    if (_toc.isEmpty && _flatArticles.isEmpty) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(LucideIcons.fileX,
                size: 48, color: Colors.grey.withValues(alpha: 0.5)),
            const SizedBox(height: 16),
            const Text('Aucun article trouvé pour ce document.',
                style: TextStyle(color: Colors.grey)),
          ],
        ),
      );
    }

    if (_toc.isEmpty) {
      // Flat view for articles without nodes
      return ListView.builder(
        controller: _scrollController,
        padding: const EdgeInsets.all(24),
        itemCount: _flatArticles.length,
        itemBuilder: (context, index) {
          final article = _flatArticles[index];
          return Padding(
            padding: const EdgeInsets.only(bottom: 24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  article.number,
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: _fontSize - 2,
                    color: Colors.grey,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  article.content,
                  style: TextStyle(
                    fontSize: _fontSize,
                    height: 1.6,
                    fontFamily: 'Roboto',
                  ),
                ),
              ],
            ),
          );
        },
      );
    }

    return ListView.builder(
      controller: _scrollController,
      padding: const EdgeInsets.all(24),
      itemCount: _toc.length,
      itemBuilder: (context, index) {
        final node = _toc[index];
        return LegalNodeView(
          node: node,
          fontSize: _fontSize,
        );
      },
    );
  }

  void _showSettings() {
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (context) {
        return Container(
          decoration: BoxDecoration(
            color: Theme.of(context).scaffoldBackgroundColor,
            borderRadius: const BorderRadius.vertical(top: Radius.circular(24)),
          ),
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Container(
                  width: 40,
                  height: 4,
                  decoration: BoxDecoration(
                    color: Colors.grey.withValues(alpha: 0.3),
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ),
              const SizedBox(height: 24),
              Text('Taille du texte',
                  style: Theme.of(context).textTheme.titleMedium),
              Row(
                children: [
                  const Icon(LucideIcons.type, size: 16),
                  Expanded(
                    child: Slider(
                      value: _fontSize,
                      min: 12,
                      max: 30,
                      divisions: 9,
                      onChanged: (val) {
                        setState(() => _fontSize = val);
                      },
                    ),
                  ),
                  const Icon(LucideIcons.type, size: 24),
                ],
              ),
              const SizedBox(height: 16),
              Text('Apparence', style: Theme.of(context).textTheme.titleMedium),
              const SizedBox(height: 12),
              const Row(
                mainAxisAlignment: MainAxisAlignment.spaceAround,
                children: [
                  _ThemeOption(
                      label: 'Clair', color: Colors.white, isSelected: true),
                  _ThemeOption(
                      label: 'Sépia',
                      color: Color(0xFFF4ECD8),
                      isSelected: false),
                  _ThemeOption(
                      label: 'Nuit',
                      color: Color(0xFF121212),
                      isSelected: false),
                ],
              ),
              const SizedBox(height: 24),
            ],
          ),
        );
      },
    );
  }
}

class LegalNodeView extends StatefulWidget {
  final DocumentNode node;
  final double fontSize;

  const LegalNodeView({super.key, required this.node, required this.fontSize});

  @override
  State<LegalNodeView> createState() => _LegalNodeViewState();
}

class _LegalNodeViewState extends State<LegalNodeView> {
  List<LegalArticle> _articles = [];
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _loadArticles();
  }

  Future<void> _loadArticles() async {
    final provider = context.read<LegalResourceProvider>();
    try {
      final articles = await provider.getArticles(widget.node.id);
      if (mounted) {
        setState(() {
          _articles = articles;
          _isLoading = false;
        });
      }
    } catch (e) {
      if (mounted) {
        setState(() => _isLoading = false);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                widget.node.levelType,
                style: TextStyle(
                  color: Theme.of(context).primaryColor,
                  fontWeight: FontWeight.bold,
                  letterSpacing: 1.2,
                  fontSize: 12,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                widget.node.title,
                style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                      fontWeight: FontWeight.bold,
                      fontSize: widget.fontSize + 4,
                    ),
              ),
            ],
          ),
        ),
        if (_isLoading)
          const LinearProgressIndicator()
        else if (_articles.isEmpty)
          const SizedBox.shrink()
        else
          ..._articles.map((article) => Padding(
                padding: const EdgeInsets.only(bottom: 24),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      article.number,
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                        fontSize: widget.fontSize - 2,
                        color: Colors.grey,
                      ),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      article.content,
                      style: TextStyle(
                        fontSize: widget.fontSize,
                        height: 1.6,
                        fontFamily: 'Roboto',
                      ),
                    ),
                  ],
                ),
              )),
      ],
    );
  }
}

class _ThemeOption extends StatelessWidget {
  final String label;
  final Color color;
  final bool isSelected;

  const _ThemeOption(
      {required this.label, required this.color, required this.isSelected});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          width: 60,
          height: 60,
          decoration: BoxDecoration(
            color: color,
            shape: BoxShape.circle,
            border: Border.all(
              color: isSelected
                  ? Theme.of(context).primaryColor
                  : Colors.grey.withValues(alpha: 0.3),
              width: isSelected ? 3 : 1,
            ),
            boxShadow: [
              if (isSelected)
                BoxShadow(
                  color: Theme.of(context).primaryColor.withValues(alpha: 0.3),
                  blurRadius: 8,
                  spreadRadius: 2,
                ),
            ],
          ),
          child: isSelected
              ? Icon(LucideIcons.check,
                  color: label == 'Clair' ? Colors.black : Colors.white)
              : null,
        ),
        const SizedBox(height: 8),
        Text(label, style: const TextStyle(fontSize: 12)),
      ],
    );
  }
}
