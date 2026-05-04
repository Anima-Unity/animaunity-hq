<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\View\View;
use Illuminate\Support\Facades\Auth;

// Domain Imports
use App\Domain\Shared\Models\User;
use App\Domain\Shared\Actions\ChangeUserRoleAction;

// Request Imports
use App\Http\Requests\Admin\User\UpdateUserRoleRequest;

class UserManagementController extends Controller
{
    /**
     * Menampilkan daftar semua user.
     */
    public function index(): View
    {
        // Query list user tetap di controller (karena simple read)
        $users = User::orderBy('created_at', 'DESC')->paginate(10);

        return view('components.pages.admin.users.index', compact('users'));
    }

    /**
     * Update role seorang user.
     */
    public function update(
        UpdateUserRoleRequest $request, // Validasi otomatis di sini 
        User $user, 
        ChangeUserRoleAction $action    // Action di-inject
    ): RedirectResponse
    {
        // 1. Logic Proteksi Diri (Business Rule sederhana boleh di Controller)
        // Mengecek apakah user yang diedit adalah user yang sedang login
        if ($user->is(Auth::user())) {
             return back()->with('error', 'Anda tidak dapat mengubah role Anda sendiri.');
        }

        // 2. Eksekusi Action
        // Ambil data 'role' yang sudah divalidasi
        $action->execute($user, $request->validated('role'));

        // 3. Redirect
        return redirect()->route('admin.users.index')
                         ->with('success', 'Role untuk user ' . $user->name . ' telah diperbarui.');
    }
}
