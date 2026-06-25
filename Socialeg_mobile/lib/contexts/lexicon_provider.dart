import 'package:flutter/material.dart';
import '../core/models/lexicon_model.dart';
import '../core/services/lexicon_service.dart';

class LexiconProvider extends ChangeNotifier {
  final LexiconService _service = LexiconService();
  
  List<LexiconTerm> _terms = [];
  bool _isLoading = false;
  String? _error;

  List<LexiconTerm> get terms => _terms;
  bool get isLoading => _isLoading;
  String? get error => _error;

  Future<void> fetchTerms({String? query}) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _terms = await _service.getLexicon(query: query);
    } catch (e) {
      _error = "Erreur lors du chargement du lexique";
    }

    _isLoading = false;
    notifyListeners();
  }
}
