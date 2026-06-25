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
      version: 1,
      onCreate: (db, version) async {
        await db.execute('''
          CREATE TABLE cached_documents (
            id INTEGER PRIMARY KEY,
            title TEXT,
            type TEXT,
            content TEXT,
            structure JSON,
            last_cached DATETIME
          )
        ''');
      },
    );
  }

  static Future<void> cacheDocument(LegalDocument document, dynamic structure) async {
    final db = await database;
    if (db == null) return;
    await db.insert(
      'cached_documents',
      {
        'id': document.id,
        'title': document.title,
        'type': document.type,
        'content': document.officialSource, // Or other metadata
        'structure': jsonEncode(structure),
        'last_cached': DateTime.now().toIso8601String(),
      },
      conflictAlgorithm: ConflictAlgorithm.replace,
    );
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
      };
    }
    return null;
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
  }
}
