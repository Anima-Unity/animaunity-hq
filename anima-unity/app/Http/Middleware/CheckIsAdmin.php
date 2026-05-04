<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckIsAdmin
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
{
    // 1. Cek apakah user sudah login DAN apakah user itu admin
    // Kita gunakan helper 'isAdmin()' yang tadi kita buat
    if (! $request->user() || ! $request->user()->isAdmin()) {

    return redirect()->route('home'); // <-- BENAR (Menendang ke "rumah" user)
}


    // 3. Jika dia adalah admin, izinkan lanjut
    return $next($request);
}

}
