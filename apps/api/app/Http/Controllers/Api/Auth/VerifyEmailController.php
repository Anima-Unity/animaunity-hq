<?php

namespace App\Http\Controllers\Api\Auth;

use App\Domain\Shared\Models\User;
use App\Http\Controllers\Controller;
use Illuminate\Auth\Events\Verified;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\URL;

/**
 * API Controller untuk Email Verification
 * 
 * Handle verifikasi email via link yang dikirim ke email user.
 * Flow: Email → Link → Redirect Frontend → Call API Verify
 */
class VerifyEmailController extends Controller
{
    /**
     * Verify email address dari token yang dikirim via email.
     * 
     * Method ini menerima signed URL dari email verifikasi.
     * Signed URL lebih aman karena tidak perlu token tambahan.
     */
    public function __invoke(Request $request): JsonResponse
    {
        $request->validate([
            'id'   => ['required', 'integer'],
            'hash' => ['required', 'string'],
        ]);

        $user = User::findOrFail($request->id);

        // Verifikasi apakah hash cocok (dari signed URL)
        if (!hash_equals((string) $request->hash, sha1($user->getEmailForVerification()))) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid verification link',
                'errors'  => [
                    'verification' => ['Link verifikasi tidak valid atau sudah expired'],
                ],
            ], 422);
        }

        // Cek apakah email sudah terverifikasi
        if ($user->hasVerifiedEmail()) {
            return response()->json([
                'success' => true,
                'message' => 'Email sudah terverifikasi sebelumnya',
                'data'    => [
                    'user' => $this->formatUser($user),
                ],
            ], 200);
        }

        // Mark email sebagai terverifikasi
        if ($user->markEmailAsVerified()) {
            event(new Verified($user));
        }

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
     * Tidak memerlukan autentikasi, hanya perlu user ID.
     */
    public function status(Request $request): JsonResponse
    {
        $request->validate([
            'id' => ['required', 'integer'],
        ]);

        $user = User::findOrFail($request->id);

        return response()->json([
            'success' => true,
            'message' => 'Status verifikasi email',
            'data'    => [
                'id'                => $user->id,
                'email'             => $user->email,
                'is_verified'       => $user->hasVerifiedEmail(),
                'verified_at'      => $user->email_verified_at?->toIso8601String(),
            ],
        ], 200);
    }

    /**
     * Tampilkan halaman notice verifikasi untuk user yang sudah login.
     * Mengembalikan status verifikasi dan info email.
     */
    public function notice(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'success' => true,
            'message' => 'Status verifikasi email',
            'data'    => [
                'user'             => $this->formatUser($user),
                'needs_verification' => !$user->hasVerifiedEmail(),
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