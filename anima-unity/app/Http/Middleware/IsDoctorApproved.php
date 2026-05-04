<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class IsDoctorApproved
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = Auth::user();

        if (!Auth::check()) {
            return redirect()->route('login');
        }

        // Cek 1: Apakah user punya profil dokter?
        if (!$user->doctorProfile) {
            return redirect()->route('doctor.register.create')->with('error', 'Silakan ajukan pendaftaran dokter terlebih dahulu.');
        }

        // Cek 2: Apakah statusnya sudah APPROVED?
        if ($user->doctorProfile->status !== 'approved') {
            return redirect()->route('home')->with('error', 'Akses ditolak. Status profil Anda adalah ' . $user->doctorProfile->status . '.');
        }

        return $next($request);
    }
}
