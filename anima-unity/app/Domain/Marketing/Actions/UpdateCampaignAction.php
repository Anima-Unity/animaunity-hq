<?php

namespace App\Domain\Marketing\Actions;

use App\Domain\Marketing\Models\Campaign;
use App\Domain\Marketing\Data\CampaignData;
use Illuminate\Support\Facades\Storage;

class UpdateCampaignAction
{
    public function execute(Campaign $campaign, CampaignData $data): bool
    {
        $updateData = [
            'title' => $data->title,
            'description' => $data->description,
            'target_amount' => $data->targetAmount,
            'end_date' => $data->endDate,
            'is_active' => $data->isActive,
        ];

        // Handle Image Replacement
        if ($data->image) {
            // Hapus gambar lama
            if ($campaign->featured_image_path) {
                Storage::disk('public')->delete($campaign->featured_image_path);
            }
            // Upload baru
            $updateData['featured_image_path'] = $data->image->store('campaigns', 'public');
        }

        return $campaign->update($updateData);
    }
}
