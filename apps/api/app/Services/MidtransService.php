<?php

namespace App\Services;

use Midtrans\Config;
use Midtrans\Snap;

class MidtransService
{
            public function __construct()
    {
        // Gunakan prefix 'services.'
        \Midtrans\Config::$serverKey = config('services.midtrans.serverKey');
        \Midtrans\Config::$clientKey = config('services.midtrans.clientKey');
        \Midtrans\Config::$isProduction = config('services.midtrans.isProduction');
        \Midtrans\Config::$isSanitized = config('services.midtrans.isSanitized');
        \Midtrans\Config::$is3ds = config('services.midtrans.is3ds');
    }



    public function getSnapToken($transaction, $target)
    {
        $params = [
            'transaction_details' => [
                'order_id' => $transaction->external_id,
                'gross_amount' => (int) $transaction->amount,
            ],
            'item_details' => [
                [
                    'id' => $target->id,
                    'price' => (int) $transaction->amount,
                    'quantity' => 1,
                    'name' => 'Donasi: ' . $target->title, // Detail item muncul di sini
                ]
            ],
            'customer_details' => [
                'first_name' => $transaction->donor_name,
                'email' => $transaction->donor_email,
            ],
            // URL redirect setelah beres bayar
            'callbacks' => [
                'finish' => route('donation.finished'),
            ]
        ];

        return Snap::getSnapToken($params);
    }
}
