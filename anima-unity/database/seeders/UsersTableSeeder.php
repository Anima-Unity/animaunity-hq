<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Domain\Shared\Models\User;

class UsersTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        User::create([
            'name'  => 'Admin',
            'email' => 'admin@anima.com',
            'email_verified_at' => now(),
            'password' => bcrypt('admin'),
            'role' => 'admin'
        ]);
    }
}
