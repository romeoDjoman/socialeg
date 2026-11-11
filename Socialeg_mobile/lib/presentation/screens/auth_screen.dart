import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:intl_phone_field/intl_phone_field.dart';

import '../../core/theme/app_design_system.dart';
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

  void _switchView(AuthView view) {
    setState(() {
      _view = view;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 480),
            child: AnimatedSwitcher(
              duration: AppDurations.medium,
              switchInCurve: Curves.easeOutCubic,
              switchOutCurve: Curves.easeInCubic,
              transitionBuilder: (child, animation) {
                return FadeTransition(
                  opacity: animation,
                  child: SlideTransition(
                    position: Tween<Offset>(
                      begin: const Offset(0.04, 0),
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
          ),
        ),
      ),
    );
  }
}

class _AuthHeader extends StatelessWidget {
  final String title;
  final String subtitle;

  const _AuthHeader({
    required this.title,
    required this.subtitle,
  });

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Column(
      children: [
        Container(
          width: 72,
          height: 72,
          margin: const EdgeInsets.only(bottom: AppSpacing.md),
          decoration: BoxDecoration(
            color: colors.primary.withValues(alpha: 0.1),
            borderRadius: AppRadius.borderXl,
          ),
          alignment: Alignment.center,
          child: Text(
            '⚖️',
            style: textTheme.headlineLarge,
          ),
        ).animate().scale(duration: AppDurations.medium),
        Text(
          title,
          style: textTheme.headlineMedium?.copyWith(
            fontWeight: FontWeight.bold,
          ),
          textAlign: TextAlign.center,
        ),
        const SizedBox(height: AppSpacing.xs),
        Text(
          subtitle,
          style: textTheme.bodyMedium?.copyWith(
            color: colors.onSurface.withValues(alpha: 0.7),
          ),
          textAlign: TextAlign.center,
        ),
      ],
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
            content: Text('Erreur de connexion. Vérifiez vos identifiants.'),
          ),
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
                      const SnackBar(
                          content: Text('Email de confirmation renvoyé !')),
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

    return SingleChildScrollView(
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.all(AppSpacing.lg),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const _AuthHeader(
            title: 'Bienvenue sur Socialeg',
            subtitle: 'Connectez-vous à votre espace juridique',
          ),
          const SizedBox(height: AppSpacing.xl),
          Text('Email', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          TextField(
            controller: _emailController,
            keyboardType: TextInputType.emailAddress,
            decoration: InputDecoration(
              hintText: 'votre@email.com',
              prefixIcon: Icon(LucideIcons.mail,
                  color: colors.onSurface.withValues(alpha: 0.5)),
            ),
          ),
          const SizedBox(height: AppSpacing.md),
          Text('Mot de passe', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          TextField(
            controller: _passwordController,
            obscureText: !_showPassword,
            decoration: InputDecoration(
              hintText: '••••••••',
              prefixIcon: Icon(LucideIcons.lock,
                  color: colors.onSurface.withValues(alpha: 0.5)),
              suffixIcon: IconButton(
                icon: Icon(
                  _showPassword ? LucideIcons.eyeOff : LucideIcons.eye,
                  color: colors.onSurface.withValues(alpha: 0.5),
                ),
                onPressed: () => setState(() => _showPassword = !_showPassword),
              ),
            ),
          ),
          const SizedBox(height: AppSpacing.sm),
          Align(
            alignment: Alignment.centerRight,
            child: TextButton(
              onPressed: widget.onForgotPassword,
              child: const Text('Mot de passe oublié ?'),
            ),
          ),
          const SizedBox(height: AppSpacing.lg),
          ElevatedButton(
            onPressed: auth.isLoading ? null : _handleSubmit,
            child: auth.isLoading
                ? const SizedBox(
                    width: 24,
                    height: 24,
                    child: CircularProgressIndicator(
                        color: Colors.white, strokeWidth: 2),
                  )
                : const Text('Se connecter'),
          ),
          const SizedBox(height: AppSpacing.xl),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text(
                'Pas encore de compte ? ',
                style: textTheme.bodyMedium?.copyWith(
                  color: colors.onSurface.withValues(alpha: 0.7),
                ),
              ),
              TextButton(
                onPressed: widget.onRegister,
                child: const Text('S\'inscrire'),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _RegisterView extends StatefulWidget {
  final VoidCallback onSuccess;
  final VoidCallback onLogin;

  const _RegisterView({
    super.key,
    required this.onSuccess,
    required this.onLogin,
  });

  @override
  State<_RegisterView> createState() => _RegisterViewState();
}

class _RegisterViewState extends State<_RegisterView> {
  final _usernameController = TextEditingController();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final _confirmPasswordController = TextEditingController();
  String _phoneNumber = '';
  String _selectedProfileType = 'Particular';
  bool _showPassword = false;
  bool _acceptsTerms = false;

  final Map<String, String> _profileTypes = {
    'Particular': 'Particulier / Salarié',
    'Enterprise': 'Entreprise / Employeur',
    'Lawyer': 'Avocat / Juriste',
    'Student': 'Étudiant / Chercheur',
  };

  @override
  void dispose() {
    _usernameController.dispose();
    _emailController.dispose();
    _passwordController.dispose();
    _confirmPasswordController.dispose();
    super.dispose();
  }

  Future<void> _handleSubmit() async {
    if (!_acceptsTerms) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text(
              'Veuillez accepter les conditions générales d\'utilisation.'),
        ),
      );
      return;
    }

    if (_passwordController.text != _confirmPasswordController.text) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
            content: Text('Les mots de passe ne correspondent pas.')),
      );
      return;
    }

    final auth = context.read<AuthStateProvider>();
    try {
      final names = _usernameController.text.trim().split(' ');
      final firstName = names.isNotEmpty ? names.first : '';
      final lastName = names.length > 1 ? names.sublist(1).join(' ') : ' ';
      final success = await auth.register(
        firstName,
        lastName,
        _emailController.text.trim(),
        _passwordController.text,
        _selectedProfileType,
        _phoneNumber.isNotEmpty ? {'phoneNumber': _phoneNumber} : null,
      );

      if (!mounted) return;
      if (success) {
        widget.onSuccess();
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
              content: Text('Erreur lors de la création du compte.')),
        );
      }
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(e.toString()),
          backgroundColor: Theme.of(context).colorScheme.error,
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthStateProvider>();
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return SingleChildScrollView(
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.all(AppSpacing.lg),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const _AuthHeader(
            title: 'Créer un compte',
            subtitle:
                'Rejoignez la première plateforme juridique de Côte d\'Ivoire',
          ),
          const SizedBox(height: AppSpacing.xl),
          Text('Nom d\'utilisateur', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          TextField(
            controller: _usernameController,
            decoration: InputDecoration(
              hintText: 'Jean Dupont',
              prefixIcon: Icon(LucideIcons.user,
                  color: colors.onSurface.withValues(alpha: 0.5)),
            ),
          ),
          const SizedBox(height: AppSpacing.md),
          Text('Email professionnel ou personnel', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          TextField(
            controller: _emailController,
            keyboardType: TextInputType.emailAddress,
            decoration: InputDecoration(
              hintText: 'jean.dupont@email.ci',
              prefixIcon: Icon(LucideIcons.mail,
                  color: colors.onSurface.withValues(alpha: 0.5)),
            ),
          ),
          const SizedBox(height: AppSpacing.md),
          Text('Numéro de téléphone', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          IntlPhoneField(
            initialCountryCode: 'CI',
            decoration: InputDecoration(
              hintText: '07 00 00 00 00',
              prefixIcon: Icon(LucideIcons.phone,
                  color: colors.onSurface.withValues(alpha: 0.5)),
            ),
            onChanged: (phone) {
              _phoneNumber = phone.completeNumber;
            },
          ),
          const SizedBox(height: AppSpacing.md),
          Text('Profil utilisateur', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          DropdownButtonFormField<String>(
            initialValue: _selectedProfileType,
            decoration: const InputDecoration(
              prefixIcon: Icon(LucideIcons.briefcase),
            ),
            items: _profileTypes.entries.map((entry) {
              return DropdownMenuItem(
                value: entry.key,
                child: Text(entry.value),
              );
            }).toList(),
            onChanged: (val) {
              if (val != null) setState(() => _selectedProfileType = val);
            },
          ),
          const SizedBox(height: AppSpacing.md),
          Text('Mot de passe', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          TextField(
            controller: _passwordController,
            obscureText: !_showPassword,
            decoration: InputDecoration(
              hintText: '••••••••',
              prefixIcon: Icon(LucideIcons.lock,
                  color: colors.onSurface.withValues(alpha: 0.5)),
              suffixIcon: IconButton(
                icon: Icon(
                  _showPassword ? LucideIcons.eyeOff : LucideIcons.eye,
                  color: colors.onSurface.withValues(alpha: 0.5),
                ),
                onPressed: () => setState(() => _showPassword = !_showPassword),
              ),
            ),
          ),
          const SizedBox(height: AppSpacing.md),
          Text('Confirmer le mot de passe', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          TextField(
            controller: _confirmPasswordController,
            obscureText: !_showPassword,
            decoration: InputDecoration(
              hintText: '••••••••',
              prefixIcon: Icon(LucideIcons.lock,
                  color: colors.onSurface.withValues(alpha: 0.5)),
            ),
          ),
          const SizedBox(height: AppSpacing.md),
          Row(
            children: [
              Checkbox(
                value: _acceptsTerms,
                onChanged: (val) =>
                    setState(() => _acceptsTerms = val ?? false),
                activeColor: colors.primary,
              ),
              Expanded(
                child: Text(
                  'J\'accepte les conditions générales d\'utilisation et la politique de confidentialité.',
                  style: textTheme.bodySmall,
                ),
              ),
            ],
          ),
          const SizedBox(height: AppSpacing.lg),
          ElevatedButton(
            onPressed: auth.isLoading ? null : _handleSubmit,
            child: auth.isLoading
                ? const SizedBox(
                    width: 24,
                    height: 24,
                    child: CircularProgressIndicator(
                        color: Colors.white, strokeWidth: 2),
                  )
                : const Text('Créer mon compte'),
          ),
          const SizedBox(height: AppSpacing.xl),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text(
                'Déjà un compte ? ',
                style: textTheme.bodyMedium?.copyWith(
                  color: colors.onSurface.withValues(alpha: 0.7),
                ),
              ),
              TextButton(
                onPressed: widget.onLogin,
                child: const Text('Se connecter'),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _ForgotPasswordView extends StatefulWidget {
  final VoidCallback onBack;
  final VoidCallback onReset;

  const _ForgotPasswordView({
    super.key,
    required this.onBack,
    required this.onReset,
  });

  @override
  State<_ForgotPasswordView> createState() => _ForgotPasswordViewState();
}

class _ForgotPasswordViewState extends State<_ForgotPasswordView> {
  final _emailController = TextEditingController();

  @override
  void dispose() {
    _emailController.dispose();
    super.dispose();
  }

  Future<void> _handleSubmit() async {
    final auth = context.read<AuthStateProvider>();
    try {
      final success = await auth.forgotPassword(_emailController.text);
      if (!mounted) return;
      if (success) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text(
                'Un code de réinitialisation a été envoyé sur votre email.'),
          ),
        );
        widget.onReset();
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Erreur lors de l\'envoi du code.')),
        );
      }
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(e.toString()),
          backgroundColor: Theme.of(context).colorScheme.error,
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthStateProvider>();
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return SingleChildScrollView(
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.all(AppSpacing.lg),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Align(
            alignment: Alignment.centerLeft,
            child: IconButton(
              icon: const Icon(LucideIcons.arrowLeft),
              onPressed: widget.onBack,
            ),
          ),
          const SizedBox(height: AppSpacing.sm),
          const _AuthHeader(
            title: 'Mot de passe oublié',
            subtitle:
                'Saisissez votre email pour recevoir le code de réinitialisation',
          ),
          const SizedBox(height: AppSpacing.xl),
          Text('Email', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          TextField(
            controller: _emailController,
            keyboardType: TextInputType.emailAddress,
            decoration: InputDecoration(
              hintText: 'votre@email.com',
              prefixIcon: Icon(LucideIcons.mail,
                  color: colors.onSurface.withValues(alpha: 0.5)),
            ),
          ),
          const SizedBox(height: AppSpacing.xl),
          ElevatedButton(
            onPressed: auth.isLoading ? null : _handleSubmit,
            child: auth.isLoading
                ? const SizedBox(
                    width: 24,
                    height: 24,
                    child: CircularProgressIndicator(
                        color: Colors.white, strokeWidth: 2),
                  )
                : const Text('Envoyer le code'),
          ),
        ],
      ),
    );
  }
}

class _ResetPasswordView extends StatefulWidget {
  final VoidCallback onBack;
  final VoidCallback onSuccess;

  const _ResetPasswordView({
    super.key,
    required this.onBack,
    required this.onSuccess,
  });

  @override
  State<_ResetPasswordView> createState() => _ResetPasswordViewState();
}

class _ResetPasswordViewState extends State<_ResetPasswordView> {
  final _codeController = TextEditingController();
  final _passwordController = TextEditingController();
  final _confirmPasswordController = TextEditingController();
  bool _showPassword = false;

  @override
  void dispose() {
    _codeController.dispose();
    _passwordController.dispose();
    _confirmPasswordController.dispose();
    super.dispose();
  }

  Future<void> _handleSubmit() async {
    if (_passwordController.text != _confirmPasswordController.text) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
            content: Text('Les mots de passe ne correspondent pas.')),
      );
      return;
    }

    final auth = context.read<AuthStateProvider>();
    try {
      final success = await auth.resetPassword(
        code: _codeController.text,
        password: _passwordController.text,
        passwordConfirmation: _confirmPasswordController.text,
      );

      if (!mounted) return;
      if (success) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
              content: Text('Mot de passe réinitialisé avec succès !')),
        );
        widget.onSuccess();
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Code invalide ou expiré.')),
        );
      }
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(e.toString()),
          backgroundColor: Theme.of(context).colorScheme.error,
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AuthStateProvider>();
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return SingleChildScrollView(
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.all(AppSpacing.lg),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Align(
            alignment: Alignment.centerLeft,
            child: IconButton(
              icon: const Icon(LucideIcons.arrowLeft),
              onPressed: widget.onBack,
            ),
          ),
          const SizedBox(height: AppSpacing.sm),
          const _AuthHeader(
            title: 'Nouveau mot de passe',
            subtitle:
                'Entrez le code reçu par email ainsi que votre nouveau mot de passe',
          ),
          const SizedBox(height: AppSpacing.xl),
          Text('Code de confirmation', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          TextField(
            controller: _codeController,
            keyboardType: TextInputType.number,
            decoration: InputDecoration(
              hintText: '123456',
              prefixIcon: Icon(LucideIcons.key,
                  color: colors.onSurface.withValues(alpha: 0.5)),
            ),
          ),
          const SizedBox(height: AppSpacing.md),
          Text('Nouveau mot de passe', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          TextField(
            controller: _passwordController,
            obscureText: !_showPassword,
            decoration: InputDecoration(
              hintText: '••••••••',
              prefixIcon: Icon(LucideIcons.lock,
                  color: colors.onSurface.withValues(alpha: 0.5)),
              suffixIcon: IconButton(
                icon: Icon(
                  _showPassword ? LucideIcons.eyeOff : LucideIcons.eye,
                  color: colors.onSurface.withValues(alpha: 0.5),
                ),
                onPressed: () => setState(() => _showPassword = !_showPassword),
              ),
            ),
          ),
          const SizedBox(height: AppSpacing.md),
          Text('Confirmer le mot de passe', style: textTheme.labelLarge),
          const SizedBox(height: AppSpacing.xs),
          TextField(
            controller: _confirmPasswordController,
            obscureText: !_showPassword,
            decoration: InputDecoration(
              hintText: '••••••••',
              prefixIcon: Icon(LucideIcons.lock,
                  color: colors.onSurface.withValues(alpha: 0.5)),
            ),
          ),
          const SizedBox(height: AppSpacing.xl),
          ElevatedButton(
            onPressed: auth.isLoading ? null : _handleSubmit,
            child: auth.isLoading
                ? const SizedBox(
                    width: 24,
                    height: 24,
                    child: CircularProgressIndicator(
                        color: Colors.white, strokeWidth: 2),
                  )
                : const Text('Réinitialiser le mot de passe'),
          ),
        ],
      ),
    );
  }
}
