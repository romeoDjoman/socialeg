import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

import '../../contexts/auth_provider.dart';

Future<void> _firebaseMessagingBackgroundHandler(RemoteMessage message) async {
  // If you're going to use other Firebase services in the background, such as Firestore,
  // make sure you call `initializeApp` before using other Firebase services.
  try {
    await Firebase.initializeApp();
  } catch (e) {
    // Ignore if already initialized
  }
  print("Handling a background message: ${message.messageId}");
}

class PushNotificationService {
  final FirebaseMessaging _fcm = FirebaseMessaging.instance;

  Future<void> init(AuthStateProvider authProvider) async {
    try {
      await Firebase.initializeApp();
      
      if (!kIsWeb) {
        FirebaseMessaging.onBackgroundMessage(_firebaseMessagingBackgroundHandler);
      }

      // Request permissions (especially required on iOS)
      NotificationSettings settings = await _fcm.requestPermission(
        alert: true,
        announcement: false,
        badge: true,
        carPlay: false,
        criticalAlert: false,
        provisional: false,
        sound: true,
      );

      print('User granted permission: ${settings.authorizationStatus}');

      if (settings.authorizationStatus == AuthorizationStatus.authorized) {
        String? token;
        
        if (kIsWeb) {
          // Web requires a vapid key
          token = await _fcm.getToken(vapidKey: 'YOUR_VAPID_KEY_HERE');
        } else {
          token = await _fcm.getToken();
        }

        print("FCM Token: $token");

        if (token != null && authProvider.token != null) {
          await _sendTokenToServer(token, authProvider.token!);
        }

        // Listen to token changes
        _fcm.onTokenRefresh.listen((newToken) {
          if (authProvider.token != null) {
            _sendTokenToServer(newToken, authProvider.token!);
          }
        });

        // Handle foreground messages
        FirebaseMessaging.onMessage.listen((RemoteMessage message) {
          print('Got a message whilst in the foreground!');
          print('Message data: ${message.data}');

          if (message.notification != null) {
            print('Message also contained a notification: ${message.notification}');
            // Show local notification or snackbar here if desired
          }
        });
      }
    } catch (e) {
      print("Firebase initialization error. Please ensure google-services.json and GoogleService-Info.plist are configured. Error: $e");
    }
  }

  Future<void> _sendTokenToServer(String token, String authToken) async {
    try {
      // Replace with your actual API URL
      final baseUrl = kIsWeb ? 'http://127.0.0.1:8000/api' : (defaultTargetPlatform == TargetPlatform.android ? 'http://10.0.2.2:8000/api' : 'http://127.0.0.1:8000/api');
      
      final response = await http.post(
        Uri.parse('$baseUrl/fcm-token'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $authToken',
        },
        body: jsonEncode({
          'fcm_token': token,
        }),
      );

      if (response.statusCode == 200) {
        print("FCM Token sent to server successfully");
      } else {
        print("Failed to send FCM token to server: ${response.body}");
      }
    } catch (e) {
      print("Error sending FCM token to server: $e");
    }
  }
}
