<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Domain\Shared\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;

class RegisterController extends Controller
{
    /**
     * Handle an incoming API registration request.
     * 
     * Flow:
     * 1. Create user
     * 2. Send verification email (otomatis via event)
     * 3. Return token + needs_verification flag
     * 4. User WAJIB verifikasi email sebelum bisa login penuh
     */
    public function __invoke(Request $request): JsonResponse
    {
        $request->validate([
            'name'     => ['required', 'string', 'max:255'],
            'email'    => ['required', 'string', 'lowercase', 'email', 'max:255', 'unique:' . User::class],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $user = User::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
            'role'     => 'user',
        ]);

        // Trigger pengiriman email verifikasi
        // Laravel otomatis mengirim email verifikasi via event Registered
        event(new Registered($user));

        // Generate token tapi user belum bisa akses penuh
        // Karena email belum terverifikasi
        $token = $user->createToken('mobile')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Registration successful. Silakan verifikasi email Anda.',
            'token'   => $token,
            'user'    => [
                'id'    => $user->id,
                'name'  => $user->name,
                'email' => $user->email,
                'role'  => $user->role,
            ],
            'data' => [
                'needs_verification' => true,
                'email_verified' => false,
            ],
        ], 201);
    }
}