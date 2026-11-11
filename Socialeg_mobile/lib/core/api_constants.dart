class ApiConstants {
  static const String serverUrl = String.fromEnvironment(
    'API_SERVER_URL',
    defaultValue: 'http://127.0.0.1:8000',
  );
  static const String baseUrl = '$serverUrl/api';

  // Auth endpoints (Strapi Users & Permissions)
  static const String loginEndpoint = '$baseUrl/auth/local';
  static const String registerEndpoint = '$baseUrl/auth/local/register';

  // Strapi Content API endpoints
  static const String domainsEndpoint = '$baseUrl/domains';
  static const String newsEndpoint = '$baseUrl/news';
  static const String toolsEndpoint = '$baseUrl/resources';
  static const String analysesEndpoint = '$baseUrl/analyses';
  static const String legalDocumentsEndpoint = '$baseUrl/legal-documents';
  static const String categoriesEndpoint = '$baseUrl/categories';
  static const String expertsEndpoint = '$baseUrl/experts';
  static const String notificationsEndpoint = '$baseUrl/notifications';

  // Global Search endpoints
  static const String searchArticlesEndpoint = '$baseUrl/legal-articles';
  static const String searchDocumentsEndpoint = '$baseUrl/legal-documents';
  static const String searchNewsEndpoint = '$baseUrl/news';
  static const String searchAnalysesEndpoint = '$baseUrl/analyses';

  // User Profile & Sync
  static const String userMeEndpoint = '$baseUrl/users/me?populate=*';
  static const String updateMeEndpoint =
      '$baseUrl/users/me?populate=*'; // Standard Strapi endpoint (includes subscriptionStatus)
  static const String userProfileEndpoint =
      '$baseUrl/user-profile/me'; // Custom profile endpoint
  static const String boxSyncEndpoint = '$baseUrl/user-box-items';

  // Subscriptions & Payments
  static const String initiatePaymentEndpoint = '$baseUrl/payments/initiate';
  static const String subscribeEndpoint = '$baseUrl/subscriptions/subscribe';
  static const String verifyPaymentEndpoint =
      '$baseUrl/subscriptions/verify-payment';
  static const String subscriptionsEndpoint = '$baseUrl/subscriptions';

  static Map<String, String> get headers => {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'ngrok-skip-browser-warning': 'true',
      };

  static String getFullUrl(dynamic pathOrObj) {
    if (pathOrObj == null) return '';
    String path = '';
    if (pathOrObj is String) {
      path = pathOrObj;
    } else if (pathOrObj is Map && pathOrObj['url'] != null) {
      path = pathOrObj['url'];
    }
    if (path.isEmpty) return '';
    if (path.startsWith('http')) return path;
    return '$serverUrl$path';
  }
}
