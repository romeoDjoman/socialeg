import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'contact_form_screen.dart'; // We'll create this next

class HelpCenterScreen extends StatefulWidget {
  const HelpCenterScreen({super.key});

  @override
  State<HelpCenterScreen> createState() => _HelpCenterScreenState();
}

class _HelpCenterScreenState extends State<HelpCenterScreen> {
  final TextEditingController _searchController = TextEditingController();
  String _searchQuery = '';
  String? _expandedQuestionId;

  final List<Map<String, dynamic>> _faqCategories = [
    {
      'id': 'account',
      'title': 'Compte et profil',
      'icon': '👤',
      'questions': [
        {
          'question': 'Comment modifier mes informations personnelles ?',
          'answer':
              'Rendez-vous dans Paramètres > Informations personnelles pour modifier votre nom, photo de profil et autres détails.',
        },
        {
          'question': 'Comment changer mon mot de passe ?',
          'answer':
              'Allez dans Paramètres > Sécurité et confidentialité, puis cliquez sur "Modifier le mot de passe".',
        },
        {
          'question': 'Comment supprimer mon compte ?',
          'answer':
              'Contactez notre support à support@socialegci.com pour demander la suppression de votre compte. Vos données seront supprimées conformément au RGPD.',
        },
      ],
    },
    {
      'id': 'subscription',
      'title': 'Abonnement Premium',
      'icon': '👑',
      'questions': [
        {
          'question': 'Quels sont les avantages du Premium ?',
          'answer':
              'L\'abonnement Premium vous donne accès illimité à tous les contenus juridiques, consultations prioritaires, et support dédié.',
        },
        {
          'question': 'Comment souscrire au Premium ?',
          'answer':
              'Cliquez sur le bouton Premium dans les Paramètres et choisissez votre formule (mensuelle ou annuelle).',
        },
        {
          'question': 'Puis-je annuler mon abonnement ?',
          'answer':
              'Oui, vous pouvez annuler à tout moment depuis les Paramètres > Abonnement Premium. Vous garderez l\'accès jusqu\'à la fin de la période payée.',
        },
      ],
    },
    {
      'id': 'payment',
      'title': 'Paiement',
      'icon': '💳',
      'questions': [
        {
          'question': 'Quels moyens de paiement sont acceptés ?',
          'answer':
              'Nous acceptons les cartes Visa/Mastercard, Orange Money, MTN Money et Moov Money.',
        },
        {
          'question': 'Mes paiements sont-ils sécurisés ?',
          'answer':
              'Oui, tous les paiements sont cryptés et sécurisés. Nous ne stockons jamais les détails complets de votre carte.',
        },
        {
          'question': 'Comment obtenir une facture ?',
          'answer':
              'Les factures sont automatiquement envoyées par email après chaque paiement. Vous pouvez aussi les retrouver dans votre espace compte.',
        },
      ],
    },
    {
      'id': 'library',
      'title': 'Bibliothèque',
      'icon': '📚',
      'questions': [
        {
          'question': 'Comment rechercher un article spécifique ?',
          'answer':
              'Utilisez la barre de recherche avancée dans la Bibliothèque pour rechercher par mot-clé, catégorie, ou date de publication.',
        },
        {
          'question': 'Puis-je télécharger les documents ?',
          'answer':
              'Oui, les abonnés Premium peuvent télécharger tous les documents au format PDF.',
        },
        {
          'question': 'Comment sauvegarder mes contenus préférés ?',
          'answer':
              'Cliquez sur l\'icône Archive pour ajouter un contenu à votre Boîte personnelle.',
        },
      ],
    },
  ];

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  void _openContactForm() {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (context) => const ContactFormScreen()),
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    // Filter categories based on search query
    final filteredCategories = _faqCategories
        .map((category) {
          final questions = (category['questions'] as List).where((q) {
            if (_searchQuery.trim().isEmpty) return true;
            final qText = q['question'].toString().toLowerCase();
            final aText = q['answer'].toString().toLowerCase();
            final search = _searchQuery.toLowerCase();
            return qText.contains(search) || aText.contains(search);
          }).toList();
          return {...category, 'questions': questions};
        })
        .where((category) => (category['questions'] as List).isNotEmpty)
        .toList();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Centre d\'aide',
            style: TextStyle(fontWeight: FontWeight.bold)),
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Search
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              decoration: BoxDecoration(
                color: theme.colorScheme.onSurface.withOpacity(0.05),
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: theme.dividerColor.withOpacity(0.5)),
              ),
              child: Row(
                children: [
                  Icon(LucideIcons.search,
                      color: theme.colorScheme.onSurface.withOpacity(0.5)),
                  const SizedBox(width: 12),
                  Expanded(
                    child: TextField(
                      controller: _searchController,
                      onChanged: (val) => setState(() => _searchQuery = val),
                      decoration: InputDecoration(
                        hintText: 'Rechercher dans la FAQ...',
                        border: InputBorder.none,
                        hintStyle: TextStyle(
                            color:
                                theme.colorScheme.onSurface.withOpacity(0.5)),
                      ),
                    ),
                  ),
                  if (_searchQuery.isNotEmpty)
                    IconButton(
                      icon: const Icon(LucideIcons.x, size: 20),
                      onPressed: () {
                        _searchController.clear();
                        setState(() => _searchQuery = '');
                      },
                    ),
                ],
              ),
            ),
            const SizedBox(height: 32),

            // FAQ Categories
            if (filteredCategories.isEmpty)
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 48),
                child: Column(
                  children: [
                    Icon(LucideIcons.book,
                        size: 64,
                        color: theme.colorScheme.onSurface.withOpacity(0.3)),
                    const SizedBox(height: 16),
                    Text(
                      'Aucun résultat pour "$_searchQuery"',
                      style: theme.textTheme.bodyLarge?.copyWith(
                          color: theme.colorScheme.onSurface.withOpacity(0.6)),
                    ),
                  ],
                ),
              )
            else
              ...filteredCategories
                  .map((category) => _buildCategorySection(theme, category)),

            const SizedBox(height: 16),
            const Divider(),
            const SizedBox(height: 32),

            // Contact Options
            Text('Besoin d\'aide supplémentaire ?',
                style: theme.textTheme.titleLarge
                    ?.copyWith(fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            _buildContactOption(
              theme: theme,
              icon: LucideIcons.messageCircle,
              title: 'Chat en direct',
              description: 'Disponible de 8h à 18h',
              actionText: 'Démarrer le chat',
              onTap: () {
                ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Chat non implémenté')));
              },
            ),
            const SizedBox(height: 12),
            _buildContactOption(
              theme: theme,
              icon: LucideIcons.mail,
              title: 'Email',
              description: 'support@socialegci.com',
              actionText: 'Nous contacter',
              onTap: _openContactForm,
            ),
            const SizedBox(height: 12),
            _buildContactOption(
              theme: theme,
              icon: LucideIcons.phone,
              title: 'Téléphone',
              description: '+225 XX XX XX XX XX',
              actionText: 'Nous appeler',
              onTap: () {
                ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(content: Text('Lancement de l\'appel...')));
              },
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildCategorySection(ThemeData theme, Map<String, dynamic> category) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(category['icon'], style: const TextStyle(fontSize: 24)),
              const SizedBox(width: 8),
              Text(category['title'],
                  style: theme.textTheme.titleMedium
                      ?.copyWith(fontWeight: FontWeight.bold)),
            ],
          ),
          const SizedBox(height: 12),
          ...(category['questions'] as List).asMap().entries.map((entry) {
            final index = entry.key;
            final q = entry.value;
            final questionId = '${category['id']}-$index';
            final isExpanded = _expandedQuestionId == questionId;

            return Container(
              margin: const EdgeInsets.only(bottom: 8),
              decoration: BoxDecoration(
                border: Border.all(color: theme.dividerColor),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Theme(
                data: theme.copyWith(dividerColor: Colors.transparent),
                child: ExpansionTile(
                  key: Key(questionId),
                  initiallyExpanded: isExpanded,
                  onExpansionChanged: (expanded) {
                    setState(() {
                      _expandedQuestionId = expanded ? questionId : null;
                    });
                  },
                  title: Text(
                    q['question'],
                    style: TextStyle(
                        fontWeight: FontWeight.w600,
                        fontSize: 16,
                        color: theme.colorScheme.onSurface),
                  ),
                  trailing: Icon(
                    isExpanded
                        ? LucideIcons.chevronDown
                        : LucideIcons.chevronRight,
                    color: theme.colorScheme.onSurface.withOpacity(0.5),
                  ),
                  childrenPadding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
                  expandedCrossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Divider(height: 1),
                    const SizedBox(height: 12),
                    Text(
                      q['answer'],
                      style: theme.textTheme.bodyMedium?.copyWith(
                        color: theme.colorScheme.onSurface.withOpacity(0.6),
                        height: 1.5,
                      ),
                    ),
                  ],
                ),
              ),
            );
          }),
        ],
      ),
    );
  }

  Widget _buildContactOption({
    required ThemeData theme,
    required IconData icon,
    required String title,
    required String description,
    required String actionText,
    required VoidCallback onTap,
  }) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: theme.colorScheme.onSurface.withOpacity(0.03),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Row(
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(
              color: theme.colorScheme.primary.withOpacity(0.1),
              shape: BoxShape.circle,
            ),
            child: Icon(icon, color: theme.colorScheme.primary, size: 20),
          ),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title,
                    style: const TextStyle(
                        fontWeight: FontWeight.w600, fontSize: 16)),
                const SizedBox(height: 4),
                Text(description,
                    style: theme.textTheme.bodySmall?.copyWith(
                        color: theme.colorScheme.onSurface.withOpacity(0.6))),
              ],
            ),
          ),
          ElevatedButton(
            onPressed: onTap,
            style: ElevatedButton.styleFrom(
              backgroundColor: theme.colorScheme.primary,
              foregroundColor: theme.colorScheme.onPrimary,
              elevation: 0,
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(8)),
            ),
            child: Text(actionText,
                style:
                    const TextStyle(fontWeight: FontWeight.w600, fontSize: 14)),
          ),
        ],
      ),
    );
  }
}
