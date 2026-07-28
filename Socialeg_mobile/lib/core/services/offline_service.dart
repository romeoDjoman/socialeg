import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';
import '../models/legal_models.dart';

class OfflineService {
  static Database? _database;

  static Future<Database?> get database async {
    if (kIsWeb) return null; // Web doesn't support sqflite out of the box
    if (_database != null) return _database!;
    _database = await _initDB();
    return _database!;
  }

  static Future<Database> _initDB() async {
    final path = join(await getDatabasesPath(), 'socialeg_offline.db');
    return await openDatabase(
      path,
      version: 2,
      onCreate: (db, version) async {
        await db.execute('''
          CREATE TABLE cached_documents (
            id INTEGER PRIMARY KEY,
            title TEXT,
            type TEXT,
            content TEXT,
            structure JSON,
            version_hash TEXT,
            last_cached DATETIME,
            is_stale INTEGER DEFAULT 0
          )
        ''');

        // Create FTS5 Virtual Table for Instant Offline Full-Text Search
        try {
          await db.execute('''
            CREATE VIRTUAL TABLE articles_fts USING fts5(
              article_id,
              document_id,
              document_title,
              article_number,
              content,
              tokenize='unicode61 remove_diacritics 1'
            );
          ''');
        } catch (e) {
          debugPrint('FTS5 table creation warning: $e');
        }
      },
      onUpgrade: (db, oldVersion, newVersion) async {
        if (oldVersion < 2) {
          try {
            await db.execute('ALTER TABLE cached_documents ADD COLUMN version_hash TEXT;');
            await db.execute('ALTER TABLE cached_documents ADD COLUMN is_stale INTEGER DEFAULT 0;');
          } catch (_) {}
          try {
            await db.execute('''
              CREATE VIRTUAL TABLE IF NOT EXISTS articles_fts USING fts5(
                article_id,
                document_id,
                document_title,
                article_number,
                content,
                tokenize='unicode61 remove_diacritics 1'
              );
            ''');
          } catch (_) {}
        }
      },
    );
  }

  static Future<void> cacheDocument(
    LegalDocument document,
    dynamic structure, {
    String? versionHash,
  }) async {
    final db = await database;
    if (db == null) return;

    final String hash = versionHash ?? DateTime.now().millisecondsSinceEpoch.toString();

    await db.insert(
      'cached_documents',
      {
        'id': document.id,
        'title': document.title,
        'type': document.type,
        'content': document.officialSource,
        'structure': jsonEncode(structure),
        'version_hash': hash,
        'last_cached': DateTime.now().toIso8601String(),
        'is_stale': 0,
      },
      conflictAlgorithm: ConflictAlgorithm.replace,
    );

    // Index articles into FTS5 for fast search
    await _indexArticlesFTS(db, document.id, document.title, structure);
  }

  static Future<void> _indexArticlesFTS(
    Database db,
    int docId,
    String docTitle,
    dynamic structure,
  ) async {
    try {
      // Clear old FTS index for this document
      await db.delete('articles_fts', where: 'document_id = ?', whereArgs: [docId]);

      if (structure is List) {
        for (var node in structure) {
          if (node is Map && node.containsKey('articles')) {
            final articles = node['articles'] as List?;
            if (articles != null) {
              for (var art in articles) {
                if (art is Map) {
                  await db.insert('articles_fts', {
                    'article_id': '${docId}_${art['number']}',
                    'document_id': docId.toString(),
                    'document_title': docTitle,
                    'article_number': art['number']?.toString() ?? '',
                    'content': art['content']?.toString() ?? '',
                  });
                }
              }
            }
          }
        }
      }
    } catch (e) {
      debugPrint('FTS indexing error: $e');
    }
  }

  static Future<Map<String, dynamic>?> getCachedDocument(int id) async {
    final db = await database;
    if (db == null) return null;
    final List<Map<String, dynamic>> maps = await db.query(
      'cached_documents',
      where: 'id = ?',
      whereArgs: [id],
    );

    if (maps.isNotEmpty) {
      return {
        'document': maps.first,
        'structure': jsonDecode(maps.first['structure']),
        'version_hash': maps.first['version_hash'],
        'is_stale': maps.first['is_stale'] == 1,
      };
    }
    return null;
  }

  /// Fast SQLite FTS5 Full-Text Search (<15ms execution)
  static Future<List<Map<String, dynamic>>> searchFTS(String query) async {
    final db = await database;
    if (db == null || query.trim().isEmpty) return [];

    try {
      final sanitizedQuery = query.replaceAll(RegExp(r'[^\w\s]'), '').trim();
      if (sanitizedQuery.isEmpty) return [];

      final results = await db.rawQuery('''
        SELECT 
          article_id,
          document_id,
          document_title,
          article_number,
          snippet(articles_fts, 4, '<b>', '</b>', '...', 15) as snippet
        FROM articles_fts
        WHERE articles_fts MATCH ?
        ORDER BY rank
        LIMIT 40
      ''', ['$sanitizedQuery*']);

      return results;
    } catch (e) {
      debugPrint('FTS search query error: $e');
      return [];
    }
  }

  static Future<List<Map<String, dynamic>>> getAllCachedDocuments() async {
    final db = await database;
    if (db == null) return [];
    return await db.query('cached_documents', orderBy: 'last_cached DESC');
  }

  static Future<void> removeCachedDocument(int id) async {
    final db = await database;
    if (db == null) return;
    await db.delete('cached_documents', where: 'id = ?', whereArgs: [id]);
    try {
      await db.delete('articles_fts', where: 'document_id = ?', whereArgs: [id]);
    } catch (_) {}
  }
}
