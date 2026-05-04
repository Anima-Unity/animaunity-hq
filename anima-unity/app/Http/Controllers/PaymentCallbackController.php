<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use App\Domain\Shelter\Models\Transaction;

class PaymentCallbackController extends Controller
{
    public function receive(Request $request)
    {
        try {
            $serverKey = config('services.midtrans.serverKey');

            $hashed = hash("sha512", $request->order_id . $request->status_code . $request->gross_amount . $serverKey);
            
            if ($hashed !== $request->signature_key) {
                return response()->json(['message' => 'Invalid signature'], 403);
            }

            $transaction = Transaction::where('external_id', $request->order_id)->first();

            if ($transaction) {
                DB::transaction(function () use ($transaction, $request) {
                    $status = $request->transaction_status;

                    if ($status == 'capture' || $status == 'settlement') {
                        $transaction->update(['status' => 'success']);
                        
                        if ($transaction->transactionable) {
                            $transaction->transactionable->update(['status' => 'success']);
                            
                            if ($transaction->transactionable->campaign) {
                                $transaction->transactionable->campaign->increment('current_amount', $transaction->amount);
                            }
                        }
                    }
                    
                    // KITA MATIKAN DULU SEMENTARA BIAR NGGAK BIKIN ERROR
                    // $transaction->update(['payload_raw' => $request->all()]);
                });
            }

            return response()->json(['message' => 'OK']);

        } catch (\Exception $e) {
            // INI YANG PALING PENTING: Nyatet error asli ke Log!
            Log::error('MIDTRANS CRASH: ' . $e->getMessage());
            return response()->json(['message' => 'Error: ' . $e->getMessage()], 500);
        }
    }
}
