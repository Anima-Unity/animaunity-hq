<?php

namespace App\Domain\Report\Actions;

use App\Domain\Report\Models\Report;
use App\Domain\Report\Data\ReportData;
use App\Notifications\ReportStatusUpdated;
use Illuminate\Support\Facades\Auth;

class UpdateReportStatusAction
{
    public function execute(Report $report, ReportData $data): void
    {
        // 1. Update Status
        $report->status = $data->status;

        // 2. Handle "Tangani Laporan"
        if ($data->handleReport) {
            $report->handled_by_user_id = Auth::id();
        } else {
            // Jika checkbox dimatikan, reset (opsional, tergantung bisnis)
            $report->handled_by_user_id = null;
        }

        $report->save();

        // 3. Kirim Notifikasi (Logic Cerdas)
        // Kirim hanya jika punya reporter (user) DAN statusnya benar-benar berubah
        if ($report->reporter && $report->wasChanged('status')) {
            $report->reporter->notify(new ReportStatusUpdated($report));
        }
    }
}
