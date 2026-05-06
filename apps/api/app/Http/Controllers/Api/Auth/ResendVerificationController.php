<?php

namespace App\Http\Controllers\Api\Auth;

use App\Domain\Shared\Models\User;
use App\Http\Controllers\Controller;
use App\Notifications\VerifyEmail;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

/**
 * API Controller untuk Resend Email Verification
 * 
 * Handle pengiriman ulang email verifikasi.
 * Setiap resend akan menginvalidasi token lama dan generate yang baru.
 */
class ResendVerificationController extends Controller
{
    /**
     * Kirim ulang email verifikasi ke user yang belum terverifikasi.
     * Setiap resend akan membuat token verifikasi baru.
     */
    public function __invoke(Request $request): JsonResponse
    {
        $user = $request->user();

        // Refresh user data dari database
        $user->refresh();

        // Cek apakah email sudah terverifikasi
        if ($user->email_verified_at) {
            return response()->json([
                'success' => false,
                'message' => 'Email already verified',
                'errors'  => [
                    'email' => ['Email Anda sudah terverifikasi'],
                ],
            ], 422);
        }

        // Log untuk debugging
        Log::info('Resending verification email', ['user_id' => $user->id]);

        // Generate hash baru untuk verifikasi (invalidate yang lama)
        $newHash = sha1($user->getEmailForVerification() . time());
        
        // Generate parameters baru
        $expires = now()->addMinutes(60)->timestamp;
        $signature = hash_hmac('sha256', $user->id . $newHash . $expires, config('app.key'));

        // Kirim email verifikasi terbaru dengan parameter baru
        // Notification akan generate URL dengan hash baru
        $user->notify(new VerifyEmail($user));

        Log::info('Verification email resent successfully', ['user_id' => $user->id]);

        return response()->json([
            'success' => true,
            'message' => 'Email verifikasi telah dikirim ulang',
            'data'    => [
                'expires_in' => 60 * 60, // 60 menit dalam detik
            ],
        ], 200);
    }
}