import 'package:flutter/material.dart';
import '../../../core/models/legal_models.dart';
import '../../../core/services/legal_resource_service.dart';
import 'interactive_document_reader_screen.dart';
import '../../components/ui_states.dart';

class DeepLinkReaderWrapper extends StatefulWidget {
  final int documentId;
  final String? initialArticleNumber;

  const DeepLinkReaderWrapper({
    super.key,
    required this.documentId,
    this.initialArticleNumber,
  });

  @override
  State<DeepLinkReaderWrapper> createState() => _DeepLinkReaderWrapperState();
}

class _DeepLinkReaderWrapperState extends State<DeepLinkReaderWrapper> {
  final _service = LegalResourceService();
  LegalDocument? _document;
  bool _isLoading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _loadDocument();
  }

  Future<void> _loadDocument() async {
    try {
      final doc = await _service.getDocumentById(widget.documentId);
      if (doc != null) {
        setState(() {
          _document = doc;
          _isLoading = false;
        });
      } else {
        setState(() {
          _error = "Document introuvable";
          _isLoading = false;
        });
      }
    } catch (e) {
      setState(() {
        _error = "Erreur de chargement";
        _isLoading = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return const Scaffold(
        body: SocialegLoading(message: "Ouverture du document..."),
      );
    }

    if (_error != null || _document == null) {
      return Scaffold(
        appBar: AppBar(),
        body: SocialegEmptyState(
          title: "Oups !",
          message: _error ?? "Une erreur est survenue lors de l'accès au document.",
          icon: Icons.error_outline,
        ),
      );
    }

    return InteractiveDocumentReaderScreen(
      document: _document!,
      initialArticleNumber: widget.initialArticleNumber,
    );
  }
}
