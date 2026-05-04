<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use App\Domain\Community\Models\Post;
use App\Domain\Community\Models\Reply; // <-- Model untuk Balasan
use Illuminate\Support\Facades\Auth; // <-- Untuk cek user login

class ReplyController extends Controller
{
    /**
     * Menyimpan balasan baru ke database.
     */
    public function store(Request $request, Post $post): RedirectResponse
    {
        // 1. VALIDASI
        $validated = $request->validate([
            'body' => 'required|string|min:2', // Balasan minimal 2 karakter
        ]);

        // 2. SIMPAN BALASAN
        // Kita gunakan relasi 'replies()' yang ada di model Post
        $post->replies()->create([
            'user_id' => Auth::id(),
            'body'    => $validated['body'],
        ]);

        // 3. REDIRECT KEMBALI
        // Arahkan kembali ke halaman postingan yang sama
        return redirect(route('community.show', $post))
               ->with('status', 'Balasan Anda berhasil dikirim!');
    }

    
    /**
     * Memperbarui balasan yang ada.
     */
    public function update(Request $request, Reply $reply): RedirectResponse
    {
        // 1. OTORISASI: Pastikan user adalah pemilik
        if (Auth::id() !== $reply->user_id) {
            abort(403, 'Aksi tidak diizinkan.');
        }

        // 2. VALIDASI
        $validated = $request->validate([
            'body' => 'required|string|min:2',
        ]);

        // 3. UPDATE DATA
        $reply->update($validated);

        // 4. REDIRECT KEMBALI
        // Kita redirect 'back()' ke halaman postingan sebelumnya
        return back()->with('status', 'Balasan Anda berhasil diperbarui.');
    }

    /**
     * Menghapus balasan.
     */
    public function destroy(Reply $reply): RedirectResponse
    {
        // 1. OTORISASI: Pastikan user adalah pemilik
        if (Auth::id() !== $reply->user_id) {
            abort(403, 'Aksi tidak diizinkan.');
        }

        // 2. HAPUS DATA
        $reply->delete();

        // 3. REDIRECT KEMBALI
        return back()->with('status', 'Balasan Anda telah dihapus.');
    }
}
