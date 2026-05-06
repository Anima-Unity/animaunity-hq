<?php

namespace App\Http\Controllers\Api\Auth;

use App\Domain\Shared\Models\User;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Facades\Hash;

/**
 * API Controller untuk Resend Email Verification
 * 
 * Handle pengiriman ulang email verifikasi.
 * Support 2 flow:
 * 1. Public: via email (tanpa login)
 * 2. Protected: via auth token (sudah login)
 */
class ResendVerificationController extends Controller
{
    /**
     * Resend verification email - PUBLIC (tanpa login).
     * 
     * Accept: email
     * Validasi: email ada & belum terverifikasi
     */
    public function resendPublic(Request $request): JsonResponse
    {
        $request->validate([
            'email' => ['required', 'email'],
        ]);

        $email = $request->email;
        $user = User::where('email', $email)->first();

        if (!$user) {
            // Jangan reveal bahwa email tidak ada (security)
            return response()->json([
                'success' => true,
                'message' => 'Jika email ada, link verifikasi telah dikirim',
            ], 200);
        }

        // Cek apakah sudah terverifikasi
        if ($user->hasVerifiedEmail()) {
            return response()->json([
                'success' => false,
                'message' => 'Email sudah terverifikasi sebelumnya',
                'errors' => [
                    'email' => ['Silakan login langsung'],
                ],
            ], 422);
        }

        // Cek rate limit - max 3 kali per jam per email
        // TODO: Implementasi rate limiting yang proper

        // Generate parameters untuk verifikasi
        $userId = $user->getKey();
        $hash = sha1($user->getEmailForVerification());
        $expires = now()->addMinutes(60)->timestamp;
        $signature = hash_hmac('sha256', $userId . $hash . $expires, config('app.key'));

        // Universal link
        $appUrl = config('app.url');
        $verificationUrl = "{$appUrl}/verify-email?id={$userId}&hash={$hash}&expires={$expires}&signature={$signature}";

        // Kirim email verifikasi
        $user->sendEmailVerificationNotification();

        Log::info('Verification email resent (public)', ['user_id' => $user->id, 'email' => $email]);

        return response()->json([
            'success' => true,
            'message' => 'Link verifikasi telah dikirim ke email Anda',
            'data' => [
                'expires_in' => 60 * 60,
            ],
        ], 200);
    }

    /**
     * Resend verification email - PROTECTED (sudah login).
     * 
     * Requires: auth:sanctum
     */
    public function __invoke(Request $request): JsonResponse
    {
        $user = $request->user();

        // Cek apakah email sudah terverifikasi
        if ($user->hasVerifiedEmail()) {
            return response()->json([
                'success' => false,
                'message' => 'Email already verified',
                'errors' => [
                    'email' => ['Email Anda sudah terverifikasi'],
                ],
            ], 422);
        }

        // Kirim email verifikasi
        $user->sendEmailVerificationNotification();

        Log::info('Verification email resent (protected)', ['user_id' => $user->id]);

        return response()->json([
            'success' => true,
            'message' => 'Email verifikasi telah dikirim ulang',
            'data' => [
                'expires_in' => 60 * 60,
            ],
        ], 200);
    }
}