class ApiConstants {
  static const String baseUrl = 'http://192.168.1.36:1338/api';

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
  
  // User Profile & Sync
  static const String userMeEndpoint = '$baseUrl/users/me';
  static const String updateMeEndpoint = '$baseUrl/user-profile/me'; // Custom if exists
  static const String boxSyncEndpoint = '$baseUrl/user-box-items';

  // Subscriptions & Payments
  static const String subscribeEndpoint = '$baseUrl/subscriptions/subscribe';
  static const String plansEndpoint = '$baseUrl/subscription-plans';
}
