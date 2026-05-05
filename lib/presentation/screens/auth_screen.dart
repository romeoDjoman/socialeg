import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';

import '../../contexts/auth_provider.dart';

enum AuthView { login, register, forgot }

class AuthScreen extends StatefulWidget {
  final VoidCallback onSuccess;

  const AuthScreen({super.key, required this.onSuccess});

  @override
  State<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends State<AuthScreen> {
  AuthView _view = AuthView.login;

  void _switchView(AuthView view) {
    setState(() {
      _view = view;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: AnimatedSwitcher(
        duration: const Duration(milliseconds: 300),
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
          padding: const EdgeInsets.symmetric(horizontal: 24.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              // Header
              Container(
                width: 80,
                height: 80,
                margin: const EdgeInsets.only(bottom: 16),
                decoration: BoxDecoration(
                  color: colors.primary.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(24),
                ),
                alignment: Alignment.center,
                child: const Text('⚖️', style: TextStyle(fontSize: 40)),
              ),
              Text(
                'Bienvenue',
                style: textTheme.displayMedium,
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 8),
              Text(
                'Connectez-vous à votre compte',
                style: textTheme.bodyLarge?.copyWith(
                  color: colors.onSurface.withValues(alpha: 0.6),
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
              TextField(
                controller: _emailController,
                keyboardType: TextInputType.emailAddress,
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
                    borderSide: BorderSide(color: colors.primary),
                  ),
                ),
              ),
              const SizedBox(height: 16),

              Text(
                'Mot de passe',
                style:
                    textTheme.labelLarge?.copyWith(fontWeight: FontWeight.w600),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: _passwordController,
                obscureText: !_showPassword,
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
                    borderSide: BorderSide(color: colors.primary),
                  ),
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

              SizedBox(
                height: 56,
                child: ElevatedButton(
                  onPressed: auth.isLoading ? null : _handleSubmit,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: colors.primary,
                    foregroundColor: colors.onPrimary,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16),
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
                              fontSize: 16, fontWeight: FontWeight.w600),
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
                      color: colors.onSurface.withOpacity(0.6),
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
        ),
      ),
    );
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
  String _step = 'profile'; // 'profile' or 'form'
  String? _selectedProfile;

  // Form fields
  final _firstNameController = TextEditingController();
  final _lastNameController = TextEditingController();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final _confirmPasswordController = TextEditingController();
  final _phoneController = TextEditingController();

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
      'name': 'Étudiant',
      'description': 'Accès aux ressources académiques et formations',
      'icon': LucideIcons.graduationCap,
      'color': Colors.blue,
    },
    {
      'id': 'individual',
      'name': 'Particulier',
      'description': 'Consultation des textes et conseils juridiques',
      'icon': LucideIcons.user,
      'color': Colors.green,
    },
    {
      'id': 'lawyer',
      'name': 'Avocat',
      'description': 'Outils professionnels et documentation juridique',
      'icon': LucideIcons.scale,
      'color': Colors.purple,
    },
    {
      'id': 'notary',
      'name': 'Notaire',
      'description': 'Accès aux actes notariés et documentation',
      'icon': LucideIcons.briefcase,
      'color': Colors.amber,
    },
    {
      'id': 'business',
      'name': 'Entreprise',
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
    super.dispose();
  }

  void _handleSubmit() async {
    if (_passwordController.text != _confirmPasswordController.text) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
          content: Text('Les mots de passe ne correspondent pas')));
      return;
    }
    if (_passwordController.text.length < 6) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
          content:
              Text('Le mot de passe doit contenir au moins 6 caractères')));
      return;
    }

    setState(() => _isLoading = true);

    try {
      // Simulate network request
      await Future.delayed(const Duration(seconds: 1));

      if (!mounted) return;
      
      // Prepare extra data based on profile
      final extraData = <String, dynamic>{
        'phone': _phoneController.text,
      };

      if (_selectedProfile == 'student') {
        extraData.addAll({
          'university': _universityController.text,
          'studentId': _studentIdController.text,
          'graduationYear': _graduationYearController.text,
        });
      } else if (_selectedProfile == 'lawyer' || _selectedProfile == 'notary') {
        extraData.addAll({
          'barNumber': _barNumberController.text,
          'barAssociation': _barAssociationController.text,
          'specialization': _specializationController.text,
          'firmName': _firmNameController.text,
        });
      } else if (_selectedProfile == 'business') {
        extraData.addAll({
          'companyName': _companyNameController.text,
          'siret': _siretController.text,
          'sector': _sectorController.text,
          'position': _positionController.text,
        });
      }

      // Attempt registration via provider
      final success = await context.read<AuthStateProvider>().register(
            _firstNameController.text,
            _lastNameController.text,
            _emailController.text,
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
            const Text(
              "Votre inscription est une réussite. Nous venons de vous envoyer un email de confirmation.",
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 16, height: 1.5, color: Colors.grey),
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
                  ?.copyWith(color: colors.onSurface.withOpacity(0.6)),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 32),
            ..._profiles.map((profile) {
              final Color pColor = profile['color'];
              return Padding(
                padding: const EdgeInsets.only(bottom: 16.0),
                child: InkWell(
                  onTap: () {
                    setState(() {
                      _selectedProfile = profile['id'];
                      _step = 'form';
                    });
                  },
                  borderRadius: BorderRadius.circular(16),
                  child: Container(
                    padding: const EdgeInsets.all(24),
                    decoration: BoxDecoration(
                      color: Theme.of(context).cardColor,
                      border: Border.all(
                          color: Theme.of(context).dividerColor, width: 2),
                      borderRadius: BorderRadius.circular(16),
                    ),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: pColor.withOpacity(0.1),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child:
                              Icon(profile['icon'] as IconData, color: pColor),
                        ),
                        const SizedBox(width: 16),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                profile['name'] as String,
                                style: textTheme.titleLarge
                                    ?.copyWith(fontWeight: FontWeight.w600),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                profile['description'] as String,
                                style: textTheme.bodyMedium?.copyWith(
                                  color: colors.onSurface.withOpacity(0.6),
                                  height: 1.5,
                                ),
                              ),
                            ],
                          ),
                        ),
                        Icon(LucideIcons.arrowRight,
                            color: colors.onSurface.withOpacity(0.3)),
                      ],
                    ),
                  ),
                ),
              );
            }),
            const SizedBox(height: 16),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text(
                  'Déjà un compte ? ',
                  style: textTheme.bodyMedium
                      ?.copyWith(color: colors.onSurface.withOpacity(0.6)),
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

  Widget _buildForm() {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;
    final currentProfile =
        _profiles.firstWhere((p) => p['id'] == _selectedProfile);
    final pColor = currentProfile['color'] as Color;

    return Center(
      child: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 32.0),
        child: SafeArea(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Align(
                alignment: Alignment.centerLeft,
                child: TextButton.icon(
                  onPressed: () => setState(() => _step = 'profile'),
                  icon: Icon(LucideIcons.arrowLeft,
                      size: 20, color: colors.onSurface.withOpacity(0.6)),
                  label: Text('Retour',
                      style: TextStyle(
                          color: colors.onSurface.withOpacity(0.6),
                          fontWeight: FontWeight.w600)),
                  style: TextButton.styleFrom(padding: EdgeInsets.zero),
                ),
              ),
              const SizedBox(height: 24),
              Container(
                width: 64,
                height: 64,
                decoration: BoxDecoration(
                  color: pColor.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(16),
                ),
                margin: const EdgeInsets.symmetric(horizontal: 140),
                alignment: Alignment.center,
                child: Icon(currentProfile['icon'] as IconData,
                    size: 32, color: pColor),
              ),
              const SizedBox(height: 16),
              Text('Inscription ${currentProfile['name']}',
                  style: textTheme.displayMedium, textAlign: TextAlign.center),
              const SizedBox(height: 8),
              Text(
                currentProfile['description'] as String,
                style: textTheme.bodyLarge
                    ?.copyWith(color: colors.onSurface.withOpacity(0.6)),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 32),

              // Form Fields
              Row(
                children: [
                  Expanded(
                    child: _buildTextField(
                      label: 'Prénom *',
                      controller: _firstNameController,
                      hint: 'Jean',
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: _buildTextField(
                      label: 'Nom *',
                      controller: _lastNameController,
                      hint: 'Dupont',
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              _buildTextField(
                label: 'Email *',
                controller: _emailController,
                hint: 'votre@email.com',
                keyboardType: TextInputType.emailAddress,
                prefixIcon: LucideIcons.mail,
              ),
              const SizedBox(height: 16),
              _buildTextField(
                label: 'Téléphone',
                controller: _phoneController,
                hint: '+225 XX XX XX XX XX',
                keyboardType: TextInputType.phone,
              ),
              const SizedBox(height: 16),

              // Profile specific fields
              if (_selectedProfile == 'student') ...[
                _buildTextField(
                    label: 'Université *',
                    controller: _universityController,
                    hint: 'Université Félix Houphouët-Boigny'),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Expanded(
                        child: _buildTextField(
                            label: 'N° Étudiant',
                            controller: _studentIdController,
                            hint: 'ETU123456')),
                    const SizedBox(width: 12),
                    Expanded(
                        child: _buildTextField(
                            label: 'Année de fin',
                            controller: _graduationYearController,
                            hint: '2026',
                            keyboardType: TextInputType.number)),
                  ],
                ),
                const SizedBox(height: 16),
              ],

              if (_selectedProfile == 'lawyer') ...[
                Row(
                  children: [
                    Expanded(
                        child: _buildTextField(
                            label: 'N° au Barreau *',
                            controller: _barNumberController,
                            hint: 'BAR123456')),
                    const SizedBox(width: 12),
                    Expanded(
                        child: _buildTextField(
                            label: 'Barreau *',
                            controller: _barAssociationController,
                            hint: 'Abidjan')),
                  ],
                ),
                const SizedBox(height: 16),
                _buildTextField(
                    label: 'Spécialisation',
                    controller: _specializationController,
                    hint: 'Droit des affaires...'),
                const SizedBox(height: 16),
                _buildTextField(
                    label: 'Cabinet',
                    controller: _firmNameController,
                    hint: 'Nom du cabinet'),
                const SizedBox(height: 16),
              ],

              if (_selectedProfile == 'notary') ...[
                Row(
                  children: [
                    Expanded(
                        child: _buildTextField(
                            label: 'N° d\'inscription *',
                            controller: _barNumberController,
                            hint: 'NOT123456')),
                    const SizedBox(width: 12),
                    Expanded(
                        child: _buildTextField(
                            label: 'Chambre *',
                            controller: _barAssociationController,
                            hint: 'Abidjan')),
                  ],
                ),
                const SizedBox(height: 16),
                _buildTextField(
                    label: 'Étude notariale',
                    controller: _firmNameController,
                    hint: 'Nom de l\'étude'),
                const SizedBox(height: 16),
              ],

              if (_selectedProfile == 'business') ...[
                _buildTextField(
                    label: 'Nom de l\'entreprise *',
                    controller: _companyNameController,
                    hint: 'SARL Exemple'),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Expanded(
                        child: _buildTextField(
                            label: 'SIRET/RC',
                            controller: _siretController,
                            hint: 'CI-ABJ-2023-...')),
                    const SizedBox(width: 12),
                    Expanded(
                        child: _buildTextField(
                            label: 'Secteur *',
                            controller: _sectorController,
                            hint: 'Commerce, IT...')),
                  ],
                ),
                const SizedBox(height: 16),
                _buildTextField(
                    label: 'Votre fonction *',
                    controller: _positionController,
                    hint: 'Directeur Général...'),
                const SizedBox(height: 16),
              ],

              _buildTextField(
                label: 'Mot de passe *',
                controller: _passwordController,
                hint: '••••••••',
                obscureText: !_showPassword,
                prefixIcon: LucideIcons.lock,
                suffixIcon: IconButton(
                  icon: Icon(
                      _showPassword ? LucideIcons.eyeOff : LucideIcons.eye),
                  onPressed: () =>
                      setState(() => _showPassword = !_showPassword),
                  color: colors.onSurface.withOpacity(0.5),
                ),
              ),
              Padding(
                padding: const EdgeInsets.only(top: 4.0, bottom: 16.0),
                child: Text('Minimum 6 caractères',
                    style: textTheme.labelSmall
                        ?.copyWith(color: colors.onSurface.withOpacity(0.6))),
              ),

              _buildTextField(
                label: 'Confirmer le mot de passe *',
                controller: _confirmPasswordController,
                hint: '••••••••',
                obscureText: true,
                prefixIcon: LucideIcons.lock,
              ),
              const SizedBox(height: 24),

              // Benefits Info Box
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: pColor.withOpacity(0.1),
                  border: Border.all(color: pColor.withOpacity(0.2)),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Icon(LucideIcons.checkCircle2, color: pColor, size: 20),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('Avantages de votre profil',
                              style: textTheme.titleMedium
                                  ?.copyWith(fontWeight: FontWeight.w600)),
                          const SizedBox(height: 8),
                          Text(
                            'Des fonctionnalités adaptées à vos besoins spécifiques. Plus de détails lors de la configuration de votre compte.',
                            style: textTheme.bodyMedium?.copyWith(
                                color: colors.onSurface.withOpacity(0.6)),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 32),

              ElevatedButton(
                onPressed: _isLoading ? null : _handleSubmit,
                style: ElevatedButton.styleFrom(
                  backgroundColor: colors.primary,
                  foregroundColor: colors.onPrimary,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12)),
                ),
                child: _isLoading
                    ? const SizedBox(
                        width: 20,
                        height: 20,
                        child: CircularProgressIndicator(
                            strokeWidth: 2, color: Colors.white))
                    : const Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Text('Créer mon compte',
                              style: TextStyle(
                                  fontSize: 16, fontWeight: FontWeight.w600)),
                          SizedBox(width: 8),
                          Icon(LucideIcons.arrowRight, size: 20),
                        ],
                      ),
              ),
              const SizedBox(height: 24),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(
                    'Déjà un compte ? ',
                    style: textTheme.bodyMedium
                        ?.copyWith(color: colors.onSurface.withOpacity(0.6)),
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
          decoration: InputDecoration(
            hintText: hint,
            hintStyle: textTheme.bodyLarge
                ?.copyWith(color: colors.onSurface.withOpacity(0.5)),
            prefixIcon: prefixIcon != null
                ? Icon(prefixIcon,
                    size: 20, color: colors.onSurface.withOpacity(0.5))
                : null,
            suffixIcon: suffixIcon,
            filled: true,
            fillColor: Theme.of(context).brightness == Brightness.dark
                ? const Color(0xFF1C1C1E)
                : const Color(0xFFF2F2F7),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide(color: Theme.of(context).dividerColor),
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide(color: Theme.of(context).dividerColor),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide(color: colors.primary, width: 2),
            ),
            contentPadding:
                const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
          ),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return _step == 'profile' ? _buildProfileSelection() : _buildForm();
  }
}

