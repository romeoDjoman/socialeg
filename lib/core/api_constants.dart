class ApiConstants {
  static const String baseUrl = 'http://localhost:8080/api';
  
  // Auth endpoints
  static const String loginEndpoint = '$baseUrl/auth/login';
  static const String registerEndpoint = '$baseUrl/auth/register';

  // Resource endpoints
  static const String domainsEndpoint = '$baseUrl/resources/domains';
  static const String categoriesEndpoint = '$baseUrl/resources/categories';
  static const String resourcesEndpoint = '$baseUrl/resources';
  static const String searchEndpoint = '$baseUrl/resources/search';

  // Orders & Box
  static const String checkoutEndpoint = '$baseUrl/orders/checkout';
  static const String userOrdersEndpoint = '$baseUrl/orders';
  static const String userBoxEndpoint = '$baseUrl/users/me/box';

  // News endpoints
  static const String newsEndpoint = '$baseUrl/news';

  // Legal endpoints
  static const String legalDocumentsEndpoint = '$baseUrl/legal/documents';
  static const String legalSearchEndpoint = '$baseUrl/legal/search';
}
