import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart';
import 'package:provider/provider.dart';
import 'package:lucide_icons/lucide_icons.dart';
import 'package:image_picker/image_picker.dart';

import '../../../contexts/auth_provider.dart';
import '../../../core/api_constants.dart';

class ProfileEditScreen extends StatefulWidget {
  const ProfileEditScreen({super.key});

  @override
  State<ProfileEditScreen> createState() => _ProfileEditScreenState();
}

class _ProfileEditScreenState extends State<ProfileEditScreen> {
  final _formKey = GlobalKey<FormState>();

  late TextEditingController _firstNameController;
  late TextEditingController _lastNameController;
  late TextEditingController _emailController;
  late TextEditingController _phoneController;
  late TextEditingController _addressController;

  // Profile specific fields
  late TextEditingController _universityController;
  late TextEditingController _studentIdController;
  late TextEditingController _graduationYearController;
  late TextEditingController _barNumberController;
  late TextEditingController _barAssociationController;
  late TextEditingController _specializationController;
  late TextEditingController _firmNameController;
  late TextEditingController _companyNameController;
  late TextEditingController _siretController;
  late TextEditingController _sectorController;
  late TextEditingController _positionController;

  bool _isLoading = false;
  String? _profileType;

  @override
  void initState() {
    super.initState();
    final user = context.read<AuthStateProvider>().currentUser;

    _profileType = user?['profileType'] ?? 'INDIVIDUAL';

    _firstNameController =
        TextEditingController(text: user?['firstName'] ?? '');
    _lastNameController = TextEditingController(text: user?['lastName'] ?? '');
    _emailController = TextEditingController(text: user?['email'] ?? '');
    _phoneController = TextEditingController(text: user?['phone'] ?? '');
    _addressController = TextEditingController(text: user?['address'] ?? '');

    _universityController =
        TextEditingController(text: user?['university'] ?? '');
    _studentIdController =
        TextEditingController(text: user?['studentId'] ?? '');
    _graduationYearController =
        TextEditingController(text: user?['graduationYear'] ?? '');
    _barNumberController =
        TextEditingController(text: user?['barNumber'] ?? '');
    _barAssociationController =
        TextEditingController(text: user?['barAssociation'] ?? '');
    _specializationController =
        TextEditingController(text: user?['specialization'] ?? '');
    _firmNameController = TextEditingController(text: user?['firmName'] ?? '');
    _companyNameController =
        TextEditingController(text: user?['companyName'] ?? '');
    _siretController = TextEditingController(text: user?['siret'] ?? '');
    _sectorController = TextEditingController(text: user?['sector'] ?? '');
    _positionController = TextEditingController(text: user?['position'] ?? '');
  }

