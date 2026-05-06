<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class LoginController extends Controller
{
    /**
     * Handle an incoming API authentication request.
     * 
     * Verifikasi: User wajib verified email sebelum bisa login.
     */
    public function __invoke(LoginRequest $request): JsonResponse
    {
        $request->authenticate();

        $user = Auth::user();

        // CEK: Apakah email sudah terverifikasi?
        if (!$user->hasVerifiedEmail()) {
            // Logout user yang baru login
            Auth::logout();
            
            // Revoke token yang baru dibuat (jika ada)
            $user->tokens()->delete();

            return response()->json([
                'success' => false,
                'message' => 'Email belum terverifikasi',
                'errors' => [
                    'email' => ['Silakan verifikasi email terlebih dahulu sebelum login.'],
                ],
                'data' => [
                    'needs_verification' => true,
                    'user_id' => $user->id,
                ],
            ], 403);
        }

        // Revoke previous tokens (optional: single session per user)
        // $user->tokens()->delete();

        $token = $user->createToken('mobile')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Login successful',
            'token'   => $token,
            'user'    => [
                'id'    => $user->id,
                'name'  => $user->name,
                'email' => $user->email,
                'role'  => $user->role,
            ],
        ]);
    }
}