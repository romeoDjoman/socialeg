import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:intl_phone_field/intl_phone_field.dart';

import '../../contexts/auth_provider.dart';

enum AuthView { login, register, forgot, reset }

class AuthScreen extends StatefulWidget {
  final VoidCallback onSuccess;

  const AuthScreen({super.key, required this.onSuccess});

  @override
  State<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends State<AuthScreen> {
  AuthView _view = AuthView.login;
  String? _resetEmail; // To preserve email if needed, though reset-password API takes code

  void _switchView(AuthView view) {
    setState(() {
      _view = view;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: AnimatedSwitcher(
        duration: const Duration(milliseconds: 400),
        switchInCurve: Curves.easeOutCubic,
        switchOutCurve: Curves.easeInCubic,
        transitionBuilder: (child, animation) {
          return FadeTransition(
            opacity: animation,
            child: SlideTransition(
              position: Tween<Offset>(
                begin: const Offset(0.05, 0),
                end: Offset.zero,
              ).animate(animation),
              child: child,
            ),
          );
        },
        child: switch (_view) {
          AuthView.login => _LoginView(
              key: const ValueKey('login'),
              onSuccess: widget.onSuccess,
              onRegister: () => _switchView(AuthView.register),
              onForgotPassword: () => _switchView(AuthView.forgot),
            ),
          AuthView.register => _RegisterView(
              key: const ValueKey('register'),
              onSuccess: widget.onSuccess,
              onLogin: () => _switchView(AuthView.login),
            ),
          AuthView.forgot => _ForgotPasswordView(
              key: const ValueKey('forgot'),
              onBack: () => _switchView(AuthView.login),
              onReset: () => _switchView(AuthView.reset),
            ),
          AuthView.reset => _ResetPasswordView(
              key: const ValueKey('reset'),
              onBack: () => _switchView(AuthView.forgot),
              onSuccess: () => _switchView(AuthView.login),
            ),
        },
      ),
    );
  }
}

class _LoginView extends StatefulWidget {
  final VoidCallback onSuccess;
  final VoidCallback onRegister;
  final VoidCallback onForgotPassword;

  const _LoginView({
    super.key,
    required this.onSuccess,
    required this.onRegister,
    required this.onForgotPassword,
  });

  @override
  State<_LoginView> createState() => _LoginViewState();
}

class _LoginViewState extends State<_LoginView> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  bool _showPassword = false;

  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  Future<void> _handleSubmit() async {
    if (!_formKey.currentState!.validate()) return;

    final auth = context.read<AuthStateProvider>();
    try {
      final success =
          await auth.login(_emailController.text, _passwordController.text);
      if (!mounted) return;
      if (success) {
        widget.onSuccess();
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
              content: Text('Erreur de connexion. Vérifiez vos identifiants.')),
        );
      }
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(e.toString()),
          backgroundColor: Theme.of(context).colorScheme.error,
          action: e.toString().contains('confirmer')
              ? SnackBarAction(
                  label: 'Renvoyer',
                  textColor: Colors.white,
                  onPressed: () {
                    auth.resendConfirmationEmail(_emailController.text);
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text('Email de confirmation renvoyé !')),
                    );
                  },
                )
              : null,
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthStateProvider>();
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return SafeArea(
      child: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 32.0),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                // Header
                Column(
                  children: [
                    RichText(
                      textAlign: TextAlign.center,
                      text: TextSpan(
                        style: textTheme.displayLarge?.copyWith(
                          fontWeight: FontWeight.w900,
                          color: colors.primary,
                          fontSize: 64, // Très grand
                        ),
                        children: [
                          const TextSpan(text: 'Socia'),
                          TextSpan(
                            text: 'l',
                            style: TextStyle(color: colors.secondary),
                          ),
                          const TextSpan(text: 'eg'),
                        ],
                      ),
                    ),
                    const SizedBox(height: 16),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  'Connectez-vous à votre compte',
                  style: textTheme.bodyLarge?.copyWith(
                    color: Colors.grey[800],
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 32),

                // Form
                Text(
                  'Email',
                  style:
                      textTheme.labelLarge?.copyWith(fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 8),
                TextFormField(
                  controller: _emailController,
                  keyboardType: TextInputType.emailAddress,
                  validator: (val) {
                    if (val == null || val.trim().isEmpty) return 'Email requis';
                    if (!RegExp(r"^[a-zA-Z0-9.a-zA-Z0-9.!#$%&'*+-/=?^_`{|}~]+@[a-zA-Z0-9]+\.[a-zA-Z]+").hasMatch(val)) {
                      return 'Format invalide';
                    }
                    return null;
                  },
                  decoration: InputDecoration(
                    hintText: 'votre@email.com',
                    prefixIcon: Icon(LucideIcons.mail,
                        color: colors.onSurface.withOpacity(0.5)),
                    filled: true,
                    fillColor: Theme.of(context).colorScheme.surface,
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide:
                          BorderSide(color: Theme.of(context).dividerColor),
                    ),
                    enabledBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide:
                          BorderSide(color: Theme.of(context).dividerColor),
                    ),
                    focusedBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide: BorderSide(color: colors.primary, width: 1.5),
                    ),
                    errorBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide: BorderSide(color: colors.error, width: 1.5),
                    ),
                    contentPadding:
                        const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
                  ),
                ),
                const SizedBox(height: 16),

                Text(
                  'Mot de passe',
                  style:
                      textTheme.labelLarge?.copyWith(fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 8),
                TextFormField(
                  controller: _passwordController,
                  obscureText: !_showPassword,
                  validator: (val) {
                    if (val == null || val.isEmpty) return 'Mot de passe requis';
                    return null;
                  },
                  decoration: InputDecoration(
                    hintText: '••••••••',
                    prefixIcon: Icon(LucideIcons.lock,
                        color: colors.onSurface.withOpacity(0.5)),
                    suffixIcon: IconButton(
                      icon: Icon(
                        _showPassword ? LucideIcons.eyeOff : LucideIcons.eye,
                        color: colors.onSurface.withOpacity(0.5),
                      ),
                      onPressed: () =>
                          setState(() => _showPassword = !_showPassword),
                    ),
                    filled: true,
                    fillColor: Theme.of(context).colorScheme.surface,
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide:
                          BorderSide(color: Theme.of(context).dividerColor),
                    ),
                    enabledBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide:
                          BorderSide(color: Theme.of(context).dividerColor),
                    ),
                    focusedBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide: BorderSide(color: colors.primary, width: 1.5),
                    ),
                    errorBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide: BorderSide(color: colors.error, width: 1.5),
                    ),
                    contentPadding:
                        const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
                  ),
                ),
                const SizedBox(height: 16),

              Align(
                alignment: Alignment.centerLeft,
                child: TextButton(
                  onPressed: widget.onForgotPassword,
                  child: Text(
                    'Mot de passe oublié ?',
                    style: textTheme.bodyMedium?.copyWith(
                      color: colors.primary,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 16),

              Center(
                child: SizedBox(
                  height: 48,
                  child: ElevatedButton(
                    onPressed: auth.isLoading ? null : _handleSubmit,
                    style: ElevatedButton.styleFrom(
                      padding: const EdgeInsets.symmetric(horizontal: 32),
                      backgroundColor: colors.primary,
                      foregroundColor: colors.onPrimary,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                      elevation: 0,
                    ),
                    child: auth.isLoading
                        ? const SizedBox(
                            width: 24,
                            height: 24,
                            child: CircularProgressIndicator(
                                color: Colors.white, strokeWidth: 2),
                          )
                        : const Text(
                            'Se connecter',
                            style: TextStyle(
                                fontSize: 15, fontWeight: FontWeight.w600),
                          ),
                  ),
                ),
              ),
              const SizedBox(height: 24),

              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(
                    'Pas encore de compte ? ',
                    style: textTheme.bodyMedium?.copyWith(
                      color: Colors.grey[800],
                    ),
                  ),
                  GestureDetector(
                    onTap: widget.onRegister,
                    child: Text(
                      "S'inscrire",
                      style: textTheme.bodyMedium?.copyWith(
                        color: colors.primary,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                ],
              ),
            ],
          ),
          ), // Close Form
        ), // Close SingleChildScrollView
      ), // Close Center
    ); // Close SafeArea
  }
}

