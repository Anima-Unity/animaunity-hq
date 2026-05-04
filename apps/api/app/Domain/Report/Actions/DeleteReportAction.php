<?php

namespace App\Domain\Report\Actions;

use App\Domain\Report\Models\Report;
use Illuminate\Support\Facades\Storage;

class DeleteReportAction
{
    public function execute(Report $report): void
    {
        // 1. Hapus Foto Fisik
        if ($report->photo_path) {
            Storage::disk('public')->delete($report->photo_path);
        }

        // 2. Hapus Data DB
        $report->delete();
    }
}
