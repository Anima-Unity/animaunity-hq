<?php

namespace App\Domain\Marketing\Actions;

use App\Domain\Marketing\Models\Campaign;
use App\Domain\Marketing\Data\CampaignData;
use App\Domain\Shared\Models\User;
use Illuminate\Support\Str;

class CreateCampaignAction
{
    public function execute(CampaignData $data, User $creator): Campaign
    {
        // 1. Handle Slug
        $slug = Str::slug($data->title);
        if (Campaign::where('slug', $slug)->exists()) {
            $slug .= '-' . time();
        }

        // 2. Handle Image Upload
        $imagePath = null;
        if ($data->image) {
            $imagePath = $data->image->store('campaigns', 'public');
        }

        // 3. Create DB Record
        return Campaign::create([
            'user_id' => $creator->id,
            'title' => $data->title,
            'slug' => $slug,
            'description' => $data->description,
            'target_amount' => $data->targetAmount,
            'current_amount' => 0, // Default logic mulai dari nol
            'end_date' => $data->endDate,
            'featured_image_path' => $imagePath,
            'is_active' => true, // Saat create biasanya default aktif
        ]);
    }
}
