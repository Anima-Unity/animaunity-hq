<?php

namespace App\Domain\Report\Actions;

use App\Domain\Report\Models\Report;
use App\Domain\Report\Data\ReportData;
use Intervention\Image\ImageManager;
use Intervention\Image\Drivers\Gd\Driver;
use Illuminate\Support\Facades\Storage;

class SubmitReportAction
{
    public function execute(ReportData $data): Report
    {
        $photoPath = null;

        // 1. Logic Upload & Kompresi Gambar
        if ($data->photo) {
            // Upload raw file dulu
            $photoPath = $data->photo->store('photos', 'public');

            try {
                // Resize pakai Intervention Image
                $manager = new ImageManager(new Driver());
                $image = $manager->read(Storage::disk('public')->path($photoPath));
                $image->scaleDown(width: 1200);
                $image->save(quality: 80);
            } catch (\Exception $e) {
                // Log error jika perlu, tapi biarkan flow jalan
            }
        }

        // 2. Simpan ke Database
        return Report::create([
            'location_address' => $data->locationAddress,
            'description' => $data->description,
            'photo_path' => $photoPath,
            'latitude' => $data->latitude,
            'longitude' => $data->longitude,
            'reporter_name' => $data->reporterName,
            'reporter_contact' => $data->reporterContact,
            'reported_by_user_id' => $data->userId,
            'status' => 'new', // Default status
        ]);
    }
}
