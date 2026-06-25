class LexiconTerm {
  final int id;
  final String term;
  final String definition;
  final String? category;
  final String? context; // Juridical context

  LexiconTerm({
    required this.id,
    required this.term,
    required this.definition,
    this.category,
    this.context,
  });

  factory LexiconTerm.fromJson(Map<String, dynamic> json) {
    return LexiconTerm(
      id: json['id'] ?? 0,
      term: json['term'] ?? '',
      definition: json['definition'] ?? '',
      category: json['category'],
      context: json['context'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'term': term,
      'definition': definition,
      'category': category,
      'context': context,
    };
  }
}