class _RegisterView extends StatefulWidget {
  final VoidCallback onLogin;
  final VoidCallback onSuccess;

  const _RegisterView(
      {super.key, required this.onLogin, required this.onSuccess});

  @override
  State<_RegisterView> createState() => _RegisterViewState();
}

class _RegisterViewState extends State<_RegisterView> {
  final PageController _pageController = PageController();
  int _currentPage = 0;
  String? _selectedProfile;

  // Form keys
  final _formKeyStep2 = GlobalKey<FormState>();
  final _formKeyStep3 = GlobalKey<FormState>();
  final _formKeyStep4 = GlobalKey<FormState>();

  // Form fields
  final _firstNameController = TextEditingController();
  final _lastNameController = TextEditingController();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final _confirmPasswordController = TextEditingController();
  final _phoneController = TextEditingController();
  String _fullPhoneNumber = '';

  // Profile specific fields
  final _universityController = TextEditingController();
  final _studentIdController = TextEditingController();
  final _graduationYearController = TextEditingController();

  final _barNumberController = TextEditingController();
  final _barAssociationController = TextEditingController();
  final _specializationController = TextEditingController();
  final _firmNameController = TextEditingController();

  final _companyNameController = TextEditingController();
  final _siretController = TextEditingController();
  final _sectorController = TextEditingController();
  final _positionController = TextEditingController();

  bool _showPassword = false;
  bool _isLoading = false;

  final List<Map<String, dynamic>> _profiles = [
    {
      'id': 'student',
      'name': 'Je suis Étudiant',
      'description': 'Accès aux ressources académiques et formations',
      'icon': LucideIcons.graduationCap,
      'color': Colors.blue,
    },
    {
      'id': 'individual',
      'name': 'Je suis un simple utilisateur',
      'description': 'Consultation des textes et conseils juridiques',
      'icon': LucideIcons.user,
      'color': Colors.green,
    },
    {
      'id': 'lawyer',
      'name': 'Je suis Juriste (Avocat)',
      'description': 'Outils professionnels et documentation juridique',
      'icon': LucideIcons.scale,
      'color': Colors.purple,
    },
    {
      'id': 'notary',
      'name': 'Je suis Juriste (Notaire)',
      'description': 'Accès aux actes notariés et documentation',
      'icon': LucideIcons.briefcase,
      'color': Colors.amber,
    },
    {
      'id': 'business',
      'name': 'Je suis une Entreprise',
      'description': 'Solutions juridiques pour professionnels',
      'icon': LucideIcons.building2,
      'color': Colors.indigo,
    }
  ];

