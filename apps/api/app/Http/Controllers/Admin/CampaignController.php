<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;

// Domain Imports
use App\Domain\Marketing\Models\Campaign;
use App\Domain\Marketing\Data\CampaignData;
use App\Domain\Marketing\Actions\CreateCampaignAction;
use App\Domain\Marketing\Actions\UpdateCampaignAction;
use App\Domain\Marketing\Actions\DeleteCampaignAction;

// Requests Imports
use App\Http\Requests\Admin\Campaign\StoreCampaignRequest;
use App\Http\Requests\Admin\Campaign\UpdateCampaignRequest;

class CampaignController extends Controller
{
    public function index(): View
    {
        $campaigns = Campaign::with('user')
                             ->latest()
                             ->paginate(15);

        return view('components.pages.admin.campaigns.index', compact('campaigns'));
    }

    public function create(): View
    {
        return view('components.pages.admin.campaigns.create');
    }

    public function store(
        StoreCampaignRequest $request, 
        CreateCampaignAction $action
    ): RedirectResponse
    {
        // 1. Bungkus Request jadi DTO
        $data = CampaignData::fromRequest($request);

        // 2. Eksekusi Action
        $action->execute($data, Auth::user());

        return redirect()->route('admin.campaigns.index')
               ->with('status', 'Campaign donasi berhasil dibuat!');
    }

    public function show(Campaign $campaign): View
    {
        // Load relation untuk menampilkan donatur
        $campaign->load('donations.user');
        
        // Hitung total donasi
        $totalDonations = $campaign->donations->sum('amount');

        return view('components.pages.admin.campaigns.show', compact('campaign', 'totalDonations'));
    }
    
    public function edit(Campaign $campaign): View
    {
        return view('components.pages.admin.campaigns.edit', compact('campaign'));
    }

    public function update(
        UpdateCampaignRequest $request, 
        Campaign $campaign, 
        UpdateCampaignAction $action
    ): RedirectResponse
    {
        $data = CampaignData::fromRequest($request);
        
        $action->execute($campaign, $data);

        return redirect()->route('admin.campaigns.index')
               ->with('status', 'Campaign donasi berhasil diperbarui.');
    }

    public function destroy(
        Campaign $campaign, 
        DeleteCampaignAction $action
    ): RedirectResponse
    {
        $action->execute($campaign);

        return redirect()->route('admin.campaigns.index')
               ->with('status', 'Campaign donasi berhasil dihapus.');
    }
}
