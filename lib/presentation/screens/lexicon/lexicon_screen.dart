import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../../contexts/lexicon_provider.dart';
import '../../components/ui_states.dart';
import '../../components/skeletons.dart';

class LexiconScreen extends StatefulWidget {
  const LexiconScreen({super.key});

  @override
  State<LexiconScreen> createState() => _LexiconScreenState();
}

class _LexiconScreenState extends State<LexiconScreen> {
  final TextEditingController _searchController = TextEditingController();

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<LexiconProvider>().fetchTerms();
    });
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final lexicon = context.watch<LexiconProvider>();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Lexique Juridique'),
        elevation: 0,
        backgroundColor: Colors.transparent,
      ),
      body: Column(
        children: [
          // Search Bar
          Padding(
            padding: const EdgeInsets.all(24.0),
            child: TextField(
              controller: _searchController,
              onChanged: (val) => lexicon.fetchTerms(query: val),
              decoration: InputDecoration(
                hintText: 'Rechercher un terme...',
                prefixIcon: const Icon(LucideIcons.search),
                filled: true,
                fillColor: colors.surfaceContainerHighest.withOpacity(0.3),
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(16),
                  borderSide: BorderSide.none,
                ),
              ),
            ),
          ),

          Expanded(
            child: lexicon.isLoading
                ? _buildLoadingState()
                : lexicon.terms.isEmpty
                    ? _buildEmptyState(colors)
                    : ListView.builder(
                        padding: const EdgeInsets.symmetric(horizontal: 24),
                        itemCount: lexicon.terms.length,
                        itemBuilder: (context, index) {
                          final term = lexicon.terms[index];
                          return _buildTermCard(context, term, index);
                        },
                      ),
          ),
        ],
      ),
    );
  }

  Widget _buildTermCard(BuildContext context, dynamic term, int index) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      decoration: BoxDecoration(
        color: Theme.of(context).cardColor,
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.04),
            blurRadius: 15,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: ExpansionTile(
        tilePadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
        shape: const RoundedRectangleBorder(side: BorderSide.none),
        title: Text(
          term.term,
          style: textTheme.titleMedium?.copyWith(
            fontWeight: FontWeight.w800,
            color: colors.primary,
          ),
        ),
        subtitle: term.category != null
            ? Text(
                term.category!,
                style: textTheme.labelSmall?.copyWith(
                  color: colors.onSurface.withOpacity(0.5),
                ),
              )
            : null,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Divider(),
                const SizedBox(height: 12),
                Text(
                  term.definition,
                  style: textTheme.bodyLarge?.copyWith(
                    height: 1.5,
                  ),
                ),
                if (term.context != null) ...[
                  const SizedBox(height: 16),
                  Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: colors.primary.withOpacity(0.05),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Icon(LucideIcons.info, size: 16, color: colors.primary),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(
                            "Contexte : ${term.context}",
                            style: textTheme.bodySmall?.copyWith(
                              color: colors.primary,
                              fontStyle: FontStyle.italic,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
    )
        .animate()
        .fadeIn(delay: Duration(milliseconds: 50 * index))
        .slideY(begin: 0.1, end: 0);
  }

  Widget _buildLoadingState() {
    return ListView.builder(
      padding: const EdgeInsets.all(24),
      itemCount: 6,
      itemBuilder: (context, index) => const Padding(
        padding: EdgeInsets.only(bottom: 16),
        child: SkeletonContainer(height: 80, borderRadius: 20),
      ),
    );
  }

  Widget _buildEmptyState(ColorScheme colors) {
    return const SocialegEmptyState(
      title: "Terme non trouvé",
      message:
          "Nous n'avons pas encore de définition pour ce terme. Notre équipe travaille à enrichir le lexique.",
      icon: LucideIcons.bookOpen,
    );
  }
}