  @override
  void dispose() {
    _firstNameController.dispose();
    _lastNameController.dispose();
    _emailController.dispose();
    _passwordController.dispose();
    _confirmPasswordController.dispose();
    _phoneController.dispose();
    _universityController.dispose();
    _studentIdController.dispose();
    _graduationYearController.dispose();
    _barNumberController.dispose();
    _barAssociationController.dispose();
    _specializationController.dispose();
    _firmNameController.dispose();
    _companyNameController.dispose();
    _siretController.dispose();
    _sectorController.dispose();
    _positionController.dispose();
    _pageController.dispose();
    super.dispose();
  }

  void _nextPage() {
    bool isValid = true;
    final bool hasProfessionalStep = _selectedProfile != 'individual';
    if (_currentPage == 1) {
      isValid = _formKeyStep2.currentState?.validate() ?? false;
    } else if (_currentPage == 2 && hasProfessionalStep) {
      isValid = _formKeyStep3.currentState?.validate() ?? false;
    }
    
    if (isValid) {
      _pageController.nextPage(
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeInOutCubic,
      );
    }
  }

  void _prevPage() {
    if (_currentPage == 0) {
      widget.onLogin();
    } else {
      _pageController.previousPage(
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeInOutCubic,
      );
    }
  }

  void _handleSubmit() async {
    if (!(_formKeyStep4.currentState?.validate() ?? false)) {
      return;
    }

    setState(() => _isLoading = true);

    try {
      if (!mounted) return;
      
      final extraData = <String, dynamic>{
        'phone': _fullPhoneNumber.isNotEmpty ? _fullPhoneNumber : _phoneController.text.trim(),
      };

      if (_selectedProfile == 'student') {
        extraData.addAll({
          'university': _universityController.text.trim(),
          'studentId': _studentIdController.text.trim(),
          'graduationYear': _graduationYearController.text.trim(),
        });
      } else if (_selectedProfile == 'lawyer' || _selectedProfile == 'notary') {
        extraData.addAll({
          'barNumber': _barNumberController.text.trim(),
          'barAssociation': _barAssociationController.text.trim(),
          'specialization': _specializationController.text.trim(),
          'firmName': _firmNameController.text.trim(),
        });
      } else if (_selectedProfile == 'business') {
        extraData.addAll({
          'companyName': _companyNameController.text.trim(),
          'siret': _siretController.text.trim(),
          'sector': _sectorController.text.trim(),
          'position': _positionController.text.trim(),
        });
      }

      // Attempt registration via provider
      final success = await context.read<AuthStateProvider>().register(
            _firstNameController.text.trim(),
            _lastNameController.text.trim(),
            _emailController.text.trim().toLowerCase(),
            _passwordController.text,
            _selectedProfile?.toUpperCase() ?? 'INDIVIDUAL',
            extraData,
          );

      if (success) {
        final auth = context.read<AuthStateProvider>();
        if (auth.currentUser == null) {
          // If no user object, it means we need confirmation (Success but not logged in)
          _showSuccessDialog();
        } else {
          ScaffoldMessenger.of(context).showSnackBar(
              const SnackBar(content: Text('Bienvenue sur Socialeg !')));
          widget.onSuccess();
        }
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(
          content: Text(e.toString()),
          backgroundColor: Theme.of(context).colorScheme.error,
        ));
      }
    } finally {
      if (mounted) {
        setState(() => _isLoading = false);
      }
    }
  }

  void _showSuccessDialog() {
    showDialog(
      context: context,
      barrierDismissible: false,
      builder: (context) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const SizedBox(height: 16),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.green.withOpacity(0.1),
                shape: BoxShape.circle,
              ),
              child: const Icon(LucideIcons.checkCircle2, color: Colors.green, size: 48),
            ),
            const SizedBox(height: 24),
            const Text(
              "Bienvenue sur Socialeg !",
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 16),
            Text(
              "Votre inscription est une réussite. Nous venons de vous envoyer un email de confirmation.",
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 16, height: 1.5, color: Colors.grey[800]),
            ),
            const SizedBox(height: 8),
            const Text(
              "Veuillez cliquer sur le lien dans l'email pour activer votre accès.",
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
            ),
            const SizedBox(height: 32),
            SizedBox(
              width: double.infinity,
              height: 54,
              child: ElevatedButton(
                onPressed: () {
                  Navigator.pop(context);
                  widget.onLogin();
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: Theme.of(context).colorScheme.primary,
                  foregroundColor: Colors.white,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                ),
                child: const Text("J'ai compris", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildProfileSelection() {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 32.0),
        child: Column(
          children: [
            Container(
              width: 64,
              height: 64,
              decoration: BoxDecoration(
                color: colors.primary.withOpacity(0.1),
                borderRadius: BorderRadius.circular(16),
              ),
              alignment: Alignment.center,
              child: const Text('⚖️', style: TextStyle(fontSize: 32)),
            ),
            const SizedBox(height: 16),
            Text('Bienvenue sur Socialeg',
                style: textTheme.displayMedium, textAlign: TextAlign.center),
            const SizedBox(height: 8),
            Text(
              'Choisissez votre profil pour continuer',
              style: textTheme.bodyLarge
                  ?.copyWith(color: Colors.grey[800]),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 32),
            ..._profiles.map((profile) {
              final Color pColor = profile['color'];
              final index = _profiles.indexOf(profile);
              return Padding(
                padding: const EdgeInsets.only(bottom: 12.0),
                child: InkWell(
                  onTap: () {
                    setState(() {
                      _selectedProfile = profile['id'];
                    });
                    _nextPage();
                  },
                  borderRadius: BorderRadius.circular(24),
                  child: Container(
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: Theme.of(context).cardColor,
                      borderRadius: BorderRadius.circular(24),
                      boxShadow: [
                        BoxShadow(
                          color: Colors.black.withOpacity(0.06),
                          blurRadius: 20,
                          offset: const Offset(0, 10),
                        ),
                      ],
                    ),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.center,
                      children: [
                        Container(
                          width: 56,
                          height: 56,
                          decoration: BoxDecoration(
                            color: colors.primary.withOpacity(0.1),
                            borderRadius: BorderRadius.circular(16),
                          ),
                          alignment: Alignment.center,
                          child: Icon(profile['icon'] as IconData, size: 26, color: colors.primary),
                        ),
                        const SizedBox(width: 16),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                profile['name'] as String,
                                style: textTheme.titleMedium?.copyWith(
                                  fontWeight: FontWeight.w800,
                                ),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                profile['description'] as String,
                                style: textTheme.bodySmall?.copyWith(
                                  color: Colors.grey[800],
                                  height: 1.3,
                                ),
                                maxLines: 2,
                                overflow: TextOverflow.ellipsis,
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(width: 8),
                        Icon(LucideIcons.chevronRight,
                            color: colors.onSurface.withOpacity(0.2)),
                      ],
                    ),
                  ),
                ),
              )
                  .animate()
                  .fadeIn(delay: Duration(milliseconds: 150 + (index * 50)))
                  .slideY(begin: 0.1, end: 0);
            }),
            const SizedBox(height: 16),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text(
                  'Déjà un compte ? ',
                  style: textTheme.bodyMedium
                      ?.copyWith(color: Colors.grey[800]),
                ),
                GestureDetector(
                  onTap: widget.onLogin,
                  child: Text(
                    'Se connecter',
                    style: textTheme.bodyMedium?.copyWith(
                      color: colors.primary,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStepHeader(String title, String subtitle, IconData icon, Color color) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    return Column(
      children: [
        Container(
          width: 64,
          height: 64,
          decoration: BoxDecoration(
            color: color.withOpacity(0.1),
            borderRadius: BorderRadius.circular(16),
          ),
          alignment: Alignment.center,
          child: Icon(icon, size: 32, color: color),
        ),
        const SizedBox(height: 16),
        Text(title, style: textTheme.displayMedium, textAlign: TextAlign.center),
        const SizedBox(height: 8),
        Text(
          subtitle,
          style: textTheme.bodyLarge?.copyWith(color: Colors.grey[800]),
          textAlign: TextAlign.center,
        ),
        const SizedBox(height: 32),
      ],
    );
  }

  Widget _buildStepActions(bool isLastStep) {
    final colors = Theme.of(context).colorScheme;
    return Column(
      children: [
        const SizedBox(height: 32),
        ElevatedButton(
          onPressed: _isLoading ? null : (isLastStep ? _handleSubmit : _nextPage),
          style: ElevatedButton.styleFrom(
            backgroundColor: colors.primary,
            foregroundColor: colors.onPrimary,
            padding: const EdgeInsets.symmetric(vertical: 16),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            minimumSize: const Size(double.infinity, 56),
          ),
          child: _isLoading
              ? const SizedBox(width: 24, height: 24, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
              : Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(isLastStep ? 'Créer mon compte' : 'Suivant', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
                    const SizedBox(width: 8),
                    Icon(isLastStep ? LucideIcons.check : LucideIcons.arrowRight, size: 20),
                  ],
                ),
        ),
      ],
    );
  }

  Widget _buildPersonalDetailsStep() {
    final currentProfile = _profiles.firstWhere((p) => p['id'] == _selectedProfile);
    final pColor = currentProfile['color'] as Color;

    return Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 24.0),
        child: SafeArea(
          child: Form(
            key: _formKeyStep2,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                _buildStepHeader('Informations Personnelles', 'Parlez-nous un peu de vous', LucideIcons.user, pColor),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(
                        child: _buildTextField(
                            label: 'Prénom *',
                            controller: _firstNameController,
                            hint: 'Koffi',
                            validator: (val) => val == null || val.trim().isEmpty ? 'Prénom requis' : null)),
                    const SizedBox(width: 12),
                    Expanded(
                        child: _buildTextField(
                            label: 'Nom *',
                            controller: _lastNameController,
                            hint: 'Kouassi',
                            validator: (val) => val == null || val.trim().isEmpty ? 'Nom requis' : null)),
                  ],
                ),
                const SizedBox(height: 16),
                Text(
                  'Téléphone',
                  style: Theme.of(context).textTheme.labelLarge?.copyWith(fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 8),
                IntlPhoneField(
                  controller: _phoneController,
                  decoration: InputDecoration(
                    hintText: '01 02 03 04 05',
                    hintStyle: Theme.of(context).textTheme.bodyLarge?.copyWith(color: Theme.of(context).colorScheme.onSurface.withOpacity(0.5)),
                    filled: true,
                    fillColor: Theme.of(context).colorScheme.surface,
                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: Theme.of(context).dividerColor)),
                    enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: Theme.of(context).dividerColor)),
                    focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: Theme.of(context).colorScheme.primary, width: 1.5)),
                    errorBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: Theme.of(context).colorScheme.error, width: 1.5)),
                    contentPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
                  ),
                  initialCountryCode: 'CI',
                  invalidNumberMessage: 'Numéro invalide',
                  languageCode: "fr",
                  dropdownIconPosition: IconPosition.trailing,
                  flagsButtonPadding: const EdgeInsets.symmetric(horizontal: 8),
                  onChanged: (phone) {
                    _fullPhoneNumber = phone.completeNumber;
                  },
                ),
                _buildStepActions(false),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildProfessionalDetailsStep() {
    final currentProfile = _profiles.firstWhere((p) => p['id'] == _selectedProfile);
    final pColor = currentProfile['color'] as Color;

    return Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 24.0),
        child: SafeArea(
          child: Form(
            key: _formKeyStep3,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                _buildStepHeader('Détails Professionnels', 'Complétez votre profil ${currentProfile['name'].toString().toLowerCase()}', currentProfile['icon'] as IconData, pColor),
                if (_selectedProfile == 'student') ...[
                  _buildTextField(label: 'Université *', controller: _universityController, hint: 'Université Félix Houphouët-Boigny', validator: (val) => val == null || val.trim().isEmpty ? 'Requis' : null),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Expanded(child: _buildTextField(label: 'N° Étudiant', controller: _studentIdController, hint: 'CI0123456789')),
                      const SizedBox(width: 12),
                      Expanded(child: _buildTextField(label: 'Année de fin', controller: _graduationYearController, hint: '2026', keyboardType: TextInputType.number)),
                    ],
                  ),
                ],
                if (_selectedProfile == 'lawyer') ...[
                  Row(
                    children: [
                      Expanded(child: _buildTextField(label: 'N° au Barreau *', controller: _barNumberController, hint: 'CI-ABJ-2024-001', validator: (val) => val == null || val.trim().isEmpty ? 'Requis' : null)),
                      const SizedBox(width: 12),
                      Expanded(child: _buildTextField(label: 'Barreau *', controller: _barAssociationController, hint: 'Ordre des Avocats de CI', validator: (val) => val == null || val.trim().isEmpty ? 'Requis' : null)),
                    ],
                  ),
                  const SizedBox(height: 16),
                  _buildTextField(label: 'Spécialisation', controller: _specializationController, hint: 'Droit des affaires...'),
                  const SizedBox(height: 16),
                  _buildTextField(label: 'Cabinet', controller: _firmNameController, hint: 'Cabinet KSK'),
                ],
                if (_selectedProfile == 'notary') ...[
                  Row(
                    children: [
                      Expanded(child: _buildTextField(label: 'N° d\'inscription *', controller: _barNumberController, hint: 'NOT-CI-2024-05', validator: (val) => val == null || val.trim().isEmpty ? 'Requis' : null)),
                      const SizedBox(width: 12),
                      Expanded(child: _buildTextField(label: 'Chambre *', controller: _barAssociationController, hint: 'Chambre des Notaires de CI', validator: (val) => val == null || val.trim().isEmpty ? 'Requis' : null)),
                    ],
                  ),
                  const SizedBox(height: 16),
                  _buildTextField(label: 'Étude notariale', controller: _firmNameController, hint: 'Étude de Maître DIALLO'),
                ],
                if (_selectedProfile == 'business') ...[
                  _buildTextField(label: 'Nom de l\'entreprise *', controller: _companyNameController, hint: 'IVOIRE TECH SARL', validator: (val) => val == null || val.trim().isEmpty ? 'Requis' : null),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Expanded(child: _buildTextField(label: 'SIRET/RC', controller: _siretController, hint: 'CI-ABJ-2024-B-0123')),
                      const SizedBox(width: 12),
                      Expanded(child: _buildTextField(label: 'Secteur *', controller: _sectorController, hint: 'Services Juridiques, IT...', validator: (val) => val == null || val.trim().isEmpty ? 'Requis' : null)),
                    ],
                  ),
                  const SizedBox(height: 16),
                  _buildTextField(label: 'Votre fonction *', controller: _positionController, hint: 'Responsable Juridique...', validator: (val) => val == null || val.trim().isEmpty ? 'Requis' : null),
                ],
              if (_selectedProfile == 'individual') ...[
                Container(
                  padding: const EdgeInsets.all(24),
                  decoration: BoxDecoration(
                    color: pColor.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: pColor.withOpacity(0.2)),
                  ),
                  child: Column(
                    children: [
                      Icon(LucideIcons.checkCircle2, color: pColor, size: 48),
                      const SizedBox(height: 16),
                      Text("C'est tout bon !", style: Theme.of(context).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold), textAlign: TextAlign.center),
                      const SizedBox(height: 8),
                      Text("Aucune information professionnelle n'est requise pour ce profil.", textAlign: TextAlign.center, style: TextStyle(color: Colors.grey[800])),
                    ],
                  ),
                ),
              ],
              _buildStepActions(false),
            ],
          ),
          ),
        ),
      ),
    );
  }

  Widget _buildSecurityStep() {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final currentProfile = _profiles.firstWhere((p) => p['id'] == _selectedProfile);
    final pColor = currentProfile['color'] as Color;

    return Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 24.0),
        child: SafeArea(
          child: Form(
            key: _formKeyStep4,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                _buildStepHeader('Sécurité', 'Vos identifiants de connexion', LucideIcons.lock, pColor),
                _buildTextField(
                  label: 'Email *',
                  controller: _emailController,
                  hint: 'votre@email.com',
                  keyboardType: TextInputType.emailAddress,
                  prefixIcon: LucideIcons.mail,
                  validator: (val) {
                    if (val == null || val.trim().isEmpty) return 'Email requis';
                    if (!RegExp(r"^[a-zA-Z0-9.a-zA-Z0-9.!#$%&'*+-/=?^_`{|}~]+@[a-zA-Z0-9]+\.[a-zA-Z]+").hasMatch(val)) return 'Format invalide';
                    return null;
                  },
                ),
                const SizedBox(height: 16),
                _buildTextField(
                  label: 'Mot de passe *',
                  controller: _passwordController,
                  hint: '••••••••',
                  obscureText: !_showPassword,
                  prefixIcon: LucideIcons.lock,
                  validator: (val) {
                    if (val == null || val.isEmpty) return 'Mot de passe requis';
                    if (val.length < 8) return '8 caractères minimum';
                    if (!RegExp(r'(?=.*[A-Z])').hasMatch(val)) return 'Au moins une majuscule requise';
                    if (!RegExp(r'(?=.*\d)').hasMatch(val)) return 'Au moins un chiffre requis';
                    return null;
                  },
                  suffixIcon: IconButton(
                    icon: Icon(_showPassword ? LucideIcons.eyeOff : LucideIcons.eye),
                    onPressed: () => setState(() => _showPassword = !_showPassword),
                    color: colors.onSurface.withOpacity(0.5),
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.only(top: 4.0, bottom: 16.0),
                  child: Text('Minimum 8 caractères, 1 majuscule, 1 chiffre', style: textTheme.labelSmall?.copyWith(color: Colors.grey[800])),
                ),
                _buildTextField(
                  label: 'Confirmer le mot de passe *',
                  controller: _confirmPasswordController,
                  hint: '••••••••',
                  obscureText: true,
                  prefixIcon: LucideIcons.lock,
                  validator: (val) {
                    if (val != _passwordController.text) return 'Les mots de passe ne correspondent pas';
                    return null;
                  },
                ),
                const SizedBox(height: 24),
                Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(color: pColor.withOpacity(0.1), border: Border.all(color: pColor.withOpacity(0.2)), borderRadius: BorderRadius.circular(16)),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Icon(LucideIcons.shieldCheck, color: pColor, size: 20),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('Confidentialité garantie', style: textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w600)),
                            const SizedBox(height: 8),
                            Text('Vos données sont sécurisées et ne seront jamais partagées sans votre consentement.', style: textTheme.bodyMedium?.copyWith(color: Colors.grey[800])),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
                _buildStepActions(true),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildTextField({
    required String label,
    required TextEditingController controller,
    required String hint,
    bool obscureText = false,
    TextInputType? keyboardType,
    IconData? prefixIcon,
    Widget? suffixIcon,
    String? Function(String?)? validator,
  }) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          label,
          style: textTheme.labelLarge?.copyWith(fontWeight: FontWeight.w600),
        ),
        const SizedBox(height: 8),
        TextFormField(
          controller: controller,
          obscureText: obscureText,
          keyboardType: keyboardType,
          style: textTheme.bodyLarge,
          validator: validator,
          decoration: InputDecoration(
            hintText: hint,
            hintStyle: textTheme.bodyLarge?.copyWith(color: Colors.grey[800]),
            prefixIcon: prefixIcon != null ? Icon(prefixIcon, size: 20, color: colors.onSurface.withOpacity(0.5)) : null,
            suffixIcon: suffixIcon,
            filled: true,
            fillColor: Theme.of(context).colorScheme.surface,
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: Theme.of(context).dividerColor)),
            enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: Theme.of(context).dividerColor)),
            focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: colors.primary, width: 1.5)),
            errorBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: colors.error, width: 1.5)),
            contentPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
          ),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final hasProfessionalStep = _selectedProfile != 'individual';
    return Column(
      children: [
        SafeArea(
          bottom: false,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
            child: Row(
              children: [
                IconButton(
                  icon: const Icon(LucideIcons.arrowLeft),
                  onPressed: _prevPage,
                ),
                Expanded(
                  child: _currentPage > 0
                      ? Row(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: List.generate(hasProfessionalStep ? 3 : 2, (index) {
                            final stepIndex = index + 1; // 1, 2, 3
                            final isActive = _currentPage >= stepIndex;
                            return Expanded(
                              child: Container(
                                margin: const EdgeInsets.symmetric(horizontal: 4),
                                height: 4,
                                decoration: BoxDecoration(
                                  color: isActive ? colors.primary : colors.primary.withOpacity(0.1),
                                  borderRadius: BorderRadius.circular(2),
                                ),
                              ),
                            );
                          }),
                        )
                      : const SizedBox.shrink(),
                ),
                const SizedBox(width: 48), // Balance the back button
              ],
            ),
          ),
        ),
        Expanded(
          child: PageView(
            controller: _pageController,
            physics: const NeverScrollableScrollPhysics(),
            onPageChanged: (index) {
              setState(() {
                _currentPage = index;
              });
            },
            children: [
              _buildProfileSelection(),
              if (_selectedProfile != null) ...[
                _buildPersonalDetailsStep(),
                if (hasProfessionalStep) _buildProfessionalDetailsStep(),
                _buildSecurityStep(),
              ],
            ],
          ),
        ),
      ],
    );
  }
}

