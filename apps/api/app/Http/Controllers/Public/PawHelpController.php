<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;

use App\Services\MidtransService;

// Domain Imports
use App\Domain\Marketing\Models\Campaign;
use App\Domain\Shelter\Data\DonationData;
use App\Domain\Shelter\Actions\DonateToCampaignAction;

// Request Imports
use App\Http\Requests\Public\Donation\StoreDonationRequest;

class PawHelpController extends Controller
{
    /**
     * Menampilkan daftar semua campaign yang aktif.
     */
    public function index(): View
    {
        // REFACTOR: Menggunakan Scope 'active()' dari Model
        $campaigns = Campaign::active()
                             ->orderBy('created_at', 'desc')
                             ->paginate(6);

        return view('components.pages.public.pawhelp.index', compact('campaigns'));
    }

    /**
     * Menampilkan detail satu campaign.
     */
    public function show(string $slug): View|RedirectResponse
    {
        $campaign = Campaign::with('donations.user')
                          ->where('slug', $slug)
                          ->firstOrFail();
        
        // REFACTOR: Menggunakan Helper 'isValidForDonation()'
        if (! $campaign->isValidForDonation()) {
             return redirect()->route('campaigns.index')
                ->with('error', 'Campaign ini sudah selesai atau tidak aktif.');
        }

        return view('components.pages.public.pawhelp.show', compact('campaign'));
    }
    
    /**
     * Memproses donasi.
     */
    public function donate(
        StoreDonationRequest $request, 
        string $slug,
        DonateToCampaignAction $action,
        MidtransService $midtransService 
    ): View | RedirectResponse
    {
    $campaign = Campaign::where('slug', $slug)->firstOrFail();

    if (! $campaign->isValidForDonation()) {
         return back()->with('error', 'Campaign ini sudah selesai.');
    }

    $data = DonationData::fromRequest($request);

    try {
        // 1. Eksekusi Action (Sekarang mengembalikan log Transaction)
        $transaction = $action->execute($campaign, $data, Auth::user());

        // 2. Minta Token dari Midtrans
        $snapToken = $midtransService->getSnapToken($transaction, $campaign);
        
        // 3. Simpan token ke database
        $transaction->update(['snap_token' => $snapToken]);

        // 4. Tampilkan halaman checkout khusus Snap
        return view('components.pages.public.pawhelp.checkout', [
            'snapToken' => $snapToken,
            'transaction' => $transaction,
            'campaign' => $campaign
        ]);

    } catch (\Exception $e) {
        return back()->with('error', 'Gagal memproses pembayaran: ' . $e->getMessage());
    }
}

}
