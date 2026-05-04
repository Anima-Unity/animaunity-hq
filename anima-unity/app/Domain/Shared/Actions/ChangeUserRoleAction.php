<?php

namespace App\Domain\Shared\Actions;

use App\Domain\Shared\Models\User;

class ChangeUserRoleAction
{
    /**
     * Mengubah role user.
     */
    public function execute(User $user, string $newRole): void
    {
        // Simple update
        $user->update([
            'role' => $newRole
        ]);

        // Note: Jika di masa depan ada logic "Kirim Email setelah jadi Admin",
        // taruh logic-nya di sini.
    }
}
