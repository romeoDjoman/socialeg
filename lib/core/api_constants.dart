class ApiConstants {
  static const String baseUrl = 'http://localhost:1338/api';
  
  // Auth endpoints (Strapi Users & Permissions)
  static const String loginEndpoint = '$baseUrl/auth/local';
  static const String registerEndpoint = '$baseUrl/auth/local/register';

  // Strapi Content API endpoints
  static const String domainsEndpoint = '$baseUrl/domains';
  static const String newsEndpoint = '$baseUrl/news-items';
  static const String toolsEndpoint = '$baseUrl/tools';
  static const String analysesEndpoint = '$baseUrl/analyses';
  static const String legalDocumentsEndpoint = '$baseUrl/legal-documents';
  static const String categoriesEndpoint = '$baseUrl/categories';
  static const String expertsEndpoint = '$baseUrl/experts';
  static const String notificationsEndpoint = '$baseUrl/notifications';
  static const String updateMeEndpoint = '$baseUrl/user-profile/me';
}
