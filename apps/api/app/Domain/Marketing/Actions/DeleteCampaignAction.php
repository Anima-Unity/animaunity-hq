<?php

namespace App\Domain\Marketing\Actions;

use App\Domain\Marketing\Models\Campaign;
use Illuminate\Support\Facades\Storage;

class DeleteCampaignAction
{
    public function execute(Campaign $campaign): ?bool
    {
        if ($campaign->featured_image_path) {
            Storage::disk('public')->delete($campaign->featured_image_path);
        }
        
        return $campaign->delete();
    }
}
