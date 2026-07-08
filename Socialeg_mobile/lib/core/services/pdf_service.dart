import 'package:pdf/pdf.dart';
import 'package:pdf/widgets.dart' as pw;
import 'package:printing/printing.dart';
import '../models/legal_models.dart';

class PdfService {
  static Future<void> generateAndShareDocument(
      String title, List<dynamic> items) async {
    final pdf = pw.Document();

    pdf.addPage(
      pw.MultiPage(
        pageFormat: PdfPageFormat.a4,
        margin: const pw.EdgeInsets.all(32),
        build: (pw.Context context) {
          return [
            pw.Header(
              level: 0,
              child: pw.Row(
                mainAxisAlignment: pw.MainAxisAlignment.spaceBetween,
                children: [
                  pw.Text('SOCIALEG',
                      style: pw.TextStyle(
                          fontWeight: pw.FontWeight.bold,
                          fontSize: 24,
                          color: PdfColors.teal900)),
                  pw.Text('Document Juridique',
                      style: const pw.TextStyle(color: PdfColors.grey700)),
                ],
              ),
            ),
            pw.SizedBox(height: 20),
            pw.Text(title,
                style:
                    pw.TextStyle(fontSize: 20, fontWeight: pw.FontWeight.bold)),
            pw.SizedBox(height: 10),
            pw.Divider(),
            pw.SizedBox(height: 20),
            ...items.map((item) {
              if (item is DocumentNode) return _buildNodeHeader(item);
              if (item is LegalArticle) return _buildArticle(item);
              return pw.SizedBox();
            }),
            pw.Footer(
              margin: const pw.EdgeInsets.only(top: 20),
              trailing: pw.Text(
                  'Page ${context.pageNumber} sur ${context.pagesCount}',
                  style: const pw.TextStyle(
                      fontSize: 10, color: PdfColors.grey600)),
              leading: pw.Text('Source: Socialeg - Le droit à votre portée',
                  style: const pw.TextStyle(
                      fontSize: 10, color: PdfColors.grey600)),
            ),
          ];
        },
      ),
    );

    await Printing.sharePdf(
        bytes: await pdf.save(), filename: '${title.replaceAll(' ', '_')}.pdf');
  }

  static pw.Widget _buildNodeHeader(DocumentNode node) {
    double size = 14;
    if (node.levelType == 'LIVRE') {
      size = 20;
    } else if (node.levelType == 'TITRE') size = 18;

    return pw.Padding(
      padding: const pw.EdgeInsets.only(top: 20, bottom: 10),
      child: pw.Text(
        node.title.toUpperCase(),
        style: pw.TextStyle(
            fontSize: size,
            fontWeight: pw.FontWeight.bold,
            color: PdfColors.teal800),
      ),
    );
  }

  static pw.Widget _buildArticle(LegalArticle article) {
    return pw.Container(
      margin: const pw.EdgeInsets.only(bottom: 15, top: 5),
      child: pw.Column(
        crossAxisAlignment: pw.CrossAxisAlignment.start,
        children: [
          pw.Text(article.number,
              style: pw.TextStyle(
                  fontWeight: pw.FontWeight.bold, color: PdfColors.teal900)),
          if (article.title.isNotEmpty)
            pw.Text(article.title,
                style: pw.TextStyle(
                    fontWeight: pw.FontWeight.bold,
                    fontStyle: pw.FontStyle.italic)),
          pw.SizedBox(height: 5),
          pw.Text(article.content.replaceAll(RegExp(r'<[^>]*>'), ''),
              style: const pw.TextStyle(fontSize: 10)),
        ],
      ),
    );
  }
}
