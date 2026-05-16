import 'dart:convert';
import 'dart:io';

Future<void> main() async {
  const url =
      'http://localhost:1338/api/legal-articles?filters[legal_document][id][\$eq]=196&pagination[page]=1&pagination[pageSize]=5000&populate=*';
  final req = await HttpClient().getUrl(Uri.parse(url));
  final res = await req.close();
  final body = await res.transform(utf8.decoder).join();
  print(body.substring(0, body.length > 500 ? 500 : body.length));
}