class _ForgotPasswordView extends StatefulWidget {
  final VoidCallback onBack;
  final VoidCallback onReset;

  const _ForgotPasswordView({super.key, required this.onBack, required this.onReset});

  @override
  State<_ForgotPasswordView> createState() => _ForgotPasswordViewState();
}

class _ForgotPasswordViewState extends State<_ForgotPasswordView> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  bool _isLoading = false;
  bool _sent = false;

  @override
  void dispose() {
    _emailController.dispose();
    super.dispose();
  }

  void _handleSubmit() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isLoading = true);
    try {
      final email = _emailController.text.trim().toLowerCase();
      final authProvider = context.read<AuthStateProvider>();
      
      final success = await authProvider.forgotPassword(email);
      
      if (!mounted) return;

      if (success) {
        setState(() => _sent = true);
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('Impossible d\'envoyer le lien. Veuillez vérifier l\'email.')));
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text('Erreur: $e')));
      }
    } finally {
      if (mounted) {
        setState(() => _isLoading = false);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return SafeArea(
      child: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 32.0),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Align(
                  alignment: Alignment.centerLeft,
                  child: TextButton.icon(
                    onPressed: widget.onBack,
                    icon: Icon(LucideIcons.arrowLeft,
                        size: 20, color: colors.onSurface),
                    label: Text('Retour',
                        style: TextStyle(
                            color: colors.onSurface,
                            fontWeight: FontWeight.w600)),
                    style: TextButton.styleFrom(padding: EdgeInsets.zero),
                  ),
                ),
                const SizedBox(height: 32),
                Text('Mot de passe oublié',
                    style: textTheme.displayMedium?.copyWith(fontWeight: FontWeight.bold), 
                    textAlign: TextAlign.center),
                const SizedBox(height: 12),
                Text(
                  _sent
                      ? 'Un lien sécurisé a été envoyé à votre adresse email.'
                      : 'Saisissez votre adresse email pour recevoir un lien de réinitialisation de votre mot de passe.',
                  style: textTheme.bodyLarge?.copyWith(
                    color: Colors.grey[800],
                    height: 1.5,
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 48),
                if (!_sent) ...[
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Email *',
                        style: textTheme.labelLarge?.copyWith(fontWeight: FontWeight.w600),
                      ),
                      const SizedBox(height: 8),
                      TextFormField(
                        controller: _emailController,
                        keyboardType: TextInputType.emailAddress,
                        style: textTheme.bodyLarge,
                        validator: (val) {
                          if (val == null || val.trim().isEmpty) return 'Email requis';
                          if (!RegExp(r"^[a-zA-Z0-9.a-zA-Z0-9.!#$%&'*+-/=?^_`{|}~]+@[a-zA-Z0-9]+\.[a-zA-Z]+").hasMatch(val)) {
                            return 'Format invalide';
                          }
                          return null;
                        },
                        decoration: InputDecoration(
                          hintText: 'votre@email.com',
                          hintStyle: textTheme.bodyLarge?.copyWith(color: Colors.grey[800]),
                          prefixIcon: Icon(LucideIcons.mail, size: 20, color: colors.onSurface.withOpacity(0.5)),
                          filled: true,
                          fillColor: Theme.of(context).colorScheme.surface,
                          border: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: Theme.of(context).dividerColor)),
                          enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: Theme.of(context).dividerColor)),
                          focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: colors.primary, width: 1.5)),
                          errorBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: colors.error, width: 1.5)),
                          contentPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 32),
                  ElevatedButton(
                    onPressed: _isLoading ? null : _handleSubmit,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: colors.primary,
                      foregroundColor: colors.onPrimary,
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(16)),
                    ),
                    child: _isLoading
                        ? const SizedBox(
                            width: 24,
                            height: 24,
                            child: CircularProgressIndicator(
                                strokeWidth: 2, color: Colors.white))
                        : const Text('Envoyer le lien',
                            style: TextStyle(
                                fontSize: 16, fontWeight: FontWeight.w600)),
                  ),
                ] else ...[
                  Container(
                    padding: const EdgeInsets.all(24),
                    decoration: BoxDecoration(
                      color: colors.primary.withOpacity(0.1),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: colors.primary.withOpacity(0.2)),
                    ),
                    child: Column(
                      children: [
                        Icon(LucideIcons.checkCircle2, color: colors.primary, size: 48),
                        const SizedBox(height: 16),
                        Text(
                          "Lien envoyé avec succès",
                          style: textTheme.titleLarge?.copyWith(fontWeight: FontWeight.bold),
                          textAlign: TextAlign.center,
                        ),
                        const SizedBox(height: 8),
                        Text(
                          "Veuillez vérifier votre boîte de réception et suivre les instructions.",
                          textAlign: TextAlign.center,
                          style: TextStyle(color: Colors.grey[800]),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 32),
                  ElevatedButton(
                    onPressed: widget.onReset,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: colors.primary,
                      foregroundColor: colors.onPrimary,
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(16)),
                    ),
                    child: const Text('J\'ai reçu mon code',
                        style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
                  ),
                  const SizedBox(height: 16),
                  TextButton(
                    onPressed: widget.onBack,
                    style: TextButton.styleFrom(
                      foregroundColor: colors.onSurface.withOpacity(0.6),
                    ),
                    child: const Text('Retour à la connexion'),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _ResetPasswordView extends StatefulWidget {
  final VoidCallback onBack;
  final VoidCallback onSuccess;

  const _ResetPasswordView({super.key, required this.onBack, required this.onSuccess});

  @override
  State<_ResetPasswordView> createState() => _ResetPasswordViewState();
}

class _ResetPasswordViewState extends State<_ResetPasswordView> {
  final _formKey = GlobalKey<FormState>();
  final _codeController = TextEditingController();
  final _passwordController = TextEditingController();
  final _confirmPasswordController = TextEditingController();
  bool _isLoading = false;
  bool _showPassword = false;

  @override
  void dispose() {
    _codeController.dispose();
    _passwordController.dispose();
    _confirmPasswordController.dispose();
    super.dispose();
  }

  void _handleSubmit() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isLoading = true);
    try {
      final authProvider = context.read<AuthStateProvider>();
      final success = await authProvider.resetPassword(
        code: _codeController.text.trim(),
        password: _passwordController.text,
        passwordConfirmation: _confirmPasswordController.text,
      );

      if (!mounted) return;

      if (success) {
        ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('Mot de passe réinitialisé avec succès !')));
        widget.onSuccess();
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('Code invalide ou expiré.')));
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text('Erreur: $e')));
      }
    } finally {
      if (mounted) {
        setState(() => _isLoading = false);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return SafeArea(
      child: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 32.0),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Align(
                  alignment: Alignment.centerLeft,
                  child: TextButton.icon(
                    onPressed: widget.onBack,
                    icon: Icon(LucideIcons.arrowLeft, size: 20, color: colors.onSurface),
                    label: Text('Retour', style: TextStyle(color: colors.onSurface, fontWeight: FontWeight.w600)),
                    style: TextButton.styleFrom(padding: EdgeInsets.zero),
                  ),
                ),
                const SizedBox(height: 32),
                Text('Nouveau mot de passe',
                    style: textTheme.displayMedium?.copyWith(fontWeight: FontWeight.bold),
                    textAlign: TextAlign.center),
                const SizedBox(height: 12),
                Text(
                  'Saisissez le code reçu par e-mail et votre nouveau mot de passe.',
                  style: textTheme.bodyLarge?.copyWith(color: Colors.grey[800], height: 1.5),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 40),
                _buildField(
                  label: 'Code de sécurité *',
                  controller: _codeController,
                  hint: 'Copiez le code du mail',
                  prefixIcon: LucideIcons.shieldCheck,
                  validator: (val) => val == null || val.isEmpty ? 'Code requis' : null,
                ),
                const SizedBox(height: 20),
                _buildField(
                  label: 'Nouveau mot de passe *',
                  controller: _passwordController,
                  hint: 'Min. 8 caractères',
                  obscureText: !_showPassword,
                  prefixIcon: LucideIcons.lock,
                  suffixIcon: IconButton(
                    icon: Icon(_showPassword ? LucideIcons.eyeOff : LucideIcons.eye, size: 20),
                    onPressed: () => setState(() => _showPassword = !_showPassword),
                  ),
                  validator: (val) => val == null || val.length < 8 ? '8 caractères minimum' : null,
                ),
                const SizedBox(height: 20),
                _buildField(
                  label: 'Confirmer le mot de passe *',
                  controller: _confirmPasswordController,
                  hint: 'Répétez le mot de passe',
                  obscureText: !_showPassword,
                  prefixIcon: LucideIcons.checkCircle2,
                  validator: (val) => val != _passwordController.text ? 'Les mots de passe ne correspondent pas' : null,
                ),
                const SizedBox(height: 32),
                ElevatedButton(
                  onPressed: _isLoading ? null : _handleSubmit,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: colors.primary,
                    foregroundColor: colors.onPrimary,
                    padding: const EdgeInsets.symmetric(vertical: 16),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                  ),
                  child: _isLoading
                      ? const SizedBox(width: 24, height: 24, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                      : const Text('Réinitialiser', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildField({
    required String label,
    required TextEditingController controller,
    required String hint,
    bool obscureText = false,
    IconData? prefixIcon,
    Widget? suffixIcon,
    String? Function(String?)? validator,
  }) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(label, style: textTheme.labelLarge?.copyWith(fontWeight: FontWeight.w600)),
        const SizedBox(height: 8),
        TextFormField(
          controller: controller,
          obscureText: obscureText,
          style: textTheme.bodyLarge,
          validator: validator,
          decoration: InputDecoration(
            hintText: hint,
            hintStyle: textTheme.bodyLarge?.copyWith(color: Colors.grey[800]),
            prefixIcon: prefixIcon != null ? Icon(prefixIcon, size: 20, color: colors.onSurface.withOpacity(0.5)) : null,
            suffixIcon: suffixIcon,
            filled: true,
            fillColor: colors.surface,
            border: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: Theme.of(context).dividerColor)),
            enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: Theme.of(context).dividerColor)),
            focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: colors.primary, width: 1.5)),
            errorBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide(color: colors.error, width: 1.5)),
            contentPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
          ),
        ),
      ],
    );
  }
}