  @override
  void dispose() {
    _firstNameController.dispose();
    _lastNameController.dispose();
    _emailController.dispose();
    _phoneController.dispose();
    _addressController.dispose();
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

  Future<void> _pickAndUploadImage() async {
    final picker = ImagePicker();
    final image = await picker.pickImage(
      source: ImageSource.gallery,
      maxWidth: 512,
      maxHeight: 512,
      imageQuality: 75,
    );

    if (image != null) {
      final auth = context.read<AuthStateProvider>();
      bool success;

      if (kIsWeb) {
        final bytes = await image.readAsBytes();
        success =
            await auth.uploadAvatar(image.path, isWeb: true, bytes: bytes);
      } else {
        success = await auth.uploadAvatar(image.path, isWeb: false);
      }

      if (mounted) {
        if (success) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
                content: Text('Photo de profil mise à jour'),
                backgroundColor: Colors.green),
          );
        } else {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
                content: Text('Erreur lors du téléchargement'),
                backgroundColor: Colors.red),
          );
        }
      }
    }
  }

  Future<void> _handleSubmit() async {
    if (!_formKey.currentState!.validate()) return;

    setState(() => _isLoading = true);

    try {
      final auth = context.read<AuthStateProvider>();

      final Map<String, dynamic> updateData = {
        'firstName': _firstNameController.text,
        'lastName': _lastNameController.text,
        'phone': _phoneController.text,
        'address': _addressController.text,
      };

      if (_profileType == 'STUDENT') {
        updateData.addAll({
          'university': _universityController.text,
          'studentId': _studentIdController.text,
          'graduationYear': _graduationYearController.text,
        });
      } else if (_profileType == 'LAWYER' || _profileType == 'NOTARY') {
        updateData.addAll({
          'barNumber': _barNumberController.text,
          'barAssociation': _barAssociationController.text,
          'specialization': _specializationController.text,
          'firmName': _firmNameController.text,
        });
      } else if (_profileType == 'BUSINESS') {
        updateData.addAll({
          'companyName': _companyNameController.text,
          'siret': _siretController.text,
          'sector': _sectorController.text,
          'position': _positionController.text,
        });
      }

      final success = await auth.updateProfile(updateData);

      if (mounted) {
        if (success) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
                content: Text('Profil mis à jour avec succès'),
                backgroundColor: Colors.green),
          );
          Navigator.pop(context);
        } else {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
                content: Text('Erreur lors de la mise à jour'),
                backgroundColor: Colors.red),
          );
        }
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Erreur: $e'), backgroundColor: Colors.red),
        );
      }
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  Widget _buildTextField({
    required String label,
    required TextEditingController controller,
    String? hint,
    TextInputType? keyboardType,
    bool enabled = true,
    int maxLines = 1,
    String? Function(String?)? validator,
  }) {
    final colors = Theme.of(context).colorScheme;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(label,
            style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14)),
        const SizedBox(height: 8),
        TextFormField(
          controller: controller,
          enabled: enabled,
          maxLines: maxLines,
          keyboardType: keyboardType,
          style: TextStyle(
              color: enabled
                  ? colors.onSurface
                  : colors.onSurface.withOpacity(0.5)),
          decoration: InputDecoration(
            hintText: hint,
            filled: true,
            fillColor: enabled
                ? colors.onSurface.withOpacity(0.05)
                : colors.onSurface.withOpacity(0.02),
            contentPadding:
                const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide.none,
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide.none,
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide(color: colors.primary, width: 1.5),
            ),
          ),
          validator: validator,
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final textTheme = Theme.of(context).textTheme;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Modifier le profil',
            style: TextStyle(fontWeight: FontWeight.bold)),
        centerTitle: true,
        elevation: 0,
        backgroundColor: Colors.transparent,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.symmetric(horizontal: 24.0, vertical: 8.0),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              // Avatar Section
              Center(
                child: Stack(
                  children: [
                    InkWell(
                      onTap: _pickAndUploadImage,
                      borderRadius: BorderRadius.circular(45),
                      child: Container(
                        width: 90,
                        height: 90,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: colors.primary.withOpacity(0.1),
                          border: Border.all(
                              color: colors.primary.withOpacity(0.2), width: 2),
                        ),
                        child: ClipOval(
                          child: context
                                      .watch<AuthStateProvider>()
                                      .currentUser?['avatar'] !=
                                  null
                              ? Image.network(
                                  ApiConstants.getFullUrl(context
                                      .watch<AuthStateProvider>()
                                      .currentUser!['avatar']['url']),
                                  fit: BoxFit.cover,
                                  width: 90,
                                  height: 90,
                                  errorBuilder: (context, error, stackTrace) =>
                                      Center(
                                    child: Text(
                                      _firstNameController.text.isNotEmpty
                                          ? _firstNameController.text[0]
                                              .toUpperCase()
                                          : 'U',
                                      style: TextStyle(
                                          color: colors.primary,
                                          fontSize: 32,
                                          fontWeight: FontWeight.bold),
                                    ),
                                  ),
                                )
                              : Center(
                                  child: Text(
                                    _firstNameController.text.isNotEmpty
                                        ? _firstNameController.text[0]
                                            .toUpperCase()
                                        : 'U',
                                    style: TextStyle(
                                        color: colors.primary,
                                        fontSize: 32,
                                        fontWeight: FontWeight.bold),
                                  ),
                                ),
                        ),
                      ),
                    ),
                    Positioned(
                      bottom: 0,
                      right: 0,
                      child: GestureDetector(
                        onTap: _pickAndUploadImage,
                        child: Container(
                          padding: const EdgeInsets.all(8),
                          decoration: BoxDecoration(
                            color: colors.primary,
                            shape: BoxShape.circle,
                            border: Border.all(
                                color:
                                    Theme.of(context).scaffoldBackgroundColor,
                                width: 2),
                          ),
                          child: Icon(LucideIcons.camera,
                              size: 14, color: colors.onPrimary),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 32),

              // Basic Info
              Row(
                children: [
                  Expanded(
                    child: _buildTextField(
                      label: 'Prénom',
                      controller: _firstNameController,
                      hint: 'Jean',
                      validator: (value) =>
                          value?.isEmpty ?? true ? 'Requis' : null,
                    ),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: _buildTextField(
                      label: 'Nom',
                      controller: _lastNameController,
                      hint: 'Dupont',
                      validator: (value) =>
                          value?.isEmpty ?? true ? 'Requis' : null,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),

              _buildTextField(
                label: 'Email',
                controller: _emailController,
                enabled: false,
                hint: 'votre@email.com',
              ),
              const Padding(
                padding: EdgeInsets.only(top: 4, left: 4),
                child: Text(
                    'L\'email ne peut pas être modifié pour des raisons de sécurité',
                    style: TextStyle(fontSize: 11, color: Colors.grey[800])),
              ),
              const SizedBox(height: 16),

              _buildTextField(
                label: 'Téléphone',
                controller: _phoneController,
                hint: '+225 XX XX XX XX XX',
                keyboardType: TextInputType.phone,
              ),
              const SizedBox(height: 16),

              _buildTextField(
                label: 'Adresse',
                controller: _addressController,
                hint: 'Votre adresse complète',
                maxLines: 2,
              ),
              const SizedBox(height: 24),

              // Profile Specific Section
              if (_profileType != null && _profileType != 'INDIVIDUAL') ...[
                const Divider(),
                const SizedBox(height: 16),
                Text(
                  'Informations ${_profileType!.toLowerCase()}',
                  style: textTheme.titleSmall?.copyWith(
                      fontWeight: FontWeight.bold, color: colors.primary),
                ),
                const SizedBox(height: 16),
                if (_profileType == 'STUDENT') ...[
                  _buildTextField(
                      label: 'Université',
                      controller: _universityController,
                      hint: 'UFHB'),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Expanded(
                          child: _buildTextField(
                              label: 'N° Étudiant',
                              controller: _studentIdController)),
                      const SizedBox(width: 16),
                      Expanded(
                          child: _buildTextField(
                              label: 'Année diplôme',
                              controller: _graduationYearController,
                              keyboardType: TextInputType.number)),
                    ],
                  ),
                ],
                if (_profileType == 'LAWYER' || _profileType == 'NOTARY') ...[
                  Row(
                    children: [
                      Expanded(
                          child: _buildTextField(
                              label: 'N° Professionnel',
                              controller: _barNumberController)),
                      const SizedBox(width: 16),
                      Expanded(
                          child: _buildTextField(
                              label: 'Barreau / Chambre',
                              controller: _barAssociationController)),
                    ],
                  ),
                  const SizedBox(height: 16),
                  _buildTextField(
                      label: 'Spécialisation',
                      controller: _specializationController),
                  const SizedBox(height: 16),
                  _buildTextField(
                      label: 'Cabinet / Étude',
                      controller: _firmNameController),
                ],
                if (_profileType == 'BUSINESS') ...[
                  _buildTextField(
                      label: 'Entreprise', controller: _companyNameController),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Expanded(
                          child: _buildTextField(
                              label: 'SIRET / RC',
                              controller: _siretController)),
                      const SizedBox(width: 16),
                      Expanded(
                          child: _buildTextField(
                              label: 'Secteur', controller: _sectorController)),
                    ],
                  ),
                  const SizedBox(height: 16),
                  _buildTextField(
                      label: 'Poste occupé', controller: _positionController),
                ],
                const SizedBox(height: 24),
              ],

              // Submit Button
              const SizedBox(height: 16),
              ElevatedButton(
                onPressed: _isLoading ? null : _handleSubmit,
                style: ElevatedButton.styleFrom(
                  backgroundColor: colors.primary,
                  foregroundColor: colors.onPrimary,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(16)),
                  elevation: 0,
                ),
                child: _isLoading
                    ? const SizedBox(
                        width: 20,
                        height: 20,
                        child: CircularProgressIndicator(
                            color: Colors.white, strokeWidth: 2))
                    : const Text('Mettre à jour mon profil',
                        style: TextStyle(
                            fontWeight: FontWeight.bold, fontSize: 16)),
              ),
              const SizedBox(height: 40),
            ],
          ),
        ),
      ),
    );
  }
}