class _ForgotPasswordView extends StatefulWidget {
  final VoidCallback onBack;

  const _ForgotPasswordView({super.key, required this.onBack});

  @override
  State<_ForgotPasswordView> createState() => _ForgotPasswordViewState();
}

class _ForgotPasswordViewState extends State<_ForgotPasswordView> {
  final _emailController = TextEditingController();
  bool _isLoading = false;
  bool _sent = false;

  @override
  void dispose() {
    _emailController.dispose();
    super.dispose();
  }

  void _handleSubmit() async {
    setState(() => _isLoading = true);
    try {
      // Simulate network request
      await Future.delayed(const Duration(seconds: 1));
      if (!mounted) return;

      setState(() => _sent = true);
      ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Email de réinitialisation envoyé !')));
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
              Container(
                width: 80,
                height: 80,
                margin: const EdgeInsets.symmetric(
                    horizontal: 100), // center naturally
                decoration: BoxDecoration(
                  color: colors.primary.withOpacity(0.1),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Icon(LucideIcons.mail, size: 40, color: colors.primary),
              ),
              const SizedBox(height: 16),
              Text('Mot de passe oublié',
                  style: textTheme.displayMedium, textAlign: TextAlign.center),
              const SizedBox(height: 8),
              Text(
                _sent
                    ? 'Vérifiez votre boîte mail'
                    : 'Entrez votre email pour réinitialiser votre mot de passe',
                style: textTheme.bodyLarge
                    ?.copyWith(color: colors.onSurface.withOpacity(0.6)),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 32),
              if (!_sent) ...[
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Email',
                        style: textTheme.labelLarge
                            ?.copyWith(fontWeight: FontWeight.w600)),
                    const SizedBox(height: 8),
                    TextFormField(
                      controller: _emailController,
                      keyboardType: TextInputType.emailAddress,
                      style: textTheme.bodyLarge,
                      decoration: InputDecoration(
                        hintText: 'votre@email.com',
                        hintStyle: textTheme.bodyLarge?.copyWith(
                            color: colors.onSurface.withOpacity(0.5)),
                        prefixIcon: Icon(LucideIcons.mail,
                            size: 20, color: colors.onSurface.withOpacity(0.5)),
                        filled: true,
                        fillColor:
                            Theme.of(context).brightness == Brightness.dark
                                ? const Color(0xFF1C1C1E)
                                : const Color(0xFFF2F2F7),
                        border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide:
                              BorderSide(color: Theme.of(context).dividerColor),
                        ),
                        enabledBorder: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide:
                              BorderSide(color: Theme.of(context).dividerColor),
                        ),
                        focusedBorder: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide:
                              BorderSide(color: colors.primary, width: 2),
                        ),
                        contentPadding: const EdgeInsets.symmetric(
                            horizontal: 16, vertical: 16),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 24),
                ElevatedButton(
                  onPressed: _isLoading ? null : _handleSubmit,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: colors.primary,
                    foregroundColor: colors.onPrimary,
                    padding: const EdgeInsets.symmetric(vertical: 16),
                    shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12)),
                  ),
                  child: _isLoading
                      ? const SizedBox(
                          width: 20,
                          height: 20,
                          child: CircularProgressIndicator(
                              strokeWidth: 2, color: Colors.white))
                      : const Text('Envoyer le lien',
                          style: TextStyle(
                              fontSize: 16, fontWeight: FontWeight.w600)),
                ),
              ] else ...[
                ElevatedButton(
                  onPressed: widget.onBack,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: colors.primary,
                    foregroundColor: colors.onPrimary,
                    padding: const EdgeInsets.symmetric(vertical: 16),
                    shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12)),
                  ),
                  child: const Text('Retour à la connexion',
                      style:
                          TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
