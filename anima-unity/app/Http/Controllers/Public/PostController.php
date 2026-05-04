<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Domain\Community\Models\Post; // <-- Impor model Post
use Illuminate\View\View; // <-- Impor View
use Illuminate\Http\RedirectResponse; // ⬅️ Tambahkan ini
use Illuminate\Support\Facades\Auth; // ⬅️ Tambahkan ini

class PostController extends Controller
{
    /**
     * Menampilkan halaman utama komunitas (daftar postingan).
     */
    public function index(): View
    {
        // Ambil postingan, urutkan dari yang terbaru
        // Kita gunakan 'with' untuk mengambil data 'user' dan 'replies'
        // Ini menghindari N+1 problem (query berulang) di view
        // Kita juga gunakan 'paginate' agar halaman tidak berat
        $posts = Post::with('user', 'replies')
                     ->latest() // Sama dengan orderBy('created_at', 'desc')
                     ->paginate(15);

        // Kirim data posts ke view
        return view('components.pages.user.community.index', [
            'posts' => $posts,
        ]);
    }
    
    public function create(): View
    {
        return view('components.pages.user.community.create');
    }
    
    public function guide(): View {
        return view('components.pages.user.community.guidelines');
    }
    
    
    /**
     * Menyimpan postingan baru ke database.
     */
    public function store(Request $request): RedirectResponse
    {
        // 1. VALIDASI DATA
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'body' => 'required|string|min:10', // Minimal 10 karakter
        ]);
    
        // 2. SIMPAN DATA
        // Kita gabungkan data yang divalidasi dengan user_id
        Post::create(array_merge($validated, [
            'user_id' => Auth::id(),
        ]));
    
        // 3. REDIRECT KEMBALI
        // Arahkan kembali ke halaman utama komunitas dengan pesan sukses
        return redirect(route('community.index'))
               ->with('status', 'Postingan baru Anda berhasil diterbitkan!');
    }
    
    public function show(Post $post): View
    {
        // Kita gunakan load() untuk Eager Loading relasi
        // Ini akan mengambil post, user pembuat post,
        // semua replies, DAN user pembuat tiap reply. Sangat efisien.
        $post->load('user', 'replies.user');
    
        return view('components.pages.user.community.show', [
            'post' => $post
        ]);
    }
    
    public function edit(Post $post): View|RedirectResponse
    {
        // 1. OTORISASI: Pastikan user ini adalah pemilik postingan
        // Kita bisa gunakan Gate atau Policy, tapi untuk sekarang:
        if (Auth::id() !== $post->user_id) {
            // Jika bukan pemilik, tendang dia
            abort(403, 'ANDA TIDAK BERHAK MENGAKSES HALAMAN INI');
        }

        // 2. Tampilkan View Edit
        return view('components.pages.user.community.edit', [
            'post' => $post
        ]);
    }


    /**
     * Memperbarui postingan di database.
     */
    public function update(Request $request, Post $post): RedirectResponse
    {
        // 1. OTORISASI: Cek lagi apakah dia pemiliknya
        if (Auth::id() !== $post->user_id) {
            abort(403);
        }

        // 2. VALIDASI DATA
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'body' => 'required|string|min:10',
        ]);

        // 3. SIMPAN PERUBAHAN
        $post->update($validated);

        // 4. REDIRECT KEMBALI
        // Arahkan kembali ke halaman detail postingan
        return redirect(route('community.show', $post))
               ->with('status', 'Postingan berhasil diperbarui!');
    }
    
    
    /**
     * Menghapus postingan dari database.
     */
    public function destroy(Post $post): RedirectResponse
    {
        // 1. OTORISASI: Pastikan user ini adalah pemilik postingan
        if (Auth::id() !== $post->user_id) {
            abort(403);
        }

        // 2. HAPUS POSTINGAN
        $post->delete();

        // 3. REDIRECT KEMBALI
        // Arahkan kembali ke halaman utama komunitas
        return redirect(route('community.index'))
               ->with('status', 'Postingan telah dihapus.');
    }
    
}
