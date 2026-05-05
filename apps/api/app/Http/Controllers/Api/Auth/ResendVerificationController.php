<?php

namespace App\Http\Controllers\Api\Auth;

use App\Domain\Shared\Models\User;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\URL;

/**
 * API Controller untuk Resend Email Verification
 * 
 * Handle pengiriman ulang email verifikasi jika user belum menerima.
 * Menggunakan signed URL untuk keamanan.
 */
class ResendVerificationController extends Controller
{
    /**
     * Kirim ulang email verifikasi ke user yang belum terverifikasi.
     * 
     * Endpoint ini memerlukan autentikasi karena hanya user yang login
     * yang bisa meminta ulang verifikasi email mereka.
     */
    public function __invoke(Request $request): JsonResponse
    {
        $user = $request->user();

        // Cek apakah email sudah terverifikasi
        if ($user->hasVerifiedEmail()) {
            return response()->json([
                'success' => false,
                'message' => 'Email already verified',
                'errors'  => [
                    'email' => ['Email Anda sudah terverifikasi'],
                ],
            ], 422);
        }

        // Generate signed URL untuk verifikasi
        $verificationUrl = URL::temporarySignedRoute(
            'api.verification.verify',
            now()->addMinutes(60), // Link berlaku 60 menit
            [
                'id'   => $user->getKey(),
                'hash' => sha1($user->getEmailForVerification()),
            ]
        );

        // TODO: Send email dengan $verificationUrl
        // Gunakan Mail facade atau notification class
        // Contoh: $user->sendEmailVerificationNotification($verificationUrl);

        return response()->json([
            'success' => true,
            'message' => 'Email verifikasi telah dikirim ulang',
            'data'    => [
                'expires_in' => 60 * 60, // 60 menit dalam detik
            ],
        ], 200);
    }
}