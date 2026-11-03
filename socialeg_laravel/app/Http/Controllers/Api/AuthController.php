<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Password;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Support\Str;
class AuthController extends Controller
{
    private function formatUser($user)
    {
        $avatarUrl = $user->avatar ? asset('storage/' . $user->avatar) : null;
        return [
            'id' => $user->id,
            'username' => $user->email,
            'email' => $user->email,
            'phone' => $user->phone,
            'firstName' => $user->first_name,
            'lastName' => $user->last_name,
            'profileType' => $user->profile_type,
            'subscriptionStatus' => $user->subscriptionStatus ?? 'free',
            'avatar' => $avatarUrl ? ['url' => $avatarUrl] : null,
            'createdAt' => $user->created_at,
            'updatedAt' => $user->updated_at,
        ];
    }

    public function register(Request $request)
    {
        $request->validate([
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6',
            'phone' => 'required|phone:AUTO',
            'firstName' => 'nullable|string',
            'lastName' => 'nullable|string',
            'profileType' => 'nullable|string',
        ]);

        $user = User::create([
            'name' => trim($request->firstName . ' ' . $request->lastName),
            'email' => $request->email,
            'phone' => $request->phone,
            'password' => Hash::make($request->password),
            'first_name' => $request->firstName,
            'last_name' => $request->lastName,
            'profile_type' => $request->profileType,
            'subscriptionStatus' => 'free',
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'jwt' => $token,
            'user' => $this->formatUser($user)
        ]);
    }

    public function login(Request $request)
    {
        $request->validate([
            'identifier' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->identifier)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json([
                'error' => [
                    'message' => 'Invalid credentials'
                ]
            ], 400);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'jwt' => $token,
            'user' => $this->formatUser($user)
        ]);
    }

    public function logout(Request $request)
    {
        $user = $request->user();
        if ($user) {
            $token = $user->currentAccessToken();
            if ($token) {
                $token->delete();
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Déconnexion réussie'
        ]);
    }

    public function me(Request $request)
    {
        $user = $request->user();

        // Handle PUT /updateMe if data is present
        if ($request->isMethod('put') || $request->isMethod('post')) {
            $data = $request->all();
            
            if (isset($data['firstName'])) $user->first_name = $data['firstName'];
            if (isset($data['lastName'])) $user->last_name = $data['lastName'];
            if (isset($data['profileType'])) $user->profile_type = $data['profileType'];
            if (isset($data['phone'])) $user->phone = $data['phone'];
            if (isset($data['email'])) {
                // Check uniqueness if email changed
                if ($data['email'] !== $user->email) {
                    $request->validate(['email' => 'unique:users,email']);
                    $user->email = $data['email'];
                }
            }
            
            $user->name = trim($user->first_name . ' ' . $user->last_name);
            $user->save();
        }

        return response()->json($this->formatUser($user));
    }

    public function uploadAvatar(Request $request)
    {
        $request->validate([
            'files' => 'required|image|max:2048', // 2MB Max
        ]);

        $user = $request->user();

        if ($request->hasFile('files')) {
            $path = $request->file('files')->store('avatars', 'public');
            $user->avatar = $path;
            $user->save();

            return response()->json([
                'success' => true,
                'message' => 'Avatar updated successfully',
                'user' => $this->formatUser($user)
            ]);
        }

        return response()->json(['error' => 'No image uploaded'], 400);
    }

    public function deleteAccount(Request $request)
    {
        $user = $request->user();

        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        // Hard delete: remove tokens and then delete user
        $user->tokens()->delete();
        $user->delete();

        return response()->json([
            'success' => true,
            'message' => 'Account permanently deleted'
        ]);
    }

    public function changePassword(Request $request)
    {
        $request->validate([
            'currentPassword' => 'required',
            'password' => 'required|min:6',
        ]);

        $user = $request->user();

        if (!Hash::check($request->currentPassword, $user->password)) {
            return response()->json(['error' => 'Mot de passe actuel incorrect'], 400);
        }

        $user->password = Hash::make($request->password);
        $user->save();

        return response()->json(['message' => 'Mot de passe modifié avec succès']);
    }

    public function sendEmailConfirmation(Request $request)
    {
        // To be implemented with Laravel Mail
        return response()->json(['message' => 'Email de confirmation envoyé.']);
    }

    public function forgotPassword(Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $status = Password::broker()->sendResetLink(
            $request->only('email')
        );

        if ($status === Password::RESET_LINK_SENT) {
            return response()->json(['message' => 'Lien de réinitialisation envoyé à votre adresse email.']);
        }

        return response()->json(['error' => 'Impossible d\'envoyer le lien de réinitialisation.'], 400);
    }

    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'token' => 'required',
            'password' => 'required|min:8|confirmed',
        ]);

        $status = Password::broker()->reset(
            $request->only('email', 'password', 'password_confirmation', 'token'),
            function ($user, $password) {
                $user->forceFill([
                    'password' => Hash::make($password)
                ])->setRememberToken(Str::random(60));
                
                $user->save();
                event(new PasswordReset($user));
            }
        );

        if ($status === Password::PASSWORD_RESET) {
            return response()->json(['message' => 'Mot de passe réinitialisé avec succès.']);
        }

        return response()->json(['error' => 'Jeton invalide ou expiré.'], 400);
    }
}
