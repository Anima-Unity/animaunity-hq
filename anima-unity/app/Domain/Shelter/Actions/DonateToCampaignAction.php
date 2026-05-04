<?php

namespace App\Domain\Shelter\Actions;

use App\Domain\Shelter\Models\Donation;
use App\Domain\Marketing\Models\Campaign;
use App\Domain\Shelter\Data\DonationData;
use App\Domain\Shared\Models\User;
use App\Domain\Shelter\Models\Transaction;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;


class DonateToCampaignAction
{
    /**
     * Kita ubah return type-nya menjadi Transaction karena Controller 
     * butuh data transaksi untuk generate Snap Token Midtrans.
     */
    public function execute(Campaign $campaign, DonationData $data, ?User $user): Transaction
    {
        return DB::transaction(function () use ($campaign, $data, $user) {
            
            // 1. Tentukan Nama Donatur (Logika lo tetap gue pertahankan)
            $finalDonorName = $data->donorName ?? 'Anonim';

            if ($user) {
                $finalDonorName = $data->isAnonymous ? 'Anonim' : $user->name;
            } else {
                if ($data->isAnonymous) {
                    $finalDonorName = 'Anonim';
                }
            }

            // 2. Buat Record Donasi (Status 'pending')
            // Kita belum increment saldo di sini!
            $donation = Donation::create([
                'campaign_id' => $campaign->id,
                'user_id' => $user?->id,
                'donor_name' => $finalDonorName,
                'amount' => $data->amount,
                'status' => 'pending', // Menunggu pembayaran Midtrans
                'payment_method' => 'Midtrans', 
            ]);

            // 3. Buat Log Transaksi Polymorphic (Link ke Midtrans)
            // donor_email diambil dari DTO (Data Transfer Object) lo
            return $donation->transactions()->create([
                'user_id' => $user?->id,
                'donor_name' => $finalDonorName,
                'donor_email' => $data->donorEmail, // Pastikan DonationData punya property ini
                'external_id' => 'ANIMA-' . time() . '-' . Str::random(5),

                'amount' => $data->amount,
                'message' => $data->message ?? null,
                'status' => 'pending',
            ]);
        });
    }
}
