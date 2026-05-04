with open('/Users/romy/Documents/work/projects/socialeg-flutter/lib/presentation/screens/tabs/legal_resources_tab.dart', 'r') as f:
    content = f.read()

import re

# Add import
if 'interactive_document_reader_screen.dart' not in content:
    content = content.replace("import '../legal/legal_document_details_screen.dart';", "import '../legal/legal_document_details_screen.dart';\nimport '../legal/interactive_document_reader_screen.dart';")

# Replace onTap
old_onTap = """      onTap: () {
        setState(() {
          _selectedDocument = doc;
          _currentView = LegalResourcesView.resources;
        });
        context.read<LegalResourceProvider>().loadResources(documentId: doc.id);
      },"""

new_onTap = """      onTap: () {
        Navigator.push(
          context,
          MaterialPageRoute(
            builder: (context) => InteractiveDocumentReaderScreen(document: doc),
          ),
        );
      },"""

content = content.replace(old_onTap, new_onTap)

with open('/Users/romy/Documents/work/projects/socialeg-flutter/lib/presentation/screens/tabs/legal_resources_tab.dart', 'w') as f:
    f.write(content)

print("Updated tab")
