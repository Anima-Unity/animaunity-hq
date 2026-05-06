<?php

namespace App\Http\Controllers\Api\Auth;

use App\Domain\Shared\Models\User;
use App\Http\Controllers\Controller;
use Illuminate\Auth\Events\Verified;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Log;

/**
 * API Controller untuk Email Verification
 * 
 * Handle verifikasi email via link yang dikirim ke email user.
 * Flow: Email → Deep Link Mobile → API Verify
 */
class VerifyEmailController extends Controller
{
    /**
     * Redirect ke mobile deep link untuk verifikasi.
     * 
     * Ini dipanggil saat user klik link di email.
     * Redirect format: animaunitymobile://verify-email?id={id}&hash={hash}&expires={expires}&signature={signature}
     */
    public function __invoke(Request $request): RedirectResponse
    {
        $request->validate([
            'id'   => ['required', 'string'],
            'hash' => ['required', 'string'],
            'expires' => ['required', 'integer'],
            'signature' => ['required', 'string'],
        ]);

        // Validasi signature untuk keamanan
        $expectedSignature = hash_hmac(
            'sha256',
            $request->id . $request->hash . $request->expires,
            config('app.key')
        );

        if (!hash_equals($expectedSignature, $request->signature)) {
            // Signature invalid, redirect ke web dengan error
            return redirect()->to(config('app.mobile_url', 'animaunitymobile://') . '/verification?error=invalid_signature');
        }

        // Validasi expired
        if ($request->expires < time()) {
            return redirect()->to(config('app.mobile_url', 'animaunitymobile://') . '/verification?error=expired');
        }

        $user = User::find($request->id);

        if (!$user) {
            return redirect()->to(config('app.mobile_url', 'animaunitymobile://') . '/verification?error=user_not_found');
        }

        // Cek apakah hash cocok
        if (!hash_equals((string) $request->hash, sha1($user->getEmailForVerification()))) {
            return redirect()->to(config('app.mobile_url', 'animaunitymobile://') . '/verification?error=invalid_hash');
        }

        // Cek apakah sudah terverifikasi
        if ($user->hasVerifiedEmail()) {
            // Sudah terverifikasi, redirect ke mobile dengan status success
            return redirect()->to(config('app.mobile_url', 'animaunitymobile://') . '/verification?status=already_verified');
        }

        // Verifikasi email
        if ($user->markEmailAsVerified()) {
            event(new Verified($user));
            Log::info('Email verified successfully', ['user_id' => $user->id]);
        }

        // Redirect ke mobile dengan status success
        return redirect()->to(config('app.mobile_url', 'animaunitymobile://') . '/verification?status=success');
    }

    /**
     * Verify email via POST (tanpa signed URL).
     * Alternatif untuk flow di mana signed URL tidak memungkinkan.
     */
    public function verify(Request $request): JsonResponse
    {
        $request->validate([
            'id'   => ['required', 'string'],
            'hash' => ['required', 'string'],
        ]);

        Log::debug('Verify email called', ['id' => $request->id, 'hash' => $request->hash]);

        $user = User::findOrFail($request->id);

        // Verifikasi apakah hash cocok
        if (!hash_equals((string) $request->hash, sha1($user->getEmailForVerification()))) {
            Log::warning('Invalid hash for verification', ['user_id' => $request->id]);
            return response()->json([
                'success' => false,
                'message' => 'Invalid verification token',
                'errors'  => [
                    'verification' => ['Token verifikasi tidak valid'],
                ],
            ], 422);
        }

        // Cek apakah email sudah terverifikasi (langsung dari database)
        $user->refresh();
        if ($user->email_verified_at) {
            Log::info('Email already verified', ['user_id' => $user->id]);
            return response()->json([
                'success' => true,
                'message' => 'Email sudah terverifikasi sebelumnya',
                'data'    => [
                    'user' => $this->formatUser($user),
                ],
            ], 200);
        }

        // Mark email sebagai terverifikasi
        $user->email_verified_at = now();
        $user->save();
        
        event(new Verified($user));
        
        Log::info('Email verified successfully via POST', ['user_id' => $user->id]);

        return response()->json([
            'success' => true,
            'message' => 'Email berhasil diverifikasi',
            'data'    => [
                'user' => $this->formatUser($user),
            ],
        ], 200);
    }

    /**
     * Cek status verifikasi email user (public endpoint).
     * Langsung cek dari database untuk accuracy.
     */
    public function status(Request $request): JsonResponse
    {
        $request->validate([
            'user_id' => ['nullable', 'string'],
            'email'   => ['nullable', 'string', 'email'],
        ], [
            'email.email' => 'Format email tidak valid',
        ]);

        // Validasi: minimal satu parameter harus ada
        if (!$request->user_id && !$request->email) {
            return response()->json([
                'success' => false,
                'message' => 'Parameter tidak lengkap',
                'errors'  => [
                    'user_id' => ['user_id atau email harus disediakan'],
                ],
            ], 422);
        }

        // Cari user berdasarkan user_id atau email
        $user = null;
        if ($request->user_id) {
            $user = User::find($request->user_id);
        } elseif ($request->email) {
            $user = User::where('email', $request->email)->first();
        }

        if (!$user) {
            Log::warning('User not found for verification status', ['user_id' => $request->user_id, 'email' => $request->email]);
            return response()->json([
                'success' => false,
                'message' => 'User tidak ditemukan',
                'errors'  => [
                    'user' => ['User dengan ID atau email tersebut tidak ditemukan'],
                ],
            ], 404);
        }

        // Refresh dari database untuk dapat nilai terbaru
        $user->refresh();
        
        $isVerified = !is_null($user->email_verified_at);
        
        Log::debug('Verification status check', [
            'user_id' => $user->id, 
            'email_verified_at' => $user->email_verified_at,
            'is_verified' => $isVerified
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Status verifikasi email',
            'data'    => [
                'id'           => $user->id,
                'email'        => $user->email,
                'is_verified'  => $isVerified,
                'verified_at'  => $user->email_verified_at?->toIso8601String(),
            ],
        ], 200);
    }

    /**
     * Tampilkan halaman notice verifikasi untuk user yang sudah login.
     */
    public function notice(Request $request): JsonResponse
    {
        $user = $request->user();
        $user->refresh();
        
        $needsVerification = is_null($user->email_verified_at);

        return response()->json([
            'success' => true,
            'message' => 'Status verifikasi email',
            'data'    => [
                'user'               => $this->formatUser($user),
                'needs_verification' => $needsVerification,
            ],
        ], 200);
    }

    /**
     * Format user response sesuai standar enterprise
     */
    private function formatUser(User $user): array
    {
        return [
            'id'                => $user->id,
            'name'              => $user->name,
            'email'             => $user->email,
            'email_verified_at' => $user->email_verified_at?->toIso8601String(),
            'role'              => $user->role,
            'created_at'        => $user->created_at->toIso8601String(),
        ];
    }
}