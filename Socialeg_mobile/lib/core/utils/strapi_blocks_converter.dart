/// Utility to convert Strapi v5 Blocks (JSON array) to HTML for Flutter.
class StrapiBlocksConverter {
  static String convert(dynamic content) {
    if (content == null) return '';
    if (content is String) {
      // If it's already a string (legacy or manually converted), return as is
      // but check if it's a JSON string by mistake
      if (content.startsWith('[') && content.endsWith(']')) {
         // It might be a JSON string from a bad toString() call elsewhere
         // We can't easily parse it here without dart:convert, but we'll try to handle the List type below
      } else {
        return content;
      }
    }

    if (content is! List) return content.toString();

    final StringBuffer html = StringBuffer();

    for (var block in content) {
      if (block is! Map) continue;

      final String type = block['type'] ?? '';
      final List<dynamic> children = block['children'] ?? [];

      switch (type) {
        case 'paragraph':
          html.write('<p>${_parseChildren(children)}</p>');
          break;
        case 'heading':
          final int level = block['level'] ?? 1;
          html.write('<h$level>${_parseChildren(children)}</h$level>');
          break;
        case 'list':
          final String listType = block['format'] == 'ordered' ? 'ol' : 'ul';
          html.write('<$listType>');
          for (var item in children) {
            if (item is Map && item['type'] == 'list-item') {
              html.write('<li>${_parseChildren(item['children'] ?? [])}</li>');
            }
          }
          html.write('</$listType>');
          break;
        case 'quote':
          html.write('<blockquote>${_parseChildren(children)}</blockquote>');
          break;
        case 'code':
          html.write('<code>${_parseChildren(children)}</code>');
          break;
        case 'image':
          final Map? image = block['image'];
          if (image != null) {
            final String url = image['url'] ?? '';
            final String alt = image['alternativeText'] ?? '';
            html.write('<img src="$url" alt="$alt" />');
          }
          break;
        default:
          // Fallback for unknown types
          html.write(_parseChildren(children));
      }
    }

    return html.toString();
  }

  static String _parseChildren(List<dynamic> children) {
    final StringBuffer text = StringBuffer();
    for (var child in children) {
      if (child is! Map) continue;

      String content = child['text'] ?? '';
      
      if (child['bold'] == true) content = '<strong>$content</strong>';
      if (child['italic'] == true) content = '<em>$content</em>';
      if (child['underline'] == true) content = '<u>$content</u>';
      if (child['strikethrough'] == true) content = '<strike>$content</strike>';
      if (child['code'] == true) content = '<code>$content</code>';
      
      if (child['type'] == 'link') {
        final String url = child['url'] ?? '';
        content = '<a href="$url">${_parseChildren(child['children'] ?? [])}</a>';
      }

      text.write(content);
    }
    return text.toString();
  }
}
