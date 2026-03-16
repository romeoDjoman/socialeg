import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';

class Lawyer {
  final int id;
  final String name;
  final String speciality;
  final double rating;
  final int reviews;
  final String location;
  final bool available;
  final String? nextSlot;
  final String price;
  final String image;

  Lawyer({
    required this.id,
    required this.name,
    required this.speciality,
    required this.rating,
    required this.reviews,
    required this.location,
    required this.available,
    this.nextSlot,
    required this.price,
    required this.image,
  });
}

final List<Lawyer> mockLawyers = [
  Lawyer(
    id: 1,
    name: 'Me. Kouadio Ama',
    speciality: 'Droit du Travail',
    rating: 4.9,
    reviews: 127,
    location: 'Plateau, Abidjan',
    available: true,
    nextSlot: 'Aujourd\'hui 14:30',
    price: '25.000',
    image: 'https://images.unsplash.com/photo-1758518731462-d091b0b4ed0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXd5ZXIlMjBjb25zdWx0YXRpb24lMjBtZWV0aW5nfGVufDF8fHx8MTc2OTE3MDc1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
  ),
  Lawyer(
    id: 2,
    name: 'Me. Traoré Moussa',
    speciality: 'Droit des Affaires',
    rating: 4.8,
    reviews: 98,
    location: 'Marcory, Abidjan',
    available: true,
    nextSlot: 'Demain 10:00',
    price: '30.000',
    image: 'https://images.unsplash.com/photo-1764113697577-b5899b9a339d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWdhbCUyMGxhdyUyMGp1c3RpY2V8ZW58MXx8fHwxNzY5MjUzMzU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  ),
  Lawyer(
    id: 3,
    name: 'Me. N\'Guessan Marie',
    speciality: 'Droit de la Famille',
    rating: 5.0,
    reviews: 203,
    location: 'Cocody, Abidjan',
    available: true,
    nextSlot: 'Lundi 09:30',
    price: '20.000',
    image: 'https://images.unsplash.com/photo-1659869764315-dc3d188141fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWdhbCUyMGRvY3VtZW50cyUyMGNvbnN0aXR1dGlvbnxlbnwxfHx8fDE3NjkyNTMzNjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  ),
];

final List<String> specialities = [
  'Tous',
  'Droit du Travail',
  'Droit des Affaires',
  'Droit de la Famille',
  'Droit Pénal',
];

class ServicesTab extends StatefulWidget {
  const ServicesTab({super.key});

  @override
  State<ServicesTab> createState() => _ServicesTabState();
}

class _ServicesTabState extends State<ServicesTab> {
  String _selectedSpeciality = 'Tous';

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    final filteredLawyers = _selectedSpeciality == 'Tous'
        ? mockLawyers
        : mockLawyers.where((l) => l.speciality == _selectedSpeciality).toList();

    return SingleChildScrollView(
      padding: const EdgeInsets.only(bottom: 32.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // Quick Actions
          Padding(
            padding: const EdgeInsets.fromLTRB(24, 24, 24, 16),
            child: Row(
              children: [
                Expanded(
                  child: InkWell(
                    onTap: () {},
                    borderRadius: BorderRadius.circular(24),
                    child: Container(
                      padding: const EdgeInsets.all(24),
                      decoration: BoxDecoration(
                        gradient: LinearGradient(
                          colors: [colors.primary, colors.primary.withOpacity(0.8)],
                          begin: Alignment.topLeft,
                          end: Alignment.bottomRight,
                        ),
                        borderRadius: BorderRadius.circular(24),
                        boxShadow: [
                          BoxShadow(
                            color: colors.primary.withOpacity(0.3),
                            blurRadius: 8,
                            offset: const Offset(0, 4),
                          ),
                        ],
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Icon(LucideIcons.calendar, color: colors.onPrimary, size: 28),
                          const SizedBox(height: 12),
                          Text(
                            'Prendre RDV',
                            style: textTheme.titleLarge?.copyWith(
                              color: colors.onPrimary,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: InkWell(
                    onTap: () {},
                    borderRadius: BorderRadius.circular(24),
                    child: Container(
                      padding: const EdgeInsets.all(24),
                      decoration: BoxDecoration(
                        color: Theme.of(context).cardColor,
                        borderRadius: BorderRadius.circular(24),
                        border: Border.all(color: Theme.of(context).dividerColor),
                        boxShadow: [
                          BoxShadow(
                            color: Colors.black.withOpacity(0.05),
                            blurRadius: 8,
                            offset: const Offset(0, 4),
                          ),
                        ],
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Icon(LucideIcons.video, color: colors.primary, size: 28),
                          const SizedBox(height: 12),
                          Text(
                            'Mes RDV',
                            style: textTheme.titleLarge?.copyWith(
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),

          // Filters
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'Spécialités',
                  style: textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.w600),
                ),
                Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    color: colors.onSurface.withOpacity(0.05),
                    shape: BoxShape.circle,
                  ),
                  alignment: Alignment.center,
                  child: Icon(LucideIcons.filter, size: 20, color: colors.onSurface),
                ),
              ],
            ),
          ),

          SizedBox(
            height: 44,
            child: ListView.separated(
              padding: const EdgeInsets.symmetric(horizontal: 24),
              scrollDirection: Axis.horizontal,
              itemCount: specialities.length,
              separatorBuilder: (context, index) => const SizedBox(width: 8),
              itemBuilder: (context, index) {
                final spec = specialities[index];
                final isSelected = _selectedSpeciality == spec;
                return GestureDetector(
                  onTap: () => setState(() => _selectedSpeciality = spec),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 10),
                    decoration: BoxDecoration(
                      color: isSelected ? colors.onSurface : colors.onSurface.withOpacity(0.05),
                      borderRadius: BorderRadius.circular(24),
                    ),
                    alignment: Alignment.center,
                    child: Text(
                      spec,
                      style: textTheme.bodyLarge?.copyWith(
                        color: isSelected ? Theme.of(context).scaffoldBackgroundColor : colors.onSurface.withOpacity(0.7),
                        fontWeight: isSelected ? FontWeight.w600 : FontWeight.w400,
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
          const SizedBox(height: 16),

          // Lawyers List
          ListView.separated(
            padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 12),
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            itemCount: filteredLawyers.length,
            separatorBuilder: (context, index) => const SizedBox(height: 12),
            itemBuilder: (context, index) {
              final lawyer = filteredLawyers[index];
              return Container(
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: Theme.of(context).cardColor,
                  borderRadius: BorderRadius.circular(24),
                  border: Border.all(color: Theme.of(context).dividerColor),
                  boxShadow: [
                    BoxShadow(
                      color: Colors.black.withOpacity(0.02),
                      blurRadius: 8,
                      offset: const Offset(0, 4),
                    ),
                  ],
                ),
                child: Column(
                  children: [
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        // Avatar
                        Container(
                          width: 80,
                          height: 80,
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(16),
                            color: colors.onSurface.withOpacity(0.1),
                            image: DecorationImage(
                              image: NetworkImage(lawyer.image),
                              fit: BoxFit.cover,
                            ),
                          ),
                        ),
                        const SizedBox(width: 16),
                        // Info
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Expanded(
                                    child: Column(
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          lawyer.name,
                                          style: textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600),
                                        ),
                                        const SizedBox(height: 4),
                                        Text(
                                          lawyer.speciality,
                                          style: textTheme.bodyMedium?.copyWith(color: colors.primary),
                                        ),
                                      ],
                                    ),
                                  ),
                                  Icon(LucideIcons.chevronRight, color: colors.onSurface.withOpacity(0.4), size: 24),
                                ],
                              ),
                              const SizedBox(height: 8),
                              Row(
                                children: [
                                  Container(
                                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                                    decoration: BoxDecoration(
                                      color: Colors.orange.withOpacity(0.1),
                                      borderRadius: BorderRadius.circular(8),
                                    ),
                                    child: Row(
                                      children: [
                                        const Icon(LucideIcons.star, color: Colors.orange, size: 14),
                                        const SizedBox(width: 4),
                                        Text(
                                          lawyer.rating.toString(),
                                          style: textTheme.bodyMedium?.copyWith(
                                            color: Colors.orange,
                                            fontWeight: FontWeight.w600,
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                  const SizedBox(width: 8),
                                  Text(
                                    '${lawyer.reviews} avis',
                                    style: textTheme.labelLarge?.copyWith(color: colors.onSurface.withOpacity(0.6)),
                                  ),
                                ],
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 16),
                    // Location & Availability
                    Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: colors.onSurface.withOpacity(0.03),
                        borderRadius: BorderRadius.circular(16),
                      ),
                      child: Column(
                        children: [
                          Row(
                            children: [
                              Icon(LucideIcons.mapPin, size: 16, color: colors.onSurface.withOpacity(0.5)),
                              const SizedBox(width: 8),
                              Text(lawyer.location, style: textTheme.bodyMedium),
                            ],
                          ),
                          if (lawyer.nextSlot != null) ...[
                            const SizedBox(height: 8),
                            Row(
                              children: [
                                Container(
                                  width: 8,
                                  height: 8,
                                  decoration: const BoxDecoration(
                                    color: Colors.teal,
                                    shape: BoxShape.circle,
                                  ),
                                ),
                                const SizedBox(width: 8),
                                Text(
                                  'Disponible ${lawyer.nextSlot}',
                                  style: textTheme.bodyMedium?.copyWith(
                                    color: Colors.teal,
                                    fontWeight: FontWeight.w600,
                                  ),
                                ),
                              ],
                            ),
                          ]
                        ],
                      ),
                    ),
                    const SizedBox(height: 16),
                    // Actions
                    Row(
                      children: [
                        Expanded(
                          child: ElevatedButton(
                            onPressed: () {},
                            style: ElevatedButton.styleFrom(
                              backgroundColor: colors.primary,
                              foregroundColor: colors.onPrimary,
                              elevation: 0,
                              padding: const EdgeInsets.symmetric(vertical: 14),
                              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                            ),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                Text('${lawyer.price} FCFA', style: const TextStyle(fontWeight: FontWeight.w600)),
                                const Padding(
                                  padding: EdgeInsets.symmetric(horizontal: 8),
                                  child: Text('·'),
                                ),
                                const Text('Réserver', style: TextStyle(fontWeight: FontWeight.w600)),
                              ],
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Container(
                          width: 48,
                          height: 48,
                          decoration: BoxDecoration(
                            color: colors.onSurface.withOpacity(0.05),
                            borderRadius: BorderRadius.circular(16),
                          ),
                          alignment: Alignment.center,
                          child: Icon(LucideIcons.phone, size: 20, color: colors.onSurface),
                        ),
                      ],
                    ),
                  ],
                ),
              );
            },
          ),

          // Info Card
          Container(
            margin: const EdgeInsets.all(24),
            padding: const EdgeInsets.all(24),
            decoration: BoxDecoration(
              color: colors.onSurface.withOpacity(0.03),
              borderRadius: BorderRadius.circular(24),
              border: Border.all(color: Theme.of(context).dividerColor),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Comment ça marche ?',
                  style: textTheme.titleLarge?.copyWith(fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 16),
                ...[
                  'Choisissez votre avocat',
                  'Sélectionnez un créneau',
                  'Confirmez votre RDV',
                  'Recevez une confirmation SMS',
                ].asMap().entries.map((e) => Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: Row(
                        children: [
                          Container(
                            width: 32,
                            height: 32,
                            decoration: BoxDecoration(
                              color: colors.primary.withOpacity(0.1),
                              shape: BoxShape.circle,
                            ),
                            alignment: Alignment.center,
                            child: Text(
                              '${e.key + 1}',
                              style: textTheme.bodyMedium?.copyWith(
                                color: colors.primary,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                          const SizedBox(width: 12),
                          Text(
                            e.value,
                            style: textTheme.bodyLarge?.copyWith(
                              color: colors.onSurface.withOpacity(0.7),
                            ),
                          ),
                        ],
                      ),
                    )),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
